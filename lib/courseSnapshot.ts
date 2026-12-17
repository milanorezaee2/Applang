import { isCourseIncluded as isLanguageEnabled, IS_MANAGER_DISTRIBUTION as MANAGEMENT_BUILD } from './distributionScope';
import {currentEnglishChunkMap} from './englishA1Scope';
import { courseResumeLesson } from './courseResume';
import { expandedChoiceChecks } from './lessonAssessment';
import type { LanguageId } from './languages/registry';
import type { StudyState } from './englishStudyState';
import { courseTallies, type PositionMap, type ProgressLesson } from './levelProgress';
import { shuffleChecks } from './shuffleChecks';
import { loadChunkMap } from './lessonChunks';
import { onLearningChange } from './learningChanges';
import type { CourseProgress } from './courseProgress';

type Positions = { sessions: PositionMap; unreadable: boolean; study?: StudyState; checks?: Record<string, number> };
interface Source {
  lessons: readonly ProgressLesson[];
  levels: readonly { id: number; title: string; cefr: string }[];
  read: () => Promise<CourseProgress>;
  positions: () => Promise<Positions>;
  stages: number;
  answerKey?: (lessonId: string) => number[];
}
// Do not evaluate the five other curricula to open a single language's map.
async function sourceFor(id: LanguageId): Promise<Source> {
  if (id === 'en') {
    const [{ ENGLISH_LEARNER_LESSONS: lessons, COURSE_LEVELS: levels }, { readLocalProgress: read }, { loadStudy, withStudyStorageLock }, { ENGLISH_ENGINE_STEPS }] = await Promise.all([
      import('./courseContent'), import('./courseProgress'), import('./englishStudyState'), import('./englishLearningEngine'),
    ]);
    return { lessons, levels, read, stages: ENGLISH_ENGINE_STEPS.length, positions: async () => {
      const [study, { englishEvidenceFor }, { loadSupplement }] = await Promise.all([
        withStudyStorageLock(loadStudy), import('./lessonEvidenceBank'), import('./englishSupplement/progress'),
      ]);
      const extra = await loadSupplement().catch(() => null);
      const checks: Record<string, number> = {};
      for (const lesson of lessons) {
        const session = study.sessions[lesson.id];
        if (session && session.stage !== 8) continue; // a restart does not inherit an old attempt's checks
        const evidence = session?.attempt ? session.attemptEvidence : { ...extra?.evidence, ...study.lessonEvidence[lesson.id] };
        if (!evidence || Object.keys(evidence).length === 0) continue;
        const tasks = englishEvidenceFor(lesson).map(task => task.id);
        checks[lesson.id] = tasks.filter(task => Object.hasOwn(evidence, task)).length / tasks.length;
      }
      return { sessions: study.sessions, study, checks, unreadable: !extra };
    } };
  }
  const a2EvidenceChecks = async (lessons: readonly { id: string; levelId: number; sentences: readonly { id: string; text?: string; en?: string; ar?: string; fa: string }[] }[], course: 'ru' | 'tr') => {
    const [{ russianEvidenceFor, turkishEvidenceFor }, { loadCourseLessonEvidence }] = await Promise.all([import('./lessonScriptEvidence'), import('./lessonEvidence')]);
    const forCourse = course === 'ru' ? russianEvidenceFor : turkishEvidenceFor;
    const a2 = lessons.filter(lesson => lesson.levelId === 2);
    const savedAll = await Promise.all(a2.map(lesson => loadCourseLessonEvidence(course, lesson.id).catch(() => null)));
    const checks: Record<string, number> = {};
    a2.forEach((lesson, index) => {
      const saved = savedAll[index];
      if (!saved || !Object.keys(saved).length) return;
      const tasks = forCourse(lesson);
      if (!tasks.length) return;
      const done = tasks.filter(task => {
        const record = saved[task.id];
        return !!record?.correct && (task.skill !== 'listening' || record.heard);
      }).length;
      checks[lesson.id] = tasks.length ? done / tasks.length : 0;
    });
    return checks;
  };
  if (id === 'ru') {
    const [c, s] = await Promise.all([import('./languages/russian'), import('./languages/russianStudyState')]);
    return { answerKey: id => shuffleChecks(id, expandedChoiceChecks(c.RUSSIAN_LESSONS.find(l => l.id === id)!)).map(q => q.correctIndex), lessons: c.RUSSIAN_LESSONS, levels: c.RUSSIAN_LEVELS, read: c.russianProgress.getCourseProgress, stages: c.RUSSIAN_LESSON_STAGES.length, positions: async () => ({ ...(await s.loadRussianPositions()), checks: await a2EvidenceChecks(c.RUSSIAN_LESSONS, 'ru').catch(() => undefined) }) };
  }
  if (id === 'tr') {
    const [c, s] = await Promise.all([import('./languages/turkish'), import('./languages/turkishStudyState')]);
    return { answerKey: id => shuffleChecks(id, expandedChoiceChecks(c.TURKISH_LESSONS.find(l => l.id === id)!)).map(q => q.correctIndex), lessons: c.TURKISH_LESSONS, levels: c.TURKISH_LEVELS, read: c.turkishProgress.getCourseProgress, stages: c.TURKISH_LESSON_STAGES.length, positions: async () => ({ ...(await s.loadTurkishPositions()), checks: await a2EvidenceChecks(c.TURKISH_LESSONS, 'tr').catch(() => undefined) }) };
  }
  if (id === 'ar') {
    const [{ ARABIC_LESSONS, ARABIC_LEVELS }, { ARABIC_ENGINE_STEPS, arabicLessonToLearningLesson }, { getArabicProgress }, { loadArabicStudy }] = await Promise.all([
      import('./arabic/content'), import('./arabic/engine'), import('./arabic/progress'), import('./arabic/studyState'),
    ]);
    return {
      lessons: ARABIC_LESSONS.map(l => ({ ...arabicLessonToLearningLesson(l), levelId: l.levelId, order: l.order })),
      levels: ARABIC_LEVELS,
      read: getArabicProgress,
      stages: ARABIC_ENGINE_STEPS.length,
      positions: async () => ({ sessions: (await loadArabicStudy()).sessions, unreadable: false }),
    };
  }
  if (id === 'iq') {
    const [{ IRAQI_LESSONS, IRAQI_LEVELS }, { IRAQI_ENGINE_STEPS, iraqiLessonToLearningLesson }, { getIraqiProgress }, { loadIraqiStudy }] = await Promise.all([
      import('./iraqi/content'), import('./iraqi/engine'), import('./iraqi/progress'), import('./iraqi/studyState'),
    ]);
    return {
      lessons: IRAQI_LESSONS.map(l => ({ ...iraqiLessonToLearningLesson(l), levelId: l.levelId, order: l.order })),
      levels: IRAQI_LEVELS,
      read: getIraqiProgress,
      stages: IRAQI_ENGINE_STEPS.length,
      positions: async () => ({ sessions: (await loadIraqiStudy()).sessions, unreadable: false }),
    };
  }
  const [{ NEW_COURSES }, { ENGLISH_ENGINE_STEPS }] = await Promise.all([import('./languages/newCourses'), import('./englishLearningEngine')]);
  const c = NEW_COURSES[id];
  const { starterDisplayChecks } = await import('./languages/starterEditorial');
  return { answerKey: id => shuffleChecks(id, expandedChoiceChecks({ ...c.lessons.find(l => l.id === id)!, checks: starterDisplayChecks(c.lessons.find(l => l.id === id)!) })).map(q => q.correctIndex), lessons: c.lessons, levels: c.levels, read: c.progress.getCourseProgress, stages: ENGLISH_ENGINE_STEPS.length, positions: c.sessions.loadStarterPositions };
}

