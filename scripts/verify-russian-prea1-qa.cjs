const assert = require('node:assert/strict');
const esbuild = require('esbuild');

(async () => {
  const built = await esbuild.build({ stdin: { contents: `
    export { RUSSIAN_PRE_A1_LESSONS, PRE_A1_CONTENT_REVISION } from './lib/languages/russianPreA1';
    export { RUSSIAN_PRE_A1_QA_PAIRS, RUSSIAN_PRE_A1_EXISTING_QA, RUSSIAN_PRE_A1_EXTRA_QA_PAIRS } from './lib/languages/russianPreA1QAPairs';
    export { RUSSIAN_PRE_A1_PRACTICAL_REVISION } from './lib/languages/russianPreA1Practical';
    export { RUSSIAN_PRE_A1_ROOM_REVISION, russianPreA1RoomRevisionFor } from './lib/languages/russianA1Practice';
  `, resolveDir: process.cwd() }, bundle: true, platform: 'node', format: 'cjs', write: false });
  const mod = { exports: {} };
  new Function('module', 'exports', built.outputFiles[0].text)(mod, mod.exports);
  const api = mod.exports;
  const lessons = api.RUSSIAN_PRE_A1_LESSONS;
  assert.equal(lessons.length, 31);
  assert.equal(Object.keys(api.RUSSIAN_PRE_A1_QA_PAIRS).length, 24);
  assert.equal(Object.keys(api.RUSSIAN_PRE_A1_EXISTING_QA).length, 6);
  assert.deepEqual(new Set([...Object.keys(api.RUSSIAN_PRE_A1_QA_PAIRS), ...Object.keys(api.RUSSIAN_PRE_A1_EXISTING_QA), ...Object.keys(api.RUSSIAN_PRE_A1_EXTRA_QA_PAIRS)]), new Set(lessons.map(lesson => lesson.id)));
  assert.equal(Object.keys(api.RUSSIAN_PRE_A1_EXTRA_QA_PAIRS).length, 5);
  assert.deepEqual(Object.keys(api.RUSSIAN_PRE_A1_EXTRA_QA_PAIRS), ['ru-pre-24-conv-greeting-intro', 'ru-pre-25-conv-family-home', 'ru-pre-26-conv-objects', 'ru-pre-27-conv-food-shopping', 'ru-pre-28-conv-classroom']);
  assert.equal(api.RUSSIAN_PRE_A1_PRACTICAL_REVISION, 'ru-pre-a1-practical-v10');
  assert.equal(api.PRE_A1_CONTENT_REVISION, 'ru-pre-a1-practical-v10');
  for (const lesson of lessons) {
    const added = api.RUSSIAN_PRE_A1_QA_PAIRS[lesson.id];
    const extra = api.RUSSIAN_PRE_A1_EXTRA_QA_PAIRS[lesson.id];
    const pair = added ? added.map(line => line[0]) : api.RUSSIAN_PRE_A1_EXISTING_QA[lesson.id] ?? api.RUSSIAN_PRE_A1_EXTRA_QA_PAIRS[lesson.id]?.map(line => line[0]);
    assert.ok(pair, `${lesson.id}: a main question/answer pair is authored`);
    if (added) {
      const pairRows = lesson.sentences.slice(extra ? -4 : -2, extra ? -2 : undefined);
      assert.deepEqual(pairRows.map(sentence => sentence.text), pair, `${lesson.id}: pair is in main sentences`);
      assert.ok(pairRows.every(sentence => sentence.fa && sentence.pronunciation && sentence.vocabulary.length === 0));
      assert.equal(lesson.checks.length, 4 + (extra ? 1 : 0), `${lesson.id}: an authored assessment checks each new pair`);
      const check = lesson.checks.find(item => item.promptFa.includes(pair[0]));
      assert.ok(check && check.choices[check.correctIndex] === pair[1], `${lesson.id}: correct answer is assessed`);
    } else {
      assert.ok(lesson.sentences.some((sentence, index) => sentence.text === pair[0] && lesson.sentences[index + 1]?.text === pair[1]), `${lesson.id}: existing pair remains adjacent in core sentences`);
    }
    const scenePair = lesson.dialogue.some((line, index) => line.text === pair[0] && lesson.dialogue[index + 1]?.text === pair[1]);
    assert.ok(scenePair, `${lesson.id}: scene matches the core pair`);
    if (extra) {
      assert.deepEqual(lesson.sentences.slice(-2).map(sentence => sentence.text), extra.map(line => line[0]), `${lesson.id}: second pair is appended to main sentences`);
      assert.ok(lesson.sentences.slice(-2).every(sentence => sentence.fa && sentence.pronunciation && sentence.vocabulary.length === 0));
      const extraCheck = lesson.checks.find(item => item.promptFa.includes(extra[0][0]));
      assert.ok(extraCheck && extraCheck.choices[extraCheck.correctIndex] === extra[1][0], `${lesson.id}: second pair is assessed`);
      assert.ok(lesson.dialogue.some((line, index) => line.text === extra[0][0] && lesson.dialogue[index + 1]?.text === extra[1][0]), `${lesson.id}: dialogue includes second pair`);
      assert.ok(lesson.situation.includes(extra[0][0]) && lesson.situation.includes(extra[1][0]));
    }
    assert.ok([4, 6, 8].includes(lesson.dialogue.length), `${lesson.id}: dialogue stays concise`);
    assert.ok(lesson.sentences.length <= 12, `${lesson.id}: lesson stays short`);
    if (added) assert.ok(lesson.situation.includes(pair[0]) && lesson.situation.includes(pair[1]), `${lesson.id}: learner guidance names the added pair`);
  }
  assert.equal(api.russianPreA1RoomRevisionFor('ru-pre-12-verbs'), 'ru-pre-a1-light-verbs-room-v2');
  assert.equal(api.russianPreA1RoomRevisionFor('ru-pre-01-hello'), 'ru-pre-a1-question-answer-room-v3');
  console.log('Russian Pre-A1 Q&A PASS: all 31 lessons have a core pair; conversation lessons have distinct added exchanges; sentences, scenes, guidance and checks align.');
})().catch(error => { console.error(error); process.exitCode = 1; });
