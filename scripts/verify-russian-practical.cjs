const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const esbuild = require('esbuild');

(async () => {
  const { outputFiles } = await esbuild.build({ stdin: { contents: `
    export * from './lib/languages/russianPreA1';
    export * from './lib/languages/russianPreA1Practical';
    export * from './lib/languages/russianPreA1QAPairs';
  `, resolveDir: process.cwd() }, bundle: true, platform: 'node', format: 'cjs', write: false });
  const module = { exports: {} };
  new Function('module', 'exports', outputFiles[0].text)(module, module.exports);
  const app = module.exports;
  const lessons = app.RUSSIAN_PRE_A1_LESSONS;
  const fold = text => text.toLowerCase().replace(/\u0301/g, '').replace(/ё/g, 'е');
  const tokens = text => fold(text).match(/[а-я]+/g) ?? [];
  const byId = id => lessons.find(lesson => lesson.id === id);
  const wordSet = id => new Set(byId(id).sentences.flatMap(sentence => sentence.vocabulary.map(entry => fold(entry.word))));
  const phraseOnly = new Set(['ru-pre-13-greeting-name-phrases', 'ru-pre-14-polite-phrases', 'ru-pre-17-sentences-be-have', 'ru-pre-18-sentences-verbs']);
  const questionWords = new Set(['что', 'кто', 'где', 'как', 'когда', 'почему', 'какой', 'сколько', 'зачем', 'куда', 'откуда', 'чей', 'который', 'почем', 'отчего', 'разве', 'неужели']);
  const dialogueWords = {
    'ru-pre-24-conv-greeting-intro': ['али', 'амир', 'иран', 'студент'],
    'ru-pre-25-conv-family-home': ['дом', 'папа', 'брат', 'мама', 'сестра', 'стол', 'класс'],
    'ru-pre-26-conv-objects': ['текст', 'карандаш', 'рюкзак', 'ключ', 'телефон', 'класс', 'стол'],
    'ru-pre-27-conv-food-shopping': ['хлеб', 'сыр', 'кофе', 'мед', 'суп', 'чай', 'сок'],
    'ru-pre-28-conv-classroom': ['учебник', 'карандаш', 'текст', 'урок', 'книга', 'ручка'],
  };
  assert.equal(lessons.length, 31);
  assert.equal(new Set(lessons.map(lesson => lesson.id)).size, 31);
  const qaIds = new Set(Object.keys(app.RUSSIAN_PRE_A1_QA_PAIRS));
  const existingPairIds = new Set(['ru-pre-01-hello','ru-pre-13-greeting-name-phrases','ru-pre-24-conv-greeting-intro','ru-pre-25-conv-family-home','ru-pre-26-conv-objects','ru-pre-27-conv-food-shopping']);
  assert.equal(qaIds.size, 24);
  assert.deepEqual(new Set([...qaIds, ...existingPairIds, ...Object.keys(app.RUSSIAN_PRE_A1_EXTRA_QA_PAIRS)]), new Set(lessons.map(lesson => lesson.id)), 'every one of the 31 lessons has a core question and answer');
  const stableIds = lessons.map(lesson => [lesson.id, lesson.sentences.slice(0, lesson.id === 'ru-pre-01-hello' ? 12 : 8).map(sentence => sentence.id)]);
  assert.equal(crypto.createHash('sha256').update(JSON.stringify(stableIds)).digest('hex'), 'b68033cbb75ac72d3a743a16123f707ae44c723eaf56693829905a053a6d5c52', 'original sentence IDs/order stay stable');
  assert.equal(Object.keys(app.RUSSIAN_PRE_A1_EXTRA_QA_PAIRS).length, 5);
  assert.equal(app.RUSSIAN_PRE_A1_PRACTICAL_REVISION, 'ru-pre-a1-practical-v10');
  assert.deepEqual(Object.keys(app.RUSSIAN_PRE_A1_PRACTICAL).sort(), lessons.map(lesson => lesson.id).sort());

  for (const lesson of lessons) {
    const qa = app.RUSSIAN_PRE_A1_QA_PAIRS[lesson.id];
    const extra = app.RUSSIAN_PRE_A1_EXTRA_QA_PAIRS[lesson.id];
    const addedPairs = Number(!!qa) + Number(!!extra);
    assert.equal(lesson.sentences.length, (lesson.id === 'ru-pre-01-hello' ? 12 : 8) + 2 * addedPairs, `${lesson.id}: sentence count`);
    assert.ok([4, 6, 8].includes(lesson.dialogue.length), `${lesson.id}: dialogue count`);
    assert.equal(lesson.checks.length, 3 + addedPairs, `${lesson.id}: check count`);
    if (qa) {
      const pair = lesson.sentences.slice(extra ? -4 : -2, extra ? -2 : undefined);
      assert.deepEqual(pair.map(sentence => sentence.text), qa.map(line => line[0]), `${lesson.id}: main question/answer pair`);
      assert.ok(pair.every(sentence => sentence.fa && sentence.pronunciation && sentence.vocabulary.length === 0));
      assert.ok(lesson.dialogue.some((line, index) => line.text === qa[0][0] && lesson.dialogue[index + 1]?.text === qa[1][0]), `${lesson.id}: dialogue matches main pair`);
      const check = lesson.checks.find(item => item.promptFa.includes(qa[0][0]));
      assert.ok(check && check.choices[check.correctIndex] === qa[1][0], `${lesson.id}: assessment matches main pair`);
    }
    if (extra) {
      const pair = lesson.sentences.slice(-2);
      assert.deepEqual(pair.map(sentence => sentence.text), extra.map(line => line[0]), `${lesson.id}: second Q&A pair`);
      assert.ok(pair.every(sentence => sentence.fa && sentence.pronunciation && sentence.vocabulary.length === 0));
      assert.ok(lesson.dialogue.some((line, index) => line.text === extra[0][0] && lesson.dialogue[index + 1]?.text === extra[1][0]));
      const check = lesson.checks.find(item => item.promptFa.includes(extra[0][0]));
      assert.ok(check && check.choices[check.correctIndex] === extra[1][0]);
    }
    assert.ok(lesson.title && lesson.situation && lesson.teachingFa);
    assert.ok(lesson.situation.startsWith('هدف: بتوانم'));
    assert.ok(lesson.teachingFa.includes('اختیاری'));
    for (const [index, sentence] of lesson.sentences.entries()) {
      assert.equal(sentence.id, `${lesson.id}-${String(index + 1).padStart(2, '0')}`);
      assert.ok(sentence.fa && sentence.pronunciation);
      for (const entry of sentence.vocabulary) {
        assert.ok(fold(sentence.text).includes(fold(entry.word)), `${sentence.id}: bank entry ${entry.word} must appear in its example`);
        if (lesson.id !== 'ru-pre-01-hello') assert.equal(tokens(entry.word).length, 1, `${sentence.id}: phrase fragments stay out of the word bank`);
      }
    }
    for (const check of lesson.checks) {
      assert.equal(check.choices.length, 4);
      assert.equal(new Set(check.choices).size, 4, `${lesson.id}: distinct choices`);
      assert.ok(check.choices[check.correctIndex] && check.explanationFa);
    }
    const strings = [lesson.title, lesson.situation, lesson.teachingFa, app.RUSSIAN_PRE_A1_SUBTITLES[lesson.id], ...lesson.sentences.flatMap(sentence => [sentence.fa, ...sentence.vocabulary.map(entry => entry.meaning)]), ...lesson.dialogue.map(line => line.fa), ...lesson.checks.flatMap(check => [check.promptFa, check.explanationFa, ...check.choices])];
    for (const value of strings) assert.ok(!/(?:مذکر|مؤنث|مونث|خنثی|مردانه|мужск)/iu.test(value), `${lesson.id}: gender is not a Pre-A1 organizing label`);
  }

  for (const id of phraseOnly) {
    const lesson = byId(id);
    assert.ok(lesson.sentences.every(sentence => sentence.vocabulary.length === 0), `${id}: phrase/sentence examples are not vocabulary items`);
    assert.ok([4, 6].includes(lesson.dialogue.length) && lesson.sentences.some(sentence => sentence.text.trim().length > 1), `${id}: preserve phrase examples and lesson shell`);
  }
  assert.deepEqual([...wordSet('ru-pre-02-i-you-this-that')].sort(), ['дом', 'или', 'здесь', 'класс', 'ключ', 'стол', 'стул', 'там', 'телефон'].sort());
  assert.ok(['сын', 'дочь', 'тетя', 'дядя', 'дедушка', 'бабушка', 'ребенок', 'родители'].every(word => wordSet('ru-pre-05-pronouns-family').has(word)), 'lesson 5: approved de-duplicated family bank');
  assert.ok(!['мама', 'папа', 'брат', 'сестра', 'семья'].some(word => wordSet('ru-pre-05-pronouns-family').has(word)), 'lesson 5: first-occurrence family words stay at lesson 3');
  assert.ok(![...wordSet('ru-pre-05-pronouns-family')].some(word => ['я', 'ты', 'он', 'она', 'мы', 'вы', 'они'].includes(word)));
  assert.ok(['чай', 'хлеб', 'текст', 'карандаш'].every(word => wordSet('ru-pre-04-food-study-daily').has(word)), 'lesson 4 retains the specified independent choices');
  assert.ok(['мама', 'папа', 'брат', 'сестра', 'семья', 'окно', 'дверь', 'кровать'].every(word => wordSet('ru-pre-03-family-home').has(word)), 'lesson 3: approved family + home bank');
  assert.ok(['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье'].every(word => wordSet('ru-pre-10-days-places').has(word)), 'complete weekday set');
  assert.ok(![...wordSet('ru-pre-12-verbs')].some(word => ['хочу', 'хочешь', 'люблю', 'работаю', 'читаю', 'знаю', 'могу', 'понимаю'].includes(word)));
  assert.ok(![...wordSet('ru-pre-15-combos-pronoun-demo'), ...wordSet('ru-pre-16-combos-adj-verb')].some(word => ['я', 'ты', 'он', 'мой', 'твой', 'наш', 'живу', 'читаю', 'знаю', 'хочу'].includes(word)));
  for (const id of ['ru-pre-19-questions-basic', 'ru-pre-30-question-words-2']) assert.ok([...wordSet(id)].every(word => questionWords.has(word)), `${id}: only standalone question words`);
  assert.ok(['иранцы', 'русские', 'возраст', 'год', 'имя', 'фамилия'].every(word => wordSet('ru-pre-21-daily-identity-family-age').has(word)), 'names/identity/age/nationality vocabulary retained');
  assert.ok(![...wordSet('ru-pre-22-daily-likes-needs-wants')].some(word => ['хочу', 'хочешь', 'люблю', 'нужен', 'есть'].includes(word)));
  assert.ok(['одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать', 'двадцать'].every(word => wordSet('ru-pre-29-numbers-teens').has(word)));
  assert.ok(!wordSet('ru-pre-31-more-descriptions').has('он'));
  for (const [id, allowlist] of Object.entries(dialogueWords)) {
    const bank = wordSet(id);
    assert.ok([...bank].length > 0, `${id}: retain useful independent words`);
    assert.ok([...bank].every(word => allowlist.includes(word)), `${id}: dialogue phrases do not pollute vocabulary bank`);
  }
  for (const id of ['ru-pre-24-conv-greeting-intro', 'ru-pre-25-conv-family-home', 'ru-pre-26-conv-objects', 'ru-pre-27-conv-food-shopping', 'ru-pre-28-conv-classroom']) {
    assert.ok([4, 6, 8].includes(byId(id).dialogue.length), `${id}: dialogue remains available as spoken phrase content`);
  }
  console.log('Russian Pre-A1 editorial audit PASS: 31 lessons and stable sentence IDs, topic-specific standalone banks, phrase-only lesson separation, complete weekdays, neutral Persian glosses, and valid checks.');
})().catch(error => { console.error(error); process.exitCode = 1; });
