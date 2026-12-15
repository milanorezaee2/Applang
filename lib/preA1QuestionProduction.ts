import type { Task } from './englishSupplement/content';
import {
  RUSSIAN_PRE_A1_EXTRA_QA_PAIRS,
  RUSSIAN_PRE_A1_QA_PAIRS,
} from './languages/russianPreA1QAPairs';
import { preA1CorePairLessonIds, preA1CorePairsFor, type CorePairLanguage } from './preA1CoreSentencePairs';

/** Assessment revision for the expanded no-choice question/answer production pathway. */
export const PRE_A1_QUESTION_PRODUCTION_REVISION = 'pre-a1-question-production-v2';
export const PRE_A1_SENTENCE_EXPANSION_REVISION = 'en-pre-a1-sentence-expansion-v1';
export const PRE_A1_CORE_SENTENCE_EXPANSION_REVISION = 'pre-a1-core-sentence-expansion-v1';

function scrambledWords(sentence: string): string {
  const punctuation = sentence.match(/[?!؟۔]$/u)?.[0] ?? '';
  const body = punctuation ? sentence.slice(0, -punctuation.length) : sentence;
  const words = body.split(/\s+/u).filter(Boolean);
  if (words.length < 2) return sentence;
  const pivot = Math.max(1, Math.floor(words.length / 2));
  return [...words.slice(pivot), ...words.slice(0, pivot)].join(' / ') + punctuation;
}

function pairTasks(
  language: 'en' | 'ru' | 'tr',
  lessonId: string,
  taskStem: string,
  question: string,
  answer: string,
  questionFa: string,
  answerFa: string,
  answerVariants: readonly string[] = [],
): Task[] {
  const languageFa = language === 'en' ? 'انگلیسی' : language === 'ru' ? 'روسی' : 'ترکی';
  const answers = [...new Set([answer, ...answerVariants])];
  return [
    {
      id: `${taskStem}-question-v2`, skill: 'writing',
      prompt: `با واژه‌های درهم‌ریخته، پرسش «${questionFa}» را به ${languageFa} بساز.`,
      source: scrambledWords(question), answers: [question],
      explanation: `پرسش درست: ${question}`,
    },
    {
      id: `${taskStem}-answer-v2`, skill: 'writing',
      prompt: `به پرسش «${questionFa}» با پاسخِ «${answerFa}» به ${languageFa} جواب بده.`,
      source: question, answers,
      explanation: `${question} — ${answer}`,
    },
  ];
}

const englishPairs: Readonly<Record<string, readonly [string, string, string, string]>> = {
  'prea1-01-hello': ['How are you?', 'I am fine, thank you.', 'حالت چطور است؟', 'خوبم، ممنون.'],
  'prea1-02-bye': ['See you tomorrow?', 'Yes, see you tomorrow.', 'فردا می‌بینمت؟', 'بله، فردا می‌بینمت.'],
  'prea1-03-yes-no': ['Tea or coffee?', 'Tea, please.', 'چای یا قهوه؟', 'چای، لطفاً.'],
  'prea1-05-numbers': ['One or two?', 'Two, please.', 'یکی یا دو تا؟', 'دو تا، لطفاً.'],
  'prea1-06-how-are-you': ['How are you?', 'Fine, thank you.', 'حالت چطور است؟', 'خوبم، ممنون.'],
  'prea1-08-please-thankyou': ['Water?', 'A glass of water, please.', 'آب؟', 'یک لیوان آب، لطفاً.'],
  'prea1-09-this-is': ['What is this?', 'This is a book.', 'این چیست؟', 'این یک کتاب است.'],
  'prea1-11-at-home': ['Is this your home?', 'Yes, it is.', 'این خانهٔ توست؟', 'بله، همین‌طور است.'],
  'prea1-12-people': ['Who is she?', 'She is my sister.', 'او کیست؟', 'او خواهر من است.'],
  'prea1-13-every-day': ['Is it morning?', 'Yes, it is.', 'صبح است؟', 'بله، صبح است.'],
};
const generatedEnglish = Object.fromEntries(Object.entries(englishPairs).map(([lessonId, pair]) => [
  lessonId,
  pairTasks('en', lessonId, `prea1-prod-${lessonId}-exchange`, ...pair),
]));

