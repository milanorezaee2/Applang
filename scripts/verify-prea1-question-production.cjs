const assert = require('node:assert/strict');
const esbuild = require('esbuild');
const { loadInventory } = require('./helpers/practical-inventory.cjs');
const { modules } = require('./helpers/practical-storage.cjs');

async function activeIraqiPreA1() {
  const built = await esbuild.build({
    stdin: { contents: "import {IRAQI_PRE_A1_LESSONS} from './lib/iraqi/preA1'; export {IRAQI_PRE_A1_LESSONS};", resolveDir: process.cwd() },
    bundle: true, platform: 'node', format: 'cjs', write: false,
    plugins: [{ name: 'device-content-stubs', setup(build) {
      build.onResolve({ filter: /^(react-native|@react-native-async-storage\/async-storage|expo.*|@expo\/.*|.*\/supabase)$/ }, args => ({ path: args.path, namespace: 'stub' }));
      build.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({ contents: "export default {}; export const Platform={OS:'node',select:v=>v.default??v.native}; export const StyleSheet={create:s=>s}; export const I18nManager={};" }));
    } }],
  });
  const mod = { exports: {} };
  new Function('module', 'exports', built.outputFiles[0].text)(mod, mod.exports, () => ({}));
  return mod.exports.IRAQI_PRE_A1_LESSONS;
}

