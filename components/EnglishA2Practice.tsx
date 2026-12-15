import React from 'react';
import type { StyleProp, TextStyle } from 'react-native';
import type { SentenceLesson } from '@/lib/courseContent';
import {
  englishA2Production,
  englishA2ProductionLabel,
  englishA2ProductionRevision,
  englishA2Skills,
} from '@/lib/englishA2Practice';
import { EnglishPalette as Palette } from '@/components/EnglishSupplementTask';
import ProductionTask from './ProductionTask';
import StarterA1Skill from './StarterA1Skill';

export function EnglishA2SkillSlot({
  lessonId,
  stage,
  onSpeak,
}: {
  lessonId: string;
  stage: number;
  onSpeak: (text: string, rate?: number) => void;
}) {
  if (stage !== 2 && stage !== 7) return null;
  const kind = stage === 2 ? 'listening' : 'reading';
  const tasks = englishA2Skills(lessonId).filter(task => task.kind === kind);
  if (!tasks.length) return null;
  return (
    <>
      {tasks.map(task => (
        <StarterA1Skill
          key={`${lessonId}-a2-${task.kind}`}
          task={task}
          headingFa={
            task.kind === 'reading'
              ? 'تمرین اختیاری A2 · درک مطلب در متن تازه'
              : 'تمرین اختیاری A2 · درک شنیداری در پیام تازه'
          }
          onSpeak={(text, rate) => onSpeak(text, rate)}
        />
      ))}
    </>
  );
}

export function EnglishA2ProductionSlot({
  lesson,
  onSpeak,
  foreignStyle,
}: {
  lesson: SentenceLesson;
  onSpeak: (text: string) => void;
  foreignStyle: StyleProp<TextStyle>;
}) {
  const prompt = englishA2Production(lesson.id);
  if (!prompt) return null;
  return (
    <ProductionTask
      key={`${lesson.id}-a2-production`}
      source={lesson}
      explicit={prompt}
      levelLabel={englishA2ProductionLabel(lesson.id)}
      titleFa="کاربرد و تولید پیوسته · A2"
      contentRevision={englishA2ProductionRevision(lesson.id)}
      examples={lesson.sentences.map(sentence => ({ text: sentence.en, fa: sentence.fa }))}
      onSpeak={onSpeak}
      foreignStyle={foreignStyle}
      accent={Palette.primary}
    />
  );
}
