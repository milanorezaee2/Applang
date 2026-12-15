#!/usr/bin/env node
/**
 * CI quality gate (`npm run validate:arabic-quality`) for Emirati (A1/A2) and
 * Iraqi Baghdadi (A1/A2) tracks, ancillary Gulf pronunciation/lab modules,
 * legacy MSA bundle decoupling, and Iraqi A1 revision/archive wiring.
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { build } = require('esbuild');

const root = path.resolve(__dirname, '..');

async function loadModule(relPath, mocks = {}) {
  const bundle = await build({
    entryPoints: [path.join(root, relPath)],
    bundle: true,
    platform: 'node',
    format: 'cjs',
    write: false,
    logLevel: 'silent',
    plugins: [
      {
        name: 'stubs',
        setup(b) {
          b.onResolve({ filter: /.*/ }, args => {
            if (mocks[args.path]) return { path: args.path, namespace: 'stub' };
            if (args.path.startsWith('@/')) {
              const target = path.join(root, args.path.slice(2));
              for (const ext of ['', '.ts', '.tsx', '.js', '.json']) {
                if (fs.existsSync(target + ext) && fs.statSync(target + ext).isFile()) {
                  return { path: target + ext };
                }
              }
            }
            return undefined;
          });
          b.onLoad({ filter: /.*/, namespace: 'stub' }, args => ({
            contents: mocks[args.path],
            loader: 'js',
          }));
        },
      },
    ],
  });
  const mod = { exports: {} };
  new Function('module', 'exports', 'require', bundle.outputFiles[0].text)(mod, mod.exports, require);
  return mod.exports;
}

const wordCount = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const ARABIC_BOUND = pats =>
  new RegExp(`(?:^|[^\\u0600-\\u06FF])(${pats.join('|')})(?=$|[^\\u0600-\\u06FF])`, 'u');

const PERSIAN_YK = /[\u06CC\u06A9]/; // ی / ک must never appear inside Arabic strings
const NON_GULF_LETTERS = /[پچژگ]/;

function checkUniqueOptions(label, lessons) {
  for (const lesson of lessons) {
    for (const c of lesson.checks || []) {
      if (Array.isArray(c.options)) {
        assert.equal(
          new Set(c.options).size,
          c.options.length,
          `${label} ${c.id}: duplicate check options: ${JSON.stringify(c.options)}`,
        );
      }
      assert.ok(Array.isArray(c.answers) && c.answers.length >= 1, `${label} ${c.id}: missing answers`);
      if (Array.isArray(c.options)) {
        for (const ans of c.answers) {
          assert.ok(c.options.includes(ans), `${label} ${c.id}: answer "${ans}" not in options`);
        }
      }
    }
  }
}

function checkProductionUniqueness(label, productionMap, lessons, minWordsFloor) {
  const speakings = new Set();
  const writings = new Set();
  const checklistKeys = new Set();
  for (const lesson of lessons) {
    const p = productionMap[lesson.id];
    assert.ok(p, `${label} ${lesson.id}: missing production prompt`);
    assert.ok(p.speaking && p.speaking.trim().length >= 15, `${label} ${lesson.id}: short speaking prompt`);
    assert.ok(p.writing && p.writing.trim().length >= 15, `${label} ${lesson.id}: short writing prompt`);
    assert.ok(p.minWords >= minWordsFloor, `${label} ${lesson.id}: minWords=${p.minWords} < ${minWordsFloor}`);
    assert.ok(Array.isArray(p.checklist) && p.checklist.length >= 3, `${label} ${lesson.id}: need >=3 checklist items`);
    assert.equal(new Set(p.checklist).size, p.checklist.length, `${label} ${lesson.id}: duplicate checklist item`);
    assert.ok(!speakings.has(p.speaking), `${label} ${lesson.id}: duplicate speaking prompt`);
    assert.ok(!writings.has(p.writing), `${label} ${lesson.id}: duplicate writing prompt`);
    const ck = p.checklist.join('|');
    assert.ok(!checklistKeys.has(ck), `${label} ${lesson.id}: duplicate checklist set`);
    speakings.add(p.speaking);
    writings.add(p.writing);
    checklistKeys.add(ck);
  }
}

