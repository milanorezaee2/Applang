import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { notifyLearningChange } from './learningChanges';
import type { QALanguage, QASkill } from './questionAnswerEngine';

export const QA_PROGRESS_KEY = 'question_answer_engine_progress_v1';
export type QASkillStat = { attempts: number; correct: number; hints: number; independent: number; responseMsTotal?: number };
export type QAProgress = { version: 1; byLanguage: Record<string, Partial<Record<QASkill | 'conversation', QASkillStat>>>; answered: Record<string, boolean> };
const emptyStat = (): QASkillStat => ({ attempts: 0, correct: 0, hints: 0, independent: 0 });
export const emptyQAProgress = (): QAProgress => ({ version: 1, byLanguage: {}, answered: {} });

function validStat(value: unknown): value is QASkillStat {
  return !!value && typeof value === 'object' && Number.isSafeInteger((value as QASkillStat).attempts) && Number.isSafeInteger((value as QASkillStat).correct)
    && Number.isSafeInteger((value as QASkillStat).hints) && Number.isSafeInteger((value as QASkillStat).independent);
}
export function parseQAProgress(raw: string | null): QAProgress {
  if (!raw) return emptyQAProgress();
  try {
    const value = JSON.parse(raw) as QAProgress;
    if (value.version !== 1 || !value.byLanguage || !value.answered) throw new Error('invalid');
    for (const stats of Object.values(value.byLanguage)) for (const item of Object.values(stats)) if (!validStat(item)) throw new Error('invalid');
    return value;
  } catch { return emptyQAProgress(); }
}
export async function loadQAProgress(): Promise<QAProgress> {
  const raw = Platform.OS === 'web' ? (typeof window === 'undefined' ? null : window.localStorage.getItem(QA_PROGRESS_KEY)) : await AsyncStorage.getItem(QA_PROGRESS_KEY);
  return parseQAProgress(raw);
}
let queue: Promise<unknown> = Promise.resolve();
function update(mutate: (progress: QAProgress) => void) {
  const work = queue.then(async () => {
    const progress = await loadQAProgress(); mutate(progress);
    const raw = JSON.stringify(progress);
    if (Platform.OS === 'web') window.localStorage.setItem(QA_PROGRESS_KEY, raw); else await AsyncStorage.setItem(QA_PROGRESS_KEY, raw);
    notifyLearningChange();
    return progress;
  });
  queue = work.catch(() => undefined); return work;
}
export function recordQA(language: QALanguage, skill: QASkill | 'conversation', activityId: string, correct: boolean, independent: boolean, usedHint: boolean, responseMs = 0) {
  return update(progress => {
    const bucket = (progress.byLanguage[language] ??= {});
    const stat = (bucket[skill] ??= emptyStat());
    stat.attempts += 1; if (correct) stat.correct += 1; if (independent) stat.independent += 1; if (usedHint) stat.hints += 1;
    stat.responseMsTotal = (stat.responseMsTotal ?? 0) + Math.max(0, Math.min(responseMs, 10 * 60_000));
    progress.answered[`${language}:${activityId}`] = correct;
  });
}
export function qaSkillPercent(progress: QAProgress, language: QALanguage, skill: QASkill | 'conversation') {
  const stat = progress.byLanguage[language]?.[skill]; return stat?.attempts ? Math.round((stat.correct / stat.attempts) * 100) : 0;
}
export function qaOverallPercent(progress: QAProgress, language: QALanguage) {
  const skills: QASkill[] = ['questionComprehension','questionFormation','answerComprehension','answerFormation'];
  const values = skills.map(skill => qaSkillPercent(progress, language, skill)); return Math.round(values.reduce((a,b) => a+b, 0) / values.length);
}
export function qaAverageResponseMs(progress: QAProgress, language: QALanguage, skills: Array<QASkill | 'conversation'> = ['questionComprehension','questionFormation','answerComprehension','answerFormation']) {
  const stats = skills.map(skill => progress.byLanguage[language]?.[skill]).filter((value): value is QASkillStat => !!value && value.attempts > 0 && typeof value.responseMsTotal === 'number');
  const attempts = stats.reduce((total, stat) => total + stat.attempts, 0);
  return attempts ? Math.round(stats.reduce((total, stat) => total + (stat.responseMsTotal ?? 0), 0) / attempts) : 0;
}
