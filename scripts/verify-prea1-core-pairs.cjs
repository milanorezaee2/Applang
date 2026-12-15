const assert = require('node:assert/strict');
const esbuild = require('esbuild');
const { loadInventory } = require('./helpers/practical-inventory.cjs');
const { modules } = require('./helpers/practical-storage.cjs');
const before = require('./fixtures/prea1-balance-before.json');

const expected = {
  de: ['de-pre-2','de-pre-3','de-pre-4','de-pre-6','de-pre-7','de-pre-9','de-pre-11','de-pre-14','de-pre-18'],
  fr: ['fr-pre-2','fr-pre-3','fr-pre-4','fr-pre-6','fr-pre-7','fr-pre-9','fr-pre-11','fr-pre-14','fr-pre-18'],
  es: ['es-pre-2','es-pre-3','es-pre-4','es-pre-6','es-pre-7','es-pre-9','es-pre-11','es-pre-14','es-pre-18'],
  ar: ['ar-prea1-06-simple-phrases-intro','ar-prea1-07-simple-phrases-requests','ar-prea1-09-word-pairs-verbs-time-place','ar-prea1-10-first-sentences-identity','ar-prea1-12-simple-questions-who-what-where','ar-prea1-13-simple-questions-yesno-count-age','ar-prea1-17-everyday-shopping-food-directions'],
};
const counts = { de:248, fr:253, es:255, ar:205 };
const pairCount = (language, id) => language === 'ar' && id === 'ar-prea1-12-simple-questions-who-what-where' ? 2 : 1;
const sentenceText = s => s.text ?? s.ar;

async function activeIraqiCourse() {
  const built = await esbuild.build({
    stdin: { contents: "export {NEW_COURSES} from './lib/languages/newCourses';", resolveDir: process.cwd() },
    bundle: true, platform: 'node', format: 'cjs', write: false,
    plugins: [{ name: 'content-only', setup(build) {
      build.onResolve({ filter: /createCourseProgressStore$|starterSessions$/ }, args => ({ path: args.path, namespace: 'mock' }));
      build.onLoad({ filter: /.*/, namespace: 'mock' }, args => ({ contents: args.path.endsWith('starterSessions') ? 'export const createStarterSessions=()=>({});' : 'export const createCourseProgressStore=()=>({});' }));
    } }],
  });
  const mod = { exports: {} };
  new Function('module', 'exports', built.outputFiles[0].text)(mod, mod.exports);
  return mod.exports.NEW_COURSES.iq.lessons;
}

