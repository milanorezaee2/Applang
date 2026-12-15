#!/usr/bin/env node
/**
 * Gate for the "دستور در کاربرد" stage (stage 5).
 *
 * A lesson's grammar stage must never render empty. Since the fallback is compiled into the
 * screens, the invariant enforced here is at the data level:
 *   1. Every lesson NOT in scripts/fixtures/grammar-stage-fallback.json renders real grammar
 *      content (patterns / authored notes / guidance maps / skills).
 *   2. Every allowlisted lesson is STILL empty (stale entries fail — remove them as content lands).
 *   3. Allowlist ids must exist in their courses (typo/rename detection).
 *
 * The predicates mirror the render conditions in the six lesson components
 * (RussianLesson / StarterLesson / TurkishLesson / ArabicLessonScreen / IraqiLessonScreen /
 * EnglishLessonRoute). If a component's render conditions change, update this file to match —
 * the gate is the machine-checked contract of that wiring.
 */
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const FIXTURE = path.join(__dirname, 'fixtures', 'grammar-stage-fallback.json');
const fixture = JSON.parse(fs.readFileSync(FIXTURE, 'utf8'));
const EXPECTED = fixture.allowlist;
const failures = [];
const ok = [];

const bundle = async () => esbuild.build({
  stdin: { contents: `
    export { RUSSIAN_LESSONS } from './lib/languages/russian.ts';
    export { isRussianWordTrack } from './lib/languages/russianPreA1Practical.ts';
    export { RUSSIAN_PRE_A1_EVERYDAY } from './lib/languages/russianPreA1Phase3.ts';
    export { RUSSIAN_A1_SKILLS } from './lib/languages/russianA1Skills.ts';
    export { TURKISH_LESSONS } from './lib/languages/turkish.ts';
    export { isTurkishA1Core } from './lib/languages/turkishA1Scope.ts';
    export { turkishBridgeRulesForLesson } from './lib/languages/turkishPersianBridge.ts';
    export { NEW_COURSES } from './lib/languages/newCourses.ts';
    export { starterTeachingNote } from './lib/languages/starterEditorial.ts';
    export { starterBridgeRulesForLesson } from './lib/languages/starterPersianBridge.ts';
    export { a2GrammarPatterns } from './lib/languages/a2Grammar.ts';
    export { b1GrammarPatterns } from './lib/languages/b1Units.ts';
    export { b2GrammarPatterns } from './lib/languages/b2Units.ts';
    export { ARABIC_LESSONS } from './lib/arabic/content.ts';
    export { getArabicLessonPatterns } from './lib/arabic/engine.ts';
    export { arabicA1Skills } from './lib/arabic/a1Practice.ts';
    export { arabicA2Skills } from './lib/arabic/a2Practice.ts';
    export { arabicB1Skills } from './lib/arabic/b1Practice.ts';
    export { arabicB2Skills } from './lib/arabic/b2Practice.ts';
    export { arabicC1Skills } from './lib/arabic/c1Practice.ts';
    export { IRAQI_LESSONS } from './lib/iraqi/content.ts';
    export { getIraqiLessonPatterns } from './lib/iraqi/engine.ts';
    export { iraqiA1Skills } from './lib/iraqi/a1Practice.ts';
    export { iraqiA2Skills } from './lib/iraqi/a2Practice.ts';
    export { iraqiB1Skills } from './lib/iraqi/b1Practice.ts';
    export { iraqiB2Skills } from './lib/iraqi/b2Practice.ts';
    export { iraqiC1Skills } from './lib/iraqi/c1Practice.ts';
    export { SENTENCE_LESSONS } from './lib/courseContent.ts';
    export { getLessonPatterns } from './lib/englishLearningEngine.ts';
    export { englishA1Scaffold } from './lib/englishA1Scaffolding.ts';
    export { B2_GUIDANCE } from './lib/englishB2Practice.ts';
    export { B1_INDEPENDENT_UNITS } from './lib/courseContentB1Independent.ts';
    export { B2_UPPER_INTERMEDIATE_UNITS } from './lib/courseContentB2UpperIntermediate.ts';
    export { C1_ADVANCED_UNITS } from './lib/courseContentC1Advanced.ts';
    export { genderLesson } from './lib/gender/lesson.ts';
  `, resolveDir: process.cwd() },
  bundle: true, write: false, format: 'cjs', platform: 'node', logLevel: 'warning',
  plugins: [{ name: 'stub', setup(build) {
    build.onResolve({ filter: /personalLearningSync$|learningChanges$|supabase$|^(react-native|@react-native-async-storage\/async-storage)$/ }, a => ({ path: a.path, namespace: 'stub' }));
    build.onLoad({ filter: /.*/, namespace: 'stub' }, a => ({ contents: 'export const Platform = { OS: "web" }; export default { getItem: async () => null, setItem: async () => {} }; export const schedulePersonalLearningSync = () => {}; export const notifyLearningChange = () => {}; export const positionTimestamp = () => 0; export const supabase = {}; export const isSupabaseConfigured = () => false; export const createStarterSessions = () => ({});' }));
  } }],
});

