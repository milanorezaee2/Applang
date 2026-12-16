import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { notifyLearningChange } from './learningChanges';
import type { LessonQaItem, QaLanguage } from './lessonQa';

export const LESSON_QA_REPORTS_KEY = 'lesson_qa_reports_v1';
export const QA_AUTO_ADVANCE_MS = 1100;

export type QaItemResult = {
  itemId: string;
  promptFa: string;
  correctAnswer: string;
  givenAnswer: string | null;
  correct: boolean;
  hintUsed: boolean;
  responseMs: number;
};

export type QaSessionReport = {
  version: 1;
  id: string;
  language: QaLanguage;
  lessonId: string;
  lessonTitle: string;
  levelTitle: string;
  startedAt: number;
  finishedAt: number;
  total: number;
  correct: number;
  wrong: number;
  hints: number;
  avgResponseMs: number;
  items: QaItemResult[];
};

export type QaReportsState = { version: 1; reports: QaSessionReport[] };

export const emptyQaReports = (): QaReportsState => ({
  version: 1,
  reports: [],
});

function validResult(value: unknown): value is QaItemResult {
  const item = value as QaItemResult;
  return (
    !!item &&
    typeof item === 'object' &&
    typeof item.itemId === 'string' &&
    typeof item.promptFa === 'string' &&
    typeof item.correctAnswer === 'string' &&
    typeof item.correct === 'boolean' &&
    typeof item.hintUsed === 'boolean' &&
    typeof item.responseMs === 'number'
  );
}
function validReport(value: unknown): value is QaSessionReport {
  const report = value as QaSessionReport;
  return (
    !!report &&
    typeof report === 'object' &&
    report.version === 1 &&
    typeof report.language === 'string' &&
    typeof report.lessonId === 'string' &&
    Number.isSafeInteger(report.total) &&
    Number.isSafeInteger(report.correct) &&
    Array.isArray(report.items) &&
    report.items.every(validResult)
  );
}
export function parseQaReports(raw: string | null): QaReportsState {
  if (!raw) return emptyQaReports();
  try {
    const value = JSON.parse(raw) as QaReportsState;
    if (value.version !== 1 || !Array.isArray(value.reports))
      throw new Error('invalid');
    return { version: 1, reports: value.reports.filter(validReport) };
  } catch {
    return emptyQaReports();
  }
}

export async function loadQaReports(): Promise<QaReportsState> {
  const raw =
    Platform.OS === 'web'
      ? typeof window === 'undefined'
        ? null
        : window.localStorage.getItem(LESSON_QA_REPORTS_KEY)
      : await AsyncStorage.getItem(LESSON_QA_REPORTS_KEY);
  return parseQaReports(raw);
}

let queue: Promise<unknown> = Promise.resolve();
function update(mutate: (state: QaReportsState) => void) {
  const work = queue.then(async () => {
    const state = await loadQaReports();
    mutate(state);
    const raw = JSON.stringify(state);
    if (Platform.OS === 'web')
      window.localStorage.setItem(LESSON_QA_REPORTS_KEY, raw);
    else await AsyncStorage.setItem(LESSON_QA_REPORTS_KEY, raw);
    notifyLearningChange();
    return state;
  });
  queue = work.catch(() => undefined);
  return work;
}

const MAX_REPORTS = 120;

export function saveQaReport(report: QaSessionReport) {
  return update((state) => {
    state.reports = [
      report,
      ...state.reports.filter((item) => item.id !== report.id),
    ].slice(0, MAX_REPORTS);
  });
}

export function buildQaReport(input: {
  language: QaLanguage;
  lessonId: string;
  lessonTitle: string;
  levelTitle: string;
  startedAt: number;
  results: QaItemResult[];
}): QaSessionReport {
  const { results } = input;
  const correct = results.filter((item) => item.correct).length;
  const wrong = results.length - correct;
  return {
    version: 1,
    id: `${input.language}:${input.lessonId}:${input.startedAt}`,
    language: input.language,
    lessonId: input.lessonId,
    lessonTitle: input.lessonTitle,
    levelTitle: input.levelTitle,
    startedAt: input.startedAt,
    finishedAt: Date.now(),
    total: results.length,
    correct,
    wrong,
    hints: results.filter((item) => item.hintUsed).length,
    avgResponseMs: results.length
      ? Math.round(
          results.reduce(
            (sum, item) =>
              sum + Math.max(0, Math.min(item.responseMs, 10 * 60_000)),
            0,
          ) / results.length,
        )
      : 0,
    items: results,
  };
}

export function reportsOfLanguage(state: QaReportsState, language: QaLanguage) {
  return state.reports.filter((report) => report.language === language);
}
export function reportsOfLesson(
  state: QaReportsState,
  language: QaLanguage,
  lessonId: string,
) {
  return state.reports.filter(
    (report) => report.language === language && report.lessonId === lessonId,
  );
}
export function qaLessonBestPercent(
  state: QaReportsState,
  language: QaLanguage,
  lessonId: string,
) {
  const reports = reportsOfLesson(state, language, lessonId);
  if (!reports.length) return null;
  return Math.max(
    ...reports.map((report) =>
      report.total ? Math.round((report.correct / report.total) * 100) : 0,
    ),
  );
}
export function qaLessonAttempts(
  state: QaReportsState,
  language: QaLanguage,
  lessonId: string,
) {
  return reportsOfLesson(state, language, lessonId).length;
}
export function qaOverallPercent(state: QaReportsState, language: QaLanguage) {
  const reports = reportsOfLanguage(state, language);
  const total = reports.reduce((sum, report) => sum + report.total, 0);
  return total
    ? Math.round(
        (reports.reduce((sum, report) => sum + report.correct, 0) / total) *
          100,
      )
    : 0;
}
export function qaAverageResponseMs(
  state: QaReportsState,
  language: QaLanguage,
) {
  const reports = reportsOfLanguage(state, language).filter(
    (report) => report.avgResponseMs > 0,
  );
  if (!reports.length) return 0;
  return Math.round(
    reports.reduce((sum, report) => sum + report.avgResponseMs, 0) /
      reports.length,
  );
}

/** Item results for a «review only the missed ones» session. */
export function missedItems(
  results: readonly QaItemResult[],
  items: readonly LessonQaItem[],
) {
  const byId = new Map(items.map((item) => [item.id, item]));
  return results
    .filter((result) => !result.correct)
    .map((result) => byId.get(result.itemId))
    .filter((item): item is LessonQaItem => !!item);
}