(async () => {
  const inventory = await loadInventory();
  const app = await modules();
  const authored = app.production;
  const banks = {
    en: id => app.bank.englishEvidenceFor(inventory.en.find(lesson => lesson.id === id)),
    ru: id => app.bank.russianEvidenceFor(inventory.ru.find(lesson => lesson.id === id)),
    tr: id => app.bank.turkishEvidenceFor(inventory.tr.find(lesson => lesson.id === id)),
  };
  const expectedCoverage = { en: 14, ru: 31, tr: 9 };
  const allTaskIds = new Set();
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  let taskCount = 0;
  for (const language of ['en', 'ru', 'tr']) {
    const entries = Object.entries(authored.PRE_A1_QUESTION_PRODUCTION[language]);
    assert.equal(entries.length, expectedCoverage[language], `${language}: all communicative Pre-A1 checkpoints are covered`);
    for (const [lessonId, planned] of entries) {
      const lesson = inventory[language].find(item => item.id === lessonId);
      assert.ok(lesson && lesson.levelId === 0, `${language}/${lessonId}: production practice is in Pre-A1`);
      assert.equal(planned.length, 2, `${language}/${lessonId}: one no-choice question and one no-choice answer task`);
      const connected = banks[language](lessonId);
      if (language === 'en') for (const check of app.evidence.PRE_A1_EVIDENCE[lessonId] ?? []) {
        assert.ok(connected.some(item => item.id === check.id), `${check.id}: the original English recognition check remains in the lesson`);
      }
      for (const task of planned) {
        assert.ok(connected.some(item => item.id === task.id), `${task.id}: task is present in the lesson's actual evidence flow`);
        assert.equal(task.skill, 'writing');
        assert.ok(task.source && task.prompt && task.answers.length);
        assert.equal(task.options, undefined, `${task.id}: production is not multiple choice`);
        assert.ok(task.answers.every(answer => typeof answer === 'string' && answer.length > 2));
        assert.ok(task.answers.every(answer => app.isCorrect(task, answer)), `${task.id}: the app accepts its authored answer`);
        const corpus = [...lesson.sentences.map(line => line.text ?? line.en ?? ''), ...(lesson.dialogue ?? []).map(line => line.text)];
        const taught = value => corpus.some(line => normalize(line).includes(normalize(value)));
        if (task.id.includes('question')) assert.ok(taught(task.answers[0]), `${task.id}: the question is taught in this lesson`);
        else {
          assert.ok(taught(task.source), `${task.id}: the source question is taught in this lesson`);
          assert.ok(taught(task.answers[0]), `${task.id}: the model answer is taught in this lesson`);
        }
        assert.ok(!allTaskIds.has(task.id), `${task.id}: unique across languages and lessons`);
        allTaskIds.add(task.id);
        taskCount++;
      }
      assert.ok(planned.some(task => task.id.includes('question')));
      assert.ok(planned.some(task => task.id.includes('answer')));
      const expectedRevision = language === 'en' && authored.PRE_A1_SENTENCE_EXPANSION[lessonId]
        ? authored.PRE_A1_SENTENCE_EXPANSION_REVISION : authored.PRE_A1_QUESTION_PRODUCTION_REVISION;
      assert.equal(app.assessment.assessmentRevisionFor(language, lessonId), expectedRevision);
      assert.equal(app.revisions.practicalAssessmentRevision(language, lessonId), expectedRevision);
    }
  }
  assert.equal(taskCount, 108);

  const activeIraqi = await activeIraqiPreA1();
  const coreLessons = { de: inventory.de, fr: inventory.fr, es: inventory.es, ar: inventory.ar, iq: activeIraqi };
  const expectedCoreCoverage = { de: 9, fr: 9, es: 9, ar: 7, iq: 4 };
  let coreTaskCount = 0;
  for (const language of ['de', 'fr', 'es', 'ar', 'iq']) {
    const entries = Object.entries(authored.PRE_A1_CORE_QUESTION_PRODUCTION[language]).filter(([lessonId]) => language !== 'iq' || lessonId.startsWith('iq-prea1-'));
    assert.equal(entries.length, expectedCoreCoverage[language], `${language}: active language checkpoints have authored production practice`);
    const languageTasks = [];
    for (const [lessonId, planned] of entries) {
      const lesson = coreLessons[language].find(item => item.id === lessonId);
      assert.ok(lesson && lesson.levelId === 0, `${language}/${lessonId}: task belongs to the active Pre-A1 lesson`);
      const connected = language === 'ar' ? app.bank.arabicEvidenceFor(lesson)
        : language === 'iq' ? app.bank.iraqiEvidenceFor(lesson)
          : app.bank.scriptEvidenceFor(language)(lesson);
      for (const task of planned) {
        assert.equal(task.skill, 'writing');
        assert.equal(task.options, undefined, `${task.id}: learners produce text without answer choices`);
        assert.ok(task.source && task.prompt && task.answers.length);
        assert.ok(connected.some(item => item.id === task.id), `${task.id}: active UI evidence bank includes the authored task`);
        assert.ok(task.answers.some(answer => answer.length > 2));
        const corpus = [...lesson.sentences.map(line => line.text ?? line.en ?? line.ar ?? ''), ...(lesson.dialogue ?? []).map(line => line.text ?? line.ar ?? ''), ...(lesson.checks ?? []).flatMap(check => [check.prompt, check.audio, check.explanation, ...(check.options ?? []), ...(check.answers ?? [])].filter(Boolean))];
        const taught = value => corpus.some(line => normalize(line).includes(normalize(value)));
        if (task.id.endsWith('-question-v1')) assert.ok(taught(task.answers[0]), `${task.id}: the built question is taught in its lesson`);
        else {
          assert.ok(taught(task.source), `${task.id}: answer source question appears in its lesson`);
          assert.ok(taught(task.answers[0]), `${task.id}: model answer appears in its lesson`);
        }
        assert.ok(!allTaskIds.has(task.id), `${task.id}: unique across all production banks`);
        allTaskIds.add(task.id);
        languageTasks.push(task);
        coreTaskCount++;
      }
      assert.equal(app.assessment.assessmentRevisionFor(language, lessonId), authored.PRE_A1_CORE_SENTENCE_EXPANSION_REVISION);
    }
    assert.ok(languageTasks.some(task => task.answers.length > 1), `${language}: accepts at least one authored equivalent answer variant`);
  }
  assert.equal(coreTaskCount, 78);

  // Turkish starts production only after lexical-only lessons; no dialogue is injected early.
  const TurkishVocabularyOnly = inventory.tr.filter(lesson => lesson.levelId === 0 && !lesson.dialogue?.length);
  assert.equal(TurkishVocabularyOnly.length, 16);
  assert.ok(TurkishVocabularyOnly.every(lesson => !authored.PRE_A1_QUESTION_PRODUCTION.tr[lesson.id]));
  assert.ok(Object.keys(authored.PRE_A1_QUESTION_PRODUCTION.tr).every(id => inventory.tr.find(lesson => lesson.id === id)?.dialogue?.length));

  const expansion = authored.PRE_A1_SENTENCE_EXPANSION;
  assert.equal(Object.keys(expansion).length, 8);
  let expansionCount = 0;
  for (const [lessonId, planned] of Object.entries(expansion)) {
    const lesson = inventory.en.find(item => item.id === lessonId);
    assert.ok(lesson && lesson.levelId === 0, `${lessonId}: expansion task belongs to English Pre-A1`);
    for (const task of planned) {
      assert.equal(task.skill, 'writing');
      assert.equal(task.options, undefined, `${task.id}: sentence building has no answer choices`);
      assert.ok(task.source && task.answers.length && task.explanation);
      assert.ok(task.answers.every(answer => app.isCorrect(task, answer)), `${task.id}: the app accepts its authored expansion`);
      assert.ok(banks.en(lessonId).some(item => item.id === task.id), `${task.id}: expansion is connected to the real lesson evidence flow`);
      expansionCount++;
    }
  }
  assert.equal(expansionCount, 8);

  const coreExpansion = authored.PRE_A1_CORE_SENTENCE_EXPANSION;
  const expectedExpansionLessons = { de: 9, fr: 9, es: 9, ar: 7, iq: 4 };
  let coreExpansionCount = 0;
  for (const language of ['de', 'fr', 'es', 'ar', 'iq']) {
    const entries = Object.entries(coreExpansion[language]).filter(([lessonId]) => language !== 'iq' || lessonId.startsWith('iq-prea1-'));
    assert.equal(entries.length, expectedExpansionLessons[language], `${language}: word-to-phrase-to-sentence expansion is authored for the active Pre-A1 checkpoints`);
    const lessons = coreLessons[language];
    for (const [lessonId, planned] of entries) {
      const lesson = lessons.find(item => item.id === lessonId);
      assert.ok(lesson && lesson.levelId === 0, `${language}/${lessonId}: expansion is attached to active Pre-A1`);
      assert.equal(planned.length % 2, 0, `${lessonId}: expansions are paired phrase/sentence stages`);
      const connected = language === 'ar' ? app.bank.arabicEvidenceFor(lesson)
        : language === 'iq' ? app.bank.iraqiEvidenceFor(lesson)
          : app.bank.scriptEvidenceFor(language)(lesson);
      for (let index = 0; index < planned.length; index += 2) {
        const phrase = planned[index], sentence = planned[index + 1];
        assert.ok(phrase.id.endsWith('-phrase-v1') && sentence.id.endsWith('-sentence-v1'));
        assert.ok(phrase.source && phrase.answers.length === 1 && phrase.answers[0].length > 0);
        assert.equal(sentence.source, phrase.answers[0]);
        assert.ok(sentence.answers.length === 1 && sentence.answers[0].length > phrase.answers[0].length);
        for (const task of [phrase, sentence]) {
          assert.equal(task.skill, 'writing');
          assert.equal(task.options, undefined);
          assert.ok(app.isCorrect(task, task.answers[0]), `${task.id}: app accepts the staged response`);
          assert.ok(connected.some(item => item.id === task.id), `${task.id}: staged task is in the live lesson evidence flow`);
          assert.ok(!allTaskIds.has(task.id), `${task.id}: unique across the banks`);
          allTaskIds.add(task.id);
          coreExpansionCount++;
        }
      }
      assert.equal(app.assessment.assessmentRevisionFor(language, lessonId), authored.PRE_A1_CORE_SENTENCE_EXPANSION_REVISION);
      assert.equal(app.revisions.practicalAssessmentRevision(language, lessonId), authored.PRE_A1_CORE_SENTENCE_EXPANSION_REVISION);
    }
  }
  assert.ok(coreExpansionCount >= 70, 'all five requested languages have multi-step expansion coverage');

  const russianReview = inventory.ru.find(lesson => lesson.id === 'ru-pre-28-conv-classroom');
  assert.ok(russianReview.dialogue.some(line => line.text.includes('Как тебя́ зову́т?')));
  assert.ok(russianReview.dialogue.some(line => line.text === 'Что мы чита́ем?'));
  assert.ok(russianReview.dialogue.some(line => line.text === 'Вы понима́ете?'));
  const turkishReview = inventory.tr.find(lesson => lesson.id === 'tr-prea1-10-first-conversation');
  assert.ok(turkishReview.dialogue.some(line => line.text.includes('Nasılsın?')));
  assert.ok(turkishReview.dialogue.some(line => line.text === 'Saat kaç?'));
  assert.ok(turkishReview.dialogue.some(line => line.text === 'Metro nerede?'));
  console.log(`Pre-A1 production PASS: ${taskCount} English/Russian/Turkish tasks and ${coreTaskCount} no-choice Q&A tasks; ${expansionCount} English expansion tasks plus ${coreExpansionCount} staged word-to-phrase-to-sentence tasks across German, French, Spanish, Gulf and Iraqi Arabic are connected to live evidence/storage; answer acceptance and revisions are verified.`);
})().catch(error => { console.error(error); process.exitCode = 1; });
