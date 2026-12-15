import { enrichArabicPreA1 } from '../languages/preA1Practical/arabic';
import { appendArabicCorePair } from '../preA1CoreSentencePairs';
import type { ArabicLesson } from './content';
import { ARABIC_PRE_A1_PART1 } from './preA1Part1';
import { ARABIC_PRE_A1_PART2 } from './preA1Part2';

export const ARABIC_PRE_A1_LESSONS: ArabicLesson[] = [
  ...ARABIC_PRE_A1_PART1.map(lesson => appendArabicCorePair(enrichArabicPreA1(lesson))),
  ...ARABIC_PRE_A1_PART2.map(lesson => appendArabicCorePair(enrichArabicPreA1(lesson))),
].sort((a, b) => a.order - b.order);
