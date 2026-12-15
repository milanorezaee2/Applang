/**
 * Independent internal practice assessment for English A2 (24 fresh tasks:
 * 6 reading, 6 listening, 6 grammar, 6 guided writing). Stored under its own
 * key so `lib/englishSupplement/*` and `SENTENCE_LESSONS` stay byte-identical.
 * Not a formal CEFR certificate.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import type { Skill, Task } from './englishSupplement/content';

export const ENGLISH_A2_ASSESSMENT_KEY = 'english_a2_assessment_v1';
export const ENGLISH_A2_ASSESSMENT_PASS_PERCENT = 80;

export const ENGLISH_A2_ASSESSMENT_TASKS: readonly Task[] = [
  // ── Reading (6) ──
  {
    id: 'en-a2-exam-r1',
    skill: 'reading',
    source: 'Notice: Our café opens at 7:30 on weekdays, but this Friday it will open at 9:00 because of kitchen cleaning. Breakfast boxes are available to pre-order by Thursday afternoon.',
    prompt: 'این جمعه کافه چه ساعتی باز می‌شود؟',
    options: ['9:00', 'Thursday afternoon', '7:30'],
    answers: ['9:00'],
    explanation: 'در متن آمده: «this Friday it will open at 9:00 because of kitchen cleaning.»',
  },
  {
    id: 'en-a2-exam-r2',
    skill: 'reading',
    source: 'Hi Amir, I have lived in Cardiff for two years, and I started my new job last April. Before that, I worked part-time at a bookshop near the station.',
    prompt: 'شغل جدیدِ نویسنده چه زمانی شروع شد؟',
    options: ['Two years ago', 'Last April', 'Next month'],
    answers: ['Last April'],
    explanation: 'زمان مشخص با گذشتهٔ ساده: «I started my new job last April.»',
  },
  {
    id: 'en-a2-exam-r3',
    skill: 'reading',
    source: 'Return receipt rule: Unworn shoes can be exchanged within 30 days. Refunds to a debit card take up to five working days. Sale items can be exchanged only, not refunded.',
    prompt: 'دربارهٔ کفش‌های حراجی (sale items) کدام درست است؟',
    options: ['اصلاً قابل تعویض نیستند', 'بازگشت وجه به کارت دارند', 'فقط قابل تعویض‌اند، نه بازگشت وجه'],
    answers: ['فقط قابل تعویض‌اند، نه بازگشت وجه'],
    explanation: '«Sale items can be exchanged only, not refunded.»',
  },
  {
    id: 'en-a2-exam-r4',
    skill: 'reading',
    source: 'Gym sign: Members must wear clean indoor trainers. You must not leave bags on the stairs. You do not have to book the stretching room — it is open all day.',
    prompt: 'کدام کار اختیاری است (لازم نیست انجام شود)؟',
    options: ['رزرو کردن اتاق کشش', 'نگذاشتن کیف روی پله‌ها', 'پوشیدن کفش تمیز سالنی'],
    answers: ['رزرو کردن اتاق کشش'],
    explanation: '«You do not have to book the stretching room» یعنی رزرو لازم نیست.',
  },
  {
    id: 'en-a2-exam-r5',
    skill: 'reading',
    source: 'Email from Nora: The spreadsheet I received this morning would not open. I have attached a copy of last week’s draft instead. Could you send the latest version by 4 p.m.?',
    prompt: 'نورا چه درخواستی دارد؟',
    options: ['حذف پیش‌نویس هفتهٔ قبل', 'ارسال آخرین نسخهٔ فایل تا ساعت ۴ عصر', 'لغو جلسهٔ فردا'],
    answers: ['ارسال آخرین نسخهٔ فایل تا ساعت ۴ عصر'],
    explanation: '«Could you send the latest version by 4 p.m.?»',
  },
  {
    id: 'en-a2-exam-r6',
    skill: 'reading',
    source: 'Review: Although the hotel was further from the centre than we expected, the room was spotless and much quieter than the hostel we tried last summer. I would recommend it for families.',
    prompt: 'کدام ویژگی هتل برای نویسنده مثبت بود؟',
    options: ['ارزان‌تر از همهٔ شهر بود', 'خیلی نزدیک مرکز شهر بود', 'بسیار تمیز و آرام‌تر بود'],
    answers: ['بسیار تمیز و آرام‌تر بود'],
    explanation: '«the room was spotless and much quieter than the hostel.»',
  },

  // ── Listening (6) ──
  {
    id: 'en-a2-exam-l1',
    skill: 'listening',
    audio: 'Hi Ben, I am running twenty minutes late because the bus broke down. Could we move our call from half past three to four? I will message you if I arrive earlier.',
    prompt: 'تماس قرار است به چه ساعتی منتقل شود؟',
    options: ['Four o’clock', 'Three o’clock', 'Half past three'],
    answers: ['Four o’clock'],
    explanation: 'گوینده پرسید: «Could we move our call from half past three to four?»',
  },
  {
    id: 'en-a2-exam-l2',
    skill: 'listening',
    audio: 'First, wash the spinach and slice the mushrooms. Heat a little oil in a pan, then cook the mushrooms while the pasta boils. Taste the sauce before adding extra salt.',
    prompt: 'چه زمانی باید قارچ‌ها را تفت داد؟',
    options: ['Before washing the spinach', 'While the pasta boils', 'After serving the meal'],
    answers: ['While the pasta boils'],
    explanation: '«cook the mushrooms while the pasta boils.»',
  },
  {
    id: 'en-a2-exam-l3',
    skill: 'listening',
    audio: 'Our blue backpack is lighter than the grey one, and it is big enough for a laptop and a jacket. The red bag is the cheapest, though it is too small for books.',
    prompt: 'کدام کیف برای لپ‌تاپ و کت به اندازهٔ کافی بزرگ و سبک‌تر است؟',
    options: ['The red one', 'The grey one', 'The blue one'],
    answers: ['The blue one'],
    explanation: '«Our blue backpack is lighter than the grey one, and it is big enough for a laptop and a jacket.»',
  },
  {
    id: 'en-a2-exam-l4',
    skill: 'listening',
    audio: 'Passenger update: The 11:20 service to Glasgow has been delayed by thirty-five minutes. If you may miss a connection, please visit Window 2 for a free ticket exchange.',
    prompt: 'قطار چقدر تأخیر دارد؟',
    options: ['35 minutes', '11 minutes', '20 minutes'],
    answers: ['35 minutes'],
    explanation: '«has been delayed by thirty-five minutes.»',
  },
  {
    id: 'en-a2-exam-l5',
    skill: 'listening',
    audio: 'I stopped buying bottled coffee every morning because I am saving for a bicycle. Now I make coffee at home and write down my weekly expenses every Sunday night.',
    prompt: 'گوینده برای خرید چه چیزی پس‌انداز می‌کند؟',
    options: ['A new phone', 'A bicycle', 'A coffee machine'],
    answers: ['A bicycle'],
    explanation: '«because I am saving for a bicycle.»',
  },
  {
    id: 'en-a2-exam-l6',
    skill: 'listening',
    audio: 'It is foggy near the river this morning, and they say it may rain later. Take a warm coat and leave fifteen minutes earlier if you are driving to work.',
    prompt: 'اگر کسی با ماشین سر کار می‌رود چه توصیه‌ای شده است؟',
    options: ['Wait until midnight', 'Leave the coat at home', 'Leave fifteen minutes earlier'],
    answers: ['Leave fifteen minutes earlier'],
    explanation: '«leave fifteen minutes earlier if you are driving to work.»',
  },

  // ── Grammar & Usage (6) ──
  {
    id: 'en-a2-exam-g1',
    skill: 'grammar',
    prompt: 'Did you ___ the museum when you were in Bath?',
    options: ['visit', 'visiting', 'visited'],
    answers: ['visit'],
    explanation: 'پس از did در پرسش گذشتهٔ ساده همیشه شکل سادهٔ فعل می‌آید.',
  },
  {
    id: 'en-a2-exam-g2',
    skill: 'grammar',
    prompt: 'If it ___ tomorrow, we will hold the workshop indoors.',
    options: ['rained', 'rains', 'will rain'],
    answers: ['rains'],
    explanation: 'در جملهٔ شرطی نوع اول، بخش if با حال ساده می‌آید (نه will).',
  },
  {
    id: 'en-a2-exam-g3',
    skill: 'grammar',
    prompt: 'Sara has worked in this clinic ___ 2023.',
    options: ['ago', 'for', 'since'],
    answers: ['since'],
    explanation: 'پیش از نقطهٔ شروع زمان (2023) از since استفاده می‌شود؛ for برای مدت زمان است.',
  },
  {
    id: 'en-a2-exam-g4',
    skill: 'grammar',
    prompt: 'This jacket is not ___ for winter in the mountains.',
    options: ['warm enough', 'too enough warm', 'enough warm'],
    answers: ['warm enough'],
    explanation: 'enough پس از صفت می‌آید (warm enough)، اما too پیش از صفت (too cold).',
  },
  {
    id: 'en-a2-exam-g5',
    skill: 'grammar',
    prompt: 'I am responsible ___ updating the weekly schedule.',
    options: ['to', 'for', 'of'],
    answers: ['for'],
    explanation: 'عبارت ثابت: responsible for + noun / verb-ing.',
  },
  {
    id: 'en-a2-exam-g6',
    skill: 'grammar',
    prompt: 'کدام جمله از نظر دستوری درست است؟',
    options: [
      'Although it was late, but we finished the task.',
      'I am agree with your plan.',
      'Although it was late, we finished the task.',
    ],
    answers: ['Although it was late, we finished the task.'],
    explanation: 'although و but با هم در یک جمله نمی‌آیند؛ همچنین I agree درست است نه I am agree.',
  },

  // ── Guided Writing (6) ──
  {
    id: 'en-a2-exam-w1',
    skill: 'writing',
    prompt: 'جای خالی را با شکل درست گذشتهٔ go پر کنید: Yesterday I ___ to the station early.',
    answers: ['went'],
    explanation: 'گذشتهٔ بی‌قاعدهٔ go برابر went است.',
  },
  {
    id: 'en-a2-exam-w2',
    skill: 'writing',
    prompt: 'جمله را با شکل سوم see کامل کنید: Have you ever ___ the northern lights?',
    answers: ['seen'],
    explanation: 'در حال کامل (have/has + p.p.) شکل سوم see برابر seen است.',
  },
  {
    id: 'en-a2-exam-w3',
    skill: 'writing',
    prompt: 'واژهٔ مناسب برای «رسید خرید» را بنویسید (با حرف خاموش p): I still have the ___.',
    answers: ['receipt'],
    explanation: 'املای درست: receipt (حرف p خوانده نمی‌شود).',
  },
  {
    id: 'en-a2-exam-w4',
    skill: 'writing',
    prompt: 'با شکل تفضیلی cheap کامل کنید: The train ticket is ___ than the taxi.',
    answers: ['cheaper'],
    explanation: 'صفت تک‌هجایی cheap با -er تفضیلی می‌شود: cheaper (نه more cheaper).',
  },
  {
    id: 'en-a2-exam-w5',
    skill: 'writing',
    prompt: 'پس از stopped برای ترک عادت، شکل درست order را بنویسید: I stopped ___ takeaway every night.',
    answers: ['ordering'],
    explanation: 'برای ترک یک عادت: stop + verb-ing → stopped ordering.',
  },
  {
    id: 'en-a2-exam-w6',
    skill: 'writing',
    prompt: 'حرف اضافهٔ مهلت نهایی («تا پنج‌شنبه») را بنویسید: Please send the report ___ Thursday.',
    answers: ['by'],
    explanation: 'برای مهلت نهایی از by استفاده می‌شود: by Thursday.',
  },
];

export interface A2AssessmentAnswer {
  correct: boolean;
  heard: boolean;
  skill: Skill;
  answeredAt: string;
}

export interface A2AssessmentAttempt {
  id: string;
  startedAt: string;
  completedAt?: string;
  abandonedAt?: string;
  answers: Record<string, A2AssessmentAnswer>;
}

export interface A2AssessmentState {
  version: 1;
  attempts: A2AssessmentAttempt[];
}

export const emptyA2AssessmentState = (): A2AssessmentState => ({ version: 1, attempts: [] });

async function readRaw(): Promise<string | null> {
  if (Platform.OS === 'web') {
    return typeof window === 'undefined' ? null : window.localStorage.getItem(ENGLISH_A2_ASSESSMENT_KEY);
  }
  return AsyncStorage.getItem(ENGLISH_A2_ASSESSMENT_KEY);
}

async function writeRaw(raw: string): Promise<void> {
  if (Platform.OS === 'web') {
    if (typeof window === 'undefined') throw Error('ذخیره‌سازی در دسترس نیست.');
    window.localStorage.setItem(ENGLISH_A2_ASSESSMENT_KEY, raw);
    return;
  }
  await AsyncStorage.setItem(ENGLISH_A2_ASSESSMENT_KEY, raw);
}

export async function loadEnglishA2Assessment(): Promise<A2AssessmentState> {
  const raw = await readRaw();
  if (!raw) return emptyA2AssessmentState();
  const parsed = JSON.parse(raw) as Partial<A2AssessmentState> | null;
  if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.attempts)) {
    throw Error('سابقهٔ سنجش A2 معتبر نیست؛ دادهٔ قبلی حفظ شده است.');
  }
  return { version: 1, attempts: parsed.attempts };
}

export async function startEnglishA2Assessment(restart = false): Promise<A2AssessmentAttempt> {
  const state = await loadEnglishA2Assessment();
  const now = new Date().toISOString();
  const active = [...state.attempts].reverse().find(item => !item.completedAt && !item.abandonedAt);
  if (active && !restart) return active;
  const attempts = state.attempts.map(item =>
    !item.completedAt && !item.abandonedAt ? { ...item, abandonedAt: now } : item,
  );
  const created: A2AssessmentAttempt = {
    id: `a2-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    startedAt: now,
    answers: {},
  };
  attempts.push(created);
  await writeRaw(JSON.stringify({ version: 1, attempts }));
  return created;
}

export async function recordEnglishA2Answer(
  attemptId: string,
  task: Task,
  correct: boolean,
  heard: boolean,
): Promise<A2AssessmentState> {
  const state = await loadEnglishA2Assessment();
  const next: A2AssessmentState = {
    version: 1,
    attempts: state.attempts.map(item => {
      if (item.id !== attemptId || item.completedAt || item.abandonedAt) return item;
      if (item.answers[task.id]) return item;
      return {
        ...item,
        answers: {
          ...item.answers,
          [task.id]: { correct, heard, skill: task.skill, answeredAt: new Date().toISOString() },
        },
      };
    }),
  };
  await writeRaw(JSON.stringify(next));
  return next;
}

export async function finishEnglishA2Assessment(attemptId: string): Promise<A2AssessmentState> {
  const state = await loadEnglishA2Assessment();
  const target = state.attempts.find(item => item.id === attemptId);
  if (!target) throw Error('تلاش فعال پیدا نشد.');
  const missing = ENGLISH_A2_ASSESSMENT_TASKS.find(
    task => !target.answers[task.id] || (task.skill === 'listening' && !target.answers[task.id].heard),
  );
  if (missing) throw Error('ابتدا به همهٔ پرسش‌ها پاسخ دهید و فایل صوتی بخش شنیداری را کامل بشنوید.');
  const next: A2AssessmentState = {
    version: 1,
    attempts: state.attempts.map(item =>
      item.id === attemptId ? { ...item, completedAt: new Date().toISOString() } : item,
    ),
  };
  await writeRaw(JSON.stringify(next));
  return next;
}

export function scoreEnglishA2Assessment(attempt: A2AssessmentAttempt) {
  const total = ENGLISH_A2_ASSESSMENT_TASKS.length;
  const correct = ENGLISH_A2_ASSESSMENT_TASKS.filter(task => attempt.answers[task.id]?.correct).length;
  const percent = total ? Math.round((correct / total) * 100) : 0;
  return { correct, total, percent };
}

export function breakdownEnglishA2Assessment(attempt: A2AssessmentAttempt) {
  const order: Skill[] = ['reading', 'listening', 'grammar', 'writing'];
  return order.map(skill => {
    const group = ENGLISH_A2_ASSESSMENT_TASKS.filter(task => task.skill === skill);
    const correct = group.filter(task => attempt.answers[task.id]?.correct).length;
    return { skill, correct, total: group.length };
  });
}

export function latestCompletedA2Attempt(state: A2AssessmentState): A2AssessmentAttempt | undefined {
  return [...state.attempts].reverse().find(item => !!item.completedAt);
}