(async () => {
  const inventory = await loadInventory();
  const app = await modules();
  for (const language of ['de','fr','es','ar']) {
    const lessons = inventory[language].filter(lesson => lesson.levelId === 0);
    assert.equal(lessons.reduce((sum, lesson) => sum + lesson.sentences.length, 0), counts[language]);
    for (const id of expected[language]) {
      const lesson = lessons.find(item => item.id === id);
      assert.ok(lesson, `${language}: target lesson exists`);
      const old = before[language].find(item => item.id === id);
      const priorIds = old.sentences.map(sentence => sentence.id);
      assert.deepEqual(lesson.sentences.slice(0, priorIds.length).map(sentence => sentence.id), priorIds, `${id}: original sentence IDs and positions remain unchanged`);
      const exchanges = pairCount(language, id);
      const expectedIds = Array.from({ length: exchanges }, (_, index) => {
        const suffix = index ? `-${index + 1}` : '';
        return [`${id}-qa-question${suffix}-v1`, `${id}-qa-answer${suffix}-v1`];
      }).flat();
      const addedSentences = lesson.sentences.slice(-2 * exchanges);
      assert.deepEqual(addedSentences.map(sentence => sentence.id), expectedIds, `${id}: stable Q&A rows append after all original sentence IDs`);
      assert.equal(lesson.dialogue.slice(-2 * exchanges).length, 2 * exchanges, `${id}: each pair appears in dialogue`);
      assert.equal(lesson.checks.slice(-exchanges).length, exchanges, `${id}: each pair gets a linked check`);
      for (let index = 0; index < exchanges; index++) {
        const question = addedSentences[index * 2], answer = addedSentences[index * 2 + 1];
        assert.match(sentenceText(question), /[?؟]$/u, `${id}: question has question punctuation`);
        const check = lesson.checks.at(-exchanges + index);
        const choices = check.choices ?? check.options;
        const correct = check.choices ? choices[check.correctIndex] : check.answers[0];
        assert.equal(correct, sentenceText(answer), `${id}: authored check accepts the taught answer`);
        assert.ok(choices.includes(correct), `${id}: correct response is among answer choices`);
      }
      const revision = app.revisions.practicalAssessmentRevision(language, id);
      assert.equal(revision, 'pre-a1-core-sentence-expansion-v1', `${id}: expansion/Q&A evidence receives its scoped assessment revision`);
      assert.ok(app.revisions.practicalSentenceRevision(language, id), `${id}: sentence-history revision remains scoped separately from assessment evidence`);
    }
  }
  // The Arabic word track remains a word track; no phrase/Q&A rows are forced into it.
  for (const lesson of inventory.ar.filter(item => item.levelId === 0 && !expected.ar.includes(item.id))) {
    assert.ok(lesson.sentences.every(sentence => !sentence.id.includes('-qa-')), `${lesson.id}: no sentence pair is forced into this lesson`);
  }

  const iraqi = (await activeIraqiCourse()).filter(lesson => lesson.levelId === 0);
  assert.equal(iraqi.reduce((sum, lesson) => sum + lesson.sentences.length, 0), 26);
  const essentials = iraqi.find(lesson => lesson.id === 'iq-pre-04-essentials');
  assert.equal(essentials.sentences.length, 8);
  assert.deepEqual(essentials.sentences.slice(-2).map(sentence => sentence.id), ['iq-pre-04-essentials-qa-question-v1','iq-pre-04-essentials-qa-answer-v1']);
  assert.equal(essentials.dialogue.length, 8);
  assert.equal(essentials.checks.length, 3);
  assert.match(essentials.sentences.at(-2).text, /[?؟]$/u);
  assert.equal(essentials.checks.at(-1).choices[essentials.checks.at(-1).correctIndex], essentials.sentences.at(-1).text);
  assert.equal(app.assessment.assessmentRevisionFor('iq', essentials.id), 'pre-a1-core-question-answer-v2');

  // Targeted assessment answers are refreshed; stages, original positions and unrelated lessons survive.
  globalThis.__practicalMemory = new Map();
  globalThis.window = { localStorage: { getItem: key => globalThis.__practicalMemory.get(key) ?? null, setItem: (key, value) => globalThis.__practicalMemory.set(key, value) } };
  for (const platform of ['web','android']) {
    globalThis.__practicalOS = platform;
    for (const [language, lessons, targetId, untouchedId] of [
      ['de', inventory.de, 'de-pre-2', 'de-pre-5'],
      ['fr', inventory.fr, 'fr-pre-2', 'fr-pre-5'],
      ['es', inventory.es, 'es-pre-2', 'es-pre-5'],
      ['iq', await activeIraqiCourse(), 'iq-pre-04-essentials', 'iq-pre-03-numbers'],
    ]) {
      const sessions = app.starter.createStarterSessions(language, lessons);
      const key = `${language}_starter_lesson_sessions_v1`;
      const currentRevision = app.revisions.practicalAssessmentRevision(language, untouchedId);
      const old = { stage: 3, stageVersion: 2, sentenceIndex: 2, revealed: true, answers: { 0: 1 }, showCheckAnswers: true, checksRevision: 'legacy-question-set' };
      const untouched = { ...old, checksRevision: currentRevision };
      globalThis.__practicalMemory.set(key, JSON.stringify({ schema: 1, sessions: { [targetId]: old, [untouchedId]: untouched } }));
      const revised = await sessions.loadStarterLessonSession(targetId);
      assert.equal(revised.stage, old.stage);
      assert.equal(revised.sentenceIndex, old.sentenceIndex);
      assert.deepEqual(revised.answers, {});
      assert.equal(revised.showCheckAnswers, false);
      const preserved = await sessions.loadStarterLessonSession(untouchedId);
      assert.deepEqual(preserved.answers, untouched.answers, `${platform}/${language}: unrelated lesson answers survive`);
      assert.equal(preserved.stage, untouched.stage);
    }
  }
  const arabicRevision = app.revisions.revisePracticalEvidence('ar', expected.ar[0], {
    evidencePassed: true, attemptEvidence: { oldCheck: true }, checksRevision: 'pre-a1-practical-six-v1',
  });
  assert.equal(arabicRevision.evidencePassed, false);
  assert.deepEqual(arabicRevision.attemptEvidence, {});
  assert.equal(arabicRevision.checksRevision, 'pre-a1-core-sentence-expansion-v1');

  console.log('Pre-A1 core Q&A pairs passed: 27 European lessons, 7 Emirati sentence-track lessons (8 exchanges/16 new rows) and 1 independent Iraqi 4-lesson course exchange; append-only IDs, linked dialogue/checks, scoped revisions, targeted answer refresh and Arabic word-track preservation.');
})().catch(error => { console.error(error); process.exitCode = 1; });
