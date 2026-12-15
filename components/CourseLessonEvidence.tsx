import { LocalizedText as Text, LocalizedTextInput as TextInput } from '@/components/LocalizedText';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Check, Volume2 } from 'lucide-react-native';
import { type AssessmentSample } from '@/lib/lessonAssessment';
import { type Task } from '@/lib/englishSupplement/content';
import { russianEvidenceFor, turkishEvidenceFor, scriptEvidenceFor } from '@/lib/lessonScriptEvidence';
import { loadCourseLessonEvidence, recordCourseLessonEvidence } from '@/lib/lessonEvidence';
import { playStarterSpeech, stopStarterSpeech } from '@/lib/starterSpeech';
import { narrationRate } from '@/lib/narration';
import { Typography } from '@/lib/theme';

// Same centred assessment column as every language (components/assessmentLayout.ts: 560px); kept local so
// the RU/TR bundle never drags the English task module graph in.
const ASSESSMENT_MAX_WIDTH = 560;
const Palette = {
  primary: '#5146E5', primaryDark: '#3730A3', primarySoft: '#E9E7FF',
  ink: '#211A68', text: '#475569', muted: '#7C8AA5', border: '#E3E7F3',
  surface: '#FFFFFF', surfaceMuted: '#F3F2FF', success: '#07886A', successSoft: '#ECFDF8', danger: '#B4233B',
} as const;

const contentDirection = (value: string) => /[\u0600-\u06FF]/.test(value)
  ? { textAlign: 'right' as const, writingDirection: 'rtl' as const }
  : { fontFamily: Typography.latinFontFamily, textAlign: 'left' as const, writingDirection: 'ltr' as const };

/**
 * Russian stress marks and the Turkish dotted İ do not survive what a learner types.
 * Normalise both sides the same way: strip combining marks, unify ё/yo and dotted/dotless i,
 * then compare as plain text. Persian answers go through the same pipe unchanged.
 */
