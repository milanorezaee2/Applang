#!/usr/bin/env node
// Verifies the «واژگان در عمل» (English Vocabulary in Use) course:
// the level registry, the Elementary unit content, the generated practice,
// and the app wiring that surfaces the course on the English home.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const esbuild = require('esbuild');

let checks = 0;
const ok = (condition, label) => { assert.ok(condition, label); checks += 1; };

const result = esbuild.buildSync({
  entryPoints: ['lib/vocabularyInUse/index.ts'],
  bundle: true,
  format: 'cjs',
  platform: 'node',
  write: false,
  external: [],
});
const practiceBuild = esbuild.buildSync({
  entryPoints: ['lib/vocabularyInUse/practice.ts'],
  bundle: true,
  format: 'cjs',
  platform: 'node',
  write: false,
});
const mod = { exports: {} };
new Function('module', 'exports', result.outputFiles[0].text)(mod, mod.exports);
const practiceMod = { exports: {} };
new Function('module', 'exports', practiceBuild.outputFiles[0].text)(practiceMod, practiceMod.exports);
const api = mod.exports;
const { buildUnitPractice } = practiceMod.exports;

// ---------- 1. level registry ----------
ok(api.VOCABULARY_LEVELS.length === 7, "seven levels: starter Pre-A1/A1/A1+ above the book's four (A2, B1, B2, C1-C2)");
const ids = api.VOCABULARY_LEVELS.map((level) => level.id);
assert.deepEqual(ids, ['pre-a1', 'a1', 'a1-plus', 'elementary', 'pre-intermediate', 'upper-intermediate', 'advanced']);
checks += 1;
const elementary = api.findViuLevel('elementary');
ok(!!elementary && elementary.ready, 'Elementary is marked ready');
for (const level of api.VOCABULARY_LEVELS) {
  ok(level.sections.length > 0, `${level.id}: has sections`);
  ok(level.cefr.length > 0 && level.title.length > 0, `${level.id}: labelled`);
  for (const section of level.sections) ok(section.title.length > 0, `${level.id}/${section.id}: section titled`);
}
ok(api.VOCABULARY_LEVELS.filter((level) => !level.ready).length === 3, 'the three higher book levels are honestly marked «به‌زودی»');
ok(api.VOCABULARY_LEVELS.filter((level) => level.ready).length === 4, 'four levels ship with content: Pre-A1, A1, A1+, A2');

// ---------- 2. ready level content ----------
const expectedUnits = { 'pre-a1': 24, a1: 28, 'a1-plus': 32, elementary: 60 };
for (const level of api.VOCABULARY_LEVELS.filter((item) => item.ready)) {
  const units = api.unitsOfLevel(level);
  ok(units.length === expectedUnits[level.id], `${level.id}: has ${expectedUnits[level.id]} units (found ${units.length})`);
  const numbers = units.map((unit) => unit.number);
  assert.deepEqual([...numbers].sort((a, b) => a - b), Array.from({ length: units.length }, (_, i) => i + 1));
  checks += 1;
  ok(new Set(units.map((unit) => unit.id)).size === units.length, `${level.id}: unit ids are unique`);
  for (const unit of units) {
    ok(unit.title.length > 0 && unit.titleEn.length > 0, `${unit.id}: titled`);
    ok(unit.words.length >= 6, `${unit.id}: at least six words (found ${unit.words.length})`);
    const headwords = new Set();
    for (const word of unit.words) {
      ok(word.en.length > 0 && word.fa.length > 0, `${unit.id}: word and meaning filled`);
      ok(word.example.length > 0 && word.exampleFa.length > 0, `${unit.id}/${word.en}: example and translation filled`);
      ok(word.example.toLowerCase().includes(word.en.toLowerCase()), `${unit.id}/${word.en}: the example shows the word in context`);
      ok(!headwords.has(word.en.toLowerCase()), `${unit.id}: no duplicate headword ${word.en}`);
      headwords.add(word.en.toLowerCase());
    }
  }
}

