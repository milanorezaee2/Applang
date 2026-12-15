const assert = require('node:assert/strict');
const fs = require('node:fs');
const { createHash } = require('node:crypto');
const esbuild = require('esbuild');
const { loadInventory, verifyScope } = require('./helpers/practical-inventory.cjs');
const { modules } = require('./helpers/practical-storage.cjs');
const baseline = require('./fixtures/russian-a1-before.json');
const plan = require('../docs/russian-a1-architecture/blueprint.json');
const digest = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const words = text => text.toLowerCase().replace(/\u0301/g, '').match(/[а-яё]+(?:-[а-яё]+)*/g) ?? [];
(async () => {
  const inventory = await loadInventory();
  verifyScope(inventory);
  for (const [language, lessons] of Object.entries(inventory)) {
    if (language === 'ar') { require('./helpers/approved-arabic-a1.cjs').verifyApprovedArabicA1(lessons); continue; }
    if (language === 'tr') {
      require('./helpers/approved-turkish-a1.cjs').verifyApprovedTurkishA1(lessons);
    } else if (language === 'es') {
      const spanish=require('./fixtures/spanish-a1-before.json');
      // Release 141: the raw levelId!==1 projection moved with the released Spanish Pre-A1 payload;
      // the approved-neutralization projection stayed byte-identical to the pinned baseline.
      // Same strip projection as the dedicated Spanish gate; any Spanish drift outside the approved
      // Pre-A1 neutralization still fails here.
      const strip=require('./helpers/approved-core-prea1-pairs.cjs').stripApprovedCorePreA1Pairs;
      assert.equal(digest(strip(lessons,'es').filter(l=>l.levelId!==1)),spanish.protected.es,'Spanish outside its separately approved A1 scope');
    } else if (language === 'fr') {
      const french=require('./fixtures/french-a1-before.json');
      // Same release-141 projection split as German/Spanish: strip the approved Pre-A1 Q&A rows,
      // then compare against the shared baseline, matching the dedicated French gate exactly.
      const strip=require('./helpers/approved-core-prea1-pairs.cjs').stripApprovedCorePreA1Pairs;
      assert.equal(digest(strip(lessons,'fr').filter(l=>l.levelId!==1)),french.protected.fr,'French outside its separately approved A1 scope');
    } else if (language === 'de') {
      const german=require('./fixtures/german-a1-before.json');
      // Release 141 (owner-approved, 15acf99): the raw levelId!==1 projection moved with the released
      // German Pre-A1 realignment, while the approved-neutralization projection stayed byte-identical to
      // the pinned baseline. Use the same strip projection the dedicated German gate uses, so any German
      // drift outside the approved Pre-A1 neutralization still fails here. Same guarantee as before release 141.
      const strip=require('./helpers/approved-core-prea1-pairs.cjs').stripApprovedCorePreA1Pairs;
      assert.equal(digest(strip(lessons,'de').filter(l=>l.levelId!==1)),german.protected.de,'German outside its separately approved A1 scope');
    } else if (language === 'en') {
      const english = require('./fixtures/english-a1-before.json');
      const ids = new Set(english.core.map(l=>l.id));
      assert.equal(digest(lessons.filter(l=>l.levelId !== 0 && !ids.has(l.id))), english.protectedOutsidePreA1.en, 'English outside its separately approved A1 and Pre-A1 scopes stays byte-identical');
    } else {
    assert.equal(digest(language === 'ru' ? require('./helpers/approved-russian-prea1.cjs').historicalPre(lessons).filter(l => l.levelId !== 1) : lessons), baseline.protected[language], `${language}: all non-target content byte-identical`);
    }
  }
  // Preserve the A1 wiring guard; strip the explicitly tested Pre-A1-only additions too.
  const screen = fs.readFileSync('components/RussianLesson.tsx', 'utf8');
  // The separately requested playback fix removes ONLY this early-microphone timer.
  // Restore it for this older layout/content hash; verify-long-narration executes the new behavior.
  assert.equal((screen.match(/Recognition starts only on playback completion\/error, never on an estimated duration\./g) || []).length, 1);
  assert.ok(!screen.includes('setTimeout(armMic,'));
  const beforeWiring = screen
  // Approved Pre-A1 word-track gating (2026-12-03): standalone-word lessons switch off the
  // grammar/gender/verb/bridge layers. Reverse exactly those insertions so this guard still
  // proves that every other byte of the screen, layout and stages is untouched.
    .replace("import { isRussianWordTrack } from '@/lib/languages/russianPreA1Practical';\n", "")
    .replace("  // Word-track Pre-A1 lessons teach standalone words only: grammar/gender/verb/bridge layers stay off.\n  const wordTrack = lesson.levelId === 0 && isRussianWordTrack(lesson.id);\n", "")
    .replace("  const bridgeRules = wordTrack ? [] : bridgeRulesForLesson(lesson.sentences, lesson.levelId === 0);", "  const bridgeRules = bridgeRulesForLesson(lesson.sentences, lesson.levelId === 0);")
    .replace("{lesson.levelId === 0 && !wordTrack ? <RussianPreA1VerbPacing", "{lesson.levelId === 0 ? <RussianPreA1VerbPacing")
    .replace("{!wordTrack ? <SentenceGenderLabel language=\"ru\" text={current.text} /> : null}", "<SentenceGenderLabel language=\"ru\" text={current.text} />")
    .replace("{lesson.levelId === 0 && !wordTrack ? (() => {", "{lesson.levelId === 0 ? (() => {")
    .replace("{!wordTrack ? <PersianBridgeCard sentence={current} masculineOnly={lesson.levelId === 0} /> : null}", "<PersianBridgeCard sentence={current} masculineOnly={lesson.levelId === 0} />")
    .replace("const bridgeRule = wordTrack ? null : bridgeFor(current, lesson.levelId === 0).rule;", "const bridgeRule = bridgeFor(current, lesson.levelId === 0).rule;")
    .replace("<GrammarStageHeader title={wordTrack ? 'تمرین واژه‌ها' : 'دستور در کاربرد'} description={showHint ? (wordTrack ? 'واژه‌ها را بشنوید و تکرار کنید.' : 'الگوی هر جمله را ببینید و مثالش را بشنوید.') : undefined} />", "<GrammarStageHeader title=\"دستور در کاربرد\" description={showHint ? 'الگوی هر جمله را ببینید و مثالش را بشنوید.' : undefined} />")
    .replace("{!wordTrack ? <LessonGenderCard language=\"ru\" lesson={lesson} speak={speak} /> : null}", "<LessonGenderCard language=\"ru\" lesson={lesson} speak={speak} />")
    .replace("{!wordTrack ? <GrammarLink fromLesson onPress={() => { void stopRussianSpeech(); router.push({ pathname: '/learn/ru/grammar', params: { lessonId: lesson.id } } as never); }} /> : null}", "<GrammarLink fromLesson onPress={() => { void stopRussianSpeech(); router.push({ pathname: '/learn/ru/grammar', params: { lessonId: lesson.id } } as never); }} />")
    .replace("import RussianPreA1Transfer, { RussianPreA1Everyday } from '@/components/RussianPreA1Transfer';\n", '')
    .replace("              {lesson.levelId === 0 ? <RussianPreA1Transfer key={lesson.id} lessonId={lesson.id} onSpeak={text => { cancelSpeakingAdvance(); speakForTarget(text, pace('normal'), null); }} /> : null}\n", '')
    .replace("          {lesson.levelId === 0 ? <RussianPreA1Everyday key={lesson.id} lessonId={lesson.id} onSpeak={text => { cancelSpeakingAdvance(); speakForTarget(text, pace('normal'), null); }} /> : null}\n", '')
    .replace("import RussianPreA1Scaffold, { RussianPreA1VerbPacing } from '@/components/RussianPreA1Scaffold';\n", '')
    .replace("          {lesson.levelId === 0 ? <RussianPreA1Scaffold key={lesson.id} lessonId={lesson.id} onSpeak={text => speak(text)} /> : null}\n", '')
    .replace("          {lesson.levelId === 0 ? <RussianPreA1VerbPacing lessonId={lesson.id} sentenceIndex={sentenceIndex} /> : null}\n", '')
    .replace('    // Recognition starts only on playback completion/error, never on an estimated duration.', '    if (targetKey) {\n      narratorFallbackRef.current = setTimeout(armMic, Math.min(7500, Math.max(2400, text.length * 130)));\n    }')
    .replace("import { russianLessonRoomPairs, russianA1Production, russianA1ProductionLabel, isRussianA1, RUSSIAN_A1_ROOM_REVISION, RUSSIAN_PRE_A1_ROOM_REVISION, russianPreA1RoomRevisionFor } from '@/lib/languages/russianA1Practice';", "import { lessonDialoguePairs } from '@/lib/lessonDialoguePairs';")
    // Approved grammar-stage honesty + واژهٔ labels (2026-12-06): revert exactly those insertions too.
    .replace("import { GrammarNoteCard, GrammarPatternCard, GrammarStageHeader, GrammarStageEmpty } from '@/components/GrammarUsage';", "import { GrammarNoteCard, GrammarPatternCard, GrammarStageHeader } from '@/components/GrammarUsage';")
    .replace("import { RUSSIAN_PRE_A1_EVERYDAY } from '@/lib/languages/russianPreA1Phase3';\n", "")
    .replace("  const unitFa = wordTrack ? 'واژه' : 'جمله';\n", "")
    .replace("  const everydayPanelLesson = lesson.levelId === 0 ? RUSSIAN_PRE_A1_EVERYDAY[lesson.id] : undefined;\n  const showGrammarFallback = wordTrack && grammarPatterns.length === 0 && !readingSkill && !everydayPanelLesson;\n", "")
    .replace("          <Text style={styles.counter}>{wordTrack ? 'واژهٔ' : 'جملهٔ'} {fa(sentenceIndex + 1)} از {fa(lesson.sentences.length)}</Text>", "          <Text style={styles.counter}>جملهٔ {fa(sentenceIndex + 1)} از {fa(lesson.sentences.length)}</Text>")
    .replace("<Pressable accessibilityRole=\"button\" accessibilityLabel={wordTrack ? 'شنیدن واژهٔ روسی' : 'شنیدن جملهٔ روسی'} style={styles.soundButton}", "<Pressable accessibilityRole=\"button\" accessibilityLabel=\"شنیدن جملهٔ روسی\" style={styles.soundButton}")
    .replace("          <Text style={styles.stageTitle}>{wordTrack ? 'شنیدن واژه‌ها' : 'شنیدن جمله‌ها'}</Text>", "          <Text style={styles.stageTitle}>شنیدن جمله‌ها</Text>")
    .replace("<Text style={styles.shadowText}>{wordTrack ? 'واژه‌ها' : 'جمله‌ها'} به‌ترتیب خودکار پخش می‌شوند؛ هر زمان خواستید «ادامه» را بزنید.</Text>", "<Text style={styles.shadowText}>جمله‌ها به‌ترتیب خودکار پخش می‌شوند؛ هر زمان خواستید «ادامه» را بزنید.</Text>")
    .replace("            <Text style={styles.speechTitle}>{wordTrack ? 'واژهٔ انتخاب‌شده' : 'جملهٔ انتخاب‌شده'}</Text>", "            <Text style={styles.speechTitle}>جملهٔ انتخاب‌شده</Text>")
    .replace("          <Text style={styles.chunkText}>بخش {fa(chunks.current)} از {fa(chunks.total)} · {wordTrack ? 'واژهٔ' : 'جملهٔ'} {fa(sentenceIndex + 1)} تا {fa(chunks.end)}</Text>", "          <Text style={styles.chunkText}>بخش {fa(chunks.current)} از {fa(chunks.total)} · جملهٔ {fa(sentenceIndex + 1)} تا {fa(chunks.end)}</Text>")
    .replace("accessibilityLabel={`${unitFa} ${fa(index + 1)}`} onPress={() => selectSentence(index, .68)}", "accessibilityLabel={`جمله ${fa(index + 1)}`} onPress={() => selectSentence(index, .68)}")
    .replace("accessibilityLabel={`${unitFa} ${fa(index + 1)}`} onPress={() => setSentenceIndex(index)}", "accessibilityLabel={`جمله ${fa(index + 1)}`} onPress={() => setSentenceIndex(index)}")
    .replace("          {stage === 1 && <Pressable accessibilityRole=\"button\" accessibilityLabel={wordTrack ? 'واژهٔ قبلی' : 'جملهٔ قبلی'} accessibilityState=", "          {stage === 1 && <Pressable accessibilityRole=\"button\" accessibilityLabel=\"جملهٔ قبلی\" accessibilityState=")
    .replace("<Pressable accessibilityRole=\"button\" accessibilityLabel={wordTrack ? 'پخش آهستهٔ واژه' : 'پخش آهستهٔ جمله'} style={styles.replayButton}", "<Pressable accessibilityRole=\"button\" accessibilityLabel=\"پخش آهستهٔ جمله\" style={styles.replayButton}")
    .replace("lesson.id === RUSSIAN_HELLO_LESSON_ID ? `${fa(lesson.sentences.length)} عبارت؛ بازگویی نمونه، نه نمرهٔ قطعی تلفظ یا مکالمه.` : wordTrack ? `${fa(lesson.sentences.length)} واژه؛ هر کدام را بلند بگو و امتیاز بگیر.` : `${fa(lesson.sentences.length)} جمله", "lesson.id === RUSSIAN_HELLO_LESSON_ID ? `${fa(lesson.sentences.length)} عبارت؛ بازگویی نمونه، نه نمرهٔ قطعی تلفظ یا مکالمه.` : `${fa(lesson.sentences.length)} جمله")
    .replace("            <Text style={styles.previousButtonText}>{wordTrack ? 'واژه قبلی' : 'جمله قبلی'}</Text>", "            <Text style={styles.previousButtonText}>جمله قبلی</Text>")
    .replace("            <Text style={styles.nextText}>{saving ? 'در حال ذخیره…' : stage === 1 && sentenceIndex < chunkLastIndex ? (wordTrack ? 'واژهٔ بعدی' : 'جملهٔ بعدی') : 'ادامه'}</Text>", "            <Text style={styles.nextText}>{saving ? 'در حال ذخیره…' : stage === 1 && sentenceIndex < chunkLastIndex ? 'جملهٔ بعدی' : 'ادامه'}</Text>")
    .replace("          {showGrammarFallback ? <GrammarStageEmpty kind=\"words\" onReview={() => { cancelSpeakingAdvance(); setStage(1); }} /> : null}\n", "")
    .replace('          explicit={russianA1Production(lesson)}\n          levelLabel={russianA1ProductionLabel(lesson)}\n', '')
    .replace('pairs={russianLessonRoomPairs(lesson)}', 'pairs={lessonDialoguePairs(lesson.sentences, lesson.dialogue)}')
    .replace("contentRevision={isRussianA1(lesson) ? RUSSIAN_A1_ROOM_REVISION : lesson.id.startsWith('ru-pre-') ? russianPreA1RoomRevisionFor(lesson.id) : undefined}", "contentRevision={lesson.id.startsWith('ru-pre-') ? PRE_A1_CONTENT_REVISION : undefined}");
  assert.equal(createHash('sha256').update(beforeWiring).digest('hex'), baseline.stageSourceHash, 'outside approved A1 wiring and Pre-A1 support insertions the screen, layout and stages stay identical');
  const built = await esbuild.build({ stdin: { contents: `
    export {RUSSIAN_A1_SKILLS as skills} from './lib/languages/russianA1Skills';
    export {russianRoomLines} from './lib/languages/russianPreA1';
    export {resolveConversationDialogue} from './lib/conversationRoomDialogues';
    export {russian as cards} from './lib/gender/russian';
    export {courseResumeLesson} from './lib/courseResume';
  `, resolveDir: process.cwd() }, bundle: true, platform: 'node', format: 'cjs', write: false });
  const module = { exports: {} }; new Function('module', 'exports', built.outputFiles[0].text)(module, module.exports);
  const content = module.exports;
  assert.equal(digest(Object.fromEntries(Object.entries(require('./helpers/approved-russian-prea1.cjs').historicalGender(content.cards)).filter(([id]) => !id.startsWith('ru-a1-')))), baseline.protectedGender);
  const a1 = inventory.ru.filter(l => l.levelId === 1);
  const verbIndex = require('../lib/languages/russianGrammar/verbs.generated.json');
  const outsideA1 = entries => Object.fromEntries(Object.entries(entries).filter(([id]) => !id.startsWith('ru-a1-')));
  assert.equal(digest({ verbs: verbIndex.verbs, byLesson: outsideA1(verbIndex.byLesson), references: outsideA1(verbIndex.references) }), baseline.protectedVerbIndex, 'global verb dictionary and all non-A1 references unchanged');
  for (const lesson of a1) for (const lemma of verbIndex.byLesson[lesson.id]) {
    const [id, form] = verbIndex.references[lesson.id][lemma];
    const line = id.startsWith('d:') ? lesson.dialogue[Number(id.slice(2))] : lesson.sentences.find(s => s.id === id);
    assert.ok(line && words(line.text).includes(words(form)[0]), `${lesson.id}: stale verb-workshop pointer`);
  }
  assert.deepEqual(a1.map(l => l.id), plan.lessons.map(l => l.id), 'all 29 in approved order');
  assert.deepEqual(new Set(a1.map(l => l.module)), new Set(plan.modules.map(m => m.titleFa)), 'same nine module slots, approved grouping');
  const taught = new Set(inventory.ru.filter(l => l.levelId === 0).flatMap(l => l.sentences.flatMap(s => words(s.text))));
  for (const lesson of a1) {
    for (const sentence of lesson.sentences) {
      assert.ok(sentence.pronunciation && sentence.pattern && sentence.vocabulary.length, sentence.id);
      assert.ok(!/авто́бус|работа́ет|во́сьми|стро́чная/u.test(sentence.text));
      words(sentence.text).forEach(word => taught.add(word));
    }
    assert.ok(lesson.teachingFa.includes('مرور') && lesson.teachingFa.includes('خودبررسی') && lesson.teachingFa.includes('اختیاری'));
    assert.deepEqual(content.russianRoomLines(lesson), lesson.dialogue);
    assert.deepEqual(content.resolveConversationDialogue(lesson.id, []), lesson.dialogue, 'room never shadows the revised dialogue');
    lesson.dialogue.forEach((line, index) => {
      assert.equal(line.role, index % 2 ? 'learner' : 'partner');
      assert.ok(line.pronunciation && line.fa);
      for (const word of words(line.text)) assert.ok(taught.has(word), `${lesson.id}: untaught dialogue form ${word}`);
    });
    const tasks = content.skills[lesson.id];
    assert.deepEqual(tasks.map(t => t.kind), ['listening', 'reading']);
    for (const task of tasks) {
      assert.equal(new Set(task.choices).size, 3);
      assert.ok(task.choices[task.correctIndex]);
      assert.ok(!lesson.sentences.some(s => s.text === task.passage), 'comprehension must recombine, not copy a single row');
      for (const word of words(task.passage)) assert.ok(taught.has(word), `${lesson.id}: untaught task form ${word}`);
    }
    const card = content.cards[lesson.id];
    assert.ok(card);
    const examples = card.kind === 'common' ? [card.shared] : [card.masculine, card.feminine, ...(card.neuter ? [card.neuter] : [])];
    for (const [text] of examples) assert.ok(lesson.sentences.some(s => s.text === text), `${lesson.id}: stale gender card`);
  }
  // Saved navigation/completion is ID-based: reordering may change the next unvisited
  // lesson, never the user's explicit current lesson or historical completions.
  const oldOrder = baseline.a1Structure.map(l => l.id);
  const completedLessonIds = oldOrder.slice(0, 10);
  const target = oldOrder[10];
  const progress = { currentLessonId: target, completedLessonIds, resumeUpdatedAt: '2026-11-25T12:00:00Z' };
  const before = JSON.stringify(progress);
  assert.equal(content.courseResumeLesson(a1, progress, {}).id, target);
  assert.equal(JSON.stringify(progress), before);
  const withoutCursor = { currentLessonId: 'retired', completedLessonIds };
  assert.equal(content.courseResumeLesson(a1, withoutCursor, {}).id, a1.find(l => !completedLessonIds.includes(l.id)).id);

  const app = await modules();
  globalThis.__practicalMemory = new Map();
  globalThis.window = { localStorage: { getItem: k => globalThis.__practicalMemory.get(k) ?? null, setItem: (k,v) => globalThis.__practicalMemory.set(k,v) } };
  let migrated = 0;
  for (const platform of ['web', 'android']) {
    globalThis.__practicalOS = platform;
    for (const lesson of a1) for (const revision of [undefined, app.previousRussianRevisionFor(lesson.id), app.assessment.LESSON_ASSESSMENT_REVISION]) {
      // The ladder dropped the vocabulary stage and bumped LESSON_STAGE_VERSION to 3 (lib/lessonStages.ts);
      // a v2/stage-8 save now correctly migrates to stage 7 (covered by verify-vocabulary-stage-removed.cjs).
      // This guard round-trips a CURRENT-version save, so take the version from freshRussianLessonSession().
      const state = { stage: 8, stageVersion: app.ru.freshRussianLessonSession().stageVersion, sentenceIndex: lesson.sentences.length - 1, revealed: true, answers: { 0: 1, 5: 3 }, showCheckAnswers: true, ...(revision ? { checksRevision: revision } : {}), updatedAt: '2026-11-25T12:00:00Z' };
      const raw = JSON.stringify({ schema: 1, sessions: { [lesson.id]: state } });
      globalThis.__practicalMemory.set(app.ru.RUSSIAN_STUDY_STORAGE_KEY, raw);
      const read = await app.ru.loadRussianLessonSessionWithPresence(lesson.id);
      assert.equal(read.hasSavedSession, true);
      assert.deepEqual(read.session.answers, {}, 'retire both authored and generated old meanings');
      assert.equal(read.session.showCheckAnswers, false);
      for (const field of ['stage', 'stageVersion', 'sentenceIndex', 'revealed', 'updatedAt']) assert.equal(read.session[field], state[field]);
      assert.equal(globalThis.__practicalMemory.get(app.ru.RUSSIAN_STUDY_STORAGE_KEY), raw, 'reads leave stored history untouched');
      const current = { ...read.session, answers: { 0: 1, 5: 0 }, showCheckAnswers: true };
      await app.ru.saveRussianLessonSession(lesson.id, current);
      const restored = await app.ru.loadRussianLessonSession(lesson.id);
      assert.deepEqual(restored.answers, current.answers);
      assert.equal(restored.showCheckAnswers, true);
      assert.equal(restored.checksRevision, app.assessment.RUSSIAN_A1_ASSESSMENT_REVISION);
      migrated++;
    }
    for (const lesson of inventory.ru.filter(l => l.levelId !== 1)) {
      const expectedRevision = lesson.id.startsWith('ru-pre-') ? 'pre-a1-question-production-v2'
        : lesson.id.startsWith('ru-a1-') ? app.assessment.RUSSIAN_A1_ASSESSMENT_REVISION : app.assessment.LESSON_ASSESSMENT_REVISION;
      assert.equal(app.assessment.assessmentRevisionFor('ru', lesson.id), expectedRevision);
    }
  }
  const historical = { speaking: { average: 91, scores: { [a1[0].sentences[0].id]: 91 }, at: '2026-11-25T12:00:00Z' }, assessment: { correct: 6, total: 6, at: '2026-11-25T12:00:00Z', contentRevision: app.assessment.LESSON_ASSESSMENT_REVISION } };
  const historyRaw = JSON.stringify({ [`ru:${a1[0].id}`]: historical, 'ru:ru-l3-past-simple': historical });
  globalThis.__practicalMemory.set('milo_lesson_outcomes_v1', historyRaw);
  const filtered = await app.outcomes.getLessonOutcome('ru', a1[0].id);
  assert.equal(filtered.speaking, undefined);
  assert.equal(filtered.assessment, undefined);
  assert.equal(globalThis.__practicalMemory.get('milo_lesson_outcomes_v1'), historyRaw, 'historical scores never deleted or rewritten on read');
  assert.equal((await app.outcomes.getLessonOutcome('ru', 'ru-l3-past-simple')).speaking.average, 91, 'unchanged A2 utterance scores survive');
  await app.outcomes.saveLessonOutcome('ru', a1[0].id, historical);
  assert.equal((await app.outcomes.getLessonOutcome('ru', a1[0].id)).speaking.average, 91, 'new A1 score round-trips with current content revision');
  console.log(`Russian A1 verified: 29 ordered lessons, 9 modules, 58 pre-taught comprehension tasks, synchronized rooms/cards, ${migrated} old-session migrations, historical scores retained, unchanged IDs/UI/schema/non-A1 content and ID-based resume.`);
})().catch(error => { console.error(error); process.exitCode = 1; });
