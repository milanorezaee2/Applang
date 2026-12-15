import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import type { Skill } from '@/lib/englishSupplement/content';
import { LESSON_STAGE_VERSION, resumeStage } from '@/lib/lessonStages';
import { isIraqiA1Core, iraqiA1SentenceRevision, IRAQI_A1_ASSESSMENT_REVISION } from './a1Scope';
import { IRAQI_ENGINE_STEPS } from './engine';

export const IRAQI_STUDY_KEY = 'iraqi_study_state_v1';

export interface IraqiLessonAttempt {
  generation: number;
  id: string;
}

export interface IraqiLessonSession {
  sampleRevision?: string;
  checksRevision?: string;
  stage: number;
  updatedAt?: string;
  stageVersion?: number;
  sentenceIndex: number;
  revealed: boolean;
  evidencePassed: boolean;
  attempt?: IraqiLessonAttempt;
  attemptEvidence?: Record<string, boolean>;
}

export interface IraqiCourseLessonEvidence {
  skill: Skill;
  correct: boolean;
  attempts: number;
  heard: boolean;
}

export interface IraqiStudyState {
  version: 1;
  sessions: Record<string, IraqiLessonSession>;
  days: Record<string, number>;
  lessonEvidence: Record<string, Record<string, IraqiCourseLessonEvidence>>;
  previousA1Sessions?: Record<string, Record<string, IraqiLessonSession>>;
}

export const iraqiStudyDay = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

export const freshIraqiSession = (lessonId?: string): IraqiLessonSession => ({
  ...(lessonId && isIraqiA1Core(lessonId)
    ? { sampleRevision: iraqiA1SentenceRevision(lessonId), checksRevision: IRAQI_A1_ASSESSMENT_REVISION }
    : {}),
  stage: 0,
  stageVersion: LESSON_STAGE_VERSION,
  sentenceIndex: 0,
  revealed: false,
  evidencePassed: false,
});

const validSkills = new Set<Skill>(['reading', 'listening', 'writing', 'grammar']);

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

export function parseIraqiStudy(raw: string | null): IraqiStudyState {
  if (raw === null) return { version: 1, sessions: {}, days: {}, lessonEvidence: {} };
  const parsed = JSON.parse(raw) as Partial<IraqiStudyState> | null;
  if (
    !parsed ||
    parsed.version !== 1 ||
    !isRecord(parsed.sessions) ||
    !isRecord(parsed.days) ||
    Object.values(parsed.days).some(v => typeof v !== 'number' || !Number.isFinite(v) || v < 0) ||
    Object.values(parsed.sessions).some(
      value =>
        !value ||
        resumeStage(Number(value.stage), (value as { stageVersion?: unknown }).stageVersion, IRAQI_ENGINE_STEPS.length) === null ||
        !Number.isInteger(value.sentenceIndex) ||
        value.sentenceIndex < 0 ||
        typeof value.revealed !== 'boolean' ||
        typeof value.evidencePassed !== 'boolean' ||
        (value.sampleRevision !== undefined && typeof value.sampleRevision !== 'string') ||
        (value.checksRevision !== undefined && typeof value.checksRevision !== 'string') ||
        (value.attempt !== undefined &&
          (!isRecord(value.attempt) ||
            !Number.isSafeInteger(value.attempt.generation) ||
            value.attempt.generation < 1 ||
            typeof value.attempt.id !== 'string' ||
            !value.attempt.id ||
            value.attempt.id.length > 128)) ||
        (value.attemptEvidence !== undefined &&
          (!value.attempt || !isRecord(value.attemptEvidence) || Object.values(value.attemptEvidence).some(r => typeof r !== 'boolean'))),
    )
  ) {
    throw Error('اطلاعات جلسهٔ عراقی معتبر نیست؛ داده‌های قبلی حفظ شدند.');
  }

  const lessonEvidence = parsed.lessonEvidence ?? {};
  if (
    !isRecord(lessonEvidence) ||
    Object.values(lessonEvidence).some(
      results =>
        !isRecord(results) ||
        Object.values(results).some(
          result =>
            !result ||
            !validSkills.has(result.skill as Skill) ||
            typeof result.correct !== 'boolean' ||
            typeof result.heard !== 'boolean' ||
            !Number.isSafeInteger(result.attempts) ||
            result.attempts < 1,
        ),
    )
  ) {
    throw Error('سنجش درس عراقی معتبر نیست؛ داده‌های قبلی حفظ شدند.');
  }

  const history = parsed.previousA1Sessions ?? {};
  if (!isRecord(history)) throw Error('سابقهٔ جلسهٔ عراقی معتبر نیست؛ دادهٔ اصلی حفظ شده است.');
  for (const [id, generations] of Object.entries(history)) {
    if (!isIraqiA1Core(id) || !isRecord(generations)) throw Error('سابقهٔ جلسهٔ عراقی معتبر نیست.');
    for (const entry of Object.values(generations)) {
      parseIraqiStudy(JSON.stringify({ version: 1, sessions: { archive: entry }, days: {}, lessonEvidence: {} }));
    }
  }
  const previousA1Sessions = { ...history } as Record<string, Record<string, IraqiLessonSession>>;
  const sessions: Record<string, IraqiLessonSession> = {};
  for (const [id, value] of Object.entries(parsed.sessions as Record<string, IraqiLessonSession>)) {
    const stage = resumeStage(value.stage, value.stageVersion, IRAQI_ENGINE_STEPS.length);
    if (stage === null) continue;
    if (
      isIraqiA1Core(id) &&
      (value.sampleRevision !== iraqiA1SentenceRevision(id) || value.checksRevision !== IRAQI_A1_ASSESSMENT_REVISION)
    ) {
      const key = `${value.sampleRevision ?? 'legacy'}:${value.checksRevision ?? 'legacy'}`;
      previousA1Sessions[id] = { ...previousA1Sessions[id], [key]: previousA1Sessions[id]?.[key] ?? value };
      sessions[id] = {
        ...freshIraqiSession(id),
        ...(typeof value.updatedAt === 'string' && Number.isFinite(Date.parse(value.updatedAt)) ? { updatedAt: value.updatedAt } : {}),
        attempt: { generation: (value.attempt?.generation ?? 0) + 1, id: `a1-v2:${value.attempt?.generation ?? 0}` },
        attemptEvidence: {},
      };
      continue;
    }
    sessions[id] = { ...value, stage, stageVersion: LESSON_STAGE_VERSION };
    if (typeof value.updatedAt !== 'string' || !Number.isFinite(Date.parse(value.updatedAt))) {
      delete sessions[id].updatedAt;
    }
  }

  return {
    version: 1,
    ...(Object.keys(previousA1Sessions).length ? { previousA1Sessions } : {}),
    sessions,
    days: parsed.days as Record<string, number>,
    lessonEvidence: lessonEvidence as Record<string, Record<string, IraqiCourseLessonEvidence>>,
  };
}

