import {isArabicA1Core, ARABIC_A1_ASSESSMENT_REVISION} from './arabic/a1Scope';
import { SENTENCE_LESSONS, type SentenceLesson } from './courseContent';
import type { ArabicLesson } from './arabic/content';
import type { IraqiLesson } from './iraqi/content';
import type { Task } from './englishSupplement/content';
import { CORE_LESSON_EVIDENCE } from './englishFoundationEvidence';
import { expandedEvidenceTasks } from './lessonAssessment';
import { PRE_A1_CORE_QUESTION_PRODUCTION, PRE_A1_CORE_SENTENCE_EXPANSION } from './preA1QuestionProduction';
export { russianEvidenceFor, turkishEvidenceFor, germanEvidenceFor, frenchEvidenceFor, spanishEvidenceFor, scriptEvidenceFor, currentRussianEvidenceComplete, currentTurkishEvidenceComplete } from './lessonScriptEvidence';

// Pure deterministic MCQ option balancer scoped strictly to Pre-A1/A1/A2 tracks where
// raw authored or expanded checks cluster on a single slot. Never mutates source arrays
// and never runs on B1/B2/C1 or on EN A1 (already balanced & locked against CORE_LESSON_EVIDENCE).
function balanceMcqOptions(tasks: Task[], seed: number): Task[] {
  let mcqIndex = 0;
  return tasks.map((task) => {
    const opts = task.options;
    if (!opts || opts.length < 3 || !task.answers || task.answers.length === 0) return task;
    const ansIdx = opts.findIndex((o) => task.answers.includes(o));
    if (ansIdx < 0) return task;
    const targetIdx = (Math.abs(seed) + mcqIndex++) % opts.length;
    if (ansIdx === targetIdx) return task;
    const shift = (ansIdx - targetIdx + opts.length) % opts.length;
    return { ...task, options: [...opts.slice(shift), ...opts.slice(0, shift)] };
  });
}

export function englishEvidenceFor(lesson: SentenceLesson): Task[] {
  const tasks = expandedEvidenceTasks(lesson, CORE_LESSON_EVIDENCE[lesson.id] ?? fallbackEnglish(lesson));
  return lesson.levelId === 0 || lesson.levelId === 2 ? balanceMcqOptions(tasks, lesson.order) : tasks;
}
export function iraqiEvidenceFor(lesson: IraqiLesson): Task[] {
  const production = PRE_A1_CORE_QUESTION_PRODUCTION.iq?.[lesson.id] ?? [];
  const expansion = PRE_A1_CORE_SENTENCE_EXPANSION.iq?.[lesson.id] ?? [];
  const baseChecks = lesson.checks?.length ? lesson.checks : fallbackArabic(lesson, 'عراقی');
  const tasks = expandedEvidenceTasks(lesson, [...baseChecks, ...production, ...expansion]);
  return lesson.levelId <= 2 ? balanceMcqOptions(tasks, lesson.order) : tasks;
}
export function arabicEvidenceFor(lesson: ArabicLesson): Task[] {
  const production = PRE_A1_CORE_QUESTION_PRODUCTION.ar?.[lesson.id] ?? [];
  const expansion = PRE_A1_CORE_SENTENCE_EXPANSION.ar?.[lesson.id] ?? [];
  const baseChecks = lesson.checks?.length ? lesson.checks : fallbackArabic(lesson);
  const base = expandedEvidenceTasks(lesson, [...baseChecks, ...production, ...expansion]);
  const tasks = lesson.levelId <= 2 ? balanceMcqOptions(base, lesson.order) : base;
  return isArabicA1Core(lesson.id) ? tasks.map(t=>({...t,id:`${ARABIC_A1_ASSESSMENT_REVISION}:${t.id}`})) : tasks;
}
export function currentEnglishEvidenceComplete(lesson: SentenceLesson, evidence: Record<string, { correct: boolean; heard: boolean }> = {}): boolean {
  const tasks = englishEvidenceFor(lesson);
  return tasks.length > 0 && tasks.every(task => evidence[task.id]?.correct && (task.skill !== 'listening' || evidence[task.id]?.heard));
}

// The immutable curriculum pool is shared across fallback lessons, built only if needed.
let englishFallbackMeanings: string[] | undefined;

// Retain the original fallback question IDs/meaning so their evidence is still usable.
function fallbackEnglish(lesson: SentenceLesson): Task[] {
  const sentence = lesson.sentences[0], other = lesson.sentences[1] ?? sentence;
  if (!sentence) return [];
  const meanings = englishFallbackMeanings ??= [...new Set(SENTENCE_LESSONS.flatMap(item => item.sentences.map(entry => entry.fa)))];
  const distractors = meanings.filter(value => value !== sentence.fa).slice(0, 2);
  const options = [sentence.fa, ...distractors];
  const offset = lesson.order % options.length;
  options.push(...options.splice(0, offset));
  return [
    { id: `legacy-${lesson.id}-listening`, skill: 'listening', prompt: 'جمله را بشنوید و معنی آن را انتخاب کنید.', audio: sentence.en, options, answers: [sentence.fa], explanation: 'به واژه‌ها و معنی جمله در همین درس برگردید.' },
    { id: `legacy-${lesson.id}-writing`, skill: 'writing', prompt: 'جملهٔ انگلیسیِ مربوط به این معنی را مطابق متن همین درس بنویسید.', source: other.fa, answers: [other.en], explanation: `الگوی درس: ${other.en}` },
  ];
}
function fallbackArabic(lesson: ArabicLesson | IraqiLesson, dialect: 'عربی' | 'عراقی' = 'عربی'): Task[] {
  const first = lesson.sentences[0], second = lesson.sentences[1] ?? first;
  if (!first) return [];
  const distractors = [...new Set(lesson.sentences.map(entry => entry.fa))].filter(value => value !== first.fa).slice(0, 2);
  return [
    { id: `${lesson.id}-listening`, skill: 'listening', prompt: `جملهٔ ${dialect} را بشنوید و معنی درست آن را انتخاب کنید.`, audio: first.ar, options: [first.fa, ...distractors], answers: [first.fa], explanation: 'به واژه‌ها و صدای جمله در بخش جمله‌های اصلی برگردید.' },
    { id: `${lesson.id}-writing`, skill: 'writing', prompt: `جملهٔ ${dialect}ِ متناظر با این معنی را بنویسید (بدون اعراب هم پذیرفته می‌شود).`, source: second.fa, answers: [second.ar, second.arPlain ?? second.ar], explanation: `الگوی درس: ${second.ar}` },
  ];
}