// Keep previously shipped assessment IDs. New exchanges add coverage without replacing history.
const authoredEnglish: Readonly<Record<string, readonly Task[]>> = {
  'prea1-04-i-am': [
    { id: 'prea1-prod-04-question-name-v1', skill: 'writing', prompt: 'واژه‌ها را مرتب کن و سؤال «اسمت چیست؟» را بنویس.', source: 'your / name / What / is', answers: ['What is your name?'], explanation: 'پرسش درست: What is your name?' },
    { id: 'prea1-prod-04-answer-name-v1', skill: 'writing', prompt: 'با نام Ali به سؤال «What is your name?» جواب بده.', source: 'What is your name?', answers: ['My name is Ali.'], explanation: 'پاسخ کامل: My name is Ali.' },
  ],
  'prea1-07-i-have': [
    { id: 'prea1-prod-07-question-have-v1', skill: 'writing', prompt: 'واژه‌ها را مرتب کن و بپرس «خودکار داری؟»', source: 'you / have / a / Do / pen', answers: ['Do you have a pen?'], explanation: 'در سؤال، Do پیش از you می‌آید.' },
    { id: 'prea1-prod-07-answer-have-v1', skill: 'writing', prompt: 'به «Do you have a pen?» پاسخ مثبت بده.', source: 'Do you have a pen?', answers: ['Yes, I do.'], explanation: 'پاسخ کوتاه مثبت: Yes, I do.' },
  ],
  'prea1-10-review': [
    { id: 'prea1-prod-10-question-like-v1', skill: 'writing', prompt: 'در مرور، با واژه‌های زیر بپرس «چای دوست داری؟»', source: 'Do / you / like / tea', answers: ['Do you like tea?'], explanation: 'الگو: Do + you + like + چیز مورد علاقه.' },
    { id: 'prea1-prod-10-answer-like-v1', skill: 'writing', prompt: 'به «Do you like tea?» پاسخ مثبت بده.', source: 'Do you like tea?', answers: ['Yes, I do.'], explanation: 'پاسخ مثبت کوتاه: Yes, I do.' },
  ],
  'prea1-14-i-like': [
    { id: 'prea1-prod-14-question-like-v1', skill: 'writing', prompt: 'واژه‌ها را مرتب کن و بپرس «قهوه دوست داری؟»', source: 'coffee / Do / like / you', answers: ['Do you like coffee?'], explanation: 'Do پیش از you می‌آید و فعل like تغییر نمی‌کند.' },
    { id: 'prea1-prod-14-answer-like-v1', skill: 'writing', prompt: 'به «Do you like coffee?» پاسخ منفی بده.', source: 'Do you like coffee?', answers: ['No, I do not.', "No, I don't."], explanation: 'هر دو پاسخ No, I do not و No, I don’t درست‌اند.' },
  ],
};

