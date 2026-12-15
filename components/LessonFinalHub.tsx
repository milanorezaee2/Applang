import { LocalizedText as Text } from '@/components/LocalizedText';
import { type ReactNode, useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { CheckCircle2, ClipboardCheck, Mic2, MessageCircle } from 'lucide-react-native';
import { Typography } from '@/lib/theme';
import { ASSESSMENT_MAX_WIDTH } from '@/components/assessmentLayout';
import { EnglishPalette as Palette } from '@/components/EnglishSupplementTask';
import { preA1DialoguePreview, preA1ExpectedQuestionAnswer, preA1QuestionPreview, preA1StageLabel } from '@/lib/preA1LessonChain';

/**
 * The closing stages of a lesson: «سنجش کوتاه» and then «آزمون گفتاری».
 * The timed «دور سریع» round that used to sit before them is gone, so there is no
 * modal, no timer and no extra entry button left anywhere in the lesson flow.
 */
export type FinalSectionId = 'speak' | 'checks';

export interface FinalSection {
  id: FinalSectionId;
  title: string;
  /** One short line under the title; keep it to a single sentence. */
  subtitle: string;
  done?: boolean;
  render: () => ReactNode;
}

const ICONS: Record<FinalSectionId, typeof Mic2> = { speak: Mic2, checks: ClipboardCheck };

/** Deliberately identical to every other stage of the lesson: round icon, stage title, one short line, then the content. */
type ChainLesson = { title: string; subtitle?: string; sentences: readonly unknown[]; dialogue?: readonly unknown[]; checks?: readonly unknown[] };

export default function LessonFinalHub({ sections, only, lesson }: { sections: FinalSection[]; only: FinalSectionId; lesson?: ChainLesson }) {
  const current = sections.find(section => section.id === only) ?? sections[0];
  const [answerShown, setAnswerShown] = useState(false);
  useEffect(() => setAnswerShown(false), [lesson?.title, current?.id]);
  if (!current) return null;
  const Icon = ICONS[current.id];
  const chain = lesson ? preA1ExpectedQuestionAnswer(lesson) : null;
  const questionPreview = lesson ? preA1QuestionPreview(lesson) : null;
  const dialoguePreview = lesson ? preA1DialoguePreview(lesson.dialogue) : null;
  return (
    <View style={styles.wrap}>
      <View style={styles.bigIcon}><Icon size={33} color={Palette.primary} /></View>
      <View style={styles.titleRow}>
        <Text style={styles.stageTitle}>{only === 'checks' ? 'پرسش و پاسخ درس' : current.title}</Text>
        {current.done ? <CheckCircle2 size={20} color={Palette.success} /> : null}
      </View>
      <Text style={styles.stageDesc}>{current.subtitle}</Text>
      {only === 'checks' ? (
        <View style={styles.qaPath}>
          <View style={styles.qaPathHeader}>
            <MessageCircle size={18} color={Palette.primary} />
          <Text style={styles.qaPathTitle}>پرسش و پاسخ همین درس</Text>
          </View>
          <Text style={styles.qaPathText}>{chain ? `${preA1StageLabel(chain)} · ${chain.outcomeFa}` : 'سؤال را بفهم، پاسخ مناسب را انتخاب کن و بعد پاسخ خودت را بساز.'}</Text>
          <Text style={styles.qaPathSteps}>{chain ? `مرحله‌های این درس: ${chain.coveredPhases.join('، ')} · پیش‌نیاز: ${chain.prerequisiteFa}` : 'واژه ← عبارت ← جمله ← پرسش ← پاسخ ← مکالمه ← مرور'}</Text>
          {questionPreview ? <View style={styles.qaExercise}>
            <Text style={styles.qaPreview}>سؤال تمرینی: {questionPreview.promptFa}</Text>
            {answerShown ? <Text style={styles.qaAnswer}>پاسخ: {questionPreview.answer}</Text> : null}
            <Pressable accessibilityRole="button" onPress={() => setAnswerShown(value => !value)} style={styles.qaButton}>
              <Text style={styles.qaButtonText}>{answerShown ? 'پنهان‌کردن پاسخ' : 'نمایش پاسخ'}</Text>
            </Pressable>
          </View> : null}
          {dialoguePreview ? <View style={styles.dialoguePreview}>
            <Text style={styles.qaPreview}>مکالمهٔ همین درس:</Text>
            <Text style={styles.dialogueLine}>هم‌صحبت: {dialoguePreview.partner}</Text>
            <Text style={styles.dialogueLine}>زبان‌آموز: {dialoguePreview.learner}</Text>
          </View> : null}
        </View>
      ) : null}
      <View style={styles.body}>
        <View style={styles.column}>{current.render()}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: '100%', alignItems: 'center' },
  bigIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: Palette.primarySoft, borderWidth: 1, borderColor: '#DDE2FF', alignItems: 'center', justifyContent: 'center', marginVertical: 18 },
  // Centred in every language: rounded icon, title and one line, then the assessment column.
  titleRow: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'center', gap: 8, alignSelf: 'center', maxWidth: ASSESSMENT_MAX_WIDTH },
  stageTitle: { fontFamily: Typography.boldFontFamily, fontSize: 25, lineHeight: 36, fontWeight: '400', color: Palette.ink, textAlign: 'center', writingDirection: 'rtl' },
  stageDesc: { fontFamily: Typography.fontFamily, fontSize: 13, color: Palette.text, textAlign: 'center', writingDirection: 'rtl', alignSelf: 'center', maxWidth: ASSESSMENT_MAX_WIDTH, lineHeight: 23, marginTop: 8 },
  qaPath: { width: '100%', maxWidth: ASSESSMENT_MAX_WIDTH, marginTop: 14, padding: 13, borderRadius: 16, borderWidth: 1, borderColor: '#DDE2FF', backgroundColor: '#F3F5FF', gap: 5 },
  qaPathHeader: { flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'center', gap: 7 },
  qaPathTitle: { fontFamily: Typography.boldFontFamily, fontSize: 16, color: Palette.primary, textAlign: 'center', writingDirection: 'rtl' },
  qaPathText: { fontFamily: Typography.fontFamily, fontSize: 12, lineHeight: 21, color: Palette.text, textAlign: 'center', writingDirection: 'rtl' },
  qaPathSteps: { fontFamily: Typography.fontFamily, fontSize: 11, lineHeight: 20, color: Palette.primary, textAlign: 'center', writingDirection: 'rtl' },
  qaPreview: { fontFamily: Typography.fontFamily, fontSize: 11, lineHeight: 20, color: Palette.ink, textAlign: 'right', writingDirection: 'rtl', marginTop: 3 },
  qaExercise: { marginTop: 3, gap: 7 },
  qaAnswer: { fontFamily: Typography.boldFontFamily, fontSize: 13, lineHeight: 22, color: Palette.primary, textAlign: 'right', writingDirection: 'rtl' },
  qaButton: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 10, backgroundColor: Palette.primary },
  qaButtonText: { fontFamily: Typography.fontFamily, fontSize: 11, color: '#FFF', textAlign: 'center', writingDirection: 'rtl' },
  dialoguePreview: { marginTop: 5, paddingTop: 7, borderTopWidth: 1, borderTopColor: '#DDE2FF', gap: 3 },
  dialogueLine: { fontFamily: Typography.fontFamily, fontSize: 11, lineHeight: 20, color: Palette.ink, textAlign: 'right', writingDirection: 'rtl' },
  body: { width: '100%', alignItems: 'center', paddingTop: 12, paddingBottom: 8 },
  column: { width: '100%', maxWidth: ASSESSMENT_MAX_WIDTH, alignSelf: 'center', alignItems: 'stretch', minWidth: 0 },
});