/**
 * Opening a card used to rebuild every level's tallies, saved spots and evidence from scratch on
 * each navigation, so every card felt dead for seconds on a phone. The build is now cached per
 * language and refreshed only when the stored progress actually changed; warming the enabled
 * languages in the background means the first tap usually meets a finished snapshot.
 */
const sourceCache = new Map<LanguageId, Promise<Source>>();
const snapshotCache = new Map<LanguageId, Promise<{ stamp: string; snapshot: CourseSnapshot }>>();
let invalidationBound = false;
function bindSnapshotInvalidation() {
  if (invalidationBound) return;
  invalidationBound = true;
  onLearningChange(() => snapshotCache.clear());
}

function sourceForCached(id: LanguageId): Promise<Source> {
  let cached = sourceCache.get(id);
  if (!cached) {
    cached = sourceFor(id);
    sourceCache.set(id, cached);
    cached.catch(() => sourceCache.delete(id));
  }
  return cached;
}

/** A cheap progress read stands in for "did anything change?" — full rebuilds only on a real change. */
function progressStamp(progress: CourseProgress): string {
  return [
    progress.updatedAt,
    progress.currentLessonId ?? '',
    progress.completedLessonIds.length,
    progress.reviewCards.length,
    Object.keys(progress.lessonResets ?? {}).length,
  ].join('|');
}

