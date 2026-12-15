export type CoreSentenceRow = {
  text: string;
  fa: string;
  pronunciation: string;
  word: string;
  meaning: string;
};

export type CoreSentencePair = { question: CoreSentenceRow; answer: CoreSentenceRow; answerVariants?: readonly string[] };
export type CorePairLanguage = 'de' | 'fr' | 'es' | 'ar' | 'iq';
type CorePairSet = CoreSentencePair | readonly CoreSentencePair[];

/** Stable IDs and a scoped revision let changed lessons keep their saved position and completion. */
export const PRE_A1_CORE_PAIR_REVISION = 'pre-a1-core-question-answer-v2';

const textPairs: Partial<Record<CorePairLanguage, Readonly<Record<string, CorePairSet>>>> = {
  de: {
    'de-pre-2': {
      question: { text: 'Wie buchstabierst du deinen Namen?', fa: 'چطور اسمت را هجی می‌کنی؟', pronunciation: 'وی بوخشتابیرست دو داینِن نامِن', word: 'buchstabierst', meaning: 'هجی می‌کنی' },
      answer: { text: 'S-A-R-A.', fa: 'اِس-آ-اِر-آ.', pronunciation: 'اِس-آ-اِر-آ', word: 'S-A-R-A', meaning: 'نام سارا با حروف لاتین' },
    },
    'de-pre-3': {
      question: { text: 'Bist du neu hier?', fa: 'اینجا تازه‌واردی؟', pronunciation: 'بیست دو نوی هیر', word: 'neu', meaning: 'تازه' },
      answer: { text: 'Ja, ich bin neu hier.', fa: 'بله، اینجا تازه‌وارد هستم.', pronunciation: 'یا، ایش بین نوی هیر', word: 'hier', meaning: 'اینجا' },
      answerVariants: ['Ja, ich bin hier neu.'],
    },
    'de-pre-4': {
      question: { text: 'Kannst du mir helfen?', fa: 'می‌توانی به من کمک کنی؟', pronunciation: 'کانست دو میر هِلفِن', word: 'helfen', meaning: 'کمک کردن' },
      answer: { text: 'Ja, gern.', fa: 'بله، با کمال میل.', pronunciation: 'یا، گِرن', word: 'gern', meaning: 'با میل' },
    },
    'de-pre-6': {
      question: { text: 'Was ist das?', fa: 'این چیست؟', pronunciation: 'واس ایست داس', word: 'was', meaning: 'چه' },
      answer: { text: 'Das ist eine Tasche.', fa: 'این یک کیف است.', pronunciation: 'داس ایست آینِه تاشِه', word: 'Tasche', meaning: 'کیف' },
    },
    'de-pre-7': {
      question: { text: 'Bist du müde?', fa: 'خسته‌ای؟', pronunciation: 'بیست دو مویدِه', word: 'müde', meaning: 'خسته' },
      answer: { text: 'Ja, ich bin müde.', fa: 'بله، خسته‌ام.', pronunciation: 'یا، ایش بین مویدِه', word: 'müde', meaning: 'خسته' },
    },
    'de-pre-9': {
      question: { text: 'Wo ist der Bahnhof?', fa: 'ایستگاه قطار کجاست؟', pronunciation: 'وو ایست دِر بانهوف', word: 'Bahnhof', meaning: 'ایستگاه قطار' },
      answer: { text: 'Der Bahnhof ist hier.', fa: 'ایستگاه قطار اینجاست.', pronunciation: 'دِر بانهوف ایست هیر', word: 'hier', meaning: 'اینجا' },
    },
    'de-pre-11': {
      question: { text: 'Möchtest du Suppe?', fa: 'سوپ می‌خواهی؟', pronunciation: 'موشتِست دو زوپِه', word: 'Suppe', meaning: 'سوپ' },
      answer: { text: 'Ja, ich möchte Suppe.', fa: 'بله، سوپ می‌خواهم.', pronunciation: 'یا، ایش موشتِه زوپِه', word: 'möchte', meaning: 'می‌خواهم' },
    },
    'de-pre-14': {
      question: { text: 'Verstehst du die Frage?', fa: 'سؤال را می‌فهمی؟', pronunciation: 'فِرشتِست دو دی فراگِه', word: 'verstehst', meaning: 'می‌فهمی' },
      answer: { text: 'Ja, ich verstehe.', fa: 'بله، می‌فهمم.', pronunciation: 'یا، ایش فِرشتِه', word: 'verstehe', meaning: 'می‌فهمم' },
    },
    'de-pre-18': {
      question: { text: 'Was möchtest du trinken?', fa: 'چه نوشیدنی می‌خواهی؟', pronunciation: 'واس موشتِست دو ترینکِن', word: 'trinken', meaning: 'نوشیدن' },
      answer: { text: 'Ich möchte einen Kaffee.', fa: 'یک قهوه می‌خواهم.', pronunciation: 'ایش موشتِه آینِن کافی', word: 'Kaffee', meaning: 'قهوه' },
    },
  },
  fr: {
    'fr-pre-2': {
      question: { text: 'Pouvez-vous épeler votre prénom ?', fa: 'می‌توانید نام کوچک‌تان را هجی کنید؟', pronunciation: 'پووه وو اِپِله وُتر پرِنوم', word: 'épeler', meaning: 'هجی کردن' },
      answer: { text: 'S-A-R-A.', fa: 'اِس-آ-اِر-آ.', pronunciation: 'اِس-آ-اِر-آ', word: 'S-A-R-A', meaning: 'نام سارا با حروف لاتین' },
    },
    'fr-pre-3': {
      question: { text: 'Tu comprends ?', fa: 'می‌فهمی؟', pronunciation: 'تو کونپرُن', word: 'comprends', meaning: 'می‌فهمی' },
      answer: { text: 'Oui, je comprends.', fa: 'بله، می‌فهمم.', pronunciation: 'وی، ژُ کونپرُن', word: 'comprends', meaning: 'می‌فهمم' },
      answerVariants: ['Oui, je le comprends.'],
    },
    'fr-pre-4': {
      question: { text: 'Vous pouvez m’aider, s’il vous plaît ?', fa: 'می‌توانید لطفاً کمکم کنید؟', pronunciation: 'وو پووه مِده، سیل وو پِلِه', word: 'aider', meaning: 'کمک کردن' },
      answer: { text: 'Oui, bien sûr.', fa: 'بله، حتماً.', pronunciation: 'وی، بیَن سور', word: 'sûr', meaning: 'حتماً' },
    },
    'fr-pre-6': {
      question: { text: 'Qu’est-ce que c’est ?', fa: 'این چیست؟', pronunciation: 'کِس کُ سِ', word: 'est', meaning: 'است' },
      answer: { text: 'C’est un livre.', fa: 'این یک کتاب است.', pronunciation: 'سِت اَن لیور', word: 'livre', meaning: 'کتاب' },
    },
    'fr-pre-7': {
      question: { text: 'Vous êtes malade ?', fa: 'بیمار هستید؟', pronunciation: 'وو زِت مالاد', word: 'malade', meaning: 'بیمار' },
      answer: { text: 'Non, je vais bien.', fa: 'نه، حالم خوب است.', pronunciation: 'نون، ژُ وِه بیَن', word: 'bien', meaning: 'خوب' },
    },
    'fr-pre-9': {
      question: { text: 'Où est la gare ?', fa: 'ایستگاه قطار کجاست؟', pronunciation: 'او اِ لا گار', word: 'gare', meaning: 'ایستگاه قطار' },
      answer: { text: 'La gare est ici.', fa: 'ایستگاه قطار اینجاست.', pronunciation: 'لا گار اِ ایسی', word: 'ici', meaning: 'اینجا' },
    },
    'fr-pre-11': {
      question: { text: 'Vous avez un stylo ?', fa: 'خودکار دارید؟', pronunciation: 'وو زاوه اَن ستیلو', word: 'stylo', meaning: 'خودکار' },
      answer: { text: 'Oui, j’ai un stylo.', fa: 'بله، یک خودکار دارم.', pronunciation: 'وی، ژِ اَن ستیلو', word: 'ai', meaning: 'دارم' },
    },
    'fr-pre-14': {
      question: { text: 'Vous comprenez la question ?', fa: 'سؤال را می‌فهمید؟', pronunciation: 'وو کونپرُنه لا کِستیون', word: 'comprenez', meaning: 'می‌فهمید' },
      answer: { text: 'Oui, je comprends.', fa: 'بله، می‌فهمم.', pronunciation: 'وی، ژُ کونپرُن', word: 'comprends', meaning: 'می‌فهمم' },
    },
    'fr-pre-18': {
      question: { text: 'Vous prenez un thé ?', fa: 'چای میل دارید؟', pronunciation: 'وو پرُنه اَن ته', word: 'thé', meaning: 'چای' },
      answer: { text: 'Oui, s’il vous plaît.', fa: 'بله، لطفاً.', pronunciation: 'وی، سیل وو پِلِه', word: 'plaît', meaning: 'لطف دارد' },
    },
  },
  es: {
    'es-pre-2': {
      question: { text: '¿Cómo se escribe tu nombre?', fa: 'اسمت چطور نوشته می‌شود؟', pronunciation: 'کومو سِه اِسکریبه تو نومبره', word: 'escribe', meaning: 'نوشته می‌شود' },
      answer: { text: 'Se escribe S-A-R-A.', fa: 'اس-آ-اِر-آ نوشته می‌شود.', pronunciation: 'سِه اِسکریبه اِس-آ-اِر-آ', word: 'escribe', meaning: 'نوشته می‌شود' },
    },
    'es-pre-3': {
      question: { text: '¿Agua?', fa: 'آب؟', pronunciation: 'آگوا', word: 'agua', meaning: 'آب' },
      answer: { text: 'Sí, por favor.', fa: 'بله، لطفاً.', pronunciation: 'سی، پور فابور', word: 'favor', meaning: 'لطف' },
    },
    'es-pre-4': {
      question: { text: '¿Me puede ayudar, por favor?', fa: 'می‌توانید لطفاً کمکم کنید؟', pronunciation: 'مِه پوئِدِه آیودار، پور فابور', word: 'ayudar', meaning: 'کمک کردن' },
      answer: { text: 'Sí, claro.', fa: 'بله، حتماً.', pronunciation: 'سی، کلارو', word: 'claro', meaning: 'حتماً' },
      answerVariants: ['Claro que sí.'],
    }, 
    'es-pre-6': {
      question: { text: '¿Qué es esto?', fa: 'این چیست؟', pronunciation: 'کِه اِس اِستو', word: 'qué', meaning: 'چه' },
      answer: { text: 'Es un libro.', fa: 'این یک کتاب است.', pronunciation: 'اِس اون لیبرو', word: 'libro', meaning: 'کتاب' },
    },
    'es-pre-7': {
      question: { text: '¿Tienes sueño?', fa: 'خوابت می‌آید؟', pronunciation: 'تیِنِس سوِنیو', word: 'sueño', meaning: 'خواب‌آلودگی' },
      answer: { text: 'Sí, tengo sueño.', fa: 'بله، خوابم می‌آید.', pronunciation: 'سی، تِنگو سوِنیو', word: 'tengo', meaning: 'دارم' },
    },
    'es-pre-9': {
      question: { text: '¿Dónde está la estación?', fa: 'ایستگاه کجاست؟', pronunciation: 'دوندِه اِستا لا اِستاثیون', word: 'estación', meaning: 'ایستگاه' },
      answer: { text: 'La estación está aquí.', fa: 'ایستگاه اینجاست.', pronunciation: 'لا اِستاثیون اِستا آکی', word: 'aquí', meaning: 'اینجا' },
    },
    'es-pre-11': {
      question: { text: '¿Tienes teléfono?', fa: 'تلفن داری؟', pronunciation: 'تیِنِس تِلِفونو', word: 'teléfono', meaning: 'تلفن' },
      answer: { text: 'Sí, aquí está.', fa: 'بله، اینجاست.', pronunciation: 'سی، آکی اِستا', word: 'aquí', meaning: 'اینجا' },
    },
    'es-pre-14': {
      question: { text: '¿Entiendes la pregunta?', fa: 'سؤال را می‌فهمی؟', pronunciation: 'اِنتیِندِس لا پرِگونتا', word: 'entiendes', meaning: 'می‌فهمی' },
      answer: { text: 'Sí, entiendo.', fa: 'بله، می‌فهمم.', pronunciation: 'سی، اِنتیِندو', word: 'entiendo', meaning: 'می‌فهمم' },
    },
    'es-pre-18': {
      question: { text: '¿Quiere agua?', fa: 'آب میل دارید؟', pronunciation: 'کیِرِه آگوا', word: 'agua', meaning: 'آب' },
      answer: { text: 'Sí, por favor.', fa: 'بله، لطفاً.', pronunciation: 'سی، پور فابور', word: 'favor', meaning: 'لطف' },
    },
  },
  ar: {
    'ar-prea1-06-simple-phrases-intro': {
      question: { text: 'شو اسمك؟', fa: 'اسمت چیه؟', pronunciation: 'shū ismak', word: 'شو', meaning: 'چی' },
      answer: { text: 'اسمي مريم.', fa: 'اسم من مریم است.', pronunciation: 'ismī Maryam', word: 'اسمي', meaning: 'اسم من' },
      answerVariants: ['اسمي مريم'],
    },
    'ar-prea1-07-simple-phrases-requests': {
      question: { text: 'تِقْدَرْ تِعِيدْهَا؟', fa: 'می‌توانی آن را تکرار کنی؟', pronunciation: 'tigdir tʿīd-hā', word: 'تِعِيدْهَا', meaning: 'آن را تکرار می‌کنی' },
      answer: { text: 'إِيهْ، أَعِيدْهَا.', fa: 'بله، آن را تکرار می‌کنم.', pronunciation: 'ēh, aʿīd-hā', word: 'أَعِيدْهَا', meaning: 'آن را تکرار می‌کنم' },
      answerVariants: ['إيه، أعيدها.', 'أعيدها.'],
    },
    'ar-prea1-09-word-pairs-verbs-time-place': {
      question: { text: 'مَتَى تَرُوحْ الْمَدْرَسَةْ؟', fa: 'چه‌وقت به مدرسه می‌روی؟', pronunciation: 'matā trūḥ il-madrasa', word: 'مَتَى', meaning: 'چه‌وقت' },
      answer: { text: 'أَرُوحْ الْمَدْرَسَةْ فِي الصُّبْحْ.', fa: 'صبح به مدرسه می‌روم.', pronunciation: 'arūḥ il-madrasa fiṣ-ṣubḥ', word: 'أَرُوحْ', meaning: 'می‌روم' },
      answerVariants: ['أروح المدرسة في الصبح.'],
    },
    'ar-prea1-10-first-sentences-identity': {
      question: { text: 'إنت من وين؟', fa: 'اهل کجایی؟', pronunciation: 'inta min wēn', word: 'وين', meaning: 'کجا' },
      answer: { text: 'أنا من دبي.', fa: 'من اهل دبی هستم.', pronunciation: 'ana min Dubay', word: 'دبي', meaning: 'دبی' },
      answerVariants: ['أنا من دبي'],
    },
    'ar-prea1-12-simple-questions-who-what-where': [
      {
        question: { text: 'منو هذا؟', fa: 'این کیه؟', pronunciation: 'minū hātha', word: 'منو', meaning: 'چه کسی' },
        answer: { text: 'هذا أخوي.', fa: 'این برادر من است.', pronunciation: 'hātha akhūy', word: 'أخوي', meaning: 'برادر من' },
        answerVariants: ['هذا أخوي'],
      },
      {
        question: { text: 'وين البيت؟', fa: 'خانه کجاست؟', pronunciation: 'wēn il-bēt', word: 'وين', meaning: 'کجا' },
        answer: { text: 'البيت قريب.', fa: 'خانه نزدیک است.', pronunciation: 'il-bēt grīb', word: 'قريب', meaning: 'نزدیک' },
        answerVariants: ['البيت قريب'],
      },
    ],
    'ar-prea1-13-simple-questions-yesno-count-age': {
      question: { text: 'عندك إخوان؟', fa: 'خواهر یا برادر داری؟', pronunciation: 'ʿindak ikhwān', word: 'إخوان', meaning: 'خواهر و برادرها' },
      answer: { text: 'إيه، عندي أخ واحد.', fa: 'بله، یک برادر دارم.', pronunciation: 'ēh, ʿindī akh wāḥid', word: 'واحد', meaning: 'یک' },
      answerVariants: ['إيه عندي أخ واحد.', 'عندي أخ واحد.'],
    },
    'ar-prea1-17-everyday-shopping-food-directions': {
      question: { text: 'بكم هذا؟', fa: 'این چنده؟', pronunciation: 'bikam hātha', word: 'بكم', meaning: 'چند / به چه قیمت' },
      answer: { text: 'بعشرة دراهم.', fa: 'ده درهم است.', pronunciation: 'biʿashara dirham', word: 'دراهم', meaning: 'درهم‌ها' },
      answerVariants: ['بعشرة دراهم'],
    },
  },
  iq: {
    'iq-pre-04-essentials': {
      question: { text: 'ممكن تعيدها؟', fa: 'می‌شود آن را تکرار کنی؟', pronunciation: 'MUM-kin tʿĪD-ha?', word: 'تعيدها', meaning: 'آن را تکرار می‌کنی' },
      answer: { text: 'إي، أعيدها.', fa: 'بله، آن را تکرار می‌کنم.', pronunciation: 'Ē, aʿĪD-ha', word: 'أعيدها', meaning: 'آن را تکرار می‌کنم' },
    },
    'iq-prea1-06-simple-phrases-intro': {
      question: { text: 'شسمك؟', fa: 'اسمت چیه؟', pronunciation: 'SHIS-mak', word: 'شسمك', meaning: 'اسمت چیست' },
      answer: { text: 'اسمي حسن.', fa: 'اسم من حسن است.', pronunciation: 'is-MI ḤA-san', word: 'اسمي', meaning: 'اسم من' },
      answerVariants: ['اسمي مريم.'],
    },
    'iq-prea1-18-short-conversations-social-home': {
      question: { text: 'چاي لو گهوة؟', fa: 'چای می‌خوری یا قهوه؟', pronunciation: 'CHĀY lō GAH-wa', word: 'گهوة', meaning: 'قهوه' },
      answer: { text: 'چاي لو سمحت.', fa: 'چای لطفاً.', pronunciation: 'CHĀY lo sa-MAḤ-t', word: 'چاي', meaning: 'چای' },
      answerVariants: ['گهوة لو سمحت.'],
    },
    'iq-prea1-19-short-conversations-city-cafe-shop': {
      question: { text: 'بيش هذا؟', fa: 'این چند است؟', pronunciation: 'BĒSH HĀ-tha', word: 'بيش', meaning: 'چند است / قیمت' },
      answer: { text: 'عشرة آلاف، وهاي خمستلاف.', fa: 'ده هزار، و این یکی پنج هزار.', pronunciation: 'ʿISH-ra Ā-lāf, wi HĀ-y KHAMS-TA-lāf', word: 'آلاف', meaning: 'هزارها' },
      answerVariants: ['عشرة آلاف.'],
    },
    'iq-prea1-20-language-skills-capstone': {
      question: { text: 'شنو هاي الأكلة؟', fa: 'این غذا چیه؟', pronunciation: 'SHI-nu HĀ-y il-AK-la', word: 'شنو', meaning: 'چه / چی' },
      answer: { text: 'هذا مسگوف، طعمه كلش طيب.', fa: 'این مسگوف است و خیلی خوشمزه است.', pronunciation: 'HA-tha mas-GŪF, ṬAʿ-ma KIL-ish ṬAY-yib', word: 'مسگوف', meaning: 'ماهی مسگوف عراقی' },
      answerVariants: ['هذا مسگوف.'],
    },
  },
};