const russianPairs: Record<string, readonly [string, string, string, string]> = Object.fromEntries(
  Object.entries(RUSSIAN_PRE_A1_QA_PAIRS).map(([lessonId, pair]) => [
    lessonId, [pair[0][0], pair[1][0], pair[0][1], pair[1][1]],
  ]),
);
for (const [lessonId, pair] of Object.entries(RUSSIAN_PRE_A1_EXTRA_QA_PAIRS)) {
  russianPairs[lessonId] = [pair[0][0], pair[1][0], pair[0][1], pair[1][1]];
}
// These two pairs are already taught in the core sentences; they are not recreated as dialogue.
russianPairs['ru-pre-01-hello'] = ['Как ты?', 'Хорошо́, спаси́бо. А ты?', 'Как ты?', 'Хорошо, спасибо. А ты?'];
russianPairs['ru-pre-13-greeting-name-phrases'] = ['Как вас зову́т?', 'Меня́ зову́т Али́.', 'Как вас зовут?', 'Меня зовут Али.'];
const russianGenerated = Object.fromEntries(Object.entries(russianPairs).map(([lessonId, pair]) => {
  const [question, answer, questionFa, answerFa] = pair;
  const noStress = (value: string) => value.replace(/\u0301/g, '');
  return [lessonId, pairTasks('ru', lessonId, `ru-prea1-prod-${lessonId}-exchange`, question, answer, questionFa, answerFa, [noStress(answer)])];
}));
const authoredRussian: Readonly<Record<string, readonly Task[]>> = {
  'ru-pre-13-greeting-name-phrases': [
    { id: 'ru-prea1-prod-13-question-name-v1', skill: 'writing', prompt: 'واژه‌ها را مرتب کن و مودبانه بپرس «اسمتان چیست؟»', source: 'вас / Как / зовут', answers: ['Как вас зовут?'], explanation: 'پرسش مودبانه: Как вас зовут?' },
    { id: 'ru-prea1-prod-13-answer-name-v1', skill: 'writing', prompt: 'به «Как вас зовут?» با نام Али́ جواب بده.', source: 'Как вас зовут?', answers: ['Меня зовут Али.'], explanation: 'پاسخ: Меня зовут Али.' },
  ],
  'ru-pre-17-sentences-be-have': [
    { id: 'ru-prea1-prod-17-question-have-v1', skill: 'writing', prompt: 'واژه‌ها را مرتب کن و بپرس «تو متن داری؟»', source: 'текст / У тебя / есть / ?', answers: ['У тебя есть текст?'], explanation: 'برای پرسش: У тебя есть текст?' },
    { id: 'ru-prea1-prod-17-answer-have-v1', skill: 'writing', prompt: 'به «У тебя есть текст?» پاسخ مثبت بده.', source: 'У тебя есть текст?', answers: ['Да, у меня есть текст.'], explanation: 'پاسخ مثبت: Да, у меня есть текст.' },
  ],
  'ru-pre-27-conv-food-shopping': [
    { id: 'ru-prea1-prod-27-question-order-v1', skill: 'writing', prompt: 'واژه‌ها را مرتب کن تا مودبانه بپرسی «چه می‌خواهید؟»', source: 'вы / Что / хотите', answers: ['Что вы хотите?'], explanation: 'پرسش مودبانه: Что вы хотите?' },
    { id: 'ru-prea1-prod-27-answer-order-v1', skill: 'writing', prompt: 'به «Что вы хотите?» بگو نان و پنیر می‌خواهی.', source: 'Что вы хотите?', answers: ['Я хочу хлеб и сыр.'], explanation: 'پاسخ: Я хочу хлеб и сыр.' },
  ],
  'ru-pre-28-conv-classroom': [
    { id: 'ru-prea1-prod-28-question-class-v1', skill: 'writing', prompt: 'واژه‌ها را مرتب کن و بپرس «ما چه می‌خوانیم؟»', source: 'читаем / Что / мы', answers: ['Что мы читаем?'], explanation: 'پرسش درست: Что мы читаем?' },
    { id: 'ru-prea1-prod-28-answer-class-v1', skill: 'writing', prompt: 'به «Что мы читаем?» بگو «ما متن می‌خوانیم».', source: 'Что мы читаем?', answers: ['Мы читаем текст.'], explanation: 'پاسخ: Мы читаем текст.' },
  ],
};

