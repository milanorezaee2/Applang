/**
 * Iraqi A1 scope: the 14 committed A1 lessons carry their own sentence-level practice,
 * independent listening/reading tasks and production prompts. Revisions stamp the same
 * content generation so stale samples, review cards and legacy completions are archived cleanly.
 */
import changedSlots from './a1ChangedSlots.generated.json';
import { withMergedRatings, validHistory, type RatingHistory } from '../reviewHistory';

/** Exact 14 Iraqi Baghdadi A1 core lesson IDs (inlined to keep scoped APKs free of Iraqi passages). */
export const IRAQI_A1_IDS = [
  'iq-a1-01-personal-info-nationalities-languages',
  'iq-a1-02-family-relatives-descriptions',
  'iq-a1-03-jobs-studies-workplace',
  'iq-a1-04-home-furniture-prepositions',
  'iq-a1-05-daily-routine-present-conjugation',
  'iq-a1-13-negation-questions-nominal-verbal',
  'iq-a1-06-clock-days-months-dates',
  'iq-a1-08-food-drinks-restaurant-orders',
  'iq-a1-07-clothes-colors-shopping',
  'iq-a1-09-city-places-directions-imperative',
  'iq-a1-12-ability-wants-needs-hobbies',
  'iq-a1-10-transport-trips-tickets',
  'iq-a1-11-intro-past-tense-yesterday',
  'iq-a1-14-a1-real-life-conversations-capstone',
] as const;
const ids = new Set<string>(IRAQI_A1_IDS);
export const isIraqiA1Core = (id: string): boolean => ids.has(id);
export const IRAQI_A1_CONTENT_REVISION = 'iq-a1-baghdadi-v2';
export const IRAQI_A1_ASSESSMENT_REVISION = 'iq-a1-baghdadi-v2';
export const IRAQI_A1_ROOM_REVISION = 'iq-a1-baghdadi-v2';
export const iraqiA1SentenceRevision = (id: string): string | undefined =>
  isIraqiA1Core(id) ? IRAQI_A1_CONTENT_REVISION : undefined;

export function resumeIraqiA1Samples<T extends { sampleRevision?: string; revealed: boolean }>(id: string, session: T): T {
  const revision = iraqiA1SentenceRevision(id);
  return revision && session.sampleRevision !== revision ? { ...session, sampleRevision: revision, revealed: false } : session;
}

export interface IraqiA1CompletionHistory {
  iraqiA1CompletionRevisions?: Record<string, string>;
  previousIraqiA1CompletedLessonIds?: string[];
}

export const validIraqiA1CompletionHistory = (value: IraqiA1CompletionHistory): boolean => {
  const revisions = value.iraqiA1CompletionRevisions;
  const previous = value.previousIraqiA1CompletedLessonIds;
  return (
    (revisions === undefined ||
      (!!revisions && typeof revisions === 'object' && !Array.isArray(revisions) && Object.entries(revisions).every(([id, r]) => isIraqiA1Core(id) && typeof r === 'string'))) &&
    (previous === undefined || (Array.isArray(previous) && previous.every(id => typeof id === 'string' && isIraqiA1Core(id))))
  );
};

/** Legacy pre-v2 completion is preserved as historical activity rather than credited to revised A1 lessons. */
export function reviseIraqiA1Completions<T extends IraqiA1CompletionHistory & { completedLessonIds: string[] }>(value: T): T {
  const target = value.completedLessonIds.filter(isIraqiA1Core);
  if (!target.length && !value.previousIraqiA1CompletedLessonIds && !value.iraqiA1CompletionRevisions) return value;
  const revisions: Record<string, string> = {};
  for (const id of IRAQI_A1_IDS) {
    if (value.iraqiA1CompletionRevisions?.[id] === IRAQI_A1_CONTENT_REVISION) {
      revisions[id] = IRAQI_A1_CONTENT_REVISION;
    }
  }
  const historical = Array.isArray(value.previousIraqiA1CompletedLessonIds)
    ? value.previousIraqiA1CompletedLessonIds.filter(id => typeof id === 'string' && isIraqiA1Core(id))
    : [];
  return {
    ...value,
    completedLessonIds: value.completedLessonIds.filter(id => !isIraqiA1Core(id) || revisions[id] === IRAQI_A1_CONTENT_REVISION),
    iraqiA1CompletionRevisions: revisions,
    previousIraqiA1CompletedLessonIds: [...new Set([...historical, ...target.filter(id => !revisions[id])])].sort(),
  };
}