function asPairList(value: CorePairSet | undefined): readonly CoreSentencePair[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value as CoreSentencePair];
}

/** Read the authored exchange(s) so production drills and the taught course stay in sync. */
export function preA1CorePairsFor(language: CorePairLanguage, lessonId: string): readonly CoreSentencePair[] {
  return asPairList(textPairs[language]?.[lessonId]);
}

export function preA1CorePairLessonIds(language: CorePairLanguage): readonly string[] {
  return Object.keys(textPairs[language] ?? {});
}

export function preA1CoreSentenceRevision(language: string, lessonId: string): string | undefined {
  return textPairs[language as CorePairLanguage]?.[lessonId]
    ? PRE_A1_CORE_PAIR_REVISION
    : undefined;
}

export function appendTextCorePair<T extends {
  id: string;
  levelId: number;
  sentences: Array<{ id: string; text: string; fa: string; pronunciation: string; pattern?: string; vocabulary: Array<{ word: string; meaning: string }> }>;
  dialogue: Array<{ speaker: string; role?: 'learner' | 'partner'; text: string; fa: string }>;
  checks?: Array<{ promptFa: string; choices: string[]; correctIndex: number; explanationFa: string }>;
}>(language: CorePairLanguage, lesson: T): T {
  if (lesson.levelId !== 0) return lesson;
  const pairs = asPairList(textPairs[language]?.[lesson.id]);
  if (!pairs.length) return lesson;
  const additions: Array<{ question: T['sentences'][number]; answer: T['sentences'][number]; check: NonNullable<T['checks']>[number] }> = [];
  pairs.forEach((pair, index) => {
    const suffix = index ? `-${index + 1}` : '';
    const questionId = `${lesson.id}-qa-question${suffix}-v1`;
    const answerId = `${lesson.id}-qa-answer${suffix}-v1`;
    if (lesson.sentences.some(sentence => sentence.id === questionId || sentence.id === answerId)) return;
    const toSentence = (row: CoreSentenceRow, id: string) => ({
      id, text: row.text, fa: row.fa, pronunciation: row.pronunciation,
      pattern: 'پرسش‌وپاسخ کوتاه', vocabulary: [{ word: row.word, meaning: row.meaning }],
    });
    const question = toSentence(pair.question, questionId);
    const answer = toSentence(pair.answer, answerId);
    additions.push({
      question, answer,
      check: {
        promptFa: `در گفت‌وگوی همین درس، پاسخ به «${question.text}» چه بود؟`,
        choices: [answer.text, ...lesson.sentences.map(sentence => sentence.text).filter(text => text !== answer.text)].slice(0, 4),
        correctIndex: 0,
        explanationFa: `پرسش: ${question.text}\nپاسخ: ${answer.text} — ${answer.fa}`,
      },
    });
  });
  if (!additions.length) return lesson;
  const partner = lesson.dialogue[0]?.speaker ?? 'هم‌صحبت';
  const learner = lesson.dialogue[1]?.speaker ?? 'زبان‌آموز';
  return {
    ...lesson,
    sentences: [...lesson.sentences, ...additions.flatMap(item => [item.question, item.answer])],
    dialogue: [...lesson.dialogue, ...additions.flatMap(({ question, answer }) => [
      { speaker: partner, role: 'partner' as const, text: question.text, fa: question.fa },
      { speaker: learner, role: 'learner' as const, text: answer.text, fa: answer.fa },
    ])],
    checks: [...(lesson.checks ?? []), ...additions.map(item => item.check)],
  };
}