const turkishPairs: Readonly<Record<string, readonly [string, string, string, string]>> = {
  'tr-prea1-number-and-time-chunks': ['Kaç yaşındasın?', 'On yaşındayım.', 'چند سالت است؟', 'ده سالم است.'],
  'tr-prea1-07-first-short-sentences': ['Nasılsın?', 'İyiyim, teşekkürler.', 'حالت چطور است؟', 'خوبم، ممنون.'],
  'tr-prea1-descriptions-and-family': ['Annen nasıl?', 'Annem iyi.', 'مادرت چطور است؟', 'مادرم خوب است.'],
  'tr-prea1-08-simple-questions': ['Anahtar nerede?', 'Anahtar burada.', 'کلید کجاست؟', 'کلید اینجاست.'],
  'tr-prea1-time-and-calendar-sentences': ['Bugün hangi gün?', 'Bugün pazartesi.', 'امروز چه روزی است؟', 'امروز دوشنبه است.'],
};
const generatedTurkish = Object.fromEntries(Object.entries(turkishPairs).map(([lessonId, pair]) => [
  lessonId, pairTasks('tr', lessonId, `tr-prea1-prod-${lessonId}-exchange`, ...pair),
]));
const authoredTurkish: Readonly<Record<string, readonly Task[]>> = {
  'tr-prea1-introduction-chunks': [
    { id: 'tr-prea1-prod-intro-question-name-v1', skill: 'writing', prompt: 'از واژه‌های زیر سؤال «اسمت چیست؟» را بساز.', source: 'ne / Adın', answers: ['Adın ne?'], explanation: 'پرسش کوتاه: Adın ne?' },
    { id: 'tr-prea1-prod-intro-answer-name-v1', skill: 'writing', prompt: 'به «Adın ne?» با نام Ece جواب بده.', source: 'Adın ne?', answers: ['Adım Ece.'], explanation: 'پاسخ: Adım Ece.' },
  ],
  'tr-prea1-polite-requests-and-directions': [
    { id: 'tr-prea1-prod-19-question-metro-v1', skill: 'writing', prompt: 'واژه‌ها را مرتب کن و بپرس «مترو کجاست؟»', source: 'nerede / Metro', answers: ['Metro nerede?'], explanation: 'پرسش مکان: Metro nerede?' },
    { id: 'tr-prea1-prod-19-answer-metro-v1', skill: 'writing', prompt: 'به «Metro nerede?» پاسخ بده: «مترو اینجاست.»', source: 'Metro nerede?', answers: ['Metro burada.'], explanation: 'پاسخ مکان: Metro burada.' },
  ],
  'tr-prea1-09-needs-and-places': [
    { id: 'tr-prea1-prod-23-question-order-v1', skill: 'writing', prompt: 'واژه‌ها را مرتب کن تا فروشنده بپرسد «چه میل دارید؟»', source: 'Ne / alırsınız', answers: ['Ne alırsınız?'], explanation: 'پرسش مودبانهٔ سفارش: Ne alırsınız?' },
    { id: 'tr-prea1-prod-23-answer-order-v1', skill: 'writing', prompt: 'به «Ne alırsınız?» سفارش یک چای بده.', source: 'Ne alırsınız?', answers: ['Bir çay, lütfen.'], explanation: 'سفارش مؤدبانه: Bir çay, lütfen.' },
  ],
  'tr-prea1-10-first-conversation': [
    { id: 'tr-prea1-prod-25-question-distance-v1', skill: 'writing', prompt: 'واژه‌ها را مرتب کن و بپرس «خیلی دور است؟»', source: 'mı / uzak / Çok', answers: ['Çok uzak mı?'], explanation: 'پرسش بله/خیر: Çok uzak mı?' },
    { id: 'tr-prea1-prod-25-answer-distance-v1', skill: 'writing', prompt: 'به «Çok uzak mı?» پاسخ بده: «نه، خیلی نزدیک است.»', source: 'Çok uzak mı?', answers: ['Hayır, çok yakın.'], explanation: 'پاسخ طبیعی: Hayır, çok yakın.' },
  ],
};

export const PRE_A1_QUESTION_PRODUCTION: Readonly<Record<'en' | 'ru' | 'tr', Readonly<Record<string, readonly Task[]>>>> = {
  en: { ...generatedEnglish, ...authoredEnglish },
  ru: {
    ...russianGenerated,
    ...authoredRussian,
  },
  tr: { ...generatedTurkish, ...authoredTurkish },
};

/** Expand a taught word/chunk into a short, complete English statement without answer choices. */
const CORE_PRODUCTION_LANGUAGES = ['de', 'fr', 'es', 'ar', 'iq'] as const satisfies readonly CorePairLanguage[];
const CORE_PRODUCTION_LABEL: Record<CorePairLanguage, string> = {
  de: 'آلمانی', fr: 'فرانسوی', es: 'اسپانیایی', ar: 'عربی خلیجی', iq: 'عربی عراقی',
};