export function mergeIraqiA1Completions<T extends IraqiA1CompletionHistory & { completedLessonIds: string[] }>(a: T, b: T): IraqiA1CompletionHistory {
  const x = reviseIraqiA1Completions(a);
  const y = reviseIraqiA1Completions(b);
  if (!x.iraqiA1CompletionRevisions && !y.iraqiA1CompletionRevisions) return {};
  return {
    iraqiA1CompletionRevisions: { ...x.iraqiA1CompletionRevisions, ...y.iraqiA1CompletionRevisions },
    previousIraqiA1CompletedLessonIds: [...new Set([...(x.previousIraqiA1CompletedLessonIds ?? []), ...(y.previousIraqiA1CompletedLessonIds ?? [])])].sort(),
  };
}

interface ReviewContent {
  contentRevision?: string;
  dueAt: string;
  intervalDays: number;
  ease: number;
  repetitions: number;
  lapses: number;
  lastReviewedAt?: string;
  ratingHistory?: RatingHistory;
}
export type PreviousIraqiA1ReviewContent = ReviewContent;

/** Stable sentence slots whose Baghdadi text/meaning changed start fresh scheduling while archiving prior reviews. */
export function reviseIraqiA1ReviewCard<T extends ReviewContent & { lessonId: string; sentenceId: string; previousContent?: ReviewContent }>(card: T): T {
  const changed = (changedSlots as Record<string, string[]>)[card.lessonId];
  if (!changed?.includes(card.sentenceId) || card.contentRevision === IRAQI_A1_CONTENT_REVISION) return card;
  const previousContent: ReviewContent = {
    contentRevision: card.contentRevision,
    dueAt: card.dueAt,
    intervalDays: card.intervalDays,
    ease: card.ease,
    repetitions: card.repetitions,
    lapses: card.lapses,
    lastReviewedAt: card.lastReviewedAt,
    ratingHistory: card.ratingHistory,
  };
  return {
    ...card,
    contentRevision: IRAQI_A1_CONTENT_REVISION,
    previousContent,
    dueAt: new Date(0).toISOString(),
    intervalDays: 0,
    ease: 2.3,
    repetitions: 0,
    lapses: 0,
    lastReviewedAt: undefined,
    ratingHistory: undefined,
  };
}

/** Merge each content generation independently so stale devices cannot transfer legacy mastery to revised Iraqi text. */
export function mergeIraqiReviewCards<T extends ReviewContent & { lessonId: string; sentenceId: string; previousContent?: ReviewContent }>(left: T, right: T): T {
  const a = reviseIraqiA1ReviewCard(left);
  const b = reviseIraqiA1ReviewCard(right);
  const merge = <C extends ReviewContent>(x: C, y: C): C => {
    const time = (c: C) => Date.parse(c.lastReviewedAt ?? '1970-01-01') || 0;
    const preferX = time(x) > time(y) || (time(x) === time(y) && JSON.stringify(x) >= JSON.stringify(y));
    return preferX ? withMergedRatings(x, y) : withMergedRatings(y, x);
  };
  const merged = merge(a, b);
  if (!isIraqiA1Core(left.lessonId)) return merged;
  const previous = a.previousContent && b.previousContent ? merge(a.previousContent, b.previousContent) : a.previousContent ?? b.previousContent;
  return previous ? { ...merged, previousContent: previous } : merged;
}

/** Validate optional archived review history during backup import/restore. */
export function validIraqiReviewArchive(value: unknown): value is PreviousIraqiA1ReviewContent {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const c = value as Partial<PreviousIraqiA1ReviewContent>;
  return (
    (c.contentRevision === undefined || typeof c.contentRevision === 'string') &&
    typeof c.dueAt === 'string' && Number.isFinite(Date.parse(c.dueAt)) &&
    typeof c.intervalDays === 'number' && Number.isFinite(c.intervalDays) && c.intervalDays >= 0 &&
    typeof c.ease === 'number' && Number.isFinite(c.ease) && c.ease >= 1.3 && c.ease <= 3 &&
    Number.isInteger(c.repetitions) && c.repetitions! >= 0 &&
    Number.isInteger(c.lapses) && c.lapses! >= 0 &&
    (c.lastReviewedAt === undefined || (typeof c.lastReviewedAt === 'string' && Number.isFinite(Date.parse(c.lastReviewedAt)))) &&
    validHistory(c.ratingHistory)
  );
}