export async function loadCourseSnapshot(id: LanguageId): Promise<CourseSnapshot> {
  if (MANAGEMENT_BUILD || !isLanguageEnabled(id)) throw new Error('Course is not included in this distribution');
  bindSnapshotInvalidation();
  const source = await sourceForCached(id);
  const stamp = progressStamp(await source.read());
  const cached = snapshotCache.get(id);
  if (cached) {
    const hit = await cached.catch(() => null);
    if (hit && hit.stamp === stamp) return hit.snapshot;
  }
  const built = buildCourseSnapshot(id).then(snapshot => ({ stamp, snapshot }));
  snapshotCache.set(id, built);
  built.catch(() => snapshotCache.delete(id));
  return built.then(entry => entry.snapshot);
}

/** Builds every enabled language's snapshot slowly in the background, one at a time. */
export function warmCourseSnapshots(gapMs = 1200): () => void {
  const ids = (['en', 'ru', 'tr', 'de', 'fr', 'es', 'ar', 'iq'] as LanguageId[]).filter(isLanguageEnabled);
  const timers = ids.map((id, index) => setTimeout(() => {
    void loadCourseSnapshot(id).catch(() => undefined);
  }, index * gapMs));
  return () => timers.forEach(clearTimeout);
}

async function buildCourseSnapshot(id: LanguageId) {
  if (MANAGEMENT_BUILD || !isLanguageEnabled(id)) throw new Error('Course is not included in this distribution');
  const source = await sourceForCached(id);
  const [progress, positions, chunks] = await Promise.all([
    source.read(), source.positions().catch((): Positions => ({ sessions: {}, unreadable: true })),
    id === 'en' ? loadChunkMap().catch(() => null) : {} as Record<string, number[]>,
  ]);
  const currentChunks = id === 'en' ? currentEnglishChunkMap(chunks ?? {}) : chunks ?? {};
  const { lessons, levels } = source;
  const known = new Map(lessons.map(l => [l.id, l]));
  const sessions = Object.fromEntries(Object.entries(positions.sessions).filter(([id]) => known.has(id)));
  const current = courseResumeLesson(lessons, progress, sessions, currentChunks, positions.checks);
  const resumeForLevel = (levelId: number) => courseResumeLesson(lessons.filter(lesson => lesson.levelId === levelId), progress, sessions, currentChunks, positions.checks);
  const validCards = progress.reviewCards.filter(card => card.id === `${card.lessonId}:${card.sentenceId}` && Number.isFinite(Date.parse(card.dueAt)) &&
    Number.isInteger(card.repetitions) && card.repetitions >= 0 && Number.isInteger(card.lapses) && card.lapses >= 0 && known.get(card.lessonId)?.sentences.some(s => s.id === card.sentenceId));
  return { id, progress, sessions, resumeForLevel, answerKey: source.answerKey, study: positions.study, lessons, current, validCards,
    unreadable: positions.unreadable || chunks === null,
    ...courseTallies(lessons, progress.completedLessonIds, sessions, source.stages, currentChunks, positions.checks), levelDefinitions: levels };
}
export type CourseSnapshot = Awaited<ReturnType<typeof buildCourseSnapshot>>;