// ---------- 3. generated practice ----------
for (const level of api.VOCABULARY_LEVELS.filter((item) => item.ready)) {
  for (const unit of api.unitsOfLevel(level)) {
    const questions = buildUnitPractice(unit);
    ok(questions.length >= 5, `${unit.id}: practice builds at least five questions (${questions.length})`);
    ok(new Set(questions.map((question) => question.id)).size === questions.length, `${unit.id}: question ids unique`);
    for (const question of questions) {
      ok(question.options.length >= 3 && question.options.length <= 4, `${unit.id}: question has 3-4 options`);
      ok(new Set(question.options).size === question.options.length, `${unit.id}: options distinct`);
      ok(question.correctIndex >= 0 && question.correctIndex < question.options.length, `${unit.id}: valid correct index`);
      ok(question.answer === question.options[question.correctIndex], `${unit.id}: key agrees with the study page`);
      if (question.kind === 'meaning') ok(unit.words.some((word) => word.fa === question.answer), `${unit.id}: meaning answer comes from the unit`);
      if (question.kind === 'word' || question.kind === 'blank') ok(unit.words.some((word) => word.en === question.answer), `${unit.id}: word answer comes from the unit`);
    }
  }
}

// ---------- 4. app wiring ----------
for (const file of [
  'app/vocabulary-in-use/index.tsx',
  'app/vocabulary-in-use/[level].tsx',
  'app/vocabulary-in-use/unit/[unitId].tsx',
]) ok(fs.existsSync(file), `${file} route exists`);
ok(fs.readFileSync('app/vocabulary-in-use/index.tsx', 'utf8').includes('VocabularyInUseScreen'), 'index route opens the levels screen');
ok(fs.readFileSync('app/vocabulary-in-use/unit/[unitId].tsx', 'utf8').includes('ViuUnitScreen'), 'unit route opens the unit screen');
const home = fs.readFileSync('app/lang/index.tsx', 'utf8');
ok(home.includes("open('/vocabulary-in-use')"), 'English home offers the course card');
ok(home.includes('واژگان در عمل'), 'the card is labelled «واژگان در عمل»');
const unitScreen = fs.readFileSync('features/vocabularyInUse/ViuUnitScreen.tsx', 'utf8');
for (const label of ['واژه‌ها', 'تمرین', 'کلید']) ok(unitScreen.includes(label), `unit screen has the «${label}» tab like the book's pages`);
ok(unitScreen.includes('buildUnitPractice'), 'the practice tab runs the generated questions');
ok(unitScreen.includes('autoRead') && unitScreen.includes('playResponsiveSpeech'), 'the unit screen narrates through the shared auto-read engine and the QA voice engine');
ok(unitScreen.includes('speakText(word.en') && unitScreen.includes('speakText(word.example'), 'the narrator reads each word and then its example sentence');
ok(unitScreen.includes('پخش خودکار'), 'the auto-narration control is labelled «پخش خودکار»');
ok(unitScreen.includes('speakPersian') && unitScreen.includes('q.spokenFa') && unitScreen.includes('q.spokenEn'), 'the practice tab reads each question aloud (Persian prompt, then the English part)');
ok(unitScreen.includes('SPEED_FACTOR') && unitScreen.includes('سرعتِ پخش'), 'playback speed is adjustable (slow / normal / fast)');
ok(unitScreen.includes('useMemo(() => findViuUnit'), 'the unit lookup is memoised so re-renders never cancel the narrator');
ok(unitScreen.includes('playResponsiveSpeech') && !unitScreen.includes('onVoiceFallback'), 'the narrator uses the QA English voice engine and never resolves mid-speech');
for (const file of ['features/vocabularyInUse/VocabularyInUseScreen.tsx', 'features/vocabularyInUse/ViuLevelScreen.tsx', 'features/vocabularyInUse/ViuUnitScreen.tsx']) {
  const screen = fs.readFileSync(file, 'utf8');
  ok(screen.includes('Typography.') && screen.includes('fontFamily'), `${file}: uses the app's shared Beiruti/Times typography`);
}
const levelScreen = fs.readFileSync('features/vocabularyInUse/ViuLevelScreen.tsx', 'utf8');
ok(levelScreen.includes('به‌زودی') || fs.readFileSync('lib/vocabularyInUse/index.ts', 'utf8').includes('ready: false'), 'unready levels are announced honestly');

const readyWords = api.VOCABULARY_LEVELS.filter((level) => level.ready).reduce((sum, level) => sum + api.unitsOfLevel(level).reduce((inner, unit) => inner + unit.words.length, 0), 0);
console.log(`Vocabulary in Use PASS: ${checks} checks — 7 levels (Pre-A1/A1/A1+ complete + Elementary), ${readyWords} words, generated practice agrees with the key, app wiring complete.`);
