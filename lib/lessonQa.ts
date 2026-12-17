import {
  expandedChoiceChecks,
  type LessonChoiceCheck,
} from './lessonAssessment';

/**
 * درس‌به‌درسِ «آکادمی پرسش‌وپاسخ»: برای هر درسِ هر زبان، پرسش‌های اختصاصیِ همان درس
 * (از محتوای خودِ درس) ساخته می‌شود؛ محتوای روسی فقط از درس‌های روسی، انگلیسی فقط از
 * درس‌های انگلیسی و … . هیچ متنی از زبان یا درس دیگری قاطی نمی‌شود.
 */
export type QaLanguage = 'en' | 'de' | 'fr' | 'es' | 'ru' | 'tr' | 'ar' | 'iq';
export const QA_LANGUAGES: readonly QaLanguage[] = [
  'en',
  'de',
  'fr',
  'es',
  'ru',
  'tr',
  'ar',
  'iq',
];
export const QA_LANGUAGE_NAMES_FA: Record<QaLanguage, string> = {
  en: 'انگلیسی',
  de: 'آلمانی',
  fr: 'فرانسوی',
  es: 'اسپانیایی',
  ru: 'روسی',
  tr: 'ترکی',
  ar: 'عربی',
  iq: 'عراقی',
};
export const QA_LANGUAGE_NATIVE: Record<QaLanguage, string> = {
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
  ru: 'Русский',
  tr: 'Türkçe',
  ar: 'العربية',
  iq: 'العراقیة',
};
export const QA_LANGUAGE_LOCALE: Record<QaLanguage, string> = {
  en: 'en-US',
  de: 'de-DE',
  fr: 'fr-FR',
  es: 'es-ES',
  ru: 'ru-RU',
  tr: 'tr-TR',
  ar: 'ar',
  iq: 'iq',
};

export type QaItemKind = 'meaning' | 'retrieval' | 'order' | 'authored';
export const QA_ITEM_KINDS: readonly QaItemKind[] = [
  'meaning',
  'retrieval',
  'order',
  'authored',
];
export const QA_KIND_LABELS_FA: Record<QaItemKind, string> = {
  meaning: 'درک معنی',
  retrieval: 'یادآوری عبارت',
  order: 'ترتیب واژه‌ها',
  authored: 'پرسش درس',
};
export const QA_KIND_HINTS_FA: Record<QaItemKind, string> = {
  meaning: 'معنی درست را انتخاب کن',
  retrieval: 'عبارت درستِ همان زبان را پیدا کن',
  order: 'ترتیب درست واژه‌ها را بشناس',
  authored: 'از متن همین درس پاسخ بده',
};

export type LessonQaItem = {
  id: string;
  kind: QaItemKind;
  promptFa: string;
  choices: string[];
  correctIndex: number;
  explanationFa: string;
  audioText?: string;
};

export type LessonQa = {
  lessonId: string;
  title: string;
  levelId: number;
  levelTitle: string;
  levelCefr: string;
  indexInLevel: number;
  items: LessonQaItem[];
};

type QaSample = {
  id: string;
  text?: string;
  en?: string;
  ar?: string;
  fa: string;
};
type QaSourceLesson = {
  id: string;
  title: string;
  levelId: number;
  sentences: readonly QaSample[];
  checks?: readonly LessonChoiceCheck[];
};
type QaLevel = { id: number; title: string; cefr?: string };
type CourseBundle = {
  lessons: readonly QaSourceLesson[];
  levels: readonly QaLevel[];
  displayChecks?: (lesson: QaSourceLesson) => readonly LessonChoiceCheck[];
};

/** Generated review lessons mix quoted frequency words into filler sentences; they teach nothing. */
const isLabLesson = (id: string) => id.startsWith('lab-');

export function classifyQaKind(promptFa: string): QaItemKind {
  if (promptFa.includes('چه معنایی')) return 'meaning';
  if (promptFa.includes('کدام عبارت آمده')) return 'retrieval';
  if (promptFa.includes('ترتیب واژه')) return 'order';
  return 'authored';
}

function audioTextFor(
  kind: QaItemKind,
  promptFa: string,
  choices: string[],
  correctIndex: number,
): string | undefined {
  if (kind === 'retrieval' || kind === 'order') return choices[correctIndex];
  if (kind === 'meaning') return promptFa.match(/«([^»]+)»/)?.[1];
  return undefined;
}

const cleanChoice = (value: string) => value.trim().replace(/\s+/g, ' ');
const normChoice = (value: string) =>
  cleanChoice(value).toLocaleLowerCase('en');