export function appendArabicCorePair<T extends {
  id: string;
  levelId: number;
  sentences: Array<{ id: string; ar: string; arPlain?: string; fa: string; pronunciation: string; pattern?: string; vocabulary: Array<{ word: string; meaning: string; core?: true }> }>;
  dialogue: Array<{ speaker: 'partner' | 'learner'; name?: string; ar: string; fa: string; pronunciation?: string }>;
  checks?: Array<{ id: string; skill: string; prompt: string; audio?: string; source?: string; options?: string[]; answers: string[]; explanation: string }>;
}>(lesson: T): T {
  if (lesson.levelId !== 0) return lesson;
  const pairs = asPairList(textPairs.ar?.[lesson.id]);
  if (!pairs.length) return lesson;
  const additions: Array<{ question: T['sentences'][number]; answer: T['sentences'][number]; check: NonNullable<T['checks']>[number] }> = [];
  pairs.forEach((pair, index) => {
    const suffix = index ? `-${index + 1}` : '';
    const questionId = `${lesson.id}-qa-question${suffix}-v1`;
    const answerId = `${lesson.id}-qa-answer${suffix}-v1`;
    if (lesson.sentences.some(sentence => sentence.id === questionId || sentence.id === answerId)) return;
    const toSentence = (row: CoreSentenceRow, id: string) => ({
      id, ar: row.text, arPlain: row.text.replace(/[\u064B-\u065F\u0670]/gu, ''), fa: row.fa,
      pronunciation: row.pronunciation, pattern: lesson.sentences[0]?.pattern ?? 'پرسش‌وپاسخ کوتاه',
      vocabulary: [{ word: row.word, meaning: row.meaning, core: true as const }],
    });
    const question = toSentence(pair.question, questionId);
    const answer = toSentence(pair.answer, answerId);
    const correct = answer.ar;
    additions.push({
      question, answer,
      check: {
        id: `${lesson.id}-qa-check${suffix}-v1:${PRE_A1_CORE_PAIR_REVISION}`,
        skill: 'reading', prompt: `در گفت‌وگوی همین درس، پاسخ به «${question.ar}» چه بود؟`,
        source: question.ar,
        options: [correct, ...lesson.sentences.map(sentence => sentence.ar).filter(text => text !== correct)].slice(0, 3),
        answers: [correct], explanation: `${question.ar} — ${answer.ar} یعنی ${answer.fa}`,
      },
    });
  });
  if (!additions.length) return lesson;
  return {
    ...lesson,
    sentences: [...lesson.sentences, ...additions.flatMap(item => [item.question, item.answer])],
    dialogue: [...lesson.dialogue, ...additions.flatMap(({ question, answer }) => [
      { speaker: 'partner' as const, ar: question.ar, fa: question.fa, pronunciation: question.pronunciation },
      { speaker: 'learner' as const, ar: answer.ar, fa: answer.fa, pronunciation: answer.pronunciation },
    ])],
    checks: [...(lesson.checks ?? []), ...additions.map(item => item.check)],
  };
}
