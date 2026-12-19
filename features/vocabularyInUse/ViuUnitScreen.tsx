import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { CheckCircle2, ChevronLeft, Pause, Play, RotateCcw, XCircle } from 'lucide-react-native';
import { LearningHomeColors as HomeColors } from '@/components/LearningHomeStyles';
import { Typography } from '@/lib/theme';
import { findViuUnit } from '@/lib/vocabularyInUse';
import { buildUnitPractice } from '@/lib/vocabularyInUse/practice';
import { autoRead } from '@/lib/autoRead';
import { playResponsiveSpeech, stopResponsiveSpeech, warmSpeech } from '@/lib/responsiveSpeech';
import { speakPersian } from '@/lib/persianSpeech';
import { narrationRate } from '@/lib/narration';

type Tab = 'words' | 'practice' | 'key';
type Speed = 'slow' | 'normal' | 'fast';

const NARRATOR_LOCALE = 'en-US';
const SPEED_FACTOR: Record<Speed, number> = { slow: 0.75, normal: 1, fast: 1.3 };
const SPEED_LABELS: ReadonlyArray<readonly [Speed, string]> = [
  ['slow', 'آهسته'],
  ['normal', 'معمولی'],
  ['fast', 'سریع'],
];

function speakText(text: string, pace: 'word' | 'sentence', factor = 1): Promise<void> {
  // The exact English engine the QA screen uses: resolves only when the phrase
  // is really finished (or failed) — never mid-speech — so narration never
  // truncates the current word. autoRead caps a hung engine at 16 s.
  return new Promise<void>((resolve) => {
    playResponsiveSpeech({
      text,
      locale: NARRATOR_LOCALE,
      rate: narrationRate('en', pace) * factor,
      onError: () => resolve(),
      onDone: () => resolve(),
    });
  });
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export default function ViuUnitScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ unitId?: string }>();
  const unitId = typeof params.unitId === 'string' ? params.unitId : '';
  const found = useMemo(() => findViuUnit(unitId), [unitId]);
  const [tab, setTab] = useState<Tab>('words');
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const questions = useMemo(
    () => (found ? buildUnitPractice(found.unit) : []),
    [found, round],
  );
  const [active, setActive] = useState<number | null>(null);
  const [narrating, setNarrating] = useState(false);
  const [speed, setSpeed] = useState<Speed>('normal');
  const speedRef = useRef<Speed>('normal');
  const cancelRef = useRef<null | (() => void)>(null);
  const practiceCancelRef = useRef<null | (() => void)>(null);
  const scrollRef = useRef<ScrollView>(null);
  const offsetsRef = useRef<number[]>([]);
  const startedRef = useRef(false);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  function narrateFrom(start: number) {
    cancelRef.current?.();
    cancelRef.current = null;
    const words = found?.unit.words ?? [];
    if (start >= words.length) return;
    setNarrating(true);
    const cancel = autoRead(
      words.length - start,
      async (i) => {
        const word = words[start + i];
        await speakText(word.en, 'word', SPEED_FACTOR[speedRef.current]);
        await wait(350);
        await speakText(word.example, 'sentence', SPEED_FACTOR[speedRef.current]);
        if (start + i === words.length - 1) setNarrating(false);
      },
      (i) => {
        const index = start + i;
        setActive(index);
        const y = offsetsRef.current[index];
        if (typeof y === 'number') {
          scrollRef.current?.scrollTo({ y: Math.max(0, y - 12), animated: true });
        }
      },
      850,
      () => {
        setNarrating(false);
        setActive(null);
      },
    );
    cancelRef.current = () => {
      setNarrating(false);
      cancel();
      void stopResponsiveSpeech();
    };
  }

  useEffect(() => {
    if (tab !== 'words') {
      cancelRef.current?.();
      cancelRef.current = null;
      return undefined;
    }
    warmSpeech(NARRATOR_LOCALE);
    if (!startedRef.current && found) {
      startedRef.current = true;
      narrateFrom(0);
    }
    return () => {
      cancelRef.current?.();
      cancelRef.current = null;
    };
  }, [tab, found]);
  useEffect(() => {
    const q = questions[step];
    if (tab !== 'practice' || picked !== null || !q) return undefined;
    const parts: Array<() => void | Promise<void>> = [];
    if (q.spokenFa) {
      parts.push(() => speakPersian(q.spokenFa as string, 0.92 * SPEED_FACTOR[speedRef.current]));
    }
    if (q.spokenEn) {
      parts.push(() => speakText(q.spokenEn as string, 'sentence', SPEED_FACTOR[speedRef.current]));
    }
    if (parts.length === 0) return undefined;
    const cancel = autoRead(parts.length, (i) => parts[i](), undefined, 450);
    practiceCancelRef.current = cancel;
    return () => {
      cancel();
      void stopResponsiveSpeech();
      practiceCancelRef.current = null;
    };
  }, [tab, step, picked, questions, round]);

  if (!found) {
    return (
      <View style={styles.page}>
        <Text style={styles.missing}>این واحد پیدا نشد.</Text>
      </View>
    );
  }
  const { unit } = found;
  const question = questions[step];
  const finished = tab === 'practice' && step >= questions.length;

  const restart = () => {
    setStep(0);
    setPicked(null);
    setScore(0);
    setRound((value) => value + 1);
    setTab('practice');
  };

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="بازگشت"
          onPress={() => router.back()}
          style={styles.back}
        >
          <ChevronLeft size={22} color={HomeColors.accent} />
        </Pressable>
        <View style={styles.headerText}>
          <Text style={styles.title}>واحد {unit.number} · {unit.title}</Text>
          <Text style={styles.subtitle}>{unit.titleEn}</Text>
        </View>
      </View>
      <View style={styles.tabs}>
        {([['words', 'واژه‌ها'], ['practice', 'تمرین'], ['key', 'کلید']] as const).map(([id, label]) => (
          <Pressable
            key={id}
            accessibilityRole="button"
            accessibilityState={{ selected: tab === id }}
            onPress={() => setTab(id)}
            style={[styles.tab, tab === id && styles.tabActive]}
          >
            <Text style={[styles.tabText, tab === id && styles.tabTextActive]}>{label}</Text>
          </Pressable>
        ))}
      </View>
      <ScrollView contentContainerStyle={styles.body}>
        {tab === 'words' && (
          <>
            <View style={styles.narratorBar}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={narrating ? 'توقف نریتور' : 'پخش خودکار نریتور'}
                onPress={() => (narrating ? cancelRef.current?.() : narrateFrom(0))}
                style={styles.narratorButton}
              >
                {narrating ? <Pause size={16} color="#FFFFFF" /> : <Play size={16} color="#FFFFFF" />}
                <Text style={styles.narratorButtonText}>{narrating ? 'توقف' : 'پخش خودکار'}</Text>
              </Pressable>
              <Text style={styles.narratorStatus}>
                {narrating
                  ? 'نریتور هر واژه و سپس جمله‌اش را می‌خواند…'
                  : 'با ورود به واحد، واژه‌ها و جمله‌ها خودکار خوانده می‌شوند'}
              </Text>
            </View>
            <View style={styles.speedRow}>
              <Text style={styles.speedTitle}>سرعتِ پخش</Text>
              {SPEED_LABELS.map(([id, label]) => (
                <Pressable
                  key={id}
                  accessibilityRole="button"
                  accessibilityState={{ selected: speed === id }}
                  onPress={() => setSpeed(id)}
                  style={[styles.speedChip, speed === id && styles.speedChipActive]}
                >
                  <Text style={[styles.speedChipText, speed === id && styles.speedChipTextActive]}>
                    {label}
                  </Text>
                </Pressable>
              ))}
            </View>
            {unit.words.map((word, index) => (
              <Pressable
                key={word.en}
                accessibilityRole="button"
                accessibilityLabel={`شنیدن ${word.en}`}
                onPress={() => narrateFrom(index)}
                onLayout={(event) => {
                  offsetsRef.current[index] = event.nativeEvent.layout.y;
                }}
                style={[styles.wordCard, active === index && styles.wordCardActive]}
              >
                <Text style={styles.wordEn}>{word.en}</Text>
                <Text style={styles.wordFa}>{word.fa}</Text>
                <Text style={styles.wordExample}>{word.example}</Text>
                <Text style={styles.wordExampleFa}>{word.exampleFa}</Text>
              </Pressable>
            ))}
          </>
        )}
        {tab === 'practice' && !finished && question && (
          <>
            <View style={styles.speedRow}>
              <Text style={styles.speedTitle}>سرعتِ پخش</Text>
              {SPEED_LABELS.map(([id, label]) => (
                <Pressable
                  key={id}
                  accessibilityRole="button"
                  accessibilityState={{ selected: speed === id }}
                  onPress={() => setSpeed(id)}
                  style={[styles.speedChip, speed === id && styles.speedChipActive]}
                >
                  <Text style={[styles.speedChipText, speed === id && styles.speedChipTextActive]}>
                    {label}
                  </Text>
                </Pressable>
              ))}
            </View>
            <View style={styles.questionCard}>
            <Text style={styles.questionCount}>
              پرسش {step + 1} از {questions.length}
            </Text>
            <Text
              style={question.kind === 'blank' ? styles.questionBlank : styles.questionPrompt}
            >
              {question.prompt}
            </Text>
            {question.support ? <Text style={styles.questionSupport}>{question.support}</Text> : null}
            {question.options.map((option, index) => {
              const state =
                picked === null
                  ? 'idle'
                  : index === question.correctIndex
                    ? 'correct'
                    : index === picked
                      ? 'wrong'
                      : 'idle';
              return (
                <Pressable
                  key={option}
                  accessibilityRole="button"
                  disabled={picked !== null}
                  onPress={() => {
                    setPicked(index);
                    if (index === question.correctIndex) setScore((value) => value + 1);
                  }}
                  style={[
                    styles.option,
                    state === 'correct' && styles.optionCorrect,
                    state === 'wrong' && styles.optionWrong,
                  ]}
                >
                  <Text
                    style={[
                      styles.optionText,
                      state === 'correct' && styles.optionTextStrong,
                      state === 'wrong' && styles.optionTextStrong,
                    ]}
                  >
                    {option}
                  </Text>
                  {state === 'correct' ? <CheckCircle2 size={18} color="#059669" /> : null}
                  {state === 'wrong' ? <XCircle size={18} color="#DC2626" /> : null}
                </Pressable>
              );
            })}
            {picked !== null && (
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setStep((value) => value + 1);
                  setPicked(null);
                }}
                style={styles.nextButton}
              >
                <Text style={styles.nextText}>{step + 1 === questions.length ? 'پایان' : 'پرسش بعدی'}</Text>
              </Pressable>
            )}
            </View>
          </>
        )}
        {tab === 'practice' && finished && (
          <View style={styles.doneCard}>
            <Text style={styles.doneTitle}>آفرین!</Text>
            <Text style={styles.doneScore}>
              {score} از {questions.length} پاسخ درست
            </Text>
            <Pressable accessibilityRole="button" onPress={restart} style={styles.nextButton}>
              <RotateCcw size={16} color="#FFFFFF" />
              <Text style={styles.nextText}>تمرین دوباره</Text>
            </Pressable>
          </View>
        )}
        {tab === 'key' &&
          questions.map((item, index) => (
            <View key={item.id} style={styles.keyRow}>
              <Text style={styles.keyNumber}>{index + 1}</Text>
              <View style={styles.keyTexts}>
                <Text style={styles.keyPrompt}>{item.prompt}</Text>
                <Text style={styles.keyAnswer}>{item.answer}</Text>
              </View>
            </View>
          ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F8FAFC' },
  header: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  back: { padding: 6 },
  headerText: { flex: 1 },
  title: { fontFamily: Typography.boldFontFamily, fontWeight: '400', fontSize: 17, color: '#111827', textAlign: 'right' },
  subtitle: { fontFamily: Typography.latinFontFamily, fontSize: 12, color: '#6B7280', textAlign: 'right', writingDirection: 'ltr', marginTop: 2 },
  missing: { fontFamily: Typography.fontFamily, textAlign: 'center', marginTop: 40, color: '#6B7280' },
  tabs: {
    flexDirection: 'row-reverse',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
  },
  tabActive: { backgroundColor: HomeColors.accent },
  tabText: { fontFamily: Typography.mediumFontFamily, color: '#475569', fontSize: 13 },
  tabTextActive: { color: '#FFFFFF' },
  body: { padding: 16, gap: 10 },
  narratorBar: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#EEF2FF',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },
  narratorButton: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
    backgroundColor: HomeColors.accent,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  narratorButtonText: { fontFamily: Typography.mediumFontFamily, color: '#FFFFFF', fontSize: 12 },
  narratorStatus: {
    flex: 1,
    fontFamily: Typography.fontFamily,
    color: '#3730A3',
    fontSize: 11,
    textAlign: 'right',
    writingDirection: 'rtl',
    lineHeight: 18,
  },
  speedRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  speedTitle: { fontFamily: Typography.mediumFontFamily, color: '#64748B', fontSize: 11 },
  speedChip: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  speedChipActive: { backgroundColor: HomeColors.accent, borderColor: HomeColors.accent },
  speedChipText: { fontFamily: Typography.mediumFontFamily, color: '#475569', fontSize: 11 },
  speedChipTextActive: { color: '#FFFFFF' },
  wordCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 6,
  },
  wordCardActive: { borderColor: HomeColors.accent, borderWidth: 2 },
  wordEn: {
    fontFamily: Typography.latinFontFamily,
    fontSize: 18,
    fontWeight: '800',
    color: HomeColors.accent,
    textAlign: 'left',
    writingDirection: 'ltr',
  },
  wordFa: { fontFamily: Typography.boldFontFamily, fontWeight: '400', fontSize: 15, color: '#111827', textAlign: 'right', writingDirection: 'rtl' },
  wordExample: {
    fontFamily: Typography.latinFontFamily,
    fontSize: 13,
    color: '#374151',
    textAlign: 'left',
    writingDirection: 'ltr',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 8,
  },
  wordExampleFa: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'right',
    writingDirection: 'rtl',
    lineHeight: 22,
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 10,
  },
  questionCount: { fontFamily: Typography.mediumFontFamily, color: '#9CA3AF', fontSize: 12, textAlign: 'right' },
  questionPrompt: {
    fontFamily: Typography.boldFontFamily,
    fontWeight: '400',
    fontSize: 16,
    color: '#111827',
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  questionBlank: {
    fontFamily: Typography.latinFontFamily,
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'left',
    writingDirection: 'ltr',
  },
  questionSupport: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'right',
    writingDirection: 'rtl',
    lineHeight: 22,
  },
  option: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F8FAFC',
  },
  optionCorrect: { borderColor: '#059669', backgroundColor: '#ECFDF5' },
  optionWrong: { borderColor: '#DC2626', backgroundColor: '#FEF2F2' },
  optionText: { fontFamily: Typography.mediumFontFamily, fontSize: 14, color: '#374151', flex: 1, textAlign: 'right' },
  optionTextStrong: { fontFamily: Typography.boldFontFamily, fontWeight: '400' },
  nextButton: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: HomeColors.accent,
    borderRadius: 12,
    paddingVertical: 12,
  },
  nextText: { fontFamily: Typography.mediumFontFamily, color: '#FFFFFF', fontSize: 14 },
  doneCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 10,
    alignItems: 'center',
  },
  doneTitle: { fontFamily: Typography.boldFontFamily, fontWeight: '400', fontSize: 20, color: '#059669' },
  doneScore: { fontFamily: Typography.fontFamily, fontSize: 14, color: '#374151' },
  keyRow: {
    flexDirection: 'row-reverse',
    gap: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'flex-start',
  },
  keyNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: HomeColors.accentSoft,
    color: HomeColors.accent,
    fontFamily: Typography.numberFontFamily,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 24,
  },
  keyTexts: { flex: 1, gap: 4 },
  keyPrompt: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    color: '#374151',
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  keyAnswer: {
    fontFamily: Typography.fontFamily,
    fontSize: 13,
    color: HomeColors.accent,
    textAlign: 'left',
    writingDirection: 'ltr',
  },
});