/** No-choice writing tasks for the five active non-English Pre-A1 courses. */
export const PRE_A1_CORE_QUESTION_PRODUCTION: Readonly<Record<CorePairLanguage, Readonly<Record<string, readonly Task[]>>>> =
  Object.fromEntries(CORE_PRODUCTION_LANGUAGES.map(language => [language, Object.fromEntries(
    preA1CorePairLessonIds(language).map(lessonId => {
      const pairs = preA1CorePairsFor(language, lessonId);
      return [lessonId, pairs.flatMap((pair, index) => {
        const stem = `prea1-core-${language}-${lessonId}-exchange-${index + 1}`;
        const answerVariants = [...new Set([pair.answer.text, ...(pair.answerVariants ?? [])])];
        return [
          {
            id: `${stem}-question-v1`, skill: 'writing',
            prompt: `واژه‌های درهم‌ریخته را مرتب کن و پرسش «${pair.question.fa}» را به ${CORE_PRODUCTION_LABEL[language]} بساز.`,
            source: scrambledWords(pair.question.text), answers: [pair.question.text],
            explanation: `پرسش: ${pair.question.text}`,
          },
          {
            id: `${stem}-answer-v1`, skill: 'writing',
            prompt: `به «${pair.question.text}» با پاسخی هم‌معنا با «${pair.answer.fa}» به ${CORE_PRODUCTION_LABEL[language]} جواب بده.`,
            source: pair.question.text, answers: answerVariants,
            explanation: `نمونهٔ پاسخ: ${pair.answer.text} — ${pair.answer.fa}`,
          },
        ];
      })];
    }),
  )])) as unknown as Record<CorePairLanguage, Readonly<Record<string, readonly Task[]>>>;

export const PRE_A1_CORE_QUESTION_PRODUCTION_REVISION = 'pre-a1-core-question-production-v1';

export const PRE_A1_SENTENCE_EXPANSION: Readonly<Record<string, readonly Task[]>> = {
  'prea1-04-i-am': [
    { id: 'prea1-expand-04-origin-v1', skill: 'writing', prompt: 'از واژهٔ «Turkey» جملهٔ کامل بساز.', source: 'Turkey', answers: ['I am from Turkey.'], explanation: 'الگو: I am from + کشور.' },
  ],
  'prea1-06-how-are-you': [
    { id: 'prea1-expand-06-feeling-v1', skill: 'writing', prompt: 'عبارت «Fine» را به یک پاسخ کامل و مؤدبانه گسترش بده.', source: 'Fine', answers: ['I am fine, thank you.', 'Fine, thank you.'], explanation: 'می‌توانی پاسخ را با I am کامل کنی و با thank you مؤدبانه‌تر بگویی.' },
  ],
  'prea1-07-i-have': [
    { id: 'prea1-expand-07-possession-v1', skill: 'writing', prompt: 'از واژهٔ «book» جملهٔ کامل بساز.', source: 'book', answers: ['I have a book.'], explanation: 'الگو: I have + a + وسیله.' },
  ],
  'prea1-09-this-is': [
    { id: 'prea1-expand-09-pointing-v1', skill: 'writing', prompt: 'عبارت «my phone» را به جملهٔ کامل تبدیل کن.', source: 'my phone', answers: ['This is my phone.'], explanation: 'الگو: This is + چیزی که نشان می‌دهی.' },
  ],
  'prea1-11-at-home': [
    { id: 'prea1-expand-11-home-v1', skill: 'writing', prompt: 'با واژهٔ «home» یک جملهٔ کامل دربارهٔ خانه بساز.', source: 'home', answers: ['This is my home.'], explanation: 'در جملهٔ کامل، از This is my … استفاده کن.' },
  ],
  'prea1-12-people': [
    { id: 'prea1-expand-12-family-v1', skill: 'writing', prompt: 'از واژهٔ «sister» جملهٔ کامل بساز.', source: 'sister', answers: ['She is my sister.'], explanation: 'الگو: She is my + عضو خانواده.' },
  ],
  'prea1-13-every-day': [
    { id: 'prea1-expand-13-time-v1', skill: 'writing', prompt: 'از واژهٔ «morning» جملهٔ کامل بساز.', source: 'morning', answers: ['It is morning.'], explanation: 'الگو: It is + زمان روز.' },
  ],
  'prea1-14-i-like': [
    { id: 'prea1-expand-14-likes-v1', skill: 'writing', prompt: 'از واژهٔ «tea» جملهٔ کامل دربارهٔ علاقه بساز.', source: 'tea', answers: ['I like tea.'], explanation: 'الگو: I like + چیزی که دوست داری.' },
  ],
};

