export type PreA1Phase = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;

export const PRE_A1_PHASES: readonly { id: PreA1Phase; titleFa: string }[] = [
  { id: 1, titleFa: 'واژگان پایه' },
  { id: 2, titleFa: 'عبارت‌های ساده' },
  { id: 3, titleFa: 'جمله‌های خبری ساده' },
  { id: 4, titleFa: 'گسترش جمله‌های خبری' },
  { id: 5, titleFa: 'کلمات پرسشی' },
  { id: 6, titleFa: 'درک پرسش' },
  { id: 7, titleFa: 'ساخت پرسش' },
  { id: 8, titleFa: 'انتخاب پاسخ' },
  { id: 9, titleFa: 'ساخت پاسخ' },
  { id: 10, titleFa: 'مکالمهٔ کوتاه' },
  { id: 11, titleFa: 'مرور ترکیبی' },
] as const;

export type PreA1Chain = {
  primaryPhase: PreA1Phase;
  coveredPhases: readonly PreA1Phase[];
  prerequisiteFa: string;
  outcomeFa: string;
};

export type PreA1QuestionPreview = { promptFa: string; answer: string };
export type PreA1DialoguePreview = { partner: string; learner: string };

const questionWords = /\?|？|\bwhat\b|\bwhere\b|\bwhen\b|\bwho\b|\bhow\b|\bwhy\b|\bwie\b|\bwo\b|\bwann\b|\bwer\b|\bcomment\b|où|quand|qui|cómo|qué|dónde|cuándo|как|где|кто|شنو|وين|منو|متى|شلون|\bnasılsın\b|\bne\b/i;
const phraseWords = /hello|hi|goodbye|please|thanks|bonjour|salut|hallo|tschüss|hola|adiós|merhaba|selam|مرحبا|سلام|هلا|باي|привет|пока/i;
const reviewWords = /review|مرور|جمع|capstone|conversation|مکالمه|گفت.?وگو|dialogue|اتصال|مرور/i;
const vocabularyWords = /واژه|کلمه|اسم‌های مستقل|اسم ها|رنگ|عدد|روزهای هفته|کشورها|خانواده|خوراکی|نوشیدنی|اشیا|وسایل|مکان‌های آشنا|مکان و جهت|\bvocabulary\b|\bwords?\b|\bnumbers?\b|\bcolors?\b|\bdays?\b/i;

export function preA1ChainForLesson(title: string, subtitle = '', sentenceTexts: readonly string[] = [], hasDialogue = false): PreA1Chain {
  const text = `${title} ${subtitle} ${sentenceTexts.join(' ')}`;
  const sentenceCount = sentenceTexts.length;
  const hasQuestion = questionWords.test(text);
  const hasPhrase = phraseWords.test(text) || sentenceCount > 0;
  const hasReview = reviewWords.test(text);
  const isVocabularyLesson = vocabularyWords.test(`${title} ${subtitle}`) && !hasQuestion && !hasDialogue;
  if (hasReview) return { primaryPhase: 11, coveredPhases: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], prerequisiteFa: 'همهٔ درس‌های قبلی همین مسیر', outcomeFa: 'کاربر چند مهارت قبلی را در یک موقعیت ترکیبی مرور می‌کند.' };
  if (isVocabularyLesson) return { primaryPhase: 1, coveredPhases: [1], prerequisiteFa: 'هیچ پیش‌نیاز زبانی ندارد.', outcomeFa: 'کاربر واژه‌های موضوعی درس را می‌شناسد و در تمرین انتخاب واژه به کار می‌برد.' };
  if (hasDialogue && hasQuestion) return { primaryPhase: 10, coveredPhases: [3, 4, 5, 6, 7, 8, 9, 10], prerequisiteFa: 'جملهٔ خبری و الگوی پرسش و پاسخ همین درس', outcomeFa: 'کاربر یک مکالمهٔ کوتاه را با نقش پرسش‌کننده و پاسخ‌دهنده انجام می‌دهد.' };
  if (hasQuestion) return { primaryPhase: 6, coveredPhases: [3, 4, 5, 6, 7, 8, 9], prerequisiteFa: 'عبارت‌ها و جمله‌های خبری پایهٔ درس‌های قبل', outcomeFa: 'کاربر سؤال ساده را می‌فهمد، سؤال مشابه می‌سازد و پاسخ کوتاه می‌دهد.' };
  if (sentenceCount >= 5 && hasPhrase) return { primaryPhase: 3, coveredPhases: [1, 2, 3, 4], prerequisiteFa: 'واژگان و عبارت‌های پایهٔ قبلی', outcomeFa: 'کاربر جملهٔ خبری ساده را می‌فهمد و با افزودن اطلاعات آن را گسترش می‌دهد.' };
  return { primaryPhase: 1, coveredPhases: [1, 2], prerequisiteFa: 'هیچ پیش‌نیاز زبانی ندارد.', outcomeFa: 'کاربر واژه‌ها و عبارت‌های کوتاه مرتبط با موضوع درس را می‌شناسد.' };
}

