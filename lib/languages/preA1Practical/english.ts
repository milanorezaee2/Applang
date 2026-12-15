import { balanceSamples, balancedTeaching, balancedDialogue } from './balance';
import type { SentenceLesson } from '../../courseContent';
import { practicalNotes, practicalRows, type PracticalPlan } from './model';

const PLANS: Record<string, PracticalPlan> = {
  'prea1-01-hello': { goal: 'سلام کنم و حال طرف مقابل را بپرسم و جواب بدهم.', scene: 'صبح با هم‌تمرین روبه‌رو می‌شوی و احوال‌پرسی می‌کنی.', tip: 'Hello و Hi برای سلام‌اند؛ How are you? را با I am fine, thank you پاسخ بده.', change: 'سلام کن، حال را بپرس و پاسخ کوتاه بده.' },
  'prea1-02-bye': { goal: 'برای دیدار بعدی خداحافظی کنم و پاسخ بدهم.', scene: 'در پایان روز با دوستت خداحافظی می‌کنی.', tip: 'See you tomorrow? را با Yes, see you tomorrow پاسخ بده؛ Good night را شب به کار ببر.', change: 'زمان دیدار بعدی را بپرس و خداحافظی کن.' },
  'prea1-03-yes-no': { goal: 'میان دو گزینه انتخاب کنم و مؤدبانه پاسخ بدهم.', scene: 'هم‌تمرین بین چای و قهوه به تو حق انتخاب می‌دهد.', tip: 'Tea or coffee? را با Tea, please یا No, thank you پاسخ بده.', change: 'گزینه را انتخاب کن و پاسخ مؤدبانه بده.' },
  'prea1-04-i-am': { goal: 'نام و کشورم را معرفی کنم و دربارهٔ آن‌ها سؤال بپرسم.', scene: 'با فرد تازه‌ای آشنا می‌شوی.', tip: 'برای نام بپرس What is your name? و بگو My name is Ali؛ برای کشور بپرس Where are you from? و بگو I am from Turkey.', change: 'نام و کشور را در یک گفت‌وگوی کوتاه معرفی کن.' },
  'prea1-05-numbers': { goal: 'عددهای یک تا ده را بگویم و برای انتخاب تعداد پاسخ بدهم.', scene: 'در یک موقعیت ساده بین یکی و دوتا انتخاب می‌کنی.', tip: 'عددها را جداگانه تمرین کن؛ One or two? را با Two, please پاسخ بده.', change: 'عدد شنیده‌شده را تشخیص بده و انتخاب کن.', turns: [] },
  'prea1-06-how-are-you': { goal: 'حالم را بگویم و پرسش را به طرف مقابل برگردانم.', scene: 'پس از سلام با دوستت احوال‌پرسی می‌کنی.', tip: 'How are you? را با Fine, thank you پاسخ بده و با And you? نوبت را برگردان.', change: 'پرسش و پاسخ احوال‌پرسی را کامل کن.' },
  'prea1-07-i-have': { goal: 'وسیله‌ای را که دارم بگویم و دربارهٔ وسیلهٔ طرف مقابل بپرسم.', scene: 'در کلاس دنبال یک وسیلهٔ آشنا می‌گردی.', tip: 'I have a book یعنی کتاب دارم؛ Do you have a pen? را با Yes, I do یا No, I do not پاسخ بده.', change: 'وسیله را نام ببر و پرسش مالکیت را پاسخ بده.' },
  'prea1-08-please-thankyou': { goal: 'درخواست ساده‌ای مطرح کنم و پاسخ مؤدبانه بدهم.', scene: 'در کافه آب می‌خواهی.', tip: 'Water? می‌تواند پرسش کوتاه باشد؛ A glass of water, please درخواست را روشن می‌کند.', change: 'درخواست و پاسخ را در ترتیب درست به کار ببر.' },
  'prea1-09-this-is': { goal: 'دربارهٔ یک وسیله بپرسم و آن را معرفی کنم.', scene: 'به یک وسیلهٔ نزدیک اشاره می‌کنی.', tip: 'What is this? را با This is a book پاسخ بده؛ برای مالکیت می‌توانی بگویی This is my phone.', change: 'وسیله را بپرس و با this معرفی کن.' },
  'prea1-10-review': { goal: 'عبارت‌های آشنای دوره را در یک گفتگوی کوتاه مرور کنم.', scene: 'در پایان دوره با هم‌تمرین چند عبارت آشنا را مرور می‌کنی.', tip: 'از عبارت‌های آشنای درس‌های قبلی استفاده کن و هرکدام را کامل بگو.', change: 'نوبت گفتگو را با عبارت مناسب ادامه بده.'},
  'prea1-11-at-home': { goal: 'خانه را معرفی کنم و دربارهٔ آن سؤال بپرسم.', scene: 'به خانه‌ای اشاره می‌کنی و با مهمان حرف می‌زنی.', tip: 'Is this your home? را با Yes, it is پاسخ بده؛ سپس از عبارت‌های Come in و Sit down, please استفاده کن.', change: 'پرسش و پاسخ خانه را اجرا کن.' },
  'prea1-12-people': { goal: 'یک عضو خانواده را معرفی کنم و بگویم کیست.', scene: 'عکس خانواده را به هم‌تمرین نشان می‌دهی.', tip: 'Who is she? را با She is my sister و Who is he? را با He is my brother پاسخ بده.', change: 'فرد را بپرس و با یک نسبت خانوادگی معرفی کن.' },
  'prea1-13-every-day': { goal: 'زمان ساده‌ای از روز را تشخیص بدهم و درباره‌اش پاسخ بدهم.', scene: 'با توجه به تصویر یا ساعت می‌گویی اکنون صبح است یا شب.', tip: 'Is it morning? را با Yes, it is و Is it night? را با No, it is not پاسخ بده.', change: 'پرسش زمان را بشنو و پاسخ مناسب بده.' },
  'prea1-14-i-like': { goal: 'علاقه‌ام را بگویم و دربارهٔ علاقهٔ طرف مقابل بپرسم.', scene: 'با دوستت دربارهٔ چای و قهوه حرف می‌زنی.', tip: 'I like tea یعنی چای دوست دارم؛ Do you like tea? را با Yes, I do پاسخ بده و برای قهوه No, I do not را تمرین کن.', change: 'دربارهٔ دو نوشیدنی سؤال کن و پاسخ مثبت یا منفی بده.', rows: [
    ['Tea.', 'چای.', 'تی.', 'tea', 'چای'],
    ['Coffee.', 'قهوه.', 'کافی.', 'coffee', 'قهوه'],
    ['Water.', 'آب.', 'واتِر.', 'water', 'آب'],
    ['Bread.', 'نان.', 'بِرِد.', 'bread', 'نان'],
    ['Music.', 'موسیقی.', 'میوزیک.', 'music', 'موسیقی'],
    ['Books.', 'کتاب‌ها.', 'بوکس.', 'books', 'کتاب‌ها'],
    ['Tea, please.', 'چای، لطفاً.', 'تی، پلیز.', 'tea', 'چای'],
    ['Coffee, please.', 'قهوه، لطفاً.', 'کافی، پلیز.', 'coffee', 'قهوه'],
  ], turns: [9, 10, 11, 12] },
};

export function enrichEnglishPreA1(lesson: SentenceLesson): SentenceLesson {
  const plan = PLANS[lesson.id];
  if (lesson.levelId !== 0 || !plan) return lesson;
  const rows = practicalRows(lesson.sentences.map(s => ({ ...s, text: s.en })), plan);
  const sentences = rows.map(({ text, ...s }) => ({ ...s, en: text }));
  const dialogue = plan.turns ? plan.turns.map((index, turn) => ({ speaker: turn % 2 ? 'learner' as const : 'partner' as const, text: rows[index].text, fa: rows[index].fa })) : lesson.dialogue;
  const balanced = balanceSamples(lesson.id, sentences.map(sentence => ({ ...sentence, text: sentence.en })));
  return { ...lesson, ...practicalNotes(plan), teachingFa: balancedTeaching(lesson.id, practicalNotes(plan).teachingFa),
    sentences: balanced.map(({ text, ...sentence }) => ({ ...sentence, en: text })),
    dialogue: balancedDialogue(lesson.id, balanced, { partner: 'partner' as const, learner: 'learner' as const }) ?? dialogue,
  };
}
