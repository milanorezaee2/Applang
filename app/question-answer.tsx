import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, CheckCircle2, CircleHelp, MessageCircleQuestion, RotateCcw, Send, Sparkles, Volume2, Globe, LockKeyhole, Clock3 } from 'lucide-react-native';
import { Colors, Radius, Spacing, Typography } from '@/lib/theme';
import { narrationRate } from '@/lib/narration';
import { playResponsiveSpeech, stopResponsiveSpeech, warmSpeech } from '@/lib/responsiveSpeech';
import { playRussianSpeech, stopRussianSpeech, warmRussianSpeech } from '@/lib/russianSpeech';
import { playTurkishSpeech, stopTurkishSpeech, warmTurkishSpeech } from '@/lib/turkishSpeech';
import { playStarterSpeech, stopStarterSpeech, warmStarterSpeech } from '@/lib/starterSpeech';
import { playArabicSpeech, stopArabicSpeech, warmArabicSpeech } from '@/lib/arabic/speech';
import { playIraqiSpeech, stopIraqiSpeech, warmIraqiSpeech } from '@/lib/iraqi/speech';
import { LocalizedText as Text, LocalizedTextInput as TextInput } from '@/components/LocalizedText';
import { PageNavigation } from '@/components/PageNavigation';
import { RussianBottomNav } from '@/components/RussianBottomNav';
import { TurkishBottomNav } from '@/components/TurkishBottomNav';
import { evaluateQA, evaluateQAConversation, getQAPack, qaLanguages, type QAActivity, type QASection } from '@/lib/questionAnswerEngine';
import { loadQAProgress, qaAverageResponseMs, qaOverallPercent, qaSkillPercent, recordQA, type QAProgress } from '@/lib/questionAnswerProgress';
import { getQATopic, QA_DIFFICULTIES, QA_LEVELS, qaTopicsForLevel, type QADifficulty, type QALevel } from '@/lib/questionAnswerCurriculum';

const sections: Array<{id: QASection; title: string; detail: string}> = [
  {id:'questionComprehension',title:'درک سؤال',detail:'هدف سؤال را پیدا کن'},
  {id:'questionFormation',title:'سؤال‌سازی',detail:'سؤال را خودت بساز'},
  {id:'answerComprehension',title:'درک پاسخ',detail:'پاسخ مرتبط را انتخاب کن'},
  {id:'answerFormation',title:'پاسخ‌سازی',detail:'پاسخ طبیعی تولید کن'},
  {id:'conversation',title:'مکالمه دوطرفه',detail:'هر دو نقش را تمرین کن'},
];

function warmQAAudio(language: string, locale: string) {
  if (language === 'en') warmSpeech('en-US');
  else if (language === 'ru') warmRussianSpeech();
  else if (language === 'tr') warmTurkishSpeech();
  else if (language === 'ar') warmArabicSpeech();
  else if (language === 'iq') warmIraqiSpeech();
  else warmStarterSpeech(locale);
}

function stopQAAudio(language: string) {
  if (language === 'en') return stopResponsiveSpeech();
  if (language === 'ru') return stopRussianSpeech();
  if (language === 'tr') return stopTurkishSpeech();
  if (language === 'ar') return stopArabicSpeech();
  if (language === 'iq') return stopIraqiSpeech();
  return stopStarterSpeech();
}

function playQAAudio(language: string, locale: string, text: string, onError: () => void, onDone: () => void) {
  const rate = narrationRate(locale, 'listen');
  if (language === 'en') playResponsiveSpeech({text, locale:'en-US', rate, onError, onDone});
  else if (language === 'ru') void playRussianSpeech(text, rate, onError, onDone);
  else if (language === 'tr') void playTurkishSpeech(text, rate, onError, onDone);
  else if (language === 'ar') playArabicSpeech(text, {rate, onError, onDone});
  else if (language === 'iq') playIraqiSpeech(text, {rate, onError, onDone});
  else void playStarterSpeech(locale, text, rate, onError, undefined, onDone);
}