(async () => {
// 1. Legacy MSA bundle decoupling
for (const rel of ['lib/arabic/a1.ts', 'lib/arabic/a2.ts']) {
  const src = fs.readFileSync(path.join(root, rel), 'utf8');
  assert.ok(!/a[12]Part[12]/.test(src), `${rel}: must not import dead legacy MSA part files`);
}

// 2. Emirati A1 & A2 quality
const arA1 = (await loadModule('lib/arabic/a1.ts')).ARABIC_A1_LESSONS;
const arA2 = (await loadModule('lib/arabic/a2.ts')).ARABIC_A2_LESSONS;
const arA1Seq = await loadModule('lib/arabic/a1Sequenced.generated.ts');
const arA2Seq = await loadModule('lib/arabic/a2Sequenced.generated.ts');
const badGulf = ARABIC_BOUND(['هون', 'إيمتى', 'أيوه', 'يسلمو', 'بعتلك', 'الأتوبيس', 'الساعة كام', 'چدری', 'عايز']);
const msaTanwin = /[\u064C\u064D]/; // ٌ ٍ

for (const [label, lessons, skills, prod, minW] of [
  ['ar-a1', arA1, arA1Seq.ARABIC_A1_SKILLS, arA1Seq.ARABIC_A1_PRODUCTION, 5],
  ['ar-a2', arA2, arA2Seq.ARABIC_A2_SKILLS, arA2Seq.ARABIC_A2_PRODUCTION, 14],
]) {
  assert.equal(lessons.length, 14, `${label}: 14 lessons`);
  checkUniqueOptions(label, lessons);
  checkProductionUniqueness(label, prod, lessons, minW);
  for (const lesson of lessons) {
    assert.ok(!/[\u064F\u064C\u064D]$/.test(lesson.unitTitleAr || ''), `${label} ${lesson.id}: MSA ending on unitTitleAr`);
    for (const s of lesson.sentences) {
      assert.ok(!PERSIAN_YK.test(s.ar), `${label} ${s.id}: Persian ی/ک in ar: ${s.ar}`);
      assert.ok(!NON_GULF_LETTERS.test(s.ar), `${label} ${s.id}: non-Gulf letter in ar: ${s.ar}`);
      assert.ok(!msaTanwin.test(s.ar), `${label} ${s.id}: MSA tanwin in ar: ${s.ar}`);
      assert.ok(!badGulf.test(s.ar), `${label} ${s.id}: non-Gulf intrusion in ar: ${s.ar}`);
      for (const v of s.vocabulary || []) {
        assert.ok(!PERSIAN_YK.test(v.word), `${label} ${s.id}: Persian ی/ک in vocab: ${v.word}`);
      }
    }
    for (const d of lesson.dialogue) {
      assert.ok(!PERSIAN_YK.test(d.ar), `${label} ${lesson.id}: Persian ی/ک in dialogue: ${d.ar}`);
      assert.ok(!NON_GULF_LETTERS.test(d.ar), `${label} ${lesson.id}: non-Gulf letter in dialogue: ${d.ar}`);
      assert.ok(!badGulf.test(d.ar), `${label} ${lesson.id}: non-Gulf intrusion in dialogue: ${d.ar}`);
    }
    for (const task of skills[lesson.id] || []) {
      assert.ok(!PERSIAN_YK.test(task.passage), `${label} ${lesson.id}: Persian ی/ک in passage`);
      assert.equal(new Set(task.choices).size, 3, `${label} ${lesson.id}: 3 distinct skill choices`);
    }
  }
}

// 3. Ancillary Emirati pronunciation module: no MSA tanwin, no Persian ی/ک or [پچژگ]
const arPron = (await loadModule('lib/arabic/pronunciation.ts')).ARABIC_PRONUNCIATION_UNITS;
assert.equal(arPron.length, 4, 'ar pronunciation: 4 units');
for (const u of arPron) {
  for (const text of [u.practiceText, ...u.examples.map(e => e.text)]) {
    assert.ok(!PERSIAN_YK.test(text), `ar pron ${u.id}: Persian ی/ک in "${text}"`);
    assert.ok(!NON_GULF_LETTERS.test(text), `ar pron ${u.id}: [پچژگ] in "${text}"`);
    assert.ok(!msaTanwin.test(text), `ar pron ${u.id}: MSA tanwin in "${text}"`);
  }
}

// 4. Iraqi A1 & A2 quality + physical part ordering + football preservation
const iqA1P1 = (await loadModule('lib/iraqi/a1Part1.ts')).IRAQI_A1_PART1;
const iqA1P2 = (await loadModule('lib/iraqi/a1Part2.ts')).IRAQI_A1_PART2;
assert.deepEqual(iqA1P1.map(l => l.order), [1, 2, 3, 4, 5, 6, 7], 'iq-a1Part1 physical order must match .order 1..7');
assert.deepEqual(iqA1P2.map(l => l.order), [8, 9, 10, 11, 12, 13, 14], 'iq-a1Part2 physical order must match .order 8..14');

const iqA1 = (await loadModule('lib/iraqi/a1.ts')).IRAQI_A1_LESSONS;
const iqA2 = (await loadModule('lib/iraqi/a2.ts')).IRAQI_A2_LESSONS;
const iqA1SkillsMod = await loadModule('lib/iraqi/a1Skills.generated.ts');
const iqA2SkillsMod = await loadModule('lib/iraqi/a2Skills.generated.ts');

const badIraqi = ARABIC_BOUND([
  'چدری', 'تشریب', 'وايد', 'بكرة(?! القدم)', 'هون', 'هني', 'إيمتى', 'أيوه',
  'يسلمو', 'بعتلك', 'من فضلك', 'الأتوبيس', 'أكوللك', 'الساعة كام', 'ملچم',
  'المائدة', 'إفطاري', 'وانتساب', 'كذلگ', 'شلمجة', 'الكلمة السر', 'راحين',
  'نسفر', 'أغسطس', 'مو عندي',
]);

let sawFootball = false;
for (const [label, lessons, skills, prod, minW] of [
  ['iq-a1', iqA1, iqA1SkillsMod.IRAQI_A1_SKILLS, iqA1SkillsMod.IRAQI_A1_PRODUCTION, 8],
  ['iq-a2', iqA2, iqA2SkillsMod.IRAQI_A2_SKILLS, iqA2SkillsMod.IRAQI_A2_PRODUCTION, 14],
]) {
  assert.equal(lessons.length, 14, `${label}: 14 lessons`);
  checkUniqueOptions(label, lessons);
  checkProductionUniqueness(label, prod, lessons, minW);
  for (const lesson of lessons) {
    for (const s of lesson.sentences) {
      if (s.ar.includes('بكرة القدم')) sawFootball = true;
      assert.ok(!PERSIAN_YK.test(s.ar), `${label} ${s.id}: Persian ی/ک in ar: ${s.ar}`);
      assert.ok(!badIraqi.test(s.ar), `${label} ${s.id}: non-Baghdadi intrusion in ar: ${s.ar}`);
      for (const v of s.vocabulary || []) {
        assert.ok(!PERSIAN_YK.test(v.word), `${label} ${s.id}: Persian ی/ک in vocab: ${v.word}`);
      }
    }
    for (const d of lesson.dialogue) {
      assert.ok(!PERSIAN_YK.test(d.ar), `${label} ${lesson.id}: Persian ی/ک in dialogue: ${d.ar}`);
      assert.ok(!badIraqi.test(d.ar), `${label} ${lesson.id}: non-Baghdadi intrusion in dialogue: ${d.ar}`);
    }
    for (const c of lesson.checks) {
      if (c.id === 'iq-a2-13-c1') {
        assert.deepEqual(c.answers, ['ما عندي'], 'iq-a2-13-c1 must accept ما عندي, not مو عندي');
      }
    }
    const list = skills[lesson.id] || [];
    assert.equal(list.length, 2, `${label} ${lesson.id}: 2 skill tasks`);
    for (const task of list) {
      assert.ok(!PERSIAN_YK.test(task.passage), `${label} ${lesson.id}: Persian ی/ک in passage`);
      assert.ok(!badIraqi.test(task.passage), `${label} ${lesson.id}: non-Baghdadi intrusion in passage: ${task.passage}`);
      assert.ok(wordCount(task.passage) >= 8, `${label} ${lesson.id}: passage too short (${wordCount(task.passage)} words)`);
      assert.equal(new Set(task.choices).size, 3, `${label} ${lesson.id}: 3 distinct choices`);
      assert.ok(task.correctIndex >= 0 && task.correctIndex < 3, `${label} ${lesson.id}: invalid correctIndex`);
      assert.ok(!task.explanationFa.includes('النص يقول:'), `${label} ${lesson.id}: explanationFa must be Persian`);
    }
  }
}
assert.ok(sawFootball, 'iq-a2-11 must preserve legitimate بكرة القدم (football)');

// 5. Iraqi A1 scope revision & archive runtime verification
const iqScope = await loadModule('lib/iraqi/a1Scope.ts');
const rnMocks = {
  'react-native': 'export const Platform = { OS: "web" };',
  '@react-native-async-storage/async-storage': 'export default { getItem: async () => null, setItem: async () => {} };',
  './supabase': 'export const supabase = { auth: { getSession: async () => ({ data: { session: null } }), signInAnonymously: async () => ({ data: {}, error: null }) } };',
};
const iqStudy = await loadModule('lib/iraqi/studyState.ts', rnMocks);
const progressStoreSrc = fs.readFileSync(path.join(root, 'lib/createCourseProgressStore.ts'), 'utf8');
for (const sym of ['reviseIraqiA1Completions', 'mergeIraqiA1Completions', 'reviseIraqiA1ReviewCard', 'mergeIraqiReviewCards', 'validIraqiA1CompletionHistory']) {
  assert.ok(progressStoreSrc.includes(sym), `createCourseProgressStore.ts must wire ${sym}`);
}

const sampleLessonId = 'iq-a1-08-food-drinks-restaurant-orders';
const revisedComp = iqScope.reviseIraqiA1Completions({ completedLessonIds: [sampleLessonId, 'iq-pre-01'] });
assert.deepEqual(revisedComp.completedLessonIds, ['iq-pre-01'], 'legacy Iraqi A1 completion must be archived');
assert.deepEqual(revisedComp.previousIraqiA1CompletedLessonIds, [sampleLessonId], 'legacy Iraqi A1 completion preserved in history');

const staleCard = {
  id: `${sampleLessonId}:iq-a1-08-s2`,
  lessonId: sampleLessonId,
  sentenceId: 'iq-a1-08-s2',
  dueAt: '2026-12-01T00:00:00.000Z',
  intervalDays: 10,
  ease: 2.5,
  repetitions: 3,
  lapses: 0,
  lastReviewedAt: '2026-11-21T00:00:00.000Z',
};
const revisedCard = iqScope.reviseIraqiA1ReviewCard(staleCard);
assert.equal(revisedCard.contentRevision, iqScope.IRAQI_A1_CONTENT_REVISION);
assert.equal(revisedCard.repetitions, 0);
assert.equal(revisedCard.previousContent.repetitions, 3);

const fresh = iqStudy.freshIraqiSession(sampleLessonId);
assert.equal(fresh.sampleRevision, iqScope.IRAQI_A1_CONTENT_REVISION);
assert.equal(fresh.checksRevision, iqScope.IRAQI_A1_ASSESSMENT_REVISION);
const parsedStudy = iqStudy.parseIraqiStudy(JSON.stringify({
  version: 1,
  sessions: { [sampleLessonId]: { stage: 4, stageVersion: 2, sentenceIndex: 3, revealed: true, evidencePassed: false } },
  days: {},
  lessonEvidence: {},
}));
assert.ok(parsedStudy.previousA1Sessions?.[sampleLessonId]?.['legacy:legacy'], 'stale Iraqi A1 session must be archived');
assert.equal(parsedStudy.sessions[sampleLessonId].stage, 0);
assert.equal(parsedStudy.sessions[sampleLessonId].sampleRevision, iqScope.IRAQI_A1_CONTENT_REVISION);

console.log('Arabic quality PASS: Emirati & Iraqi A1/A2 dialect purity, orthography, unique checks/production, multi-clause Baghdadi passages, MSA decoupling, and Iraqi A1 revision archiving verified.');
})().catch(err => { console.error(err); process.exit(1); });
