import { useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  BookOpenCheck,
  CheckCircle2,
  ChevronLeft,
  CircleHelp,
  ClipboardCheck,
  Globe,
  ListChecks,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Timer,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react-native';
import { Colors, Radius, Spacing, Typography } from '@/lib/theme';
import { narrationRate } from '@/lib/narration';
import {
  playResponsiveSpeech,
  stopResponsiveSpeech,
  warmSpeech,
} from '@/lib/responsiveSpeech';
import {
  playRussianSpeech,
  stopRussianSpeech,
  warmRussianSpeech,
} from '@/lib/russianSpeech';
import {
  playTurkishSpeech,
  stopTurkishSpeech,
  warmTurkishSpeech,
} from '@/lib/turkishSpeech';
import {
  playStarterSpeech,
  stopStarterSpeech,
  warmStarterSpeech,
} from '@/lib/starterSpeech';
import {
  playArabicSpeech,
  stopArabicSpeech,
  warmArabicSpeech,
} from '@/lib/arabic/speech';
import {
  playIraqiSpeech,
  stopIraqiSpeech,
  warmIraqiSpeech,
} from '@/lib/iraqi/speech';
import { LocalizedText as Text } from '@/components/LocalizedText';
import { PageNavigation } from '@/components/PageNavigation';
import { RussianBottomNav } from '@/components/RussianBottomNav';
import { TurkishBottomNav } from '@/components/TurkishBottomNav';
import {
  lessonQaLessons,
  qaLevelsOf,
  QA_LANGUAGES,
  QA_LANGUAGE_LOCALE,
  QA_LANGUAGE_NAMES_FA,
  QA_LANGUAGE_NATIVE,
  QA_KIND_HINTS_FA,
  QA_KIND_LABELS_FA,
  type LessonQa,
  type LessonQaItem,
  type QaLanguage,
  type QaItemKind,
} from '@/lib/lessonQa';
import {
  QA_AUTO_ADVANCE_MS,
  buildQaReport,
  loadQaReports,
  missedItems,
  qaAverageResponseMs,
  qaLessonAttempts,
  qaLessonBestPercent,
  qaOverallPercent,
  saveQaReport,
  type QaItemResult,
  type QaReportsState,
  type QaSessionReport,
} from '@/lib/lessonQaReports';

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

function playQAAudio(
  language: string,
  locale: string,
  text: string,
  onError: () => void,
  onDone: () => void,
) {
  const rate = narrationRate(locale, 'listen');
  if (language === 'en')
    playResponsiveSpeech({ text, locale: 'en-US', rate, onError, onDone });
  else if (language === 'ru')
    void playRussianSpeech(text, rate, onError, onDone);
  else if (language === 'tr')
    void playTurkishSpeech(text, rate, onError, onDone);
  else if (language === 'ar') playArabicSpeech(text, { rate, onError, onDone });
  else if (language === 'iq') playIraqiSpeech(text, { rate, onError, onDone });
  else void playStarterSpeech(locale, text, rate, onError, undefined, onDone);
}

const C = {
  canvas: Colors.neutral[950],
  surface: Colors.neutral[850],
  ink: Colors.primary[900],
  text: Colors.neutral[100],
  muted: Colors.neutral[400],
  line: Colors.neutral[700],
  primary: Colors.primary[500],
  primaryDeep: Colors.primary[800],
  primarySoft: Colors.primary[100],
  accent: Colors.accent[500],
  accentDeep: Colors.accent[700],
  accentSoft: Colors.accent[50],
  success: Colors.success[600],
  successSoft: Colors.success[50],
  amber: Colors.warning[600],
  amberSoft: Colors.warning[50],
  gold: Colors.primary[400],
};

type SessionState = {
  lesson: LessonQa;
  items: LessonQaItem[];
  startedAt: number;
  reviewMode: boolean;
};

type QaLevelGroup = {
  levelId: number;
  levelTitle: string;
  levelCefr: string;
  lessons: LessonQa[];
};

/** Flattened rows for the virtualized lessons list (level headers interleaved with lesson cards). */
type QaListRow =
  | { type: 'header'; group: QaLevelGroup }
  | { type: 'lesson'; group: QaLevelGroup; lesson: LessonQa };

export default function QuestionAnswerCenter() {
  const router = useRouter();
  const params = useLocalSearchParams<{ language?: string; lesson?: string }>();
  const language: QaLanguage = (QA_LANGUAGES as readonly string[]).includes(
    typeof params.language === 'string' ? params.language : '',
  )
    ? (params.language as QaLanguage)
    : 'en';
  const locale = QA_LANGUAGE_LOCALE[language];

  const [lessons, setLessons] = useState<LessonQa[] | null>(null);
  const [reports, setReports] = useState<QaReportsState | null>(null);
  const [levelFilter, setLevelFilter] = useState<number | null>(null);
  const [view, setView] = useState<'lessons' | 'session' | 'report'>('lessons');
  const [session, setSession] = useState<SessionState | null>(null);
  const [itemIndex, setItemIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ correct: boolean } | null>(null);
  const [hintOpen, setHintOpen] = useState(false);
  const [finalReport, setFinalReport] = useState<QaSessionReport | null>(null);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const responseStartedAt = useRef(Date.now());
  const resultsRef = useRef<QaItemResult[]>([]);
  const startedAtRef = useRef(Date.now());

  useEffect(() => {
    setLessons(null);
    void lessonQaLessons(language).then(setLessons).catch(() => setLessons([]));
    void loadQaReports().then(setReports);
  }, [language]);

  useEffect(() => {
    warmQAAudio(language, locale);
    return () => {
      void stopQAAudio(language);
    };
  }, [language, locale]);

  // Deep link: /question-answer?language=ru&lesson=ru-pre-1 opens that lesson's session.
  useEffect(() => {
    if (!lessons || typeof params.lesson !== 'string' || !params.lesson) return;
    const lesson = lessons.find((item) => item.lessonId === params.lesson);
    if (lesson && view === 'lessons' && !session) startSession(lesson);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessons, params.lesson]);

  const item: LessonQaItem | undefined = session?.items[itemIndex];
  const groups = useMemo(() => qaLevelsOf(lessons ?? []), [lessons]);
  const visibleGroups = useMemo(
    () =>
      groups.filter(
        (group) => levelFilter === null || group.levelId === levelFilter,
      ),
    [groups, levelFilter],
  );
  const levelOptions = useMemo(
    () =>
      groups.map((group) => ({
        levelId: group.levelId,
        title: group.levelTitle,
        cefr: group.levelCefr,
      })),
    [groups],
  );
  // Virtualized rows: only the visible slice of the 200-300 lesson cards is
  // ever materialized, so opening the academy stays instant on slow devices.
  const rows = useMemo<QaListRow[]>(() => {
    const out: QaListRow[] = [];
    for (const group of visibleGroups) {
      out.push({ type: 'header', group });
      for (const lesson of group.lessons) out.push({ type: 'lesson', group, lesson });
    }
    return out;
  }, [visibleGroups]);

  function playAudio(text?: string) {
    if (!text?.trim()) return;
    setSpeechError(null);
    setSpeakingText(text);
    playQAAudio(
      language,
      locale,
      text,
      () => {
        setSpeakingText(null);
        setSpeechError(
          'صدای این زبان در دسترس نیست؛ تنظیمات گفتار دستگاه را بررسی کنید.',
        );
      },
      () => setSpeakingText(null),
    );
  }

  function startSession(lesson: LessonQa, onlyItems?: LessonQaItem[]) {
    void stopQAAudio(language);
    const items = onlyItems && onlyItems.length ? onlyItems : lesson.items;
    startedAtRef.current = Date.now();
    resultsRef.current = [];
    setSession({
      lesson,
      items,
      startedAt: startedAtRef.current,
      reviewMode: !!onlyItems && onlyItems.length > 0,
    });
    setItemIndex(0);
    setSelected(null);
    setFeedback(null);
    setHintOpen(false);
    setFinalReport(null);
    setView('session');
    responseStartedAt.current = Date.now();
  }

  function finishSession() {
    if (!session) return;
    const report = buildQaReport({
      language,
      lessonId: session.lesson.lessonId,
      lessonTitle: session.lesson.title,
      levelTitle: session.lesson.levelTitle,
      startedAt: session.startedAt,
      results: resultsRef.current,
    });
    resultsRef.current = [];
    setFinalReport(report);
    setView('report');
    void saveQaReport(report)
      .then(() => loadQaReports())
      .then(setReports);
  }

  function goNext() {
    if (!session) return;
    if (itemIndex + 1 >= session.items.length) {
      finishSession();
      return;
    }
    setItemIndex((value) => value + 1);
    setSelected(null);
    setFeedback(null);
    setHintOpen(false);
    responseStartedAt.current = Date.now();
  }

  function choose(index: number) {
    if (!item || feedback) return;
    const correct = index === item.correctIndex;
    setSelected(index);
    setFeedback({ correct });
    const result: QaItemResult = {
      itemId: item.id,
      promptFa: item.promptFa,
      correctAnswer: item.choices[item.correctIndex],
      givenAnswer: item.choices[index] ?? null,
      correct,
      hintUsed: hintOpen,
      responseMs: Date.now() - responseStartedAt.current,
    };
    resultsRef.current = [...resultsRef.current, result];
  }

  // پاسخ درست ← پیشروی خودکار به پرسش بعدی (یا پایان جلسه و کارنامه).
  useEffect(() => {
    if (!feedback?.correct) return;
    const timer = setTimeout(goNext, QA_AUTO_ADVANCE_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [feedback, itemIndex, session]);

  const best = session
    ? qaLessonBestPercent(
        reports ?? { version: 1, reports: [] },
        language,
        session.lesson.lessonId,
      )
    : null;
  const missed = finalReport
    ? missedItems(finalReport.items, session?.items ?? [])
    : [];
  const nextLesson = useMemo(() => {
    if (!finalReport || !lessons) return null;
    const index = lessons.findIndex(
      (lesson) => lesson.lessonId === finalReport.lessonId,
    );
    return index >= 0 && index + 1 < lessons.length ? lessons[index + 1] : null;
  }, [finalReport, lessons]);

  const home = language === 'en' ? '/lang' : `/learn/${language}`;
  const rtl = language === 'ar' || language === 'iq';
  const kindLabel = item
    ? (QA_KIND_LABELS_FA[item.kind as QaItemKind] ?? QA_KIND_LABELS_FA.authored)
    : '';
  const kindHint = item
    ? (QA_KIND_HINTS_FA[item.kind as QaItemKind] ?? QA_KIND_HINTS_FA.authored)
    : '';

  return (
    <View style={styles.root}>
      <View style={styles.topBar}>
        <PageNavigation tone="light" backFallback={home} />
        <View style={styles.topTitleWrap}>
          <Text style={styles.topKicker}>MILO · LEARNING STUDIO</Text>
          <Text style={styles.topTitle}>آکادمی پرسش‌وپاسخ</Text>
        </View>
        <View style={styles.topMark}>
          <CircleHelp size={19} color={Colors.onColor} />
        </View>
      </View>

      {view === 'lessons' ? (
        <FlatList
          style={styles.scroll}
          contentContainerStyle={styles.page}
          showsVerticalScrollIndicator={false}
          data={rows}
          keyExtractor={(row) =>
            row.type === 'header'
              ? `level-${row.group.levelId}`
              : row.lesson.lessonId
          }
          initialNumToRender={8}
          maxToRenderPerBatch={8}
          windowSize={7}
          removeClippedSubviews
          ItemSeparatorComponent={() => <View style={styles.rowGap} />}
          ListHeaderComponent={
            <>
          <LinearGradient
            colors={[C.primaryDeep, Colors.primary[600], C.primary]}
            start={{ x: 1, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.hero}
          >
            <View style={styles.heroTopline}>
              <View style={styles.heroBadge}>
                <Target size={12} color={Colors.primary[100]} />
                <Text style={styles.heroBadgeText}>تمرین درس‌به‌درس</Text>
              </View>
              <Text style={styles.heroEyebrow}>
                ONE LESSON · ONE DEDICATED Q&A
              </Text>
            </View>
            <Text style={styles.heroTitle}>
              برای هر درس،{'\n'}پرسش‌وپاسخ اختصاصیِ خودش.
            </Text>
            <Text style={styles.heroDescription}>
              فهرست درس‌های همین زبان؛ هر جلسه فقط از محتوای همان درس ساخته
              می‌شود و پاسخ درست، خودکار به پرسش بعدی می‌برد.
            </Text>
            <View style={styles.heroBottom}>
              <View style={styles.heroLanguage}>
                <Globe size={15} color={Colors.primary[100]} />
                <Text style={styles.heroLanguageText}>
                  {QA_LANGUAGE_NAMES_FA[language]} ·{' '}
                  {QA_LANGUAGE_NATIVE[language]}
                </Text>
              </View>
              <Text style={styles.heroLevel}>
                {lessons ? `${lessons.length} درس` : 'در حال آماده‌سازی…'}
              </Text>
            </View>
            <View pointerEvents="none" style={styles.heroOrb} />
          </LinearGradient>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>
                {reports ? qaOverallPercent(reports, language) : 0}٪
              </Text>
              <Text style={styles.statLabel}>دقت کلی جلسه‌ها</Text>
              <View style={styles.miniTrack}>
                <View
                  style={[
                    styles.miniFill,
                    {
                      width: `${reports ? qaOverallPercent(reports, language) : 0}%`,
                    },
                  ]}
                />
              </View>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>
                {reports
                  ? reports.reports.filter((item) => item.language === language)
                      .length
                  : 0}
              </Text>
              <Text style={styles.statLabel}>جلسهٔ انجام‌شده</Text>
              <View style={styles.miniTrack}>
                <View
                  style={[
                    styles.miniFill,
                    styles.miniFillCoral,
                    {
                      width: `${Math.min(100, (reports?.reports.filter((item) => item.language === language).length ?? 0) * 10)}%`,
                    },
                  ]}
                />
              </View>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>
                {reports && qaAverageResponseMs(reports, language)
                  ? `${(qaAverageResponseMs(reports, language) / 1000).toFixed(1)}s`
                  : '—'}
              </Text>
              <Text style={styles.statLabel}>میانگین زمان پاسخ</Text>
              <View style={styles.miniTrack}>
                <View
                  style={[
                    styles.miniFill,
                    styles.miniFillGold,
                    { width: '40%' },
                  ]}
                />
              </View>
            </View>
          </View>

          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionEyebrow}>PRACTICE LANGUAGE</Text>
              <Text style={styles.sectionTitle}>زبان تمرین</Text>
            </View>
            <View style={styles.headingIcon}>
              <Globe size={17} color={C.primary} />
            </View>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}
          >
            {QA_LANGUAGES.map((item) => (
              <Pressable
                key={item}
                accessibilityRole="button"
                accessibilityLabel={`تمرین پرسش‌وپاسخ ${QA_LANGUAGE_NAMES_FA[item]}`}
                accessibilityState={{ selected: language === item }}
                onPress={() => {
                  if (language !== item)
                    router.replace({
                      pathname: '/question-answer',
                      params: { language: item },
                    } as never);
                }}
                style={[styles.chip, language === item && styles.chipActive]}
              >
                <Text
                  style={[
                    styles.chipText,
                    language === item && styles.chipTextActive,
                  ]}
                >
                  {QA_LANGUAGE_NATIVE[item]}
                </Text>
                {language === item ? <View style={styles.activeDot} /> : null}
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionEyebrow}>COURSE LEVELS</Text>
              <Text style={styles.sectionTitle}>سطح‌های همین دوره</Text>
            </View>
            <View style={styles.headingIcon}>
              <ListChecks size={17} color={C.primary} />
            </View>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: levelFilter === null }}
              onPress={() => setLevelFilter(null)}
              style={[styles.chip, levelFilter === null && styles.chipActive]}
            >
              <Text
                style={[
                  styles.chipText,
                  levelFilter === null && styles.chipTextActive,
                ]}
              >
                همه
              </Text>
            </Pressable>
            {levelOptions.map((option) => (
              <Pressable
                key={option.levelId}
                accessibilityRole="button"
                accessibilityLabel={`فیلتر ${option.title}`}
                accessibilityState={{
                  selected: levelFilter === option.levelId,
                }}
                onPress={() =>
                  setLevelFilter(
                    levelFilter === option.levelId ? null : option.levelId,
                  )
                }
                style={[
                  styles.chip,
                  levelFilter === option.levelId && styles.chipActive,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    levelFilter === option.levelId && styles.chipTextActive,
                  ]}
                >
                  {option.title}
                  {option.cefr ? ` · ${option.cefr}` : ''}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          {!lessons ? (
            <View style={styles.loadingCard}>
              <Text style={styles.loadingText}>
                در حال آماده‌سازی پرسش‌های درس‌ها…
              </Text>
            </View>
          ) : null}
          </>
        }
        renderItem={({ item }: { item: QaListRow }) => {
          if (item.type === 'header') {
            const group = item.group;
            return (
              <View style={styles.levelHeader}>
                <View style={styles.levelHeaderBadge}>
                  <Text style={styles.levelHeaderText}>
                    {group.levelCefr || `L${group.levelId + 1}`}
                  </Text>
                </View>
                <Text style={styles.levelHeaderTitle}>
                  {group.levelTitle}
                </Text>
                <Text style={styles.levelHeaderCount}>
                  {group.lessons.length} درس
                </Text>
              </View>
            );
          }
          const lesson = item.lesson;
          const bestScore = qaLessonBestPercent(
            reports ?? { version: 1, reports: [] },
            language,
            lesson.lessonId,
          );
          const attempts = qaLessonAttempts(
            reports ?? { version: 1, reports: [] },
            language,
            lesson.lessonId,
          );
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`شروع پرسش‌وپاسخ ${lesson.title}`}
              onPress={() => startSession(lesson)}
              style={styles.lessonCard}
            >
              <View style={styles.lessonIndex}>
                <Text style={styles.lessonIndexText}>
                  {lesson.indexInLevel}
                </Text>
              </View>
              <View style={styles.lessonCopy}>
                <Text style={styles.lessonTitle}>{lesson.title}</Text>
                <Text style={styles.lessonMeta}>
                  {lesson.items.length} پرسش اختصاصی
                  {attempts ? ` · ${attempts} جلسه` : ''}
                </Text>
                {bestScore !== null ? (
                  <View style={styles.bestRow}>
                    <Trophy size={11} color={C.amber} />
                    <Text style={styles.bestText}>
                      بهترین امتیاز: {bestScore}٪
                    </Text>
                  </View>
                ) : (
                  <Text style={styles.lessonNew}>
                    هنوز انجام نشده — اولین جلسه را شروع کن
                  </Text>
                )}
              </View>
              <View style={styles.lessonGo}>
                <Play size={15} color={Colors.onColor} />
              </View>
            </Pressable>
          );
        }}
        ListFooterComponent={
          <View style={styles.footerNote}>
            <BookOpenCheck size={13} color={C.muted} />
            <Text style={styles.footerNoteText}>
              پرسش‌های هر درس فقط از متن همان درس و به همان زبان ساخته می‌شوند.
            </Text>
          </View>
        }
      />
      ) : view === 'session' && session && item ? (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.page}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.sessionHeader}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="بازگشت به فهرست درس‌ها"
              onPress={() => {
                void stopQAAudio(language);
                setView('lessons');
                setSession(null);
              }}
              style={styles.backPill}
            >
              <ChevronLeft size={14} color={C.primary} />
              <Text style={styles.backPillText}>فهرست درس‌ها</Text>
            </Pressable>
            <View style={styles.sessionHeaderCopy}>
              <Text style={styles.sessionLesson}>{session.lesson.title}</Text>
              <Text style={styles.sessionLevel}>
                {session.lesson.levelTitle}
                {session.reviewMode ? ' · مرور اشتباه‌ها' : ''}
              </Text>
            </View>
            <View style={styles.sessionCounter}>
              <Text style={styles.sessionCounterText}>
                {itemIndex + 1} / {session.items.length}
              </Text>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${Math.round(((itemIndex + (feedback ? 1 : 0)) / Math.max(session.items.length, 1)) * 100)}%`,
                },
              ]}
            />
          </View>

          <View style={styles.kindRow}>
            <View style={styles.kindChip}>
              <Sparkles size={12} color={C.primary} />
              <Text style={styles.kindChipText}>{kindLabel}</Text>
            </View>
            <Text style={styles.kindHint}>{kindHint}</Text>
          </View>

          <View style={styles.questionCard}>
            <View style={styles.questionTopline}>
              <Text style={styles.questionEyebrow}>
                QUESTION {String(itemIndex + 1).padStart(2, '0')}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="پخش صدای پرسش"
                onPress={() =>
                  playAudio(item.audioText ?? item.choices[item.correctIndex])
                }
                style={[
                  styles.audioButton,
                  speakingText ? styles.audioButtonActive : null,
                ]}
              >
                <Volume2 size={14} color={C.primary} />
                <Text style={styles.audioLabel}>
                  {speakingText ? 'در حال پخش…' : 'گوش بده'}
                </Text>
              </Pressable>
            </View>
            <Text style={styles.questionPrompt}>{item.promptFa}</Text>
            {hintOpen ? (
              <View style={styles.hintBox}>
                <Text style={styles.hintText}>
                  {kindHint} — {item.explanationFa}
                </Text>
              </View>
            ) : null}
          </View>

          <View style={styles.options}>
            {item.choices.map((choice, index) => {
              const isCorrect = index === item.correctIndex;
              const isSelected = selected === index;
              const revealed = !!feedback;
              return (
                <Pressable
                  key={`${item.id}:${index}`}
                  accessibilityRole="button"
                  accessibilityLabel={`گزینه ${index + 1}: ${choice}`}
                  accessibilityState={{ disabled: revealed }}
                  onPress={() => choose(index)}
                  style={[
                    styles.option,
                    isSelected && !feedback && styles.optionSelected,
                    revealed && isCorrect && styles.optionCorrect,
                    revealed && isSelected && !isCorrect && styles.optionWrong,
                    revealed && !isCorrect && !isSelected && styles.optionDim,
                  ]}
                >
                  <View
                    style={[
                      styles.optionIndex,
                      revealed && isCorrect && styles.optionIndexCorrect,
                      revealed &&
                        isSelected &&
                        !isCorrect &&
                        styles.optionIndexWrong,
                    ]}
                  >
                    {revealed && isCorrect ? (
                      <CheckCircle2 size={14} color={Colors.onColor} />
                    ) : revealed && isSelected ? (
                      <XCircle size={14} color={Colors.onColor} />
                    ) : (
                      <Text style={styles.optionIndexText}>{index + 1}</Text>
                    )}
                  </View>
                  <Text
                    style={[
                      styles.optionText,
                      rtl && styles.optionTextRtl,
                      revealed && isCorrect && styles.optionTextStrong,
                    ]}
                  >
                    {choice}
                  </Text>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`پخش صدای گزینه ${index + 1}`}
                    onPress={() => playAudio(choice)}
                    style={styles.optionAudio}
                    hitSlop={6}
                  >
                    <Volume2 size={13} color={C.primary} />
                  </Pressable>
                </Pressable>
              );
            })}
          </View>

          {speechError ? (
            <Text style={styles.audioError}>{speechError}</Text>
          ) : null}

          {feedback ? (
            <View
              style={[
                styles.feedback,
                feedback.correct ? styles.feedbackOk : styles.feedbackNo,
              ]}
            >
              {feedback.correct ? (
                <Text style={styles.feedbackTitleOk}>
                  آفرین! پاسخ درست بود ✓
                </Text>
              ) : (
                <>
                  <Text style={styles.feedbackTitleNo}>این یکی درست نبود</Text>
                  <Text style={styles.feedbackText}>
                    پاسخ درست:{' '}
                    <Text style={styles.feedbackStrong}>
                      {item.choices[item.correctIndex]}
                    </Text>
                  </Text>
                </>
              )}
              <Text style={styles.feedbackExplain}>{item.explanationFa}</Text>
              {!feedback.correct ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="رفتن به پرسش بعدی"
                  onPress={goNext}
                  style={styles.primary}
                >
                  <Text style={styles.primaryText}>پرسش بعدی</Text>
                </Pressable>
              ) : (
                <Text style={styles.autoAdvance}>
                  در حال رفتن به پرسش بعدی…
                </Text>
              )}
            </View>
          ) : (
            <View style={styles.actions}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="نمایش راهنما"
                onPress={() => setHintOpen(true)}
                style={[styles.hint, hintOpen && styles.disabled]}
                disabled={hintOpen}
              >
                <Text style={styles.hintText}>راهنما</Text>
              </Pressable>
            </View>
          )}
        </ScrollView>
      ) : finalReport ? (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.page}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.reportHero}>
            <View style={styles.reportBadge}>
              <Trophy size={16} color={Colors.onColor} />
            </View>
            <Text style={styles.reportTitle}>کارنامهٔ این جلسه</Text>
            <Text style={styles.reportSubtitle}>
              {finalReport.lessonTitle} · {finalReport.levelTitle}
            </Text>
            <View style={styles.scoreRing}>
              <Text style={styles.scorePercent}>
                {finalReport.total
                  ? Math.round((finalReport.correct / finalReport.total) * 100)
                  : 0}
                ٪
              </Text>
              <Text style={styles.scoreCaption}>
                {finalReport.correct} از {finalReport.total} پاسخ درست
              </Text>
            </View>
            {best !== null &&
            finalReport &&
            finalReport.total > 0 &&
            Math.round((finalReport.correct / finalReport.total) * 100) >=
              best ? (
              <Text style={styles.reportRecord}>
                🏆 رکورد تازه برای این درس!
              </Text>
            ) : null}
          </View>

          <View style={styles.reportGrid}>
            <View style={styles.reportStat}>
              <CheckCircle2 size={15} color={C.success} />
              <Text style={styles.reportStatValue}>{finalReport.correct}</Text>
              <Text style={styles.reportStatLabel}>پاسخ درست</Text>
            </View>
            <View style={styles.reportStat}>
              <XCircle size={15} color={C.accent} />
              <Text style={styles.reportStatValue}>{finalReport.wrong}</Text>
              <Text style={styles.reportStatLabel}>پاسخ نادرست</Text>
            </View>
            <View style={styles.reportStat}>
              <Timer size={15} color={C.primary} />
              <Text style={styles.reportStatValue}>
                {(finalReport.avgResponseMs / 1000).toFixed(1)}s
              </Text>
              <Text style={styles.reportStatLabel}>میانگین زمان پاسخ</Text>
            </View>
            <View style={styles.reportStat}>
              <ClipboardCheck size={15} color={C.amber} />
              <Text style={styles.reportStatValue}>{finalReport.hints}</Text>
              <Text style={styles.reportStatLabel}>راهنما استفاده‌شده</Text>
            </View>
          </View>

          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.sectionEyebrow}>SESSION REVIEW</Text>
              <Text style={styles.sectionTitle}>مرور همهٔ اتفاقات</Text>
            </View>
            <View style={styles.headingIcon}>
              <ListChecks size={17} color={C.primary} />
            </View>
          </View>
          <View style={styles.reviewList}>
            {finalReport.items.map((result, index) => (
              <View
                key={`${result.itemId}:${index}`}
                style={[
                  styles.reviewItem,
                  result.correct ? styles.reviewItemOk : styles.reviewItemNo,
                ]}
              >
                <View
                  style={[
                    styles.reviewMark,
                    result.correct ? styles.reviewMarkOk : styles.reviewMarkNo,
                  ]}
                >
                  {result.correct ? (
                    <CheckCircle2 size={14} color={Colors.onColor} />
                  ) : (
                    <XCircle size={14} color={Colors.onColor} />
                  )}
                </View>
                <View style={styles.reviewCopy}>
                  <Text style={styles.reviewPrompt}>
                    {index + 1}. {result.promptFa}
                  </Text>
                  <Text style={styles.reviewAnswer}>
                    پاسخ شما: {result.givenAnswer ?? '—'}
                  </Text>
                  {!result.correct ? (
                    <Text style={styles.reviewCorrect}>
                      پاسخ درست: {result.correctAnswer}
                    </Text>
                  ) : null}
                  {result.hintUsed ? (
                    <Text style={styles.reviewHint}>با راهنما</Text>
                  ) : null}
                </View>
              </View>
            ))}
          </View>

          <View style={styles.reportActions}>
            {missed.length ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="مرور اشتباه‌ها"
                onPress={() => startSession(session!.lesson, missed)}
                style={styles.primary}
              >
                <RotateCcw size={14} color={Colors.onColor} />
                <Text style={styles.primaryText}>
                  مرور اشتباه‌ها ({missed.length})
                </Text>
              </Pressable>
            ) : null}
            {nextLesson ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="رفتن به درس بعدی"
                onPress={() => startSession(nextLesson)}
                style={styles.secondary}
              >
                <Text style={styles.secondaryText}>
                  درس بعدی: {nextLesson.title}
                </Text>
              </Pressable>
            ) : null}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="بازگشت به فهرست درس‌ها"
              onPress={() => {
                setView('lessons');
                setSession(null);
                setFinalReport(null);
              }}
              style={styles.ghost}
            >
              <Text style={styles.ghostText}>فهرست درس‌ها</Text>
            </Pressable>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.loadingCard}>
          <Text style={styles.loadingText}>در حال آماده‌سازی…</Text>
        </View>
      )}

      {language === 'ru' ? (
        <RussianBottomNav />
      ) : language === 'tr' ? (
        <TurkishBottomNav />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.canvas },
  topBar: {
    minHeight: 66,
    paddingHorizontal: 14,
    paddingVertical: 8,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 9,
    backgroundColor: C.surface,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },
  topTitleWrap: { flex: 1, alignItems: 'flex-end' },
  topKicker: {
    fontFamily: Typography.latinFontFamily,
    fontSize: 7.5,
    fontWeight: '700',
    letterSpacing: 1,
    color: C.muted,
  },
  topTitle: {
    fontFamily: Typography.boldFontFamily,
    fontSize: 16,
    color: C.ink,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  topMark: {
    width: 34,
    height: 34,
    borderRadius: Radius.md,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { flex: 1 },
  page: {
    width: '100%',
    maxWidth: 860,
    alignSelf: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xl,
    gap: 12,
  },

  hero: {
    minHeight: 0,
    borderRadius: Radius.lg,
    paddingHorizontal: 16,
    paddingVertical: 15,
    overflow: 'hidden',
    gap: 6,
    shadowColor: Colors.primary[800],
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  heroTopline: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  heroBadge: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  heroBadgeText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    color: Colors.primary[100],
    writingDirection: 'rtl',
  },
  heroEyebrow: {
    fontFamily: Typography.latinFontFamily,
    fontSize: 7,
    letterSpacing: 0.8,
    color: Colors.primary[100],
  },
  heroTitle: {
    fontFamily: Typography.boldFontFamily,
    fontSize: 21,
    lineHeight: 30,
    color: Colors.onColor,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  heroDescription: {
    maxWidth: 640,
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    lineHeight: 19,
    color: Colors.primary[100],
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  heroBottom: {
    marginTop: 2,
    paddingTop: 7,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.18)',
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  heroLanguage: { flexDirection: 'row-reverse', alignItems: 'center', gap: 5 },
  heroLanguageText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    color: Colors.onColor,
    writingDirection: 'rtl',
  },
  heroLevel: {
    fontFamily: Typography.latinFontFamily,
    fontSize: 9,
    color: Colors.primary[100],
  },
  heroOrb: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    top: -92,
    left: -56,
  },

  statsRow: { flexDirection: 'row-reverse', gap: 7 },
  statCard: {
    flex: 1,
    minWidth: 0,
    backgroundColor: C.surface,
    borderRadius: Radius.md,
    paddingHorizontal: 9,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: C.line,
  },
  statValue: {
    fontFamily: Typography.latinFontFamily,
    fontSize: 17,
    fontWeight: '700',
    color: C.primary,
    textAlign: 'right',
  },
  statLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 9,
    color: C.muted,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 1,
  },
  miniTrack: {
    height: 3,
    backgroundColor: C.line,
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 6,
  },
  miniFill: { height: '100%', borderRadius: 4, backgroundColor: C.primary },
  miniFillCoral: { backgroundColor: C.accent },
  miniFillGold: { backgroundColor: C.gold },

  sectionHeading: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  sectionEyebrow: {
    fontFamily: Typography.latinFontFamily,
    fontSize: 7.5,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: C.muted,
    textAlign: 'right',
  },
  sectionTitle: {
    fontFamily: Typography.boldFontFamily,
    fontSize: 15,
    color: C.ink,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  headingIcon: {
    width: 28,
    height: 28,
    borderRadius: Radius.sm,
    backgroundColor: C.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },

  chipRow: { flexDirection: 'row-reverse', gap: 6, paddingVertical: 1 },
  chip: {
    position: 'relative',
    minHeight: 33,
    paddingHorizontal: 11,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: C.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: { borderColor: C.primary, backgroundColor: C.primarySoft },
  chipText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: C.text,
    writingDirection: 'rtl',
  },
  chipTextActive: { color: C.primary, fontWeight: '700' },
  activeDot: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: C.primary,
  },

  loadingCard: {
    padding: 22,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: C.surface,
    alignItems: 'center',
  },
  loadingText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: C.muted,
    writingDirection: 'rtl',
  },

  levelBlock: { gap: 7 },
  rowGap: { height: 7 },
  levelHeader: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 7,
    paddingTop: 3,
  },
  levelHeaderBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.sm,
    backgroundColor: C.primarySoft,
  },
  levelHeaderText: {
    fontFamily: Typography.latinFontFamily,
    fontSize: 9,
    fontWeight: '700',
    color: C.primary,
  },
  levelHeaderTitle: {
    flex: 1,
    fontFamily: Typography.boldFontFamily,
    fontSize: 13,
    color: C.ink,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  levelHeaderCount: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    color: C.muted,
    writingDirection: 'rtl',
  },

  lessonCard: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 9,
    padding: 11,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: C.surface,
  },
  lessonIndex: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: C.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lessonIndexText: {
    fontFamily: Typography.latinFontFamily,
    fontSize: 11,
    fontWeight: '700',
    color: C.primary,
  },
  lessonCopy: { flex: 1, gap: 2, alignItems: 'flex-end' },
  lessonTitle: {
    fontFamily: Typography.boldFontFamily,
    fontSize: 13,
    color: C.ink,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  lessonMeta: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    color: C.muted,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  lessonNew: {
    fontFamily: Typography.fontFamily,
    fontSize: 9,
    color: C.accentDeep,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  bestRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 4 },
  bestText: {
    fontFamily: Typography.fontFamily,
    fontSize: 9,
    color: C.amber,
    writingDirection: 'rtl',
  },
  lessonGo: {
    width: 32,
    height: 32,
    borderRadius: Radius.sm,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  sessionHeader: { flexDirection: 'row-reverse', alignItems: 'center', gap: 8 },
  backPill: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: Radius.sm,
    backgroundColor: C.primarySoft,
  },
  backPillText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    color: C.primary,
    writingDirection: 'rtl',
  },
  sessionHeaderCopy: { flex: 1, alignItems: 'flex-end' },
  sessionLesson: {
    fontFamily: Typography.boldFontFamily,
    fontSize: 14,
    color: C.ink,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  sessionLevel: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    color: C.muted,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  sessionCounter: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: Radius.sm,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.line,
  },
  sessionCounterText: {
    fontFamily: Typography.latinFontFamily,
    fontSize: 11,
    fontWeight: '700',
    color: C.primary,
  },

  progressTrack: {
    height: 5,
    borderRadius: 4,
    backgroundColor: C.line,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 4, backgroundColor: C.primary },

  kindRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 7 },
  kindChip: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.sm,
    backgroundColor: C.primarySoft,
  },
  kindChipText: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    color: C.primary,
    writingDirection: 'rtl',
  },
  kindHint: {
    flex: 1,
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    color: C.muted,
    textAlign: 'right',
    writingDirection: 'rtl',
  },

  questionCard: {
    padding: 13,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: C.surface,
    gap: 8,
  },
  questionTopline: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  questionEyebrow: {
    fontFamily: Typography.latinFontFamily,
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: C.muted,
  },
  questionPrompt: {
    fontFamily: Typography.boldFontFamily,
    fontSize: 15.5,
    lineHeight: 25,
    color: C.ink,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  audioButton: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 5,
    paddingHorizontal: 9,
    borderRadius: Radius.sm,
    backgroundColor: C.primarySoft,
  },
  audioLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    color: C.primary,
    writingDirection: 'rtl',
  },
  audioButtonActive: { backgroundColor: C.primary },
  hintBox: {
    padding: 9,
    borderRadius: Radius.sm,
    backgroundColor: C.amberSoft,
  },
  hintText: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    lineHeight: 17,
    color: C.amber,
    textAlign: 'right',
    writingDirection: 'rtl',
  },

  options: { gap: 7 },
  option: {
    minHeight: 47,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: C.line,
    backgroundColor: C.surface,
  },
  optionSelected: {
    borderColor: Colors.primary[300],
    backgroundColor: C.primarySoft,
  },
  optionCorrect: { borderColor: C.success, backgroundColor: C.successSoft },
  optionWrong: { borderColor: C.accent, backgroundColor: C.accentSoft },
  optionDim: { opacity: 0.55 },
  optionIndex: {
    width: 23,
    height: 23,
    borderRadius: 8,
    backgroundColor: C.canvas,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionIndexCorrect: { backgroundColor: C.success },
  optionIndexWrong: { backgroundColor: C.accent },
  optionIndexText: {
    fontFamily: Typography.latinFontFamily,
    fontSize: 9,
    fontWeight: '700',
    color: C.muted,
  },
  optionText: {
    flex: 1,
    fontFamily: Typography.latinFontFamily,
    fontSize: 13,
    color: C.ink,
    textAlign: 'left',
    writingDirection: 'ltr',
  },
  optionTextRtl: {
    fontFamily: Typography.boldFontFamily,
    fontSize: 14,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  optionTextStrong: { fontWeight: '700' },
  optionAudio: {
    width: 30,
    height: 30,
    borderRadius: Radius.sm,
    backgroundColor: C.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },

  audioError: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    color: Colors.error[600],
    textAlign: 'right',
    writingDirection: 'rtl',
  },

  actions: { flexDirection: 'row-reverse', alignItems: 'center', gap: 7 },
  hint: {
    minHeight: 37,
    paddingHorizontal: 13,
    borderRadius: Radius.sm,
    backgroundColor: C.amberSoft,
    justifyContent: 'center',
  },
  disabled: { opacity: 0.42 },
  primary: {
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: Radius.sm,
    backgroundColor: C.primary,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  primaryText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    color: Colors.onColor,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  secondary: {
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: C.primary,
    backgroundColor: C.primarySoft,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: C.primary,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  ghost: {
    minHeight: 38,
    paddingHorizontal: 14,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11,
    color: C.muted,
    writingDirection: 'rtl',
  },

  feedback: { padding: 12, borderRadius: Radius.md, gap: 6 },
  feedbackOk: { backgroundColor: C.successSoft },
  feedbackNo: { backgroundColor: C.accentSoft },
  feedbackTitleOk: {
    fontFamily: Typography.boldFontFamily,
    fontSize: 14,
    color: C.success,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  feedbackTitleNo: {
    fontFamily: Typography.boldFontFamily,
    fontSize: 14,
    color: C.accentDeep,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  feedbackText: {
    fontFamily: Typography.fontFamily,
    fontSize: 11.5,
    lineHeight: 19,
    color: C.text,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  feedbackStrong: {
    fontFamily: Typography.boldFontFamily,
    fontSize: 12,
    color: C.ink,
  },
  feedbackExplain: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    lineHeight: 18,
    color: C.muted,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  autoAdvance: {
    fontFamily: Typography.fontFamily,
    fontSize: 10,
    color: C.success,
    textAlign: 'right',
    writingDirection: 'rtl',
  },

  reportHero: {
    padding: 16,
    borderRadius: Radius.lg,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.line,
    alignItems: 'center',
    gap: 5,
  },
  reportBadge: {
    width: 38,
    height: 38,
    borderRadius: 14,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportTitle: {
    fontFamily: Typography.boldFontFamily,
    fontSize: 17,
    color: C.ink,
    writingDirection: 'rtl',
  },
  reportSubtitle: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    color: C.muted,
    writingDirection: 'rtl',
  },
  scoreRing: {
    marginTop: 6,
    width: 118,
    height: 118,
    borderRadius: 59,
    borderWidth: 6,
    borderColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: C.primarySoft,
  },
  scorePercent: {
    fontFamily: Typography.latinFontFamily,
    fontSize: 30,
    fontWeight: '700',
    color: C.primary,
  },
  scoreCaption: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    color: C.muted,
    writingDirection: 'rtl',
  },
  reportRecord: {
    fontFamily: Typography.boldFontFamily,
    fontSize: 11,
    color: C.amber,
    writingDirection: 'rtl',
    marginTop: 3,
  },

  reportGrid: { flexDirection: 'row-reverse', gap: 7 },
  reportStat: {
    flex: 1,
    minWidth: 0,
    padding: 9,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: C.surface,
    alignItems: 'center',
    gap: 3,
  },
  reportStatValue: {
    fontFamily: Typography.latinFontFamily,
    fontSize: 15,
    fontWeight: '700',
    color: C.ink,
  },
  reportStatLabel: {
    fontFamily: Typography.fontFamily,
    fontSize: 8.5,
    color: C.muted,
    textAlign: 'center',
    writingDirection: 'rtl',
  },

  reviewList: { gap: 6 },
  reviewItem: {
    flexDirection: 'row-reverse',
    gap: 8,
    padding: 10,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  reviewItemOk: { borderColor: C.line, backgroundColor: C.surface },
  reviewItemNo: {
    borderColor: Colors.accent[300],
    backgroundColor: C.accentSoft,
  },
  reviewMark: {
    width: 24,
    height: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewMarkOk: { backgroundColor: C.success },
  reviewMarkNo: { backgroundColor: C.accent },
  reviewCopy: { flex: 1, gap: 2, alignItems: 'flex-end' },
  reviewPrompt: {
    fontFamily: Typography.fontFamily,
    fontSize: 10.5,
    lineHeight: 17,
    color: C.ink,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  reviewAnswer: {
    fontFamily: Typography.fontFamily,
    fontSize: 9.5,
    color: C.muted,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  reviewCorrect: {
    fontFamily: Typography.boldFontFamily,
    fontSize: 9.5,
    color: C.accentDeep,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  reviewHint: {
    fontFamily: Typography.fontFamily,
    fontSize: 8.5,
    color: C.amber,
    writingDirection: 'rtl',
  },

  reportActions: { gap: 7, marginTop: 3 },
  footerNote: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingTop: 3,
  },
  footerNoteText: {
    fontFamily: Typography.fontFamily,
    fontSize: 9,
    color: C.muted,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
});