export default function QuestionAnswerCenter() {
  const router = useRouter();
  const params = useLocalSearchParams<{language?: string}>();
  const language = typeof params.language === 'string' ? params.language : 'en';
  const pack = useMemo(() => getQAPack(language), [language]);
  const languagePacks = useMemo(() => qaLanguages(), []);
  const [section, setSection] = useState<QASection>('questionComprehension');
  const [level, setLevel] = useState<QALevel>('Pre-A1');
  const [difficulty, setDifficulty] = useState<QADifficulty>('easy');
  const [topicId, setTopicId] = useState('recognize-question');
  const [progress, setProgress] = useState<QAProgress | null>(null);
  const [draft, setDraft] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{correct:boolean;text:string} | null>(null);
  const [hintUsed, setHintUsed] = useState(false);
  const [conversationIndex, setConversationIndex] = useState(0);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const responseStartedAt = useRef(Date.now());

  useEffect(() => { void loadQAProgress().then(setProgress); }, [language]);
  useEffect(() => {
    warmQAAudio(pack.id, pack.locale);
    return () => { void stopQAAudio(pack.id); };
  }, [pack.id, pack.locale]);
  useEffect(() => { setSection('questionComprehension'); setLevel('Pre-A1'); setDifficulty('easy'); setTopicId('recognize-question'); setConversationIndex(0); resetRound(); }, [language]);
  const topics = qaTopicsForLevel(level);
  const selectedTopic = getQATopic(topicId);
  const lessonId = `${pack.id}-qa-${topicId}`;
  const lessonComplete = (id:string) => { const items=pack.activities.filter(item=>item.lessonId===`${pack.id}-qa-${id}`);return items.length===4&&items.every(item=>progress?.answered[`${pack.id}:${item.id}`]===true); };
  const prerequisitesComplete = (item:{prerequisites:string[]}) => item.prerequisites.every(lessonComplete);
  const topicUnlocked = !!selectedTopic && selectedTopic.contentStatus==='authored' && prerequisitesComplete(selectedTopic);
  const activities = pack.activities.filter(item => item.lessonId === lessonId && item.section === section);
  const activity = activities[0];
  const conversationTurns = pack.conversation.filter(item => item.lessonId === lessonId);
  const turn = conversationTurns[conversationIndex % Math.max(conversationTurns.length,1)];
  const conversationCount = 1;
  const percent = progress ? (section === 'conversation' ? qaSkillPercent(progress, pack.id, 'conversation') : qaSkillPercent(progress, pack.id, section)) : 0;
  const answerUnlocked = topicUnlocked && !!progress && ['questionComprehension','questionFormation'].every(skill => {
    const item = pack.activities.find(candidate => candidate.lessonId === lessonId && candidate.section === skill);
    return !!item && progress.answered[`${pack.id}:${item.id}`] === true;
  });
  const conversationUnlocked = answerUnlocked && !!progress && ['answerComprehension','answerFormation'].every(skill => {
    const item = pack.activities.find(candidate => candidate.lessonId === lessonId && candidate.section === skill);
    return !!item && progress.answered[`${pack.id}:${item.id}`] === true;
  });
  const rtl = pack.id === 'ar' || pack.id === 'iq';
  const questionPercent = progress ? Math.round((qaSkillPercent(progress,pack.id,'questionComprehension')+qaSkillPercent(progress,pack.id,'questionFormation'))/2) : 0;
  const answerPercent = progress ? Math.round((qaSkillPercent(progress,pack.id,'answerComprehension')+qaSkillPercent(progress,pack.id,'answerFormation'))/2) : 0;
  const missedActivity = progress ? pack.activities.find(item => item.lessonId===lessonId && item.section!=='conversation' && progress.answered[`${pack.id}:${item.id}`]===false) : undefined;

  function resetRound() { void stopQAAudio(pack.id); setSpeakingText(null); setSpeechError(null); responseStartedAt.current=Date.now(); setDraft(''); setSelected(null); setFeedback(null); setHintUsed(false); }
  const advance = () => { resetRound(); if (section === 'conversation') setConversationIndex(value => (value + 1) % Math.max(conversationTurns.length,1)); };
  const submit = async () => {
    if (feedback || !progress) return;
    if (section === 'conversation') {
      if (!turn || turn.speaker !== 'learner' || !draft.trim()) return;
      const result = evaluateQAConversation(turn, draft);
      await recordQA(pack.id, 'conversation', turn.id, result.correct, true, hintUsed,Date.now()-responseStartedAt.current); setFeedback({correct:result.correct, text:result.feedbackFa}); setProgress(await loadQAProgress()); return;
    }
    if (!activity) return;
    const value = activity.kind === 'choice' ? selected ?? '' : draft;
    if (!value.trim()) return;
    const result = evaluateQA(activity, value);
    await recordQA(pack.id, activity.section as Exclude<QASection,'conversation'>, activity.id, result.correct, activity.kind === 'free' || activity.kind === 'order', hintUsed,Date.now()-responseStartedAt.current);
    setFeedback({correct: result.correct, text: result.feedbackFa}); setProgress(await loadQAProgress());
  };
  const playAudio = (text?: string) => {
    if (!text?.trim()) return;
    setSpeechError(null);
    setSpeakingText(text);
    playQAAudio(pack.id, pack.locale, text, () => {
      setSpeakingText(null);
      setSpeechError('صدای این زبان در دسترس نیست؛ تنظیمات گفتار دستگاه را بررسی کنید.');
    }, () => setSpeakingText(null));
  };

  const home = language === 'en' ? '/lang' : `/learn/${pack.id}`;
  const activeSection = sections.find(item => item.id === section);
  const levelSummary = level === 'Pre-A1' ? 'آغاز مطمئن' : level === 'A1' ? 'گفت‌وگوی روزمره' : 'پاسخ‌های گسترده‌تر';

  return <View style={styles.root}>
    <View style={styles.topBar}>
      <PageNavigation tone="light" backFallback={home} />
      <View style={styles.topTitleWrap}>
        <Text style={styles.topKicker}>MILO · LEARNING STUDIO</Text>
        <Text style={styles.topTitle}>آکادمی پرسش‌وپاسخ</Text>
      </View>
      <View style={styles.topMark}><CircleHelp size={19} color={Colors.onColor} /></View>
    </View>
    <ScrollView style={styles.scroll} contentContainerStyle={styles.page} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
      <LinearGradient colors={[C.primaryDeep, Colors.primary[600], C.primary]} start={{x:1,y:0}} end={{x:0,y:1}} style={styles.hero}>
        <View style={styles.heroTopline}><View style={styles.independentBadge}><LockKeyhole size={12} color={Colors.primary[100]}/><Text style={styles.independentBadgeText}>مسیر مستقل</Text></View><Text style={styles.heroEyebrow}>ASK WITH PURPOSE · ANSWER WITH CONFIDENCE</Text></View>
        <Text style={styles.heroTitle}>یاد بگیر سؤال بسازی،{ '\n' }و پاسخ درست را پیدا کنی.</Text>
        <Text style={styles.heroDescription}>تمرین مرحله‌به‌مرحلهٔ درک، ساختن و گفت‌وگوی واقعی؛ پیشرفت این آکادمی جدا از درس‌های اصلی ذخیره می‌شود.</Text>
        <View style={styles.heroBottom}><View style={styles.heroLanguage}><Globe size={15} color={Colors.primary[100]}/><Text style={styles.heroLanguageText}>{pack.nativeName}</Text></View><Text style={styles.heroLevel}>{level} · {levelSummary}</Text></View>
        <View pointerEvents="none" style={styles.heroOrb} />
      </LinearGradient>

      <View style={styles.statsRow}>
        <View style={styles.statCard}><Text style={styles.statValue}>{progress ? qaOverallPercent(progress, pack.id) : 0}٪</Text><Text style={styles.statLabel}>تسلط کلی</Text><View style={styles.miniTrack}><View style={[styles.miniFill,{width:`${progress ? qaOverallPercent(progress,pack.id) : 0}%`}]} /></View></View>
        <View style={styles.statCard}><Text style={styles.statValue}>{questionPercent}٪</Text><Text style={styles.statLabel}>مهارت پرسیدن · Q</Text><View style={styles.miniTrack}><View style={[styles.miniFill,styles.miniFillCoral,{width:`${questionPercent}%`}]} /></View></View>
        <View style={styles.statCard}><Text style={styles.statValue}>{answerPercent}٪</Text><Text style={styles.statLabel}>مهارت پاسخ · A</Text><View style={styles.miniTrack}><View style={[styles.miniFill,styles.miniFillGold,{width:`${answerPercent}%`}]} /></View></View>
      </View>
      <View style={styles.responseStat}><View style={styles.responseIcon}><Clock3 size={14} color={C.primary}/></View><Text style={styles.responseText}>میانگین زمان پاسخ</Text><Text style={styles.responseValue}>{progress ? `${(qaAverageResponseMs(progress,pack.id)/1000).toFixed(1)} ثانیه` : '—'}</Text></View>

      <View style={styles.sectionHeading}><View><Text style={styles.sectionEyebrow}>YOUR PRACTICE LANGUAGE</Text><Text style={styles.sectionTitle}>زبان آکادمی</Text></View><View style={styles.headingIcon}><Globe size={17} color={C.primary}/></View></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.languageChoices}>
        {languagePacks.map(item => <Pressable key={item.id} accessibilityRole="button" accessibilityLabel={`تمرین ${item.nameFa}`} accessibilityState={{selected:language===item.id}} onPress={() => router.replace({pathname:'/question-answer',params:{language:item.id}} as never)} style={[styles.languageChoice,language===item.id&&styles.languageChoiceActive]}><Text style={[styles.languageChoiceText,language===item.id&&styles.languageChoiceTextActive]}>{item.nativeName}</Text>{language===item.id?<View style={styles.activeDot}/>:null}</Pressable>)}
      </ScrollView>

      <View style={styles.sectionHeading}><View><Text style={styles.sectionEyebrow}>CEFR LEARNING PATH</Text><Text style={styles.sectionTitle}>سطح و نقشهٔ یادگیری</Text></View><View style={styles.headingIcon}><Sparkles size={17} color={C.primary}/></View></View>
      <View style={styles.levelGrid}>
        {QA_LEVELS.slice(0,3).map((item,index) => <Pressable key={item} accessibilityRole="button" accessibilityState={{selected:level===item}} onPress={() => {setLevel(item);const next=qaTopicsForLevel(item)[0];setTopicId(next.id);setDifficulty(next.difficulty);setSection('questionComprehension');setConversationIndex(0);resetRound();}} style={[styles.levelChoice,level===item&&styles.levelChoiceActive]}><View style={[styles.levelNumber,level===item&&styles.levelNumberActive]}><Text style={[styles.levelNumberText,level===item&&styles.levelNumberTextActive]}>0{index+1}</Text></View><View style={styles.levelCopy}><Text style={[styles.levelName,level===item&&styles.levelNameActive]}>{item}</Text><Text style={styles.levelDetail}>{item==='Pre-A1'?'پایه و شناسایی':item==='A1'?'پرسش‌های روزمره':'پاسخ و گسترش مکالمه'}</Text></View>{level===item?<View style={styles.levelCheck}><Text style={styles.levelCheckText}>✓</Text></View>:null}</Pressable>)}
      </View>

      <View style={styles.controlRow}><View><Text style={styles.sectionEyebrow}>TOPIC DIFFICULTY</Text><Text style={styles.sectionTitleSmall}>دشواری در {level}</Text></View><View style={styles.difficultyRow}>{QA_DIFFICULTIES.map(item=><Pressable key={item.id} accessibilityRole="button" accessibilityState={{selected:difficulty===item.id}} onPress={()=>{setDifficulty(item.id);const next=topics.find(topic=>topic.difficulty===item.id&&topic.contentStatus==='authored'&&prerequisitesComplete(topic))??topics.find(topic=>topic.difficulty===item.id);if(next){setTopicId(next.id);setSection('questionComprehension');resetRound();setConversationIndex(0);}}} style={[styles.difficultyChoice,difficulty===item.id&&styles.difficultyActive]}><Text style={[styles.difficultyText,difficulty===item.id&&styles.difficultyTextActive]}>{item.titleFa}</Text></Pressable>)}</View></View>

      <View style={styles.topicHead}><View><Text style={styles.sectionEyebrow}>CURRICULUM · {level}</Text><Text style={styles.sectionTitle}>موضوع‌های این مسیر</Text></View><View style={styles.topicCount}><Text style={styles.topicCountText}>{topics.filter(item=>item.difficulty===difficulty).length} درس</Text></View></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.topicRail}>
        {topics.filter(item=>item.difficulty===difficulty).map(item=>{const ready=item.contentStatus==='authored'&&prerequisitesComplete(item);const active=item.id===topicId;return <Pressable key={item.id} accessibilityRole="button" accessibilityState={{selected:active,disabled:!ready}} onPress={()=>{setTopicId(item.id);setSection('questionComprehension');setConversationIndex(0);resetRound();}} style={[styles.topicCard,active&&styles.topicCardActive,!ready&&styles.topicCardLocked]}><View style={styles.topicTop}><Text style={[styles.topicOrder,active&&styles.topicOrderActive]}>{String(item.order).padStart(2,'0')}</Text><View style={[styles.topicStatus,ready?styles.topicStatusReady:styles.topicStatusLocked]}>{ready?<Text style={styles.topicStatusReadyText}>آماده</Text>:<Text style={styles.topicStatusLockedText}>نقشه</Text>}</View></View><Text style={[styles.topicTitle,active&&styles.topicTitleActive]}>{item.titleFa}</Text>{active ? <Text style={styles.topicGoal}>{item.goalFa}</Text> : null}</Pressable>;})}
      </ScrollView>

      {selectedTopic?.contentStatus==='planned' ? <View style={styles.noticeCard}><View style={styles.noticeIcon}><LockKeyhole size={18} color={C.amber}/></View><Text style={styles.noticeTitle}>{selectedTopic.titleFa} · {level}</Text><Text style={styles.noticeCopy}>{selectedTopic.goalFa}{'\n'}این موضوع در نقشهٔ آموزشی ثبت شده، اما محتوای مستقل و طبیعی آن هنوز برای زبان {pack.nameFa} تألیف و ممیزی نشده؛ بنابراین تمرین ساختگی یا ترجمه‌ای نمایش داده نمی‌شود.</Text></View> : !topicUnlocked ? <View style={styles.noticeCard}><View style={styles.noticeIcon}><LockKeyhole size={18} color={C.amber}/></View><Text style={styles.noticeTitle}>پیش‌نیاز این درس</Text><Text style={styles.noticeCopy}>{selectedTopic?.prerequisites.map(id=>getQATopic(id)?.titleFa).join(' ← ')}{'\n'}ابتدا سؤال‌سازی و پاسخ‌سازی درس قبلی را با پاسخ درست کامل کن؛ سپس این درس باز می‌شود.</Text></View> : <>
        <View style={styles.pathSwitcher}>
          <Pressable accessibilityRole="button" accessibilityState={{selected:section.startsWith('question'),disabled:false}} onPress={()=>{if(!section.startsWith('question')){setSection('questionComprehension');resetRound();}}} style={[styles.pathChoice,section.startsWith('question')&&styles.pathChoiceQuestion]}>
            <Text style={[styles.pathCode,section.startsWith('question')&&styles.pathCodeActive]}>Q</Text><Text style={[styles.pathName,section.startsWith('question')&&styles.pathNameActive]}>مسیر پرسیدن</Text>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityState={{selected:section.startsWith('answer'),disabled:!answerUnlocked}} onPress={()=>{if(answerUnlocked&&!section.startsWith('answer')){setSection('answerComprehension');resetRound();}}} style={[styles.pathChoice,section.startsWith('answer')&&styles.pathChoiceAnswer,!answerUnlocked&&styles.pathChoiceLocked]}>
            <Text style={[styles.pathCode,section.startsWith('answer')&&styles.pathCodeAnswer]}>A</Text><Text style={[styles.pathName,section.startsWith('answer')&&styles.pathNameActive]}>مسیر پاسخ‌دادن</Text>{!answerUnlocked?<LockKeyhole size={13} color={C.muted}/>:null}
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityState={{selected:section==='conversation',disabled:!conversationUnlocked}} onPress={()=>{if(conversationUnlocked){setSection('conversation');setConversationIndex(0);resetRound();}}} style={[styles.pathChoice,section==='conversation'&&styles.pathChoiceTalk,!conversationUnlocked&&styles.pathChoiceLocked]}>
            <MessageCircleQuestion size={14} color={section==='conversation'?C.primary:C.muted}/><Text style={[styles.pathName,section==='conversation'&&styles.pathNameActive]}>مکالمه</Text>{!conversationUnlocked?<LockKeyhole size={13} color={C.muted}/>:null}
          </Pressable>
        </View>
        {section!=='conversation'?<View style={styles.skillSwitcher}>{(section.startsWith('question')?sections.slice(0,2):sections.slice(2,4)).map(item=>{const active=section===item.id;const locked=section.startsWith('answer')&&!answerUnlocked;return <Pressable key={item.id} accessibilityRole="button" accessibilityState={{selected:active,disabled:locked}} onPress={()=>{if(!locked&&!active){setSection(item.id);resetRound();}}} style={[styles.skillChoice,active&&styles.skillChoiceActive,active&&section.startsWith('answer')&&styles.skillChoiceAnswer,locked&&styles.skillChoiceLocked]}><Text style={[styles.skillTitle,active&&styles.skillTitleActive]}>{item.title}</Text><Text style={styles.skillDetail}>{item.detail}</Text></Pressable>;})}</View>:null}
        {missedActivity?<Pressable accessibilityRole="button" style={styles.reviewButton} onPress={()=>{setSection(missedActivity.section as QASection);resetRound();}}><RotateCcw size={15} color={C.amber}/><Text style={styles.reviewText}>مرور جبرانی همین موضوع: {selectedTopic?.titleFa}</Text></Pressable>:null}
      </>}

      {topicUnlocked && (section === 'conversation' ? (
        <View style={styles.exerciseCard}>
          <View style={styles.exerciseHeader}>
            <View style={styles.exerciseIcon}><MessageCircleQuestion size={17} color={C.primary}/></View>
            <View style={styles.exerciseHeaderCopy}><Text style={styles.exerciseEyebrow}>مکالمه · {activeSection?.title}</Text><Text style={styles.exerciseTitle}>گفت‌وگوی دوطرفه</Text></View>
            <Text style={styles.exercisePercent}>{percent}٪</Text>
          </View>
          <View style={styles.exerciseMeta}><Text style={styles.progressText}>نوبت {turn?.turnNumber ?? 1} از {turn?.turnsPerScenario ?? 6} · تسلط {percent}٪</Text></View>
          <View style={styles.promptPanel}>
            <Text style={styles.promptCaption}>موقعیت مکالمه</Text>
            <Text style={styles.scenarioTitle}>{turn?.scenarioTitleFa}</Text>
            {turn?.speaker === 'coach' ? (
              <View style={styles.coachBubble}>
                <Text style={rtl ? styles.targetRtl : styles.target}>{turn.text}</Text>
                <View style={styles.audioRow}><Pressable accessibilityRole="button" accessibilityLabel="شنیدن جملهٔ مکالمه" style={styles.audioButton} onPress={() => playAudio(turn.text)}><Volume2 size={14} color={C.primary}/><Text style={styles.audioLabel}>{speakingText === turn.text ? 'در حال پخش' : 'شنیدن جمله'}</Text></Pressable></View>
                <Text style={styles.fa}>{turn.fa}</Text>
                <Pressable style={styles.primary} onPress={advance}><Text style={styles.primaryText}>ادامه</Text><ArrowLeft size={14} color={Colors.onColor}/></Pressable>
              </View>
            ) : (
              <View style={{gap:7}}>
                <Text style={styles.prompt}>{turn?.fa}</Text>
                <View style={styles.inputRow}><TextInput value={draft} onChangeText={setDraft} placeholder="پاسخ را به زبان مقصد بنویسید" placeholderTextColor={C.muted} style={[styles.input,rtl&&styles.inputRtl]} autoCapitalize="none"/><Pressable accessibilityRole="button" accessibilityLabel="شنیدن پاسخ نوشته‌شده" disabled={!draft.trim()} style={[styles.optionAudio,speakingText===draft&&styles.optionAudioActive,!draft.trim()&&styles.disabled]} onPress={()=>playAudio(draft)}><Volume2 size={15} color={speakingText===draft?Colors.onColor:C.primary}/></Pressable></View>
                {speechError ? <Text style={styles.audioError}>{speechError}</Text> : null}
                <Pressable style={[styles.primary,!draft.trim()&&styles.disabled]} disabled={!draft.trim()||!!feedback} onPress={()=>void submit()}><Send size={14} color={Colors.onColor}/><Text style={styles.primaryText}>بررسی پاسخ</Text></Pressable>
                {feedback&&<Feedback correct={feedback.correct} text={feedback.text} onNext={advance}/>}
              </View>
            )}
          </View>
        </View>
      ) : (
        <View style={styles.exerciseCard}>
          <View style={styles.exerciseHeader}>
            <View style={[styles.exerciseIcon,styles.exerciseIconWarm]}><Sparkles size={16} color={C.accent}/></View>
            <View style={styles.exerciseHeaderCopy}><Text style={styles.exerciseEyebrow}>{selectedTopic?.titleFa} · {difficulty === 'easy' ? 'آسان' : difficulty === 'medium' ? 'متوسط' : 'سخت'}</Text><Text style={styles.exerciseTitle}>{activeSection?.title}</Text></View>
            <Text style={styles.exercisePercent}>{percent}٪</Text>
          </View>
          {activity ? <>
            <View style={styles.promptPanel}>
              <Text style={styles.promptCaption}>{activity.promptFa}</Text>
              {activity.prompt ? <Text style={rtl ? styles.targetRtl : styles.target}>{activity.prompt}</Text> : null}
              <View style={styles.audioRow}>
                {activity.prompt ? <Pressable accessibilityRole="button" accessibilityLabel="شنیدن سؤال به زبان مقصد" style={styles.audioButton} onPress={() => playAudio(activity.prompt)}><Volume2 size={14} color={C.primary}/><Text style={styles.audioLabel}>{speakingText === activity.prompt ? 'در حال پخش' : 'شنیدن سؤال'}</Text></Pressable> : null}
                {!activity.prompt && activity.audioText ? <Pressable accessibilityRole="button" accessibilityLabel="گوش‌دادن به سؤال و تشخیص آن" style={styles.audioButton} onPress={() => playAudio(activity.audioText)}><Volume2 size={14} color={C.primary}/><Text style={styles.audioLabel}>شنیدن سؤال</Text></Pressable> : null}
                {section === 'answerFormation' && activity.answer ? <Pressable accessibilityRole="button" accessibilityLabel="شنیدن نمونهٔ پاسخ" style={[styles.audioButton,styles.answerAudioButton]} onPress={() => playAudio(activity.answer)}><Volume2 size={14} color={C.accentDeep}/><Text style={[styles.audioLabel,styles.answerAudioLabel]}>نمونهٔ پاسخ</Text></Pressable> : null}
              </View>
            </View>
            {activity.options ? (
              <View style={styles.options}>
                {activity.options.map((option,index) => <View key={option} style={styles.optionRow}>
                  <Pressable accessibilityRole="button" accessibilityState={{selected:selected===option}} disabled={!!feedback} onPress={() => setSelected(option)} style={[styles.option,selected===option&&styles.optionSelected]}>
                    <View style={[styles.optionIndex,selected===option&&styles.optionIndexSelected]}><Text style={[styles.optionIndexText,selected===option&&styles.optionIndexTextSelected]}>{String.fromCharCode(65+index)}</Text></View>
                    <Text style={[rtl?styles.optionTextRtl:styles.optionText,selected===option&&styles.optionTextSelected]}>{option}</Text>
                    {selected===option ? <CheckCircle2 size={15} color={C.primary}/> : null}
                  </Pressable>
                  <Pressable accessibilityRole="button" accessibilityLabel={`شنیدن گزینهٔ پاسخ ${index+1}`} style={[styles.optionAudio,speakingText===option&&styles.optionAudioActive]} onPress={() => playAudio(option)}><Volume2 size={14} color={speakingText===option?Colors.onColor:C.primary}/></Pressable>
                </View>)}
              </View>
            ) : (
              <View style={styles.inputRow}>
                <TextInput value={draft} onChangeText={setDraft} placeholder={section.startsWith('question') ? 'سؤال را بنویسید یا مرتب کنید' : 'پاسخ را به زبان مقصد بنویسید'} placeholderTextColor={C.muted} style={[styles.input,rtl&&styles.inputRtl]} autoCapitalize="none"/>
                <Pressable accessibilityRole="button" accessibilityLabel={section.startsWith('question') ? 'شنیدن سؤال نوشته‌شده' : 'شنیدن پاسخ نوشته‌شده'} disabled={!draft.trim()} style={[styles.optionAudio,speakingText===draft&&styles.optionAudioActive,!draft.trim()&&styles.disabled]} onPress={() => playAudio(draft)}><Volume2 size={15} color={speakingText===draft?Colors.onColor:C.primary}/></Pressable>
              </View>
            )}
            {speechError ? <Text style={styles.audioError}>{speechError}</Text> : null}
            <View style={styles.actions}>
              {!hintUsed && activity.hint ? <Pressable style={styles.hint} onPress={() => setHintUsed(true)}><Text style={styles.hintText}>راهنما</Text></Pressable> : null}
              <Pressable style={[styles.primary,((activity.options?!selected:!draft.trim())||!!feedback)&&styles.disabled]} disabled={(activity.options?!selected:!draft.trim())||!!feedback} onPress={() => void submit()}><CheckCircle2 size={14} color={Colors.onColor}/><Text style={styles.primaryText}>بررسی پاسخ</Text></Pressable>
            </View>
            {hintUsed&&!feedback ? <Text style={styles.hintCopy}>{activity.hint}</Text> : null}
            {feedback&&<Feedback correct={feedback.correct} text={feedback.text} onNext={advance}/>}
          </> : null}
        </View>
      ))}
      {topicUnlocked?<Pressable style={styles.reset} onPress={()=>{setConversationIndex(0);resetRound();}}><RotateCcw size={15} color={C.primary}/><Text style={styles.resetText}>از اول همین بخش</Text></Pressable>:null}
      <View style={styles.footerNote}><LockKeyhole size={14} color={C.muted}/><Text style={styles.footerNoteText}>پیشرفت آکادمی مستقل از درس‌های اصلی ذخیره می‌شود.</Text></View>
    </ScrollView>
    {pack.id==='ru'?<RussianBottomNav/>:pack.id==='tr'?<TurkishBottomNav/>:null}
  </View>;
}
function Feedback({correct,text,onNext}:{correct:boolean;text:string;onNext:()=>void}) { return <View style={[styles.feedback, correct ? styles.feedbackOk : styles.feedbackNo]}><Text style={styles.feedbackText}>{correct ? 'آفرین، درست است.' : 'هنوز نیاز به تمرین دارد.'} {text}</Text><Pressable onPress={onNext}><Text style={styles.next}>تمرین بعدی ←</Text></Pressable></View>; }
const C={canvas:Colors.neutral[950],surface:Colors.neutral[850],ink:Colors.primary[900],text:Colors.neutral[100],muted:Colors.neutral[400],line:Colors.neutral[700],primary:Colors.primary[500],primaryDeep:Colors.primary[800],primarySoft:Colors.primary[100],accent:Colors.accent[500],accentDeep:Colors.accent[700],accentSoft:Colors.accent[50],success:Colors.success[600],successSoft:Colors.success[50],amber:Colors.warning[600],amberSoft:Colors.warning[50],gold:Colors.primary[400]};
const styles = StyleSheet.create({
  root:{flex:1,backgroundColor:C.canvas},
  topBar:{minHeight:66,paddingHorizontal:14,paddingVertical:8,flexDirection:'row-reverse',alignItems:'center',gap:9,backgroundColor:C.surface,borderBottomWidth:1,borderBottomColor:C.line},
  topTitleWrap:{flex:1,alignItems:'flex-end'},topKicker:{fontFamily:Typography.latinFontFamily,fontSize:7.5,fontWeight:'700',letterSpacing:1,color:C.muted},topTitle:{fontFamily:Typography.boldFontFamily,fontSize:16,color:C.ink,textAlign:'right',writingDirection:'rtl'},topMark:{width:34,height:34,borderRadius:Radius.md,backgroundColor:C.primary,alignItems:'center',justifyContent:'center'},
  scroll:{flex:1},page:{width:'100%',maxWidth:860,alignSelf:'center',paddingHorizontal:Spacing.md,paddingTop:Spacing.md,paddingBottom:Spacing.xl,gap:11},
  hero:{minHeight:0,borderRadius:Radius.lg,paddingHorizontal:16,paddingVertical:14,overflow:'hidden',gap:6,shadowColor:Colors.primary[800],shadowOpacity:.12,shadowRadius:12,shadowOffset:{width:0,height:5},elevation:3},heroTopline:{flexDirection:'row-reverse',justifyContent:'space-between',alignItems:'center',gap:8},independentBadge:{flexDirection:'row-reverse',alignItems:'center',gap:5,paddingHorizontal:8,paddingVertical:4,borderRadius:Radius.full,backgroundColor:'rgba(255,255,255,0.14)'},independentBadgeText:{fontFamily:Typography.fontFamily,fontSize:10,color:Colors.primary[100],writingDirection:'rtl'},heroEyebrow:{fontFamily:Typography.latinFontFamily,fontSize:7,letterSpacing:.8,color:Colors.primary[100]},heroTitle:{fontFamily:Typography.boldFontFamily,fontSize:21,lineHeight:30,color:Colors.onColor,textAlign:'right',writingDirection:'rtl'},heroDescription:{maxWidth:640,fontFamily:Typography.fontFamily,fontSize:11.5,lineHeight:19,color:Colors.primary[100],textAlign:'right',writingDirection:'rtl'},heroBottom:{marginTop:2,paddingTop:7,borderTopWidth:1,borderTopColor:'rgba(255,255,255,0.18)',flexDirection:'row-reverse',justifyContent:'space-between',alignItems:'center',gap:8},heroLanguage:{flexDirection:'row-reverse',alignItems:'center',gap:5},heroLanguageText:{fontFamily:Typography.fontFamily,fontSize:10,color:Colors.onColor,writingDirection:'rtl'},heroLevel:{fontFamily:Typography.latinFontFamily,fontSize:9,color:Colors.primary[100]},heroOrb:{position:'absolute',width:140,height:140,borderRadius:70,borderWidth:1,borderColor:'rgba(255,255,255,0.08)',top:-92,left:-56},
  statsRow:{flexDirection:'row-reverse',gap:7},statCard:{flex:1,minWidth:0,backgroundColor:C.surface,borderRadius:Radius.md,paddingHorizontal:9,paddingVertical:8,borderWidth:1,borderColor:C.line},statValue:{fontFamily:Typography.latinFontFamily,fontSize:17,fontWeight:'700',color:C.primary,textAlign:'right'},statLabel:{fontFamily:Typography.fontFamily,fontSize:9,color:C.muted,textAlign:'right',writingDirection:'rtl',marginTop:1},miniTrack:{height:3,backgroundColor:C.line,borderRadius:4,overflow:'hidden',marginTop:6},miniFill:{height:'100%',borderRadius:4,backgroundColor:C.primary},miniFillCoral:{backgroundColor:C.accent},miniFillGold:{backgroundColor:C.gold},responseStat:{minHeight:29,flexDirection:'row-reverse',alignItems:'center',gap:6,paddingHorizontal:9,borderRadius:Radius.sm,backgroundColor:C.primarySoft},responseIcon:{width:20,height:20,borderRadius:7,backgroundColor:C.surface,alignItems:'center',justifyContent:'center'},responseText:{flex:1,fontFamily:Typography.fontFamily,fontSize:10,color:C.muted,textAlign:'right',writingDirection:'rtl'},responseValue:{fontFamily:Typography.fontFamily,fontSize:10.5,fontWeight:'700',color:C.primary,textAlign:'right',writingDirection:'rtl'},
  sectionHeading:{flexDirection:'row-reverse',alignItems:'center',justifyContent:'space-between',marginTop:1},sectionEyebrow:{fontFamily:Typography.latinFontFamily,fontSize:7.5,fontWeight:'700',letterSpacing:.7,color:C.muted,textAlign:'right'},sectionTitle:{fontFamily:Typography.boldFontFamily,fontSize:15,color:C.ink,textAlign:'right',writingDirection:'rtl',marginTop:0},sectionTitleSmall:{fontFamily:Typography.boldFontFamily,fontSize:13,color:C.ink,textAlign:'right',writingDirection:'rtl'},headingIcon:{width:28,height:28,borderRadius:Radius.sm,backgroundColor:C.primarySoft,alignItems:'center',justifyContent:'center'},languageChoices:{flexDirection:'row-reverse',gap:5,paddingVertical:1},languageChoice:{position:'relative',minHeight:33,paddingHorizontal:10,borderRadius:Radius.sm,borderWidth:1,borderColor:C.line,backgroundColor:C.surface,alignItems:'center',justifyContent:'center'},languageChoiceActive:{borderColor:C.primary,backgroundColor:C.primarySoft},languageChoiceText:{fontFamily:Typography.fontFamily,fontSize:11,color:C.text,writingDirection:'rtl'},languageChoiceTextActive:{color:C.primary,fontWeight:'700'},activeDot:{position:'absolute',top:4,right:4,width:4,height:4,borderRadius:2,backgroundColor:C.primary},
  levelGrid:{flexDirection:'row-reverse',gap:6},levelChoice:{flex:1,minWidth:0,minHeight:56,flexDirection:'row-reverse',alignItems:'center',gap:6,paddingHorizontal:7,paddingVertical:7,borderRadius:Radius.md,borderWidth:1,borderColor:C.line,backgroundColor:C.surface},levelChoiceActive:{borderColor:Colors.primary[300],backgroundColor:C.primarySoft},levelNumber:{width:25,height:25,borderRadius:8,backgroundColor:C.canvas,alignItems:'center',justifyContent:'center'},levelNumberActive:{backgroundColor:C.primary},levelNumberText:{fontFamily:Typography.latinFontFamily,fontSize:8,fontWeight:'700',color:C.muted},levelNumberTextActive:{color:Colors.onColor},levelCopy:{flex:1,minWidth:0,alignItems:'flex-end'},levelName:{fontFamily:Typography.latinFontFamily,fontSize:10,fontWeight:'700',color:C.ink},levelNameActive:{color:C.primary},levelDetail:{fontFamily:Typography.fontFamily,fontSize:8,color:C.muted,textAlign:'right',writingDirection:'rtl',marginTop:1},levelCheck:{width:17,height:17,borderRadius:9,backgroundColor:C.accentSoft,alignItems:'center',justifyContent:'center'},levelCheckText:{fontFamily:Typography.latinFontFamily,fontSize:10,fontWeight:'700',color:C.accentDeep},
  controlRow:{gap:5},difficultyRow:{flexDirection:'row-reverse',gap:5},difficultyChoice:{flex:1,minHeight:31,borderRadius:Radius.sm,borderWidth:1,borderColor:C.line,backgroundColor:C.surface,alignItems:'center',justifyContent:'center'},difficultyActive:{borderColor:C.primary,backgroundColor:C.primary},difficultyText:{fontFamily:Typography.fontFamily,fontSize:10.5,color:C.text,writingDirection:'rtl'},difficultyTextActive:{color:Colors.onColor,fontWeight:'700'},topicHead:{flexDirection:'row-reverse',alignItems:'center',justifyContent:'space-between'},topicCount:{paddingHorizontal:8,paddingVertical:4,borderRadius:Radius.sm,backgroundColor:C.primarySoft},topicCountText:{fontFamily:Typography.fontFamily,fontSize:9.5,color:C.primary,writingDirection:'rtl'},topicRail:{flexDirection:'row-reverse',gap:7,paddingVertical:1},topicCard:{width:148,minHeight:79,padding:10,borderRadius:Radius.md,borderWidth:1,borderColor:C.line,backgroundColor:C.surface},topicCardActive:{borderColor:C.primary,backgroundColor:C.primarySoft},topicCardLocked:{opacity:.58},topicTop:{flexDirection:'row-reverse',alignItems:'center',justifyContent:'space-between',marginBottom:5},topicOrder:{fontFamily:Typography.latinFontFamily,fontSize:9.5,fontWeight:'700',color:C.muted},topicOrderActive:{color:C.primary},topicStatus:{paddingHorizontal:6,paddingVertical:2,borderRadius:6},topicStatusReady:{backgroundColor:C.accentSoft},topicStatusLocked:{backgroundColor:C.canvas},topicStatusReadyText:{fontFamily:Typography.fontFamily,fontSize:8,color:C.accentDeep,writingDirection:'rtl'},topicStatusLockedText:{fontFamily:Typography.fontFamily,fontSize:8,color:C.muted,writingDirection:'rtl'},topicTitle:{fontFamily:Typography.boldFontFamily,fontSize:12,color:C.ink,textAlign:'right',writingDirection:'rtl'},topicTitleActive:{color:C.primary},topicGoal:{fontFamily:Typography.fontFamily,fontSize:9.5,lineHeight:15,color:C.muted,textAlign:'right',writingDirection:'rtl',marginTop:3},
  noticeCard:{padding:12,borderRadius:Radius.md,borderWidth:1,borderColor:Colors.warning[300],backgroundColor:C.surface,gap:6},noticeIcon:{width:27,height:27,borderRadius:Radius.sm,backgroundColor:C.amberSoft,alignItems:'center',justifyContent:'center',alignSelf:'flex-end'},noticeTitle:{fontFamily:Typography.boldFontFamily,fontSize:14,color:C.ink,textAlign:'right',writingDirection:'rtl'},noticeCopy:{fontFamily:Typography.fontFamily,fontSize:11.5,lineHeight:19,color:C.text,textAlign:'right',writingDirection:'rtl'},
  pathSwitcher:{flexDirection:'row-reverse',gap:6},pathChoice:{flex:1,minHeight:36,flexDirection:'row-reverse',alignItems:'center',justifyContent:'center',gap:5,paddingHorizontal:5,borderRadius:Radius.sm,borderWidth:1,borderColor:C.line,backgroundColor:C.surface},pathChoiceQuestion:{borderColor:C.primary,backgroundColor:C.primarySoft},pathChoiceAnswer:{borderColor:C.accent,backgroundColor:C.accentSoft},pathChoiceTalk:{borderColor:C.primary,backgroundColor:C.primarySoft},pathChoiceLocked:{opacity:.55},pathCode:{fontFamily:Typography.latinFontFamily,fontSize:9,fontWeight:'700',color:C.muted},pathCodeActive:{color:C.primary},pathCodeAnswer:{color:C.accentDeep},pathName:{fontFamily:Typography.fontFamily,fontSize:10,color:C.text,writingDirection:'rtl'},pathNameActive:{color:C.primary,fontWeight:'700'},skillSwitcher:{flexDirection:'row-reverse',gap:6},skillChoice:{flex:1,minHeight:38,paddingHorizontal:8,paddingVertical:5,borderRadius:Radius.sm,borderWidth:1,borderColor:C.line,backgroundColor:C.surface,justifyContent:'center'},skillChoiceActive:{borderColor:Colors.primary[300],backgroundColor:C.primarySoft},skillChoiceAnswer:{borderColor:Colors.accent[300],backgroundColor:C.accentSoft},skillChoiceLocked:{opacity:.45},skillTitle:{fontFamily:Typography.boldFontFamily,fontSize:10.5,color:C.text,textAlign:'right',writingDirection:'rtl'},skillTitleActive:{color:C.primary},skillDetail:{fontFamily:Typography.fontFamily,fontSize:8.5,color:C.muted,textAlign:'right',writingDirection:'rtl',marginTop:1},reviewButton:{alignSelf:'flex-end',flexDirection:'row-reverse',alignItems:'center',gap:6,padding:8,borderRadius:Radius.sm,backgroundColor:C.amberSoft},reviewText:{fontFamily:Typography.fontFamily,fontSize:10,color:C.amber,textAlign:'right',writingDirection:'rtl'},
  exerciseCard:{padding:12,borderRadius:Radius.lg,borderWidth:1,borderColor:C.line,backgroundColor:C.surface,gap:9},exerciseHeader:{flexDirection:'row-reverse',alignItems:'center',gap:8},exerciseIcon:{width:31,height:31,borderRadius:Radius.sm,backgroundColor:C.primarySoft,alignItems:'center',justifyContent:'center'},exerciseIconWarm:{backgroundColor:C.accentSoft},exerciseHeaderCopy:{flex:1,alignItems:'flex-end'},exerciseEyebrow:{fontFamily:Typography.latinFontFamily,fontSize:7,letterSpacing:.5,color:C.muted,textAlign:'right'},exerciseTitle:{fontFamily:Typography.boldFontFamily,fontSize:13,color:C.ink,textAlign:'right',writingDirection:'rtl',marginTop:1},exercisePercent:{fontFamily:Typography.latinFontFamily,fontSize:12,fontWeight:'700',color:C.primary},exerciseMeta:{flexDirection:'row-reverse',alignItems:'center',justifyContent:'space-between',gap:5,paddingBottom:6,borderBottomWidth:1,borderBottomColor:C.line},progressText:{fontFamily:Typography.fontFamily,fontSize:9,color:C.muted,textAlign:'right',writingDirection:'rtl'},linkedIds:{fontFamily:Typography.latinFontFamily,fontSize:7.5,color:C.muted,textAlign:'left'},promptPanel:{padding:10,borderRadius:Radius.md,backgroundColor:C.canvas,gap:6},promptCaption:{fontFamily:Typography.fontFamily,fontSize:8.5,color:C.muted,textAlign:'right',writingDirection:'rtl'},promptFa:{fontFamily:Typography.boldFontFamily,fontSize:16,lineHeight:24,color:C.ink,textAlign:'right',writingDirection:'rtl'},prompt:{fontFamily:Typography.fontFamily,fontSize:14,lineHeight:23,color:C.ink,textAlign:'right',writingDirection:'rtl'},scenarioTitle:{fontFamily:Typography.boldFontFamily,fontSize:14,color:C.primary,textAlign:'right',writingDirection:'rtl'},target:{fontFamily:Typography.latinFontFamily,fontSize:17,lineHeight:26,color:C.ink,textAlign:'left',writingDirection:'ltr'},targetRtl:{fontFamily:Typography.boldFontFamily,fontSize:18,lineHeight:27,color:C.ink,textAlign:'right',writingDirection:'rtl'},audioButton:{alignSelf:'flex-start',flexDirection:'row-reverse',alignItems:'center',gap:4,paddingVertical:5,paddingHorizontal:8,borderRadius:Radius.sm,backgroundColor:C.primarySoft},audioLabel:{fontFamily:Typography.fontFamily,fontSize:9.5,color:C.primary,writingDirection:'rtl'},answerAudioButton:{backgroundColor:C.accentSoft},answerAudioLabel:{color:C.accentDeep},audioRow:{flexDirection:'row-reverse',alignItems:'center',gap:6,flexWrap:'wrap'},audioError:{fontFamily:Typography.fontFamily,fontSize:10,color:Colors.error[600],textAlign:'right',writingDirection:'rtl'},answerSample:{fontFamily:Typography.fontFamily,fontSize:10,color:C.accentDeep,textAlign:'right',writingDirection:'rtl'},fa:{fontFamily:Typography.fontFamily,fontSize:11,lineHeight:18,color:C.muted,textAlign:'right',writingDirection:'rtl'},inputRow:{flexDirection:'row-reverse',alignItems:'center',gap:6},input:{flex:1,minHeight:42,borderRadius:Radius.sm,borderWidth:1,borderColor:C.line,backgroundColor:C.surface,paddingHorizontal:10,fontFamily:Typography.latinFontFamily,fontSize:13,color:C.ink,textAlign:'left',writingDirection:'ltr'},inputRtl:{fontFamily:Typography.fontFamily,fontSize:14,textAlign:'right',writingDirection:'rtl'},options:{gap:5},optionRow:{minHeight:40,flexDirection:'row-reverse',alignItems:'center',gap:5},option:{flex:1,minHeight:40,flexDirection:'row-reverse',alignItems:'center',gap:7,paddingHorizontal:8,paddingVertical:6,borderRadius:Radius.sm,borderWidth:1,borderColor:C.line,backgroundColor:C.surface},optionSelected:{borderColor:Colors.primary[300],backgroundColor:C.primarySoft},optionIndex:{width:21,height:21,borderRadius:7,backgroundColor:C.canvas,alignItems:'center',justifyContent:'center'},optionIndexSelected:{backgroundColor:C.primary},optionIndexText:{fontFamily:Typography.latinFontFamily,fontSize:8,fontWeight:'700',color:C.muted},optionIndexTextSelected:{color:Colors.onColor},optionText:{flex:1,fontFamily:Typography.latinFontFamily,fontSize:12,color:C.ink,textAlign:'left',writingDirection:'ltr'},optionTextRtl:{flex:1,fontFamily:Typography.fontFamily,fontSize:13,color:C.ink,textAlign:'right',writingDirection:'rtl'},optionTextSelected:{fontWeight:'700',color:C.primary},optionAudio:{width:32,height:32,borderRadius:Radius.sm,backgroundColor:C.primarySoft,alignItems:'center',justifyContent:'center'},optionAudioActive:{backgroundColor:C.primary},
  actions:{flexDirection:'row-reverse',alignItems:'center',justifyContent:'space-between',gap:7},primary:{minHeight:39,paddingHorizontal:12,borderRadius:Radius.sm,backgroundColor:C.primary,flexDirection:'row-reverse',alignItems:'center',justifyContent:'center',gap:6},primaryText:{fontFamily:Typography.fontFamily,fontSize:11.5,color:Colors.onColor,textAlign:'center',writingDirection:'rtl'},disabled:{opacity:.42},hint:{minHeight:35,paddingHorizontal:11,borderRadius:Radius.sm,backgroundColor:C.accentSoft,justifyContent:'center'},hintText:{fontFamily:Typography.fontFamily,fontSize:10.5,color:C.accentDeep,writingDirection:'rtl'},hintCopy:{fontFamily:Typography.fontFamily,fontSize:10.5,lineHeight:18,color:C.muted,textAlign:'right',writingDirection:'rtl'},coachBubble:{gap:7,padding:10,borderRadius:Radius.md,backgroundColor:C.primarySoft},feedback:{gap:6,padding:10,borderRadius:Radius.sm},feedbackOk:{backgroundColor:C.successSoft},feedbackNo:{backgroundColor:C.accentSoft},feedbackText:{fontFamily:Typography.fontFamily,fontSize:11.5,lineHeight:19,color:C.text,textAlign:'right',writingDirection:'rtl'},next:{fontFamily:Typography.fontFamily,fontSize:10.5,color:C.primary,textAlign:'right',writingDirection:'rtl'},reset:{alignSelf:'center',flexDirection:'row-reverse',alignItems:'center',gap:5,padding:7},resetText:{fontFamily:Typography.fontFamily,fontSize:10.5,color:C.primary,writingDirection:'rtl'},footerNote:{flexDirection:'row-reverse',alignItems:'center',justifyContent:'center',gap:5,paddingTop:2},footerNoteText:{fontFamily:Typography.fontFamily,fontSize:9,color:C.muted,textAlign:'right',writingDirection:'rtl'}
});