/** Deterministic per-item shuffle so the correct answer is not always first. */
function stableShuffle(values: string[], seedText: string): string[] {
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i += 1) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  let state = hash >>> 0;
  const next = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const out = [...values];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * آراستن گزینه‌ها: حذف تکراری‌ها (که قبلاً باعث بی‌نظمی می‌شد)، تکمیل تا سه گزینه از
 * محتوای خودِ همان درس، و چیدمان پایدار به‌طوری‌که پاسخ درست همیشه اول نباشد.
 */
function normalizeChoices(
  itemId: string,
  check: LessonChoiceCheck,
  pool: readonly string[],
): { choices: string[]; correctIndex: number } | null {
  const correctValue = cleanChoice(check.choices[check.correctIndex] ?? '');
  if (!correctValue) return null;
  const ordered = [
    correctValue,
    ...check.choices
      .map(cleanChoice)
      .filter((_, index) => index !== check.correctIndex),
  ];
  const choices: string[] = [];
  const seen = new Set<string>();
  for (const value of ordered) {
    if (!value || seen.has(normChoice(value))) continue;
    seen.add(normChoice(value));
    choices.push(value);
  }
  for (const value of pool) {
    if (choices.length >= 3) break;
    const cleaned = cleanChoice(value);
    if (
      !cleaned ||
      seen.has(normChoice(cleaned)) ||
      normChoice(cleaned) === normChoice(correctValue)
    )
      continue;
    seen.add(normChoice(cleaned));
    choices.push(cleaned);
  }
  if (choices.length < 3) return null;
  const shuffled = stableShuffle(choices, itemId);
  return {
    choices: shuffled,
    correctIndex: shuffled.findIndex(
      (value) => normChoice(value) === normChoice(correctValue),
    ),
  };
}

function lessonChoicePool(lesson: QaSourceLesson): string[] {
  const pool: string[] = [];
  for (const sentence of lesson.sentences) {
    for (const value of [
      sentence.text,
      sentence.en,
      sentence.ar,
      sentence.fa,
    ]) {
      if (value?.trim()) pool.push(value.trim());
    }
  }
  return pool;
}

/** The dedicated Q&A items of exactly one lesson — nothing outside this lesson's own content. */
export function lessonQaItems(
  language: QaLanguage,
  lesson: QaSourceLesson,
  displayChecks?: CourseBundle['displayChecks'],
): LessonQaItem[] {
  const checks = expandedChoiceChecks(
    displayChecks ? { ...lesson, checks: displayChecks(lesson) } : lesson,
  );
  const pool = lessonChoicePool(lesson);
  const items: LessonQaItem[] = [];
  checks.forEach((check, index) => {
    const id = `${language}:${lesson.id}:${index}`;
    const normalized = normalizeChoices(id, check, pool);
    if (!normalized) return;
    const kind = classifyQaKind(check.promptFa);
    items.push({
      id,
      kind,
      promptFa: check.promptFa,
      choices: normalized.choices,
      correctIndex: normalized.correctIndex,
      explanationFa: check.explanationFa,
      audioText: audioTextFor(
        kind,
        check.promptFa,
        normalized.choices,
        normalized.correctIndex,
      ),
    });
  });
  return items;
}

async function loadCourse(language: QaLanguage): Promise<CourseBundle> {
  if (language === 'en') {
    const { ENGLISH_LEARNER_LESSONS, COURSE_LEVELS } =
      await import('./courseContent');
    return {
      lessons: ENGLISH_LEARNER_LESSONS as unknown as readonly QaSourceLesson[],
      levels: COURSE_LEVELS,
    };
  }
  if (language === 'ru') {
    const { RUSSIAN_LESSONS, RUSSIAN_LEVELS } =
      await import('./languages/russian');
    return {
      lessons: RUSSIAN_LESSONS as unknown as readonly QaSourceLesson[],
      levels: RUSSIAN_LEVELS,
    };
  }
  if (language === 'tr') {
    const { TURKISH_LESSONS, TURKISH_LEVELS } =
      await import('./languages/turkish');
    return {
      lessons: TURKISH_LESSONS as unknown as readonly QaSourceLesson[],
      levels: TURKISH_LEVELS,
    };
  }
  if (language === 'ar') {
    const [
      { ARABIC_LESSONS, ARABIC_LEVELS },
      { arabicLessonToLearningLesson },
    ] = await Promise.all([
      import('./arabic/content'),
      import('./arabic/engine'),
    ]);
    return {
      lessons: ARABIC_LESSONS.map((lesson) => ({
        ...arabicLessonToLearningLesson(lesson),
        levelId: lesson.levelId,
      })),
      levels: ARABIC_LEVELS,
    };
  }
  if (language === 'iq') {
    const [{ IRAQI_LESSONS, IRAQI_LEVELS }, { iraqiLessonToLearningLesson }] =
      await Promise.all([import('./iraqi/content'), import('./iraqi/engine')]);
    return {
      lessons: IRAQI_LESSONS.map((lesson) => ({
        ...iraqiLessonToLearningLesson(lesson),
        levelId: lesson.levelId,
      })),
      levels: IRAQI_LEVELS,
    };
  }
  const [{ NEW_COURSES }, { starterDisplayChecks }] = await Promise.all([
    import('./languages/newCourses'),
    import('./languages/starterEditorial'),
  ]);
  const course = NEW_COURSES[language as 'de' | 'fr' | 'es'];
  // Narrow distributions ship an empty starter catalogue; show no lessons instead of crashing.
  if (!course) return { lessons: [], levels: [] };
  return {
    lessons: course.lessons as unknown as readonly QaSourceLesson[],
    levels: course.levels,
    displayChecks: (lesson) => starterDisplayChecks(lesson as never),
  };
}