/** Two-step, lesson-attached expansion: a taught key word becomes a meaningful phrase, then a full model sentence. */
function expansionPhrase(sentence: string, headword: string): string {
  const words = sentence.trim().split(/\s+/u).filter(Boolean);
  const fold = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/gu, '').toLocaleLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  const head = fold(headword);
  const index = words.findIndex(word => fold(word).includes(head) || head.includes(fold(word)));
  const center = index < 0 ? 0 : index;
  const phraseLength = words.length >= 3 ? 2 : 1;
  const start = Math.max(0, Math.min(center - 1, words.length - phraseLength));
  return words.slice(start, Math.min(words.length, start + phraseLength)).join(' ');
}

const CORE_EXPANSION_LANGUAGES = ['de', 'fr', 'es', 'ar', 'iq'] as const satisfies readonly CorePairLanguage[];
const CORE_EXPANSION_LABEL: Record<CorePairLanguage, string> = {
  de: 'آلمانی', fr: 'فرانسوی', es: 'اسپانیایی', ar: 'عربی خلیجی', iq: 'عربی عراقی',
};
export const PRE_A1_CORE_SENTENCE_EXPANSION: Readonly<Record<CorePairLanguage, Readonly<Record<string, readonly Task[]>>>> =
  Object.fromEntries(CORE_EXPANSION_LANGUAGES.map(language => [language, Object.fromEntries(
    preA1CorePairLessonIds(language)
      .filter(lessonId => language !== 'iq' || lessonId.startsWith('iq-prea1-'))
      .map(lessonId => [lessonId, preA1CorePairsFor(language, lessonId).flatMap((pair, index) => {
        const target = [pair.question, pair.answer].sort((a, b) => b.text.trim().split(/\s+/u).length - a.text.trim().split(/\s+/u).length)[0];
        const answer = target.text;
        const phrase = expansionPhrase(answer, target.word);
        const stem = `prea1-expand-${language}-${lessonId}-${index + 1}`;
        return [
          { id: `${stem}-phrase-v1`, skill: 'writing', prompt: `گام ۱: واژهٔ «${target.word}» را به عبارت کوتاهِ «${phrase}» در ${CORE_EXPANSION_LABEL[language]} گسترش بده.`, source: target.word, answers: [phrase], explanation: `عبارتِ درس: ${phrase}` },
          { id: `${stem}-sentence-v1`, skill: 'writing', prompt: `گام ۲: عبارت «${phrase}» را به جملهٔ کاملِ درس در ${CORE_EXPANSION_LABEL[language]} گسترش بده.`, source: phrase, answers: [answer], explanation: `جملهٔ کامل: ${answer}` },
        ];
      })]),
  )])) as unknown as Record<CorePairLanguage, Readonly<Record<string, readonly Task[]>>>;

export function preA1QuestionProductionRevision(language: string, lessonId: string): string | undefined {
  if ((language === 'en' || language === 'ru' || language === 'tr') && PRE_A1_QUESTION_PRODUCTION[language]?.[lessonId]) {
    return PRE_A1_QUESTION_PRODUCTION_REVISION;
  }
  if ((CORE_PRODUCTION_LANGUAGES as readonly string[]).includes(language) && PRE_A1_CORE_QUESTION_PRODUCTION[language as CorePairLanguage]?.[lessonId]) {
    return PRE_A1_CORE_QUESTION_PRODUCTION_REVISION;
  }
  return undefined;
}

export function preA1SentenceExpansionRevision(language: string, lessonId: string): string | undefined {
  if (language === 'en' && PRE_A1_SENTENCE_EXPANSION[lessonId]) return PRE_A1_SENTENCE_EXPANSION_REVISION;
  return (CORE_EXPANSION_LANGUAGES as readonly string[]).includes(language)
    && PRE_A1_CORE_SENTENCE_EXPANSION[language as CorePairLanguage]?.[lessonId]
    ? PRE_A1_CORE_SENTENCE_EXPANSION_REVISION
    : undefined;
}