export async function loadIraqiStudy(): Promise<IraqiStudyState> {
  return parseIraqiStudy(
    Platform.OS === 'web'
      ? typeof window === 'undefined'
        ? null
        : window.localStorage.getItem(IRAQI_STUDY_KEY)
      : await AsyncStorage.getItem(IRAQI_STUDY_KEY),
  );
}

let queue: Promise<unknown> = Promise.resolve();
export function withIraqiStudyStorageLock<T>(operation: () => Promise<T>): Promise<T> {
  const job = queue.then(operation);
  queue = job.catch(() => {});
  return job;
}

export function compareIraqiLessonAttempts(left?: IraqiLessonAttempt, right?: IraqiLessonAttempt): number {
  const generation = (left?.generation ?? 0) - (right?.generation ?? 0);
  if (generation) return Math.sign(generation);
  const a = left?.id ?? '';
  const b = right?.id ?? '';
  return a === b ? 0 : a < b ? -1 : 1;
}

function update(change: (state: IraqiStudyState) => void): Promise<IraqiStudyState> {
  return withIraqiStudyStorageLock(async () => {
    const state = await loadIraqiStudy();
    change(state);
    const raw = JSON.stringify(state);
    if (Platform.OS === 'web') {
      if (typeof window === 'undefined') throw Error('ذخیره‌سازی در دسترس نیست.');
      window.localStorage.setItem(IRAQI_STUDY_KEY, raw);
    } else {
      await AsyncStorage.setItem(IRAQI_STUDY_KEY, raw);
    }
    return state;
  });
}

export async function saveIraqiLessonSession(lessonId: string, session: IraqiLessonSession): Promise<IraqiStudyState> {
  if (
    isIraqiA1Core(lessonId) &&
    (session.sampleRevision !== iraqiA1SentenceRevision(lessonId) || session.checksRevision !== IRAQI_A1_ASSESSMENT_REVISION)
  ) {
    throw Error('محتوای درس تغییر کرده است؛ درس را دوباره باز کنید.');
  }
  return update(state => {
    if (isIraqiA1Core(lessonId) && compareIraqiLessonAttempts(session.attempt, state.sessions[lessonId]?.attempt) !== 0) {
      throw Error('این تلاش پایان یافته است؛ درس را دوباره باز کنید.');
    }
    state.sessions[lessonId] = {
      ...session,
      stageVersion: LESSON_STAGE_VERSION,
      updatedAt: new Date().toISOString(),
    };
  });
}

export async function resetIraqiLessonSession(lessonId: string): Promise<IraqiStudyState> {
  return resetIraqiLessonSessions([lessonId]);
}

export async function resetIraqiLessonSessions(ids: readonly string[]): Promise<IraqiStudyState> {
  return update(state => {
    for (const lessonId of new Set(ids)) {
      const prev = state.sessions[lessonId];
      const nextGen = (prev?.attempt?.generation ?? 0) + 1;
      if (!Number.isSafeInteger(nextGen)) throw Error('شروع مجدد این جلسه ممکن نیست.');
      state.sessions[lessonId] = {
        ...freshIraqiSession(lessonId),
        updatedAt: new Date().toISOString(),
        attempt: {
          generation: nextGen,
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        },
        attemptEvidence: {},
      };
    }
  });
}

export async function recordIraqiLessonEvidence(
  lessonId: string,
  taskId: string,
  skill: Skill,
  correct: boolean,
  heard: boolean,
): Promise<IraqiStudyState> {
  return update(state => {
    if (!state.lessonEvidence[lessonId]) state.lessonEvidence[lessonId] = {};
    const prev = state.lessonEvidence[lessonId][taskId];
    state.lessonEvidence[lessonId][taskId] = {
      skill,
      correct: Boolean(prev?.correct || correct),
      attempts: (prev?.attempts ?? 0) + 1,
      heard: Boolean(prev?.heard || heard),
    };
  });
}

export async function recordIraqiStudyTime(seconds: number): Promise<IraqiStudyState> {
  if (!Number.isFinite(seconds) || seconds <= 0) return loadIraqiStudy();
  return update(state => {
    const key = iraqiStudyDay();
    state.days[key] = Math.round(((state.days[key] ?? 0) + seconds) * 10) / 10;
  });
}