const lessonCache = new Map<QaLanguage, Promise<LessonQa[]>>();

/**
 * Every course lesson of this language, in course order, with its own dedicated Q&A items.
 *
 * The catalogue ships prebuilt (scripts/generate-lesson-qa-data.cjs writes
 * lib/lessonQaData/<lang>.ts): building it at runtime cost tens of seconds of
 * unbroken JavaScript on slower phones — the academy screen and the whole app
 * froze while it ran. The runtime path is now a plain data lookup.
 */
export function lessonQaLessons(language: QaLanguage): Promise<LessonQa[]> {
  let cached = lessonCache.get(language);
  if (!cached) {
    cached = loadPrebuilt(language);
    lessonCache.set(language, cached);
  }
  return cached;
}

// Static imports keep Metro's bundler able to see every catalogue.
function loadPrebuilt(language: QaLanguage): Promise<LessonQa[]> {
  switch (language) {
    case 'en':
      return import('./lessonQaData/en').then((mod) => mod.default);
    case 'ru':
      return import('./lessonQaData/ru').then((mod) => mod.default);
    case 'tr':
      return import('./lessonQaData/tr').then((mod) => mod.default);
    case 'ar':
      return import('./lessonQaData/ar').then((mod) => mod.default);
    case 'iq':
      return import('./lessonQaData/iq').then((mod) => mod.default);
    case 'de':
      return import('./lessonQaData/de').then((mod) => mod.default);
    case 'fr':
      return import('./lessonQaData/fr').then((mod) => mod.default);
    case 'es':
      return import('./lessonQaData/es').then((mod) => mod.default);
  }
}

/**
 * Freshly rebuilt catalogue straight from the course content. Used by
 * scripts/generate-lesson-qa-data.cjs and asserted equal to the shipped
 * prebuilt data by verify-question-answer-content, so the two never drift.
 */
export function rebuildLessonQaLessons(language: QaLanguage): Promise<LessonQa[]> {
  return buildLessons(language);
}

async function buildLessons(language: QaLanguage): Promise<LessonQa[]> {
  const { lessons, levels, displayChecks } = await loadCourse(language);
  const byLevel = new Map<number, QaLevel>();
  for (const level of levels) byLevel.set(level.id, level);
  const perLevel = new Map<number, number>();
  const result: LessonQa[] = [];
  for (const lesson of lessons) {
    if (isLabLesson(lesson.id)) continue;
    const items = lessonQaItems(language, lesson, displayChecks);
    if (items.length < 2) continue;
    const indexInLevel = (perLevel.get(lesson.levelId) ?? 0) + 1;
    perLevel.set(lesson.levelId, indexInLevel);
    const level = byLevel.get(lesson.levelId);
    result.push({
      lessonId: lesson.id,
      title: lesson.title,
      levelId: lesson.levelId,
      levelTitle: level?.title ?? `سطح ${lesson.levelId + 1}`,
      levelCefr: typeof level?.cefr === 'string' ? level.cefr : '',
      indexInLevel,
      items,
    });
  }
  return result;
}

export function qaLevelsOf(lessons: readonly LessonQa[]): Array<{
  levelId: number;
  levelTitle: string;
  levelCefr: string;
  lessons: LessonQa[];
}> {
  const groups: Array<{
    levelId: number;
    levelTitle: string;
    levelCefr: string;
    lessons: LessonQa[];
  }> = [];
  for (const lesson of lessons) {
    let group = groups.find((item) => item.levelId === lesson.levelId);
    if (!group) {
      group = {
        levelId: lesson.levelId,
        levelTitle: lesson.levelTitle,
        levelCefr: lesson.levelCefr,
        lessons: [],
      };
      groups.push(group);
    }
    group.lessons.push(lesson);
  }
  return groups;
}
