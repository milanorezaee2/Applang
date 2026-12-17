const assert = require('node:assert/strict');
const esbuild = require('esbuild');

(async () => {
  const built = await esbuild.build({
    stdin: { contents: "export * from './lib/questionAnswerEngine'; export * from './lib/questionAnswerCurriculum';", resolveDir: process.cwd() },
    bundle: true, platform: 'node', format: 'cjs', write: false,
  });
  const mod = { exports: {} };
  new Function('module', 'exports', built.outputFiles[0].text)(mod, mod.exports);
  const api = mod.exports;
  const languages = api.qaLanguages();
  assert.equal(languages.length, 8, 'all supported language packs stay available');
  for (const [level, count] of [['Pre-A1',12],['A1',15],['A2',15],['B1',15],['B2',15],['C1',15]]) {
    const topics = api.QA_CURRICULUM.filter(topic => topic.level === level);
    assert.equal(topics.length, count, `${level}: ordered curriculum count`);
    assert.deepEqual(topics.map(topic => topic.order), Array.from({length:count},(_,i)=>i+1));
    assert.ok(topics.every(topic=>topic.contentStatus===(level==='Pre-A1'?'authored':'planned')),`${level}: accurately reflects authored versus planned content`);
    const levelIndex=['Pre-A1','A1','A2','B1','B2','C1'].indexOf(level);
    const previousLevel=['Pre-A1','A1','A2','B1','B2','C1'][levelIndex-1];
    const previousTopics=previousLevel?api.QA_CURRICULUM.filter(topic=>topic.level===previousLevel):[];
    for (let index=0; index<topics.length; index++) {
      const prerequisite=index?[topics[index-1].id]:previousTopics.length?[previousTopics.at(-1).id]:[];
      assert.deepEqual(topics[index].prerequisites, prerequisite, `${level}/${index+1}: explicit linear and cross-level prerequisite`);
      const easyEnd=level==='Pre-A1'?5:Math.ceil(count/3),mediumEnd=level==='Pre-A1'?9:Math.ceil(count*2/3);
      assert.equal(topics[index].difficulty,index<easyEnd?'easy':index<mediumEnd?'medium':'hard',`${level}/${index+1}: difficulty increases within band`);
    }
  }
  const skills = ['questionComprehension', 'questionFormation', 'answerComprehension', 'answerFormation'];
  for (const pack of languages) {
    assert.equal(pack.pairs.length,12,`${pack.id}: complete Pre-A1 foundation sequence`);
    assert.equal(pack.activities.length,48,`${pack.id}: four connected learning activities per topic`);
    assert.equal(new Set(pack.pairs.map(pair=>pair.topicId)).size,12,`${pack.id}: no repeated or missing topic IDs`);
    const topicOrder=api.QA_CURRICULUM.filter(topic=>topic.level==='Pre-A1').map(topic=>topic.id);
    assert.deepEqual(pack.pairs.map(pair=>pair.topicId),topicOrder,`${pack.id}: authored order matches the agreed Pre-A1 map`);
    for(const pair of pack.pairs){
      assert.equal(pair.answer.questionId,pair.question.id,`${pair.lessonId}: answer explicitly links to its question`);
      assert.ok(pair.answer.examples.length&&pair.question.examples.length);
      assert.equal(pair.level,'Pre-A1');
      const activities=pack.activities.filter(item=>item.lessonId===pair.lessonId);
      assert.equal(activities.length,4,`${pair.lessonId}: paired question and answer practice`);
      assert.ok(activities.every(item=>item.questionId===pair.question.id&&item.answerId===pair.answer.id&&item.topicId===pair.topicId));
    }
    const ids=new Set(pack.activities.map(item=>item.id));
    assert.equal(ids.size,pack.activities.length,`${pack.id}: unique activity IDs`);
    for(const skill of skills){
      const activities=pack.activities.filter(item=>item.section===skill);
      assert.equal(activities.length,12,`${pack.id}/${skill}: full Pre-A1 sequence`);
      assert.ok(activities.every(item=>item.level==='Pre-A1'&&item.targetLanguage===pack.id&&item.promptFa&&item.explanationFa));
      for(const item of activities){
        if(item.kind==='choice'){
          assert.equal(item.options.length,3,`${item.id}: three choices`);
          assert.equal(new Set(item.options.map(api.normalizeQA)).size,3,`${item.id}: distinct choices`);
          assert.ok(item.options.some(option=>api.normalizeQA(option)===api.normalizeQA(item.answer)),`${item.id}: correct option is present`);
        }else{
          assert.ok(item.answer,`${item.id}: keyed answer exists`);
          assert.ok(api.evaluateQA(item,item.answer).correct,`${item.id}: authored answer is accepted`);
          for(const alternative of item.alternatives??[])assert.ok(api.evaluateQA(item,alternative).correct,`${item.id}: authored alternative is accepted`);
          for(const prefix of item.acceptedPrefixes??[])if(![item.answer,...(item.alternatives??[])].some(value=>api.normalizeQA(value)===api.normalizeQA(prefix)))assert.ok(!api.evaluateQA(item,prefix).correct,`${item.id}: a fragment is not mistaken for a complete answer`);
        }
      }
    }
    assert.equal(pack.conversation.length,48,`${pack.id}: each lesson has a two-direction conversation`);
    for(const pair of pack.pairs){
      const turns=pack.conversation.filter(turn=>turn.lessonId===pair.lessonId);
      assert.deepEqual(turns.map(turn=>turn.speaker),['learner','coach','coach','learner']);
      assert.ok(turns.every(turn=>turn.linkedQuestionId===pair.question.id&&turn.linkedAnswerId===pair.answer.id));
      assert.ok(api.evaluateQAConversation(turns[0],pair.question.examples[0]).correct,`${pair.lessonId}: learner can produce the question`);
      assert.ok(api.evaluateQAConversation(turns[3],pair.answer.examples[0]).correct,`${pair.lessonId}: learner can produce the answer`);
      assert.ok(!api.evaluateQAConversation(turns[0],'goodbye').correct&&!api.evaluateQAConversation(turns[3],'goodbye').correct,`${pair.lessonId}: unrelated dialogue output is rejected`);
    }
  }
  // Per-lesson academy: every course lesson of every language gets its own
  // dedicated Q&A built from that lesson's own content — never another
  // language's or another lesson's material.
  const lessonBuilt = await esbuild.build({
    stdin: { contents: "export * from './lib/lessonQa';", resolveDir: process.cwd() },
    bundle: true, platform: 'node', format: 'cjs', write: false,
    external: ['expo', 'expo-*', '@expo/*', 'react', 'react-dom', 'react-native', 'react-native-*', '@react-native-async-storage/async-storage'],
  });
  const lessonMod = { exports: {} };
  const dummy = new Proxy(function () {}, { get: () => dummy, apply: () => dummy, construct: () => dummy });
  const stubRequire = (id) => {
    if (id === 'react-native') return { Platform: { OS: 'node', select: (spec) => spec.default ?? spec.native ?? spec.web }, NativeModules: {}, Dimensions: { get: () => ({ width: 0, height: 0 }) } };
    if (id.includes('async-storage')) return { getItem: async () => null, setItem: async () => undefined, default: { getItem: async () => null, setItem: async () => undefined } };
    if (id === 'expo' || id.startsWith('expo-') || id.startsWith('@expo/') || id.startsWith('react')) return dummy;
    return require(id);
  };
  new Function('module', 'exports', 'require', '__DEV__', lessonBuilt.outputFiles[0].text)(lessonMod, lessonMod.exports, stubRequire, false);
  const qaApi = lessonMod.exports;
  assert.deepEqual([...qaApi.QA_LANGUAGES].sort(), ['ar','de','en','es','fr','iq','ru','tr'], 'all eight languages have a per-lesson academy');
  for (const language of qaApi.QA_LANGUAGES) {
    const lessons = await qaApi.lessonQaLessons(language);
    assert.ok(lessons.length >= 10, `${language}: a dedicated Q&A exists for every course lesson (${lessons.length} lessons)`);
    const lessonIds = new Set();
    for (const lesson of lessons) {
      assert.ok(!lessonIds.has(lesson.lessonId), `${language}: ${lesson.lessonId} listed once`);
      lessonIds.add(lesson.lessonId);
      assert.ok(lesson.items.length >= 2, `${language}/${lesson.lessonId}: at least two dedicated questions`);
      const ids = new Set();
      for (const item of lesson.items) {
        assert.ok(!ids.has(item.id), `${item.id}: unique item id`);
        ids.add(item.id);
        assert.ok(item.id.startsWith(`${language}:${lesson.lessonId}:`), `${item.id}: scoped to this language and this lesson only`);
        assert.ok(qaApi.QA_ITEM_KINDS.includes(item.kind), `${item.id}: classified question kind`);
        assert.ok(item.promptFa.trim() && item.explanationFa.trim(), `${item.id}: prompt and explanation exist`);
        assert.ok(item.choices.length >= 3, `${item.id}: three or more choices`);
        assert.equal(new Set(item.choices).size, item.choices.length, `${item.id}: distinct choices`);
        assert.ok(item.correctIndex >= 0 && item.correctIndex < item.choices.length, `${item.id}: keyed answer is one of the choices`);
      }
    }
    const grouped = qaApi.qaLevelsOf(lessons);
    assert.equal(grouped.reduce((sum, group) => sum + group.lessons.length, 0), lessons.length, `${language}: level grouping keeps every lesson`);
    assert.deepEqual(grouped.map(group => group.levelId), [...new Set(lessons.map(lesson => lesson.levelId))], `${language}: lessons stay in course level order`);
    // The shipped catalogue is prebuilt data (lib/lessonQaData/<lang>.ts); it must
    // never drift from the course content it was generated from.
    const fresh = await qaApi.rebuildLessonQaLessons(language);
    assert.deepEqual(
      JSON.parse(JSON.stringify(lessons)),
      JSON.parse(JSON.stringify(fresh)),
      `${language}: shipped Q&A catalogue matches a fresh rebuild (re-run scripts/generate-lesson-qa-data.cjs)`,
    );
  }
  const page=require('node:fs').readFileSync('app/question-answer.tsx','utf8');
  assert.ok(page.includes('lessonQaLessons')&&page.includes('qaLevelsOf')&&page.includes('startSession(lesson)'), 'the academy lists every lesson with its own dedicated session');
  assert.ok(page.includes('QA_AUTO_ADVANCE_MS')&&page.includes('setTimeout(goNext, QA_AUTO_ADVANCE_MS)'), 'a correct answer automatically advances to the next question');
  assert.ok(page.includes('کارنامه')&&page.includes('مرور اشتباه‌ها')&&page.includes('buildQaReport')&&page.includes('saveQaReport'), 'the session ends with a report card of every event and a missed-answers review');
  assert.ok(page.includes('qaAverageResponseMs')&&page.includes('playQAAudio'));
  assert.ok(page.includes('playAudio(item.audioText')&&page.includes('playAudio(choice)'), 'questions and answer options are all playable');
  assert.ok(['playResponsiveSpeech','playRussianSpeech','playTurkishSpeech','playStarterSpeech','playArabicSpeech','playIraqiSpeech'].every(name=>page.includes(name)), 'speech routes through the native audio service for all eight languages');
  assert.ok(page.includes('warmQAAudio')&&page.includes('stopQAAudio')&&!page.includes('Speech.speak('), 'the academy warms and cleans up shared speech instead of bypassing it');
  console.log('Question-answer curriculum PASS: six ordered CEFR maps; complete 12-topic Pre-A1 foundation; per-lesson dedicated Q&A (scoped to one language and one lesson) for all 8 languages; auto-advance and session report card wired.');
})().catch(error => { console.error(error); process.exitCode = 1; });
