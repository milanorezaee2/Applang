import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

/**
 * Evidence for the explicit «سنجش کوتاه» tasks of the RU/TR and European starter (de/fr/es) A2 lessons.
 *
 * The lesson session payloads predate per-task evidence and are validated strictly,
 * so the evidence lives in its own store instead of growing those payloads.
 * Keyed by course, then lesson, then task, so no language ever evicts another's rows.
 */
export const LESSON_EVIDENCE_STORAGE_KEY = 'milo_lesson_evidence_v1';

export interface CourseLessonEvidence { skill: string; correct: boolean; heard: boolean; attempts: number; at: string }

type LessonEvidenceMap = Record<string, Record<string, CourseLessonEvidence>>;
interface EvidenceStore { version: 1; courses: Record<string, LessonEvidenceMap> }

const empty = (): EvidenceStore => ({ version: 1, courses: {} });

async function readRaw(): Promise<string | null> {
  if (Platform.OS === 'web') return typeof window === 'undefined' ? null : window.localStorage.getItem(LESSON_EVIDENCE_STORAGE_KEY);
  return AsyncStorage.getItem(LESSON_EVIDENCE_STORAGE_KEY);
}

async function writeRaw(store: EvidenceStore): Promise<void> {
  const raw = JSON.stringify(store);
  if (Platform.OS === 'web') {
    if (typeof window === 'undefined') throw new Error('ذخیرهٔ محلی در دسترس نیست.');
    window.localStorage.setItem(LESSON_EVIDENCE_STORAGE_KEY, raw);
    return;
  }
  await AsyncStorage.setItem(LESSON_EVIDENCE_STORAGE_KEY, raw);
}

function parse(raw: string | null): EvidenceStore {
  if (raw === null) return empty();
  const value: unknown = JSON.parse(raw);
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('دادهٔ سنجش ذخیره‌شده ساختار معتبری ندارد.');
  const store = value as Partial<EvidenceStore>;
  if (store.version !== 1 || !store.courses || typeof store.courses !== 'object' || Array.isArray(store.courses)) throw new Error('نسخهٔ دادهٔ سنجش ذخیره‌شده شناخته‌شده نیست.');
  const courses: EvidenceStore['courses'] = {};
  for (const [course, lessons] of Object.entries(store.courses)) {
    if (!lessons || typeof lessons !== 'object' || Array.isArray(lessons)) continue;
    const outLessons: LessonEvidenceMap = {};
    for (const [lessonId, tasks] of Object.entries(lessons)) {
      if (!tasks || typeof tasks !== 'object' || Array.isArray(tasks)) continue;
      const outTasks: Record<string, CourseLessonEvidence> = {};
      for (const [taskId, entry] of Object.entries(tasks)) {
        if (!entry || typeof entry !== 'object') continue;
        const e = entry as Partial<CourseLessonEvidence>;
        if (typeof e.correct !== 'boolean' || typeof e.heard !== 'boolean') continue;
        outTasks[taskId] = {
          skill: typeof e.skill === 'string' ? e.skill : 'reading',
          correct: e.correct,
          heard: e.heard,
          attempts: Number.isInteger(e.attempts) && (e.attempts ?? 0) > 0 ? e.attempts as number : 1,
          at: typeof e.at === 'string' ? e.at : new Date(0).toISOString(),
        };
      }
      outLessons[lessonId] = outTasks;
    }
    courses[course] = outLessons;
  }
  return { version: 1, courses };
}

let queue: Promise<unknown> = Promise.resolve();
function serial<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.catch(() => undefined);
  return run;
}

/** Throws when the stored data is unreadable, so callers can refuse to record fresh answers silently. */
export function loadCourseLessonEvidence(course: string, lessonId: string): Promise<Record<string, CourseLessonEvidence>> {
  return serial(async () => {
    const store = parse(await readRaw());
    return { ...(store.courses[course]?.[lessonId] ?? {}) };
  });
}

export function recordCourseLessonEvidence(course: string, lessonId: string, taskId: string, skill: string, correct: boolean, heard: boolean): Promise<Record<string, CourseLessonEvidence>> {
  return serial(async () => {
    const store = parse(await readRaw());
    const courses = { ...store.courses };
    const lessons = { ...(courses[course] ?? {}) };
    const tasks = { ...(lessons[lessonId] ?? {}) };
    const prior = tasks[taskId];
    tasks[taskId] = { skill, correct, heard, attempts: (prior?.attempts ?? 0) + 1, at: new Date().toISOString() };
    lessons[lessonId] = tasks;
    courses[course] = lessons;
    await writeRaw({ version: 1, courses });
    return { ...tasks };
  });
}
