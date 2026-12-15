/**
 * Evidence banks for the Russian, Turkish and European starter (de/fr/es) A2 lessons.
 *
 * German, French and Spanish A2 lessons use the static, committed banks in
 * `lib/languages/a2ScriptEvidence.generated.ts` (built by `scripts/build-a2-script-evidence.cjs`
 * from the hand-authored A2 skill tables and each lesson's own sentences — nothing is computed
 * at app runtime). Russian and Turkish lessons still use the fallback shape built from the
 * lesson's own sentences (same fallback shape as the English bank, but kept off the English pool —
 * and in a module with no English imports so the starter bundles never drag the English curriculum in).
 */
import type { Task } from './englishSupplement/content';
import { expandedEvidenceTasks, assessmentText, type AssessmentSample } from './lessonAssessment';
import { A2_SCRIPT_EVIDENCE } from './languages/a2ScriptEvidence.generated';
import { PRE_A1_CORE_QUESTION_PRODUCTION, PRE_A1_QUESTION_PRODUCTION, PRE_A1_CORE_SENTENCE_EXPANSION } from './preA1QuestionProduction';

export type ScriptCourseId = 'ru' | 'tr' | 'de' | 'fr' | 'es';

const DIALECTS: Record<ScriptCourseId, 'روسی' | 'ترکی' | 'آلمانی' | 'فرانسوی' | 'اسپانیایی'> = {
  ru: 'روسی', tr: 'ترکی', de: 'آلمانی', fr: 'فرانسوی', es: 'اسپانیایی',
};

const stripCombining = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
// Cyrillic stress marks cannot be typed on a normal keyboard, so the typed answers accept the de-accented
// variant too; the listener folds both sides the same way. Latin answers are folded the same way (see the
// normaliser in CourseLessonEvidence) — no need to duplicate variants here.
function fallbackScriptEvidence(lesson: { id: string; sentences: readonly AssessmentSample[] }, course: ScriptCourseId): Task[] {
  const dialect = DIALECTS[course];
  const first = lesson.sentences[0], second = lesson.sentences[1] ?? first;
  if (!first) return [];
  const text = (sample: AssessmentSample) => assessmentText(sample);
  const deAccent = course === 'ru' ? stripCombining : (value: string) => value; // Latin is folded in the listener
  const distractors = [...new Set(lesson.sentences.map(item => item.fa))].filter(value => value !== first.fa).slice(0, 2);
  return [
    { id: `legacy-${lesson.id}-listening`, skill: 'listening', prompt: `جملهٔ ${dialect} را بشنوید و معنی درست آن را انتخاب کنید.`, audio: text(first), options: [first.fa, ...distractors], answers: [first.fa], explanation: 'به واژه‌ها و صدای جمله در همین درس برگردید.' },
    { id: `legacy-${lesson.id}-writing`, skill: 'writing', prompt: `جملهٔ ${dialect}ِ متناظر با این معنی را بنویسید.`, source: second.fa, answers: [...new Set([text(second), deAccent(text(second))])], explanation: `الگوی درس: ${text(second)}` },
  ];
}
export function scriptEvidenceFor(course: ScriptCourseId): (lesson: { id: string; sentences: readonly AssessmentSample[] }) => Task[] {
  if (course === 'de' || course === 'fr' || course === 'es') {
    return lesson => [
      ...(PRE_A1_CORE_QUESTION_PRODUCTION[course]?.[lesson.id] ?? []),
      ...(PRE_A1_CORE_SENTENCE_EXPANSION[course]?.[lesson.id] ?? []),
      ...(A2_SCRIPT_EVIDENCE[course]?.[lesson.id] ?? []),
    ];
  }
  return lesson => expandedEvidenceTasks(lesson, [
    ...(PRE_A1_QUESTION_PRODUCTION[course]?.[lesson.id] ?? []),
    ...fallbackScriptEvidence(lesson, course),
  ]);
}
export function russianEvidenceFor(lesson: { id: string; sentences: readonly AssessmentSample[] }): Task[] {
  return scriptEvidenceFor('ru')(lesson);
}
export function turkishEvidenceFor(lesson: { id: string; sentences: readonly AssessmentSample[] }): Task[] {
  return scriptEvidenceFor('tr')(lesson);
}
export function germanEvidenceFor(lesson: { id: string; sentences: readonly AssessmentSample[] }): Task[] {
  return scriptEvidenceFor('de')(lesson);
}
export function frenchEvidenceFor(lesson: { id: string; sentences: readonly AssessmentSample[] }): Task[] {
  return scriptEvidenceFor('fr')(lesson);
}
export function spanishEvidenceFor(lesson: { id: string; sentences: readonly AssessmentSample[] }): Task[] {
  return scriptEvidenceFor('es')(lesson);
}
export function currentRussianEvidenceComplete(lesson: { id: string; sentences: readonly AssessmentSample[] }, evidence: Record<string, { correct: boolean; heard: boolean }> = {}): boolean {
  const tasks = russianEvidenceFor(lesson);
  return tasks.length > 0 && tasks.every(task => evidence[task.id]?.correct && (task.skill !== 'listening' || evidence[task.id]?.heard));
}
export function currentTurkishEvidenceComplete(lesson: { id: string; sentences: readonly AssessmentSample[] }, evidence: Record<string, { correct: boolean; heard: boolean }> = {}): boolean {
  const tasks = turkishEvidenceFor(lesson);
  return tasks.length > 0 && tasks.every(task => evidence[task.id]?.correct && (task.skill !== 'listening' || evidence[task.id]?.heard));
}
