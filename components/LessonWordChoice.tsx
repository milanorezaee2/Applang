import { LocalizedText as Text } from '@/components/LocalizedText';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Typography } from '@/lib/theme';
import { wordChoiceOptions, type WordChoiceItem } from '@/lib/wordChoice';
export { wordChoiceOptions } from '@/lib/wordChoice';
export type LessonWordChoiceItem = WordChoiceItem;

/**
 * One «انتخاب واژه» interaction shared across all eight courses; starter lessons keep their
 * existing wrapper and wording, while each language uses the same per-item choice behavior.
 *
 * The Persian meaning is the prompt and four items from the *same lesson* are the options, so the
 * distractors are always words the learner is actually studying. Nothing here is authored per
 * language: the content comes from the lesson, and only the writing direction and the typeface
 * follow the language, which is what makes the page feel native in each course.
 *
 * A standalone word cannot be scrambled into a sentence, so this page replaces the sentence builder
 * for word-track lessons and for very short expressions — exactly the rule the starter courses use.
 */
export type WordChoiceLanguage = 'en' | 'ru' | 'de' | 'fr' | 'es' | 'tr' | 'ar' | 'iq';

/** Right-to-left scripts need their own direction and typeface; Latin/Cyrillic stay left-to-right. */
const RTL_LANGUAGES: readonly WordChoiceLanguage[] = ['ar', 'iq'];

const OPTION_FONT: Record<WordChoiceLanguage, string> = {
  en: 'Times New Roman',
  ru: 'Times New Roman',
  de: 'Times New Roman',
  fr: 'Times New Roman',
  es: 'Times New Roman',
  tr: 'Times New Roman',
  ar: 'Beiruti',
  iq: 'Beiruti',
};

export function LessonWordChoice({ language, item, items, courseItems, unit = 'واژه' }: {
  language: WordChoiceLanguage;
  item: LessonWordChoiceItem;
  items: readonly LessonWordChoiceItem[];
  /** Same-language course content used only when this lesson has too few distinct distractors. */
  courseItems?: readonly LessonWordChoiceItem[];
  /** «واژه» for standalone words, «عبارت» for short expressions — matches the course's own wording. */
  unit?: string;
}) {
  const rtl = RTL_LANGUAGES.includes(language);
  const options = useMemo(() => wordChoiceOptions(item, items, courseItems), [item, items, courseItems]);
  const [selection, setSelection] = useState<{ itemId: string; option: string } | null>(null);
  // Key the answer to this sentence instead of clearing it in a later effect. When the learner
  // moves between words quickly, an old choice can never leak into the newly active item.
  const selected = selection?.itemId === item.id ? selection.option : null;
  const correct = selected === item.text;
  return <View style={s.card}>
    <Text style={s.title}>{`گزینهٔ این ${unit} را انتخاب کن`}</Text>
    <Text style={s.question}>{item.fa}</Text>
    <View style={s.options}>
      {options.map(option => (
        <Pressable
          key={option}
          accessibilityRole="button"
          accessibilityLabel={`گزینه: ${option}`}
          accessibilityState={{ selected: selected === option }}
          onPress={() => setSelection({ itemId: item.id, option })}
          style={[s.option, selected === option && (correct ? s.selectedRight : s.selectedWrong)]}
        >
          <Text style={[s.optionText, { fontFamily: OPTION_FONT[language], writingDirection: rtl ? 'rtl' : 'ltr' }]}>{option}</Text>
        </Pressable>
      ))}
    </View>
    {selected !== null && (
      <Text accessibilityLiveRegion="polite" style={[s.feedback, { color: correct ? '#13805D' : '#B14F2B' }]}>
        {correct ? 'درست است!' : `برای این ${unit} گزینهٔ دیگری ثبت شده است؛ دوباره تلاش کنید.`}
      </Text>
    )}
  </View>;
}

const s = StyleSheet.create({
  card: { width: '100%', marginTop: 18, borderRadius: 18, borderWidth: 1, borderColor: '#E1E4F0', backgroundColor: '#fff', padding: 16, gap: 12 },
  title: { fontFamily: 'Beiruti', fontSize: 15, color: '#5148C8', textAlign: 'right' },
  question: { fontFamily: Typography.boldFontFamily, fontSize: 19, lineHeight: 28, color: '#202039', textAlign: 'right', backgroundColor: '#F6F5FF', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 9 },
  options: { flexDirection: 'row-reverse', flexWrap: 'wrap', justifyContent: 'space-between', gap: 9 },
  option: { flexBasis: '47%', flexGrow: 1, minHeight: 50, borderRadius: 14, borderWidth: 1, borderColor: '#DCE0EE', paddingHorizontal: 12, paddingVertical: 10, justifyContent: 'center' },
  selectedRight: { borderColor: '#5148C8', backgroundColor: '#F1EFFF' },
  selectedWrong: { borderColor: '#B14F2B', backgroundColor: '#FDF1EC' },
  optionText: { fontSize: 15, color: '#202039', textAlign: 'center' },
  feedback: { fontFamily: Typography.fontFamily, fontSize: 15, textAlign: 'right' },
});