// Latin answers keep their accents (ä/é/ñ/ß are typable everywhere); edge punctuation may differ in what a
// learner types — Spanish pairs ¡…! with ¿…?, and quotes may wrap the sentence.
const EDGE_PUNCTUATION = /^[.!?¡¿،؛:«»“”"'()\-–—…]+|[.!?¡¿،؛:«»“”"'()\-–—…]+$/g;
function makeNormalizer(language: 'ru' | 'tr' | 'de' | 'fr' | 'es') {
  return (value: string): string => {
    let text = value.normalize('NFKC');
    if (language === 'ru') text = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ё/gi, 'е');
    if (language === 'tr') text = text.replace(/İ/g, 'i').replace(/I/g, 'ı');
    // French accents, Spanish tildes and German umlauts are awkward on a Persian keyboard — fold them to
    // their base letters, and fold ß to ss (NFD does not decompose it).
    if (language === 'de') text = text.replace(/ß/gi, 'ss');
    if (language === 'de' || language === 'fr' || language === 'es') text = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return text
      .toLocaleLowerCase(language)
      .replace(/[’‘]/g, "'")
      .replace(/[.!?،؛:«»“”"']+$/g, '')
      .replace(EDGE_PUNCTUATION, '')
      .replace(/\s+/g, ' ')
      .trim();
  };
}

function skillLabel(skill: Task['skill']): string {
  if (skill === 'listening') return 'شنیداری';
  if (skill === 'writing') return 'نوشتاری';
  if (skill === 'reading') return 'درک مطلب';
  return 'دستور و واژگان';
}

/**
 * «سنجش کوتاه» for the Russian, Turkish and European starter (de/fr/es) A2 lessons, same contract as the
 * English/Arabic evidence pages: explicit per-task evidence, stored per lesson, restored on return, speech
 * must finish before a listening answer counts. Nothing here grades speaking — answers are checked, voice is only played.
 */
export function CourseLessonEvidence({ language, locale, lesson, onPassed, attemptEvidence, onAttemptResult, onProgress }: {
  language: 'ru' | 'tr' | 'de' | 'fr' | 'es';
  locale: string;
  lesson: { id: string; sentences: readonly AssessmentSample[] };
  onPassed: () => void;
  attemptEvidence?: Record<string, boolean>;
  onAttemptResult?: (taskId: string, correct: boolean) => void;
  onProgress?: (correct: number, total: number) => void;
}) {
  const tasks = useMemo(
    () => (language === 'ru' ? russianEvidenceFor(lesson) : language === 'tr' ? turkishEvidenceFor(lesson) : scriptEvidenceFor(language)(lesson)),
    [language, lesson],
  );

  const initialAttemptEvidence = useRef(attemptEvidence);
  const isNewAttempt = initialAttemptEvidence.current !== undefined;
  const activeRef = useRef(false);
  const [done, setDone] = useState<Record<string, boolean>>(initialAttemptEvidence.current ?? {});
  const doneRef = useRef(done);
  const [heardMap, setHeardMap] = useState<Record<string, boolean>>({});
  const heardRef = useRef(heardMap);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(!isNewAttempt);
  const [loadError, setLoadError] = useState('');
  const [speechError, setSpeechError] = useState('');
  const onPassedRef = useRef(onPassed);
  const onProgressRef = useRef(onProgress);
  doneRef.current = done;
  heardRef.current = heardMap;

  const normalize = useMemo(() => makeNormalizer(language), [language]);

  useEffect(() => { onPassedRef.current = onPassed; }, [onPassed]);
  useEffect(() => { onProgressRef.current = onProgress; }, [onProgress]);

  useEffect(() => { onProgressRef.current?.(tasks.filter(item => !!done[item.id]).length, tasks.length); }, [done, tasks]);

  useEffect(() => {
    activeRef.current = true;
    return () => { activeRef.current = false; void stopStarterSpeech(); };
  }, []);

  useEffect(() => {
    if (tasks.length === 0) {
      onPassedRef.current();
      setLoading(false);
      return;
    }
    if (isNewAttempt) {
      if (tasks.every(item => !!initialAttemptEvidence.current?.[item.id])) onPassedRef.current();
      setLoading(false);
      return;
    }
    let active = true;
    void loadCourseLessonEvidence(language, lesson.id)
      .then(saved => {
        if (!active) return;
        const restored = Object.fromEntries(tasks.map(item => {
          const result = saved[item.id];
          return [item.id, !!result?.correct && (item.skill !== 'listening' || result.heard)];
        }));
        doneRef.current = restored;
        setDone(restored);
        setLoading(false);
        setLoadError('');
        if (tasks.every(item => restored[item.id])) onPassedRef.current();
      })
      .catch(() => {
        if (!active) return;
        setLoadError('سنجش ذخیره‌شده خوانده نشد؛ برای حفظ اطلاعات، پاسخ تازه ثبت نمی‌شود.');
        setLoading(false);
      });
    return () => { active = false; };
  }, [isNewAttempt, language, lesson.id, tasks]);

  async function submitCheck(task: Task, rawAnswer: string) {
    const heard = task.skill !== 'listening' ? true : Boolean(heardRef.current[task.id]);
    if (task.skill === 'listening' && !heard) {
      setNotes(prev => ({ ...prev, [task.id]: 'ابتدا پیام صوتی این پرسش را تا پایان گوش دهید.' }));
      return;
    }
    const normalizedInput = normalize(rawAnswer);
    const isCorrect = !!normalizedInput && task.answers.some(answer =>
      task.caseSensitive ? answer === rawAnswer.trim() : normalize(answer) === normalizedInput);

    try { await recordCourseLessonEvidence(language, lesson.id, task.id, task.skill, isCorrect, heard); }
    catch { setNotes(prev => ({ ...prev, [task.id]: 'پاسخ ذخیره نشد؛ دوباره تلاش کنید.' })); return; }
    if (!activeRef.current) return;

    if (!isCorrect) {
      setNotes(prev => ({ ...prev, [task.id]: task.explanation }));
      return;
    }

    const next = { ...doneRef.current, [task.id]: true };
    doneRef.current = next;
    setDone(next);
    setNotes(prev => ({ ...prev, [task.id]: '' }));
    if (isNewAttempt) onAttemptResult?.(task.id, true);
    if (tasks.every(item => next[item.id])) onPassedRef.current();
  }

  return <View style={styles.column}>
    <Text style={styles.heading}>سنجش کوتاه پایان درس</Text>
    <Text style={styles.text}>برای پایان این درس، به هر {tasks.length.toLocaleString('fa-IR')} سنجشِ مرتبط با هدف‌هایش پاسخ درست دهید. شنیداری پس از پخش کامل ثبت می‌شود. نوشتن این بخش بازنویسیِ کنترل‌شده است، نه تولید آزاد؛ گفتار خودکار نمره‌گذاری نمی‌شود.</Text>
    {loading ? <Text style={styles.text}>در حال بازیابی پاسخ‌های ذخیره‌شده…</Text> : null}
    {!!loadError && <Text accessibilityRole="alert" style={styles.error}>{loadError}</Text>}
    {!!speechError && <Text accessibilityRole="alert" style={styles.error}>{speechError}</Text>}
    {!loading && !loadError && tasks.map(task => done[task.id]
      ? <Text key={task.id} style={styles.done}>{skillLabel(task.skill)}: ثبت شد ✓</Text>
      : <View key={task.id} style={styles.card}>
          <View style={styles.cardHead}><Text style={styles.skillBadge}>{skillLabel(task.skill)}</Text>{task.audio ? <View style={styles.audioChip}><Text style={styles.audioChipText}>استماع</Text></View> : null}</View>
          {task.source ? <View style={styles.sourceBox}><Text style={[styles.sourceText, contentDirection(task.source)]}>{task.source}</Text></View> : null}
          <Text style={styles.prompt}>{task.prompt}</Text>
          {task.audio ? <Pressable accessibilityRole="button" accessibilityLabel={heardMap[task.id] ? 'پخش دوبارهٔ پیام شنیداری' : 'شنیدن پیام شنیداری'} onPress={() => {
            setSpeechError('');
            void playStarterSpeech(locale, task.audio!, narrationRate(locale, 'listen'), () => setSpeechError('پخش صدا در دسترس نیست؛ تنظیمات گفتار دستگاه را بررسی کنید.'), undefined, () => { if (activeRef.current) setHeardMap(prev => ({ ...prev, [task.id]: true })); });
          }} style={styles.audioBtn}><Volume2 size={16} color="#FFFFFF" /><Text style={styles.audioBtnText}>{heardMap[task.id] ? 'پخش دوباره (شنیده شد ✓)' : 'شنیدن پیام'}</Text></Pressable> : null}
          {task.options?.length ? <View style={styles.optionList}>
            {task.options.map((option, index) => <Pressable key={`${task.id}-${index}`} accessibilityRole="radio" onPress={() => void submitCheck(task, option)} style={styles.optionBtn}><Text style={[styles.optionText, contentDirection(option)]}>{option}</Text></Pressable>)}
          </View> : <View style={styles.inputWrap}>
            <TextInput accessibilityLabel={task.prompt} value={drafts[task.id] ?? ''} onChangeText={value => { setDrafts(prev => ({ ...prev, [task.id]: value })); setNotes(prev => (prev[task.id] ? { ...prev, [task.id]: '' } : prev)); }} autoCapitalize="none" autoCorrect={false} maxLength={500} placeholder="پاسخ خود را بنویسید" placeholderTextColor={Palette.muted} style={[styles.input, contentDirection(task.answers[0] ?? '')]} />
            <Pressable accessibilityRole="button" accessibilityState={{ disabled: !(drafts[task.id] ?? '').trim() || (task.skill === 'listening' && !heardMap[task.id]) }} disabled={!(drafts[task.id] ?? '').trim() || (task.skill === 'listening' && !heardMap[task.id])} onPress={() => void submitCheck(task, drafts[task.id] ?? '')} style={[styles.submitBtn, (!(drafts[task.id] ?? '').trim() || (task.skill === 'listening' && !heardMap[task.id])) && styles.disabled]}><Check size={16} color="#FFFFFF" /><Text style={styles.submitBtnText}>بررسی پاسخ</Text></Pressable>
          </View>}
          {notes[task.id] ? <Text style={styles.hint}>{notes[task.id]}</Text> : null}
        </View>)}
  </View>;
}

const styles = StyleSheet.create({
  column: { width: '100%', maxWidth: ASSESSMENT_MAX_WIDTH, alignSelf: 'center', alignItems: 'stretch', gap: 10, marginTop: 18 },
  heading: { fontFamily: Typography.boldFontFamily, color: Palette.ink, fontSize: 19, lineHeight: 28, fontWeight: '400', textAlign: 'center', writingDirection: 'rtl' },
  text: { fontFamily: Typography.fontFamily, color: Palette.text, fontSize: 14, lineHeight: 24, textAlign: 'center', writingDirection: 'rtl' },
  error: { fontFamily: Typography.fontFamily, color: Palette.danger, fontSize: 13, lineHeight: 22, textAlign: 'center', writingDirection: 'rtl' },
  done: { fontFamily: Typography.fontFamily, color: Palette.success, fontSize: 13, lineHeight: 22, textAlign: 'center', writingDirection: 'rtl', backgroundColor: Palette.successSoft, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 12 },
  card: { borderRadius: 17, borderWidth: 1, borderColor: Palette.border, backgroundColor: Palette.surface, padding: 16, gap: 10, shadowColor: '#211A68', shadowOpacity: 0.035, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 1 },
  cardHead: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  skillBadge: { alignSelf: 'flex-end', fontFamily: Typography.boldFontFamily, fontSize: 11, color: Palette.primaryDark, backgroundColor: Palette.primarySoft, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  audioChip: { backgroundColor: Palette.primarySoft, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  audioChipText: { fontFamily: Typography.fontFamily, fontSize: 11, color: Palette.primaryDark },
  sourceBox: { backgroundColor: Palette.surfaceMuted, borderRadius: 12, padding: 12 },
  sourceText: { fontFamily: Typography.latinFontFamily, fontSize: 13, lineHeight: 22, color: Palette.ink },
  prompt: { fontFamily: Typography.fontFamily, fontSize: 15, lineHeight: 25, color: Palette.ink, textAlign: 'center', writingDirection: 'rtl' },
  audioBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: Palette.primary, borderRadius: 12, paddingVertical: 11, paddingHorizontal: 12, alignSelf: 'stretch' },
  audioBtnText: { fontFamily: Typography.fontFamily, color: '#FFFFFF', fontSize: 14 },
  optionList: { gap: 8 },
  optionBtn: { borderWidth: 1, borderColor: Palette.primary, backgroundColor: Palette.primarySoft, borderRadius: 12, paddingVertical: 12, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center', minHeight: 48 },
  optionText: { fontFamily: Typography.fontFamily, fontSize: 14, lineHeight: 23, color: Palette.primaryDark },
  inputWrap: { gap: 8 },
  input: { fontFamily: Typography.latinFontFamily, fontSize: 15, lineHeight: 23, color: Palette.ink, backgroundColor: Palette.surfaceMuted, borderColor: Palette.border, borderWidth: 1, borderRadius: 12, padding: 13, minHeight: 48 },
  submitBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: Palette.primary, borderRadius: 12, paddingVertical: 12, minHeight: 48 },
  submitBtnText: { fontFamily: Typography.fontFamily, color: '#FFFFFF', fontSize: 14 },
  disabled: { opacity: 0.48 },
  hint: { fontFamily: Typography.fontFamily, fontSize: 12, lineHeight: 21, color: Palette.danger, textAlign: 'right', writingDirection: 'rtl' },
});