export function preA1StageLabel(chain: PreA1Chain): string {
  const phase = PRE_A1_PHASES.find(item => item.id === chain.primaryPhase);
  return `مرحلهٔ ${chain.primaryPhase}: ${phase?.titleFa ?? 'تمرین پایه'}`;
}

export function preA1ExpectedQuestionAnswer(lesson: { title: string; subtitle?: string; sentences: readonly unknown[]; dialogue?: readonly unknown[] }) {
  const sentenceTexts = lesson.sentences.map(item => {
    if (typeof item === 'object' && item !== null) {
      const row = item as { text?: unknown; ar?: unknown };
      return typeof row.text === 'string' ? row.text : typeof row.ar === 'string' ? row.ar : '';
    }
    return '';
  });
  return preA1ChainForLesson(lesson.title, lesson.subtitle, sentenceTexts, Boolean(lesson.dialogue?.length));
}

export function preA1QuestionPreview(lesson: { sentences: readonly unknown[]; checks?: readonly unknown[] }): PreA1QuestionPreview | null {
  const firstCheck = lesson.checks?.[0];
  if (typeof firstCheck === 'object' && firstCheck !== null) {
    const check = firstCheck as { promptFa?: unknown; prompt?: unknown; choices?: unknown; options?: unknown; correctIndex?: unknown; answers?: unknown };
    const promptFa = typeof check.promptFa === 'string' ? check.promptFa : typeof check.prompt === 'string' ? check.prompt : '';
    const choices = Array.isArray(check.choices) ? check.choices : Array.isArray(check.options) ? check.options : [];
    if (promptFa && choices.length) {
      const answer = typeof check.correctIndex === 'number' ? choices[check.correctIndex] : Array.isArray(check.answers) ? check.answers[0] : choices[0];
      if (typeof answer === 'string') return { promptFa, answer };
    }
  }
  const first = lesson.sentences[0];
  if (typeof first === 'object' && first !== null) {
    const row = first as Record<string, unknown>;
    const targetKey = ['text', 'en', 'de', 'fr', 'es', 'ru', 'tr', 'ar', 'iq'].find(key => typeof row[key] === 'string');
    const target = targetKey ? String(row[targetKey]) : '';
    const meaning = typeof row.fa === 'string' ? row.fa : '';
    if (target && meaning) return { promptFa: `«${meaning}» را در زبان مقصد بگو:`, answer: target };
  }
  return null;
}

export function preA1DialoguePreview(dialogue: readonly unknown[] | undefined): PreA1DialoguePreview | null {
  if (!dialogue?.length) return null;
  const lines = dialogue.filter(item => typeof item === 'object' && item !== null) as Record<string, unknown>[];
  const partner = lines.find(line => line.role === 'partner' || line.speaker === 'partner');
  const learner = lines.find(line => line.role === 'learner' || line.speaker === 'learner');
  const text = (line: Record<string, unknown> | undefined) => typeof line?.text === 'string' ? line.text : '';
  const partnerText = text(partner);
  const learnerText = text(learner);
  return partnerText && learnerText ? { partner: partnerText, learner: learnerText } : null;
}