const dedupCount = (arr) => new Set(arr.map(p => String(p).trim().toLowerCase())).size;
const deepEq = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);

(async () => {
  const built = await bundle();
  const m = { exports: {} };
  new Function('module', 'exports', built.outputFiles[0].text)(m, m.exports);
  const E = m.exports;

  const actual = { ru: [], de: [], fr: [], es: [], en: [] };
  const arOk = []; const iqOk = [];

  // ── Russian: fallback activates only for word-track lessons with nothing else.
  for (const L of E.RUSSIAN_LESSONS) {
    const wt = L.levelId === 0 && E.isRussianWordTrack(L.id);
    const patterns = L.sentences.flatMap(s => s.pattern ? [s.pattern] : []);
    const reading = (L.levelId === 1 ? (E.RUSSIAN_A1_SKILLS[L.id] ?? []) : []).filter(t => t.kind === 'reading').length;
    const everyday = !!(L.levelId === 0 && E.RUSSIAN_PRE_A1_EVERYDAY[L.id]);
    const content = (!wt) || patterns.length > 0 || reading > 0 || everyday;
    if (!content) actual.ru.push(L.id);
  }

  // ── Starter de/fr/es: fallback when neither foundation card, a1 note, a2+ patterns nor bridges render.
  for (const key of ['de', 'fr', 'es']) {
    for (const L of E.NEW_COURSES[key].lessons) {
      const foundation = !!L.learningMode;
      const a1 = L.levelId === 1 || L.levelId === 2 || L.levelId === 3 || L.levelId === 4;
      const note = E.starterTeachingNote(L);
      const a2p = L.levelId === 2 ? E.a2GrammarPatterns(key, L.id) : L.levelId === 3 ? E.b1GrammarPatterns(key, L.id) : L.levelId === 4 ? E.b2GrammarPatterns(key, L.id) : [];
      const patterns = L.sentences.flatMap(s => s.pattern ? [s.pattern] : []);
      const bridges = E.starterBridgeRulesForLesson(key, L.sentences);
      const content = (a1 && note) || foundation || a2p.length > 0 || patterns.length > 0 || bridges.length > 0;
      if (!content) actual[key].push(L.id);
    }
  }

  // ── Turkish: always renders at least patterns or bridges; no allowlist.
  {
    const offenders = [];
    for (const L of E.TURKISH_LESSONS) {
      const a1 = E.isTurkishA1Core(L.id);
      const patterns = L.sentences.filter(s => s.pattern).length;
      const bridges = a1 ? [] : E.turkishBridgeRulesForLesson(L.sentences).length;
      if (patterns === 0 && bridges === 0) offenders.push(L.id);
    }
    if (offenders.length) failures.push(`tr: ${offenders.length} lessons render an empty grammar stage: ${offenders.join(', ')}`);
    else ok.push(`tr: all ${E.TURKISH_LESSONS.length} lessons render grammar content or the compile-time fallback guard`);
  }

  // ── Arabic / Iraqi: every lesson renders at least the teachingFa note card (or patterns/reading skills).
  for (const [name, lessons, getPatterns, skillsFor] of [
    ['ar', E.ARABIC_LESSONS, E.getArabicLessonPatterns, (id, levelId) => levelId === 5 ? E.arabicC1Skills(id) : levelId === 4 ? E.arabicB2Skills(id) : levelId === 3 ? E.arabicB1Skills(id) : levelId === 2 ? E.arabicA2Skills(id) : E.arabicA1Skills(id)],
    ['iq', E.IRAQI_LESSONS, E.getIraqiLessonPatterns, (id, levelId) => levelId === 5 ? E.iraqiC1Skills(id) : levelId === 4 ? E.iraqiB2Skills(id) : levelId === 3 ? E.iraqiB1Skills(id) : levelId === 2 ? E.iraqiA2Skills(id) : E.iraqiA1Skills(id)],
  ]) {
    const offenders = [];
    for (const L of lessons) {
      const patterns = getPatterns(L).length;
      const reading = (skillsFor(L.id, L.levelId) ?? []).filter(t => t.kind === 'reading').length;
      if (!L.teachingFa && patterns === 0 && reading === 0) offenders.push(L.id);
    }
    if (offenders.length) failures.push(`${name}: ${offenders.length} lessons render an empty grammar stage: ${offenders.join(', ')}`);
    else ok.push(`${name}: all ${lessons.length} lessons render grammar content`);
  }

  // ── English: everything not allowlisted renders real content (mirror EnglishLessonRoute).
  for (const L of E.SENTENCE_LESSONS) {
    const patterns = dedupCount(E.getLessonPatterns(L).map(p => p.pattern));
    const b1 = E.B1_INDEPENDENT_UNITS.find(u => u.id === L.id);
    const b2u = E.B2_UPPER_INTERMEDIATE_UNITS.find(u => u.id === L.id);
    const c1 = E.C1_ADVANCED_UNITS.find(u => u.id === L.id);
    const topics = b1?.topics ?? b2u?.topics ?? c1?.topics?.map(t => t[0]);
    const content = !!E.englishA1Scaffold(L.id) || patterns > 0 || (E.B2_GUIDANCE[L.id]?.length ?? 0) > 0 || !!c1
      || !!E.genderLesson('en', L) || (L.c1Section && !!topics) || (L.b2Section && !!topics);
    if (!content) actual.en.push(L.id);
  }

  for (const lang of ['ru', 'de', 'fr', 'es', 'en']) {
    const expected = [...(EXPECTED[lang] ?? [])].sort();
    const got = [...actual[lang]].sort();
    const missing = expected.filter(id => !got.includes(id));
    const added = got.filter(id => !expected.includes(id));
    if (missing.length) failures.push(`${lang}: ${missing.length} allowlisted lessons now render content — remove them from the fixture: ${missing.join(', ')}`);
    if (added.length) failures.push(`${lang}: ${added.length} NEW lessons render an empty grammar stage: ${added.join(', ')}`);
    else if (!missing.length) ok.push(`${lang}: ${got.length} fallback lessons match the fixture exactly`);
    else ok.push(`${lang}: no new empty lessons`);
  }

  console.log('grammar-stage gate — paths with content or fixture-matched fallback only:');
  for (const line of ok) console.log('  ok:', line);
  if (failures.length) {
    for (const line of failures) console.error('  FAIL:', line);
    console.error(`\ngrammar-stage gate FAILED with ${failures.length} problem(s).`);
    process.exit(1);
  }
  console.log('\ngrammar-stage gate PASS');
})().catch(error => { console.error(error); process.exit(1); });
