import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import type { PodcastEpisode, PodcastSegment } from './englishPodcastEpisodes';

/**
 * Curated Beginner (🟢 مبتدی · A1–A2) English podcast channels:
 *  1. VOA Learning English — Let's Learn English (Level 1, Lessons 1–10)
 *     Public Domain (U.S. federal government original ESL work by VOA; zero AP/Reuters/AFP
 *     wire content). Credit: learningenglish.voanews.com.
 *  2. ELLLO Beginner English Podcast + curated A1 Library links (Todd Beuckens / elllo.org)
 *     Copyright-safe directory: NO copyrighted scripts or MP3s are copied into this app;
 *     each entry provides original Persian study guidance, original A1 prep words, local
 *     "listened" tracking, and verified direct links to the official elllo.org / Podbean pages.
 *
 * Existing Milo lesson-derived podcast episodes (lib/englishPodcastEpisodes.ts, 266 episodes)
 * remain completely untouched so historical progress and parity hashes stay valid.
 */

export interface BeginnerVocabItem {
  word: string;
  meaning: string;
  partFa?: string;
}

export interface BeginnerQuizItem {
  id: string;
  kind: 'meaning' | 'reverse' | 'vocabulary';
  sentenceId: string;
  prompt: string;
  speak?: string;
  options: string[];
  answerIndex: number;
  hintFa: string;
}

export interface VoaBeginnerSegment extends PodcastSegment {
  /** Authentic character/speaker label for VOA dialogues (e.g. Anna, Pete, Marsha). */
  speakerLabel?: string;
}

export interface VoaBeginnerEpisode extends PodcastEpisode {
  source: 'voa';
  cefr: 'A1' | 'A1+';
  titleFa: string;
  grammarFocusFa: string;
  accentFa: string;
  /** Direct HTTPS 64 kbps MP3 hosted on official VOA servers (Public Domain). */
  audioUrl: string;
  /** Official lesson page on learningenglish.voanews.com (includes video & official quiz). */
  sourceUrl: string;
  durationSec: number;
  segments: VoaBeginnerSegment[];
  vocabulary: BeginnerVocabItem[];
  quiz: BeginnerQuizItem[];
}

export interface VoaOfficialSeries {
  id: string;
  title: string;
  titleFa: string;
  levelLabel: string;
  durationLabel: string;
  descFa: string;
  pageUrl: string;
  /** Optional official public-domain RSS feed (strictly learningenglish.voanews.com). */
  rssUrl?: string;
}

export interface VoaLiveFeedItem {
  id: string;
  title: string;
  link: string;
  pubDate: string;
  duration?: string;
  audioUrl?: string;
}

export interface EllloBeginnerItem {
  id: string;
  kind: 'podcast' | 'library';
  code: string;
  title: string;
  titleFa: string;
  speaker: string;
  accentFa: string;
  cefr: 'A1' | 'A2';
  durationLabel: string;
  grammarFocusFa: string;
  summaryFa: string;
  listeningGoalFa: string;
  prepWords: BeginnerVocabItem[];
  officialUrl: string;
  podbeanUrl?: string;
}

export const VOA_ATTRIBUTION_FA =
  'منبع: VOA Learning English (learningenglish.voanews.com) — محتوای آموزشی اختصاصی VOA در مالکیت عمومی (Public Domain) است.';

export const ELLLO_ATTRIBUTION_FA =
  'منبع: ELLLO — Todd Beuckens (elllo.org). برای احترام به حقوق صاحب اثر، متن و فایل صوتی کپی نشده و مستقیماً به صفحهٔ رسمی باز می‌شود.';

export const VOA_OFFICIAL_SERIES: VoaOfficialSeries[] = [
  {
    id: 'voa-lle1-all',
    title: "Let's Learn English — Level 1",
    titleFa: 'دورهٔ کامل ۵۲ درس مبتدی (آنا در واشنگتن)',
    levelLabel: 'A1',
    durationLabel: '۲ تا ۵ دقیقه',
    descFa: 'همهٔ ۵۲ درس همراه با ویدیو، فایل صوتی، برگهٔ تمرین چاپی و آزمون در سایت رسمی VOA.',
    pageUrl: 'https://learningenglish.voanews.com/p/5644.html',
  },
  {
    id: 'voa-words-stories',
    title: 'Words and Their Stories',
    titleFa: 'اصطلاحات و داستانِ واژه‌ها',
    levelLabel: 'A2–B1',
    durationLabel: '۳ تا ۶ دقیقه',
    descFa: 'داستان‌های کوتاه و آهسته دربارهٔ اصطلاحات پرکاربرد انگلیسی آمریکایی (آرشیو صوتی).',
    pageUrl: 'https://learningenglish.voanews.com/z/987',
    rssUrl: 'https://learningenglish.voanews.com/podcast/?count=12&zoneId=987',
  },
  {
    id: 'voa-ask-teacher',
    title: 'Ask a Teacher',
    titleFa: 'از معلم بپرس',
    levelLabel: 'A2–B1',
    durationLabel: '۳ تا ۵ دقیقه',
    descFa: 'پاسخ معلمان VOA به پرسش‌های واقعی زبان‌آموزان دربارهٔ تفاوت واژه‌ها و کاربرد جمله‌ها.',
    pageUrl: 'https://learningenglish.voanews.com/z/5535',
    rssUrl: 'https://learningenglish.voanews.com/podcast/?count=12&zoneId=5535',
  },
  {
    id: 'voa-everyday-grammar',
    title: 'Everyday Grammar',
    titleFa: 'گرامر روزمره به زبان ساده',
    levelLabel: 'A2–B1',
    durationLabel: '۴ تا ۶ دقیقه',
    descFa: 'چطور آمریکایی‌ها گرامر را در گفت‌وگوی واقعی روزمره به کار می‌برند.',
    pageUrl: 'https://learningenglish.voanews.com/z/4456',
    rssUrl: 'https://learningenglish.voanews.com/podcast/?count=12&zoneId=4456',
  },
];

export const VOA_DIRECTORY_URL = 'https://learningenglish.voanews.com/podcasts';

export const ELLLO_OFFICIAL_LINKS = [
  { id: 'elllo-a1-pod', label: 'صفحهٔ پادکست مبتدی', url: 'https://elllo.org/podcast/A1POD/' },
  { id: 'elllo-a1-lib', label: 'کتابخانهٔ کامل A1', url: 'https://elllo.org/english/grammar/A1-00-Grammar-Lessons.htm' },
  { id: 'elllo-a2-lib', label: 'کتابخانهٔ کامل A2', url: 'https://elllo.org/english/grammar/A2-00-Grammar-Lessons.htm' },
  { id: 'elllo-podbean', label: 'Podbean', url: 'https://elllobeginner.podbean.com/' },
  { id: 'elllo-apple', label: 'Apple Podcasts', url: 'https://podcasts.apple.com/us/podcast/elllo-beginner-english-podcast/id1813490486' },
  { id: 'elllo-spotify', label: 'Spotify', url: 'https://open.spotify.com/show/1oeHNR2XD2RYQULBerQQza' },
] as const;

function line(
  epId: string,
  idx: number,
  speakerLabel: string,
  en: string,
  fa: string,
  slowRepeat = true,
): VoaBeginnerSegment {
  return {
    id: `${epId}-l${idx}`,
    kind: 'dialogue',
    speaker: speakerLabel === 'Anna' ? 'learner' : 'partner',
    speakerLabel,
    en,
    fa,
    slowRepeat,
  };
}

/**
 * 10 complete, verified Public Domain lessons from VOA Learning English:
 * "Let's Learn English — Level 1" (Lessons 1–10).
 * Every transcript and direct MP3 URL comes from the official learningenglish.voanews.com page.
 */
export const VOA_BEGINNER_EPISODES: VoaBeginnerEpisode[] = [
  {
    id: 'voa-lle1-01',
    lessonId: 'voa-lle1-01',
    levelId: 0,
    source: 'voa',
    cefr: 'A1',
    number: 1,
    title: 'Lesson 1: Welcome!',
    titleFa: 'خوش آمدی! (آشنایی و هجی اسم)',
    subtitle: 'Meeting people & spelling names',
    situation: 'آنا تازه به واشنگتن دی‌سی نقل مکان کرده و جلوی آپارتمان جدیدش با پیت آشنا می‌شود.',
    grammarFocusFa: 'فعل to be · معرفی خود · هجی کردن اسم',
    accentFa: 'آمریکایی · آهسته و واضح',
    estimatedMinutes: 2,
    durationSec: 46,
    audioUrl: 'https://voa-audio.voanews.eu/vle/2016/02/08/49485bf8-4277-47f6-9abe-617ee2473f8c.mp3',
    sourceUrl: 'https://learningenglish.voanews.com/a/lets-learn-english-lesson-one/3111026.html',
    segments: [
      line('voa-lle1-01', 1, 'Pete', 'Hi! Are you Anna?', 'سلام! شما آنا هستید؟'),
      line('voa-lle1-01', 2, 'Anna', 'Yes! Hi there! Are you Pete?', 'بله! سلام! شما پیت هستید؟'),
      line('voa-lle1-01', 3, 'Pete', 'I am Pete.', 'من پیت هستم.'),
      line('voa-lle1-01', 4, 'Anna', 'Nice to meet you.', 'از آشنایی با شما خوشبختم.'),
      line('voa-lle1-01', 5, 'Anna', "Let's try that again. I'm Anna. Nice to meet you.", 'بیا یک بار دیگر امتحان کنیم. من آنا هستم. از آشنایی با شما خوشبختم.'),
      line('voa-lle1-01', 6, 'Pete', 'I\'m Pete. "Anna" Is that A-N-A?', 'من پیت هستم. «آنا» یعنی A-N-A؟'),
      line('voa-lle1-01', 7, 'Anna', 'No. A-N-N-A.', 'نه. A-N-N-A.'),
      line('voa-lle1-01', 8, 'Pete', 'Well, Anna with two "n\'s" ... Welcome to ... 1400 Irving Street!', 'خب، آنا با دو تا «n»… به خیابان اروینگ پلاک ۱۴۰۰ خوش آمدی!'),
      line('voa-lle1-01', 9, 'Anna', 'My new apartment! Yes!', 'آپارتمان جدید من! بله!'),
    ],
    vocabulary: [
      { word: 'welcome', meaning: 'خوش آمدی', partFa: 'عبارت' },
      { word: 'nice to meet you', meaning: 'از آشنایی با شما خوشبختم', partFa: 'عبارت' },
      { word: 'try again', meaning: 'دوباره امتحان کردن', partFa: 'فعل' },
      { word: 'apartment', meaning: 'آپارتمان', partFa: 'اسم' },
      { word: 'street', meaning: 'خیابان', partFa: 'اسم' },
    ],
    quiz: [
      {
        id: 'voa-lle1-01-q1',
        kind: 'meaning',
        sentenceId: 'voa-lle1-01-l4',
        prompt: 'Nice to meet you.',
        speak: 'Nice to meet you.',
        hintFa: 'معنی این عبارت هنگام آشنایی چیست؟',
        options: ['از آشنایی با شما خوشبختم.', 'کجا زندگی می‌کنی؟', 'بعداً می‌بینمت.', 'ببخشید، دیر رسیدم.'],
        answerIndex: 0,
      },
      {
        id: 'voa-lle1-01-q2',
        kind: 'meaning',
        sentenceId: 'voa-lle1-01-l7',
        prompt: 'How does Anna spell her name?',
        hintFa: 'آنا اسمش را چطور هجی می‌کند؟',
        options: ['A-N-A', 'A-N-N-A', 'E-N-N-A', 'A-N-N-E'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-01-q3',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-01-l9',
        prompt: 'apartment',
        speak: 'apartment',
        hintFa: 'معنی واژهٔ «apartment» چیست؟',
        options: ['فروشگاه', 'ایستگاه مترو', 'آپارتمان', 'خیابان'],
        answerIndex: 2,
      },
      {
        id: 'voa-lle1-01-q4',
        kind: 'reverse',
        sentenceId: 'voa-lle1-01-l5',
        prompt: 'بیا یک بار دیگر امتحان کنیم.',
        hintFa: 'کدام جملهٔ انگلیسی این معنی را دارد؟',
        options: ["Let's try that again.", 'Are you Pete?', 'Welcome to Irving Street!', 'I am in apartment C2.'],
        answerIndex: 0,
      },
      {
        id: 'voa-lle1-01-q5',
        kind: 'meaning',
        sentenceId: 'voa-lle1-01-l8',
        prompt: 'Welcome to 1400 Irving Street!',
        speak: 'Welcome to 1400 Irving Street!',
        hintFa: 'پلاک آپارتمان جدید آنا در خیابان اروینگ چند است؟',
        options: ['۱۵۰۰', '۱۴۰۰', '۱۲۰۰', '۱۴۱۰'],
        answerIndex: 1,
      },
    ],
  },
  {
    id: 'voa-lle1-02',
    lessonId: 'voa-lle1-02',
    levelId: 0,
    source: 'voa',
    cefr: 'A1',
    number: 2,
    title: "Lesson 2: Hello, I'm Anna!",
    titleFa: 'سلام، من آنا هستم! (آشنایی با همسایه)',
    subtitle: 'Introductions & neighbors',
    situation: 'پیت، آنا را به همسایه‌شان جاناتان معرفی می‌کند و شمارهٔ واحدهایشان را می‌گویند.',
    grammarFocusFa: 'ضمایر فاعلی · پرسیدن اهل کجایی · شماره واحد',
    accentFa: 'آمریکایی · آهسته و واضح',
    estimatedMinutes: 3,
    durationSec: 65,
    audioUrl: 'https://voa-audio.voanews.eu/vle/2016/02/10/56246d7b-5fa4-42d2-90b0-d403e6b46227.mp3',
    sourceUrl: 'https://learningenglish.voanews.com/a/lets-learn-english-lesson-2-hello/3113733.html',
    segments: [
      line('voa-lle1-02', 1, 'Jonathan', "Hey, Pete! Who's your friend?", 'هی پیت! دوستت کیه؟'),
      line('voa-lle1-02', 2, 'Pete', 'She is Anna. She is new to D.C.', 'او آناست. تازه به واشنگتن دی‌سی آمده.'),
      line('voa-lle1-02', 3, 'Jonathan', 'Where are you from?', 'اهل کجایی؟'),
      line('voa-lle1-02', 4, 'Anna', 'I am from a small town.', 'من اهل یک شهر کوچک هستم.'),
      line('voa-lle1-02', 5, 'Jonathan', 'Well, welcome to D.C.', 'خب، به دی‌سی خوش آمدی.'),
      line('voa-lle1-02', 6, 'Anna', 'Thank you.', 'ممنونم.'),
      line('voa-lle1-02', 7, 'Jonathan', 'I am Jonathan. I am in apartment B4.', 'من جاناتان هستم. واحد B4 می‌نشینم.'),
      line('voa-lle1-02', 8, 'Anna', 'I am in apartment C2. Marsha is my roommate.', 'من در واحد C2 هستم. مارشا هم‌اتاقی من است.'),
      line('voa-lle1-02', 9, 'Jonathan', 'I know Marsha. She is nice.', 'مارشا را می‌شناسم. آدم مهربانی است.'),
      line('voa-lle1-02', 10, 'Pete', 'And I am in Apartment D7. I have to go now.', 'و من هم در واحد D7 هستم. الان باید بروم.'),
      line('voa-lle1-02', 11, 'Anna', 'Oh!', 'اوه!'),
      line('voa-lle1-02', 12, 'Pete', "Remember to call Marsha at work. Tell her you're here.", 'یادت نرود با مارشا در محل کارش تماس بگیری. به او بگو رسیده‌ای.'),
      line('voa-lle1-02', 13, 'Anna', 'Right, thanks, Pete. Nice to meet you!', 'درسته، ممنون پیت. خوشبختم!'),
      line('voa-lle1-02', 14, 'Jonathan', 'You too, Bye.', 'من هم همین‌طور، خداحافظ.'),
      line('voa-lle1-02', 15, 'Anna', 'Apartment C2, here I come!', 'واحد C2، دارم میام!'),
    ],
    vocabulary: [
      { word: 'roommate', meaning: 'هم‌اتاقی / هم‌خانه', partFa: 'اسم' },
      { word: 'small town', meaning: 'شهر کوچک', partFa: 'عبارت' },
      { word: 'remember', meaning: 'به یاد داشتن', partFa: 'فعل' },
      { word: 'have to go', meaning: 'باید بروم', partFa: 'عبارت' },
      { word: 'nice', meaning: 'خوب / مهربان', partFa: 'صفت' },
    ],
    quiz: [
      {
        id: 'voa-lle1-02-q1',
        kind: 'meaning',
        sentenceId: 'voa-lle1-02-l3',
        prompt: 'Where are you from?',
        speak: 'Where are you from?',
        hintFa: 'معنی این پرسش چیست؟',
        options: ['چند سالت است؟', 'اهل کجایی؟', 'شغلت چیست؟', 'کجا کار می‌کنی؟'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-02-q2',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-02-l8',
        prompt: 'roommate',
        speak: 'roommate',
        hintFa: '«roommate» به چه معناست؟',
        options: ['رئیس', 'همکار', 'هم‌اتاقی', 'مهمان'],
        answerIndex: 2,
      },
      {
        id: 'voa-lle1-02-q3',
        kind: 'meaning',
        sentenceId: 'voa-lle1-02-l8',
        prompt: 'Which apartment is Anna in?',
        hintFa: 'آنا در کدام واحد زندگی می‌کند؟',
        options: ['B4', 'C2', 'D7', 'A1'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-02-q4',
        kind: 'reverse',
        sentenceId: 'voa-lle1-02-l10',
        prompt: 'الان باید بروم.',
        hintFa: 'کدام جملهٔ انگلیسی این معنی را می‌دهد؟',
        options: ['I know Marsha.', 'I am from a small town.', 'I have to go now.', 'Remember to call Marsha.'],
        answerIndex: 2,
      },
      {
        id: 'voa-lle1-02-q5',
        kind: 'meaning',
        sentenceId: 'voa-lle1-02-l12',
        prompt: 'Remember to call Marsha at work.',
        speak: 'Remember to call Marsha at work.',
        hintFa: 'پیت از آنا می‌خواهد چه کار کند؟',
        options: ['به سوپرمارکت برود', 'با مارشا در محل کار تماس بگیرد', 'به باشگاه برود', 'کلید را به جاناتان بدهد'],
        answerIndex: 1,
      },
    ],
  },
  {
    id: 'voa-lle1-03',
    lessonId: 'voa-lle1-03',
    levelId: 0,
    source: 'voa',
    cefr: 'A1',
    number: 3,
    title: "Lesson 3: I'm Here!",
    titleFa: 'من اینجام! (تماس تلفنی و شماره اشتباه)',
    subtitle: 'Phone numbers & asking politely',
    situation: 'آنا می‌خواهد شام بپزد و برای پیدا کردن سوپرمارکت به مارشا زنگ می‌زند، اما اول شماره را اشتباه می‌گیرد!',
    grammarFocusFa: 'مکالمهٔ تلفنی مؤدبانه · اعداد · here و there',
    accentFa: 'آمریکایی · آهسته و واضح',
    estimatedMinutes: 3,
    durationSec: 95,
    audioUrl: 'https://voa-audio.voanews.eu/vle/2016/02/18/a82baaf4-0a91-4d43-8ab6-78f72cef8fce.mp3',
    sourceUrl: 'https://learningenglish.voanews.com/a/lets-learn-english-lesson-3-i-am-here/3126527.html',
    segments: [
      line('voa-lle1-03', 1, 'Anna', 'I am in my new apartment! Great! I live with Marsha. We’re roommates.', 'در آپارتمان جدیدم هستم! عالیه! با مارشا زندگی می‌کنم. ما هم‌اتاقی هستیم.'),
      line('voa-lle1-03', 2, 'Anna', "I want to cook dinner. Oh! Hmmm. Is there a supermarket near here? Marsha knows. Marsha's work number is 555-8986.", 'می‌خواهم شام بپزم. اوه! آیا این نزدیکی سوپرمارکت هست؟ مارشا می‌داند. شمارهٔ محل کارش ۵۵۵-۸۹۸۶ است.'),
      line('voa-lle1-03', 3, 'Man', 'Hello.', 'الو، بفرمایید.'),
      line('voa-lle1-03', 4, 'Anna', 'Hello. Is this Marsha? It is Anna.', 'سلام. مارشا هستید؟ من آنا هستم.'),
      line('voa-lle1-03', 5, 'Man', 'I am sorry. You have the wrong number.', 'ببخشید. شماره را اشتباه گرفته‌اید.'),
      line('voa-lle1-03', 6, 'Anna', 'Oh. Is this 555-8986?', 'اوه. اینجا ۵۵۵-۸۹۸۶ نیست؟'),
      line('voa-lle1-03', 7, 'Man', 'No. This is 555-8689.', 'نه. اینجا ۵۵۵-۸۶۸۹ است.'),
      line('voa-lle1-03', 8, 'Anna', 'Oh. Excuse me!', 'اوه. عذر می‌خواهم!'),
      line('voa-lle1-03', 9, 'Man', "Okay. 'Bye.", 'اشکالی ندارد. خداحافظ.'),
      line('voa-lle1-03', 10, 'Anna', 'One more time. 555-8986. Please be Marsha.', 'یک بار دیگر. ۵۵۵-۸۹۸۶. لطفاً مارشا باشد.'),
      line('voa-lle1-03', 11, 'Marsha', 'Hello. This is Marsha.', 'الو. مارشا هستم.'),
      line('voa-lle1-03', 12, 'Anna', 'Yes, Marsha. I want to cook dinner.', 'آره مارشا! می‌خواهم شام بپزم.'),
      line('voa-lle1-03', 13, 'Marsha', 'Excuse me? Anna? Is that you?', 'ببخشید؟ آنا؟ تویی؟'),
      line('voa-lle1-03', 14, 'Anna', 'Oh, yes. I am here!', 'اوه بله. من رسیدم اینجا!'),
      line('voa-lle1-03', 15, 'Marsha', 'Good. You are there.', 'خوبه که اونجایی.'),
      line('voa-lle1-03', 16, 'Anna', 'I want to find a supermarket.', 'می‌خواهم یک سوپرمارکت پیدا کنم.'),
      line('voa-lle1-03', 17, 'Marsha', 'Oh, okay. The supermarket is at 1500 Irving Street. It is near the apartment.', 'آها، باشه. سوپرمارکت در خیابان اروینگ پلاک ۱۵۰۰ است. نزدیک آپارتمان است.'),
      line('voa-lle1-03', 18, 'Anna', 'Great! Goodbye!', 'عالی! خداحافظ!'),
      line('voa-lle1-03', 19, 'Marsha', 'Goodbye, Anna.', 'خداحافظ آنا.'),
      line('voa-lle1-03', 20, 'Anna', 'There is a big supermarket on our street. And Marsha says I am a good cook! Until next time! Bye!', 'یک سوپرمارکت بزرگ در خیابان ما هست. و مارشا می‌گوید آشپز خوبی هستم! تا دیدار بعدی! خداحافظ!'),
    ],
    vocabulary: [
      { word: 'wrong number', meaning: 'شمارهٔ اشتباه', partFa: 'عبارت' },
      { word: 'near here', meaning: 'نزدیک اینجا', partFa: 'عبارت' },
      { word: 'excuse me', meaning: 'ببخشید / عذر می‌خواهم', partFa: 'عبارت' },
      { word: 'cook dinner', meaning: 'شام پختن', partFa: 'فعل' },
      { word: 'find', meaning: 'پیدا کردن', partFa: 'فعل' },
    ],
    quiz: [
      {
        id: 'voa-lle1-03-q1',
        kind: 'meaning',
        sentenceId: 'voa-lle1-03-l5',
        prompt: 'You have the wrong number.',
        speak: 'You have the wrong number.',
        hintFa: 'مرد پشت تلفن به آنا چه می‌گوید؟',
        options: ['مارشا الان سر کار است.', 'شماره را اشتباه گرفته‌اید.', 'صدایتان نمی‌آید.', 'بعداً دوباره تماس بگیرید.'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-03-q2',
        kind: 'meaning',
        sentenceId: 'voa-lle1-03-l17',
        prompt: 'Where is the supermarket?',
        hintFa: 'آدرس سوپرمارکت کجاست؟',
        options: ['1400 Irving Street', '1500 Irving Street', 'Apartment B4', 'Apartment D7'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-03-q3',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-03-l2',
        prompt: 'near here',
        speak: 'near here',
        hintFa: 'معنی «near here» چیست؟',
        options: ['خیلی دور', 'نزدیک اینجا', 'طبقهٔ بالا', 'روبه‌رو'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-03-q4',
        kind: 'reverse',
        sentenceId: 'voa-lle1-03-l16',
        prompt: 'می‌خواهم یک سوپرمارکت پیدا کنم.',
        hintFa: 'معادل انگلیسی درست کدام است؟',
        options: ['I want to cook dinner.', 'I live with Marsha.', 'I want to find a supermarket.', 'One more time.'],
        answerIndex: 2,
      },
      {
        id: 'voa-lle1-03-q5',
        kind: 'meaning',
        sentenceId: 'voa-lle1-03-l20',
        prompt: 'Until next time!',
        speak: 'Until next time!',
        hintFa: 'معنی این جملهٔ خداحافظی چیست؟',
        options: ['تا دفعهٔ بعد!', 'خوش آمدی!', 'یک بار دیگر!', 'امروز هوا سرد است!'],
        answerIndex: 0,
      },
    ],
  },
  {
    id: 'voa-lle1-04',
    lessonId: 'voa-lle1-04',
    levelId: 0,
    source: 'voa',
    cefr: 'A1',
    number: 4,
    title: 'Lesson 4: What Is It?',
    titleFa: 'این چیه؟ (وسایل روزمره در کیف آنا)',
    subtitle: 'Everyday objects & "to have"',
    situation: 'مارشا از آنا خودکار می‌خواهد؛ اما آنا هر بار چیز عجیب‌تری از کیفش بیرون می‌آورد!',
    grammarFocusFa: 'فعل to have · اشیای روزمره · a / an',
    accentFa: 'آمریکایی · آهسته و واضح',
    estimatedMinutes: 3,
    durationSec: 82,
    audioUrl: 'https://voa-audio.voanews.eu/vle/2016/02/26/af0324f6-67c5-4c0c-ab42-abb0cd33817c.mp3',
    sourceUrl: 'https://learningenglish.voanews.com/a/lets-learn-english-lesson-4/3168920.html',
    segments: [
      line('voa-lle1-04', 1, 'Anna', 'Pete, hi! Hi, we are here!', 'پیت، سلام! سلام، ما اینجاییم!'),
      line('voa-lle1-04', 2, 'Pete', 'Hi, Anna! Hi, Marsha!', 'سلام آنا! سلام مارشا!'),
      line('voa-lle1-04', 3, 'Anna', 'Hi!', 'سلام!'),
      line('voa-lle1-04', 4, 'Pete', 'How are you two?', 'حال هر دوتان چطوره؟'),
      line('voa-lle1-04', 5, 'Marsha', 'I am great!', 'من عالی‌ام!'),
      line('voa-lle1-04', 6, 'Anna', 'You know, Pete, I am new to D.C. The city is big.', 'می‌دانی پیت، من تازه به دی‌سی آمده‌ام. شهر خیلی بزرگ است.'),
      line('voa-lle1-04', 7, 'Pete', "Yeah. But you learn a little more every day. How's the new apartment?", 'آره. ولی هر روز کمی بیشتر یاد می‌گیری. آپارتمان جدید چطوره؟'),
      line('voa-lle1-04', 8, 'Anna', "The new apartment is great! Let's get coffee!", 'آپارتمان جدید عالیه! بیا بریم قهوه بگیریم!'),
      line('voa-lle1-04', 9, 'Marsha', 'Anna, do you have a pen?', 'آنا، خودکار داری؟'),
      line('voa-lle1-04', 10, 'Anna', 'Yes. I have a pen in my bag.', 'بله. توی کیفم خودکار دارم.'),
      line('voa-lle1-04', 11, 'Pete', 'It is not a pen. It is a book. It is a big book.', 'این خودکار نیست. کتاب است. یک کتاب بزرگ!'),
      line('voa-lle1-04', 12, 'Anna', 'Yes. Yes it is, Pete. I know I have a pen, though…', 'بله، درسته پیت. ولی مطمئنم خودکار دارم…'),
      line('voa-lle1-04', 13, 'Marsha', 'It is not a pen, Anna ... a toy?', 'این خودکار نیست آنا… اسباب‌بازی؟'),
      line('voa-lle1-04', 14, 'Pete', 'And it is a pillow!', 'و این هم یک بالش است!'),
      line('voa-lle1-04', 15, 'Anna', 'Pete, Marsha, I know I have a pen.', 'پیت، مارشا، می‌دانم خودکار دارم.'),
      line('voa-lle1-04', 16, 'Marsha', 'Anna, it is a map.', 'آنا، این یک نقشه است.'),
      line('voa-lle1-04', 17, 'Pete', 'Why do you have a map of the world?', 'چرا نقشهٔ جهان همراهته؟'),
      line('voa-lle1-04', 18, 'Anna', 'Pete, Marsha. Now I know I have a pen.', 'پیت، مارشا. الان مطمئنم خودکار دارم.'),
      line('voa-lle1-04', 19, 'Pete', 'And now you have a lamp.', 'و الان یک چراغ‌مطالعه داری!'),
      line('voa-lle1-04', 20, 'Marsha', 'Anna.', 'آنا!'),
      line('voa-lle1-04', 21, 'Anna', "I have a pen! Let's get coffee!", 'خودکار پیدا شد! بیا بریم قهوه بگیریم!'),
    ],
    vocabulary: [
      { word: 'bag', meaning: 'کیف', partFa: 'اسم' },
      { word: 'pillow', meaning: 'بالش', partFa: 'اسم' },
      { word: 'map', meaning: 'نقشه', partFa: 'اسم' },
      { word: 'lamp', meaning: 'چراغ / آباژور', partFa: 'اسم' },
      { word: 'toy', meaning: 'اسباب‌بازی', partFa: 'اسم' },
    ],
    quiz: [
      {
        id: 'voa-lle1-04-q1',
        kind: 'meaning',
        sentenceId: 'voa-lle1-04-l9',
        prompt: 'Do you have a pen?',
        speak: 'Do you have a pen?',
        hintFa: 'مارشا از آنا چه می‌خواهد؟',
        options: ['یک کتاب', 'یک خودکار', 'یک لیوان آب', 'یک کلید'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-04-q2',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-04-l14',
        prompt: 'pillow',
        speak: 'pillow',
        hintFa: 'معنی واژهٔ «pillow» چیست؟',
        options: ['نقشه', 'بالش', 'میز', 'دفتر'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-04-q3',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-04-l16',
        prompt: 'map of the world',
        speak: 'map of the world',
        hintFa: 'معنی این عبارت چیست؟',
        options: ['کتاب داستان', 'چراغ اتاق', 'نقشهٔ جهان', 'کیف مسافرتی'],
        answerIndex: 2,
      },
      {
        id: 'voa-lle1-04-q4',
        kind: 'reverse',
        sentenceId: 'voa-lle1-04-l8',
        prompt: 'بیا بریم قهوه بگیریم!',
        hintFa: 'معادل انگلیسی کدام است؟',
        options: ['It is a big book.', "Let's get coffee!", 'How are you two?', 'I have a pen in my bag.'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-04-q5',
        kind: 'meaning',
        sentenceId: 'voa-lle1-04-l7',
        prompt: 'You learn a little more every day.',
        speak: 'You learn a little more every day.',
        hintFa: 'معنی جملهٔ دلگرم‌کنندهٔ پیت چیست؟',
        options: ['هر روز کمی بیشتر یاد می‌گیری.', 'این شهر خیلی کوچک است.', 'فردا دوباره می‌بینمت.', 'این کیف خیلی سنگین است.'],
        answerIndex: 0,
      },
    ],
  },
  {
    id: 'voa-lle1-05',
    lessonId: 'voa-lle1-05',
    levelId: 0,
    source: 'voa',
    cefr: 'A1',
    number: 5,
    title: 'Lesson 5: Where Are You?',
    titleFa: 'کجایی؟ (اتاق‌های خانه)',
    subtitle: 'Rooms in a house & daily actions',
    situation: 'آنا و مارشا به خانهٔ زیبای دوست مارشا سر می‌زنند و اتاق‌های مختلف را می‌بینند.',
    grammarFocusFa: 'نام اتاق‌های خانه · حرف اضافهٔ in · کارهای روزانه',
    accentFa: 'آمریکایی · آهسته و واضح',
    estimatedMinutes: 2,
    durationSec: 60,
    audioUrl: 'https://voa-audio.voanews.eu/vle/2016/03/01/ab9c2944-eddc-4806-9296-290bfa8c6ff2.mp3',
    sourceUrl: 'https://learningenglish.voanews.com/a/lets-learn-english-lesson-5-where-are-you/3168971.html',
    segments: [
      line('voa-lle1-05', 1, 'Anna', "Hello, everyone! Today my friend Marsha is at her friend's house. She says it is beautiful. I want to see this house! Here we are!", 'سلام به همه! امروز دوستم مارشا در خانهٔ دوستش است. می‌گوید خیلی زیباست. می‌خواهم این خانه را ببینم! رسیدیم!'),
      line('voa-lle1-05', 2, 'Anna', 'Marsha, I am in the kitchen! It is a beautiful kitchen!', 'مارشا، من در آشپزخانه هستم! عجب آشپزخانهٔ زیبایی!'),
      line('voa-lle1-05', 3, 'Marsha', 'It is beautiful. We cook in the kitchen.', 'واقعاً زیباست. ما در آشپزخانه آشپزی می‌کنیم.'),
      line('voa-lle1-05', 4, 'Anna', 'I eat in the kitchen.', 'من در آشپزخانه غذا می‌خورم.'),
      line('voa-lle1-05', 5, 'Marsha', 'We relax in the living room.', 'ما در اتاق نشیمن استراحت می‌کنیم.'),
      line('voa-lle1-05', 6, 'Anna', "I relax in the living room. Marsha, let's go upstairs!", 'من هم در اتاق نشیمن استراحت می‌کنم. مارشا، بیا بریم طبقهٔ بالا!'),
      line('voa-lle1-05', 7, 'Marsha', 'Anna? Where are you?', 'آنا؟ کجایی؟'),
      line('voa-lle1-05', 8, 'Anna', 'Marsha, I am in the bathroom! I wash in the bathroom.', 'مارشا، در حمام/سرویس هستم! در آنجا دست و صورتم را می‌شویم.'),
      line('voa-lle1-05', 9, 'Marsha', 'I am in the bedroom. We sleep in the bedroom.', 'من در اتاق خواب هستم. ما در اتاق خواب می‌خوابیم.'),
      line('voa-lle1-05', 10, 'Anna', 'I sleep in the bedroom!', 'من هم در اتاق خواب می‌خوابم!'),
    ],
    vocabulary: [
      { word: 'kitchen', meaning: 'آشپزخانه', partFa: 'اسم' },
      { word: 'living room', meaning: 'اتاق نشیمن', partFa: 'اسم' },
      { word: 'upstairs', meaning: 'طبقهٔ بالا', partFa: 'قید' },
      { word: 'bathroom', meaning: 'حمام / سرویس بهداشتی', partFa: 'اسم' },
      { word: 'relax', meaning: 'استراحت کردن / آرام شدن', partFa: 'فعل' },
    ],
    quiz: [
      {
        id: 'voa-lle1-05-q1',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-05-l5',
        prompt: 'living room',
        speak: 'living room',
        hintFa: 'معنی «living room» چیست؟',
        options: ['آشپزخانه', 'اتاق نشیمن', 'اتاق خواب', 'پارکینگ'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-05-q2',
        kind: 'meaning',
        sentenceId: 'voa-lle1-05-l3',
        prompt: 'We cook in the kitchen.',
        speak: 'We cook in the kitchen.',
        hintFa: 'در آشپزخانه چه کاری انجام می‌دهیم؟',
        options: ['می‌خوابیم', 'آشپزی می‌کنیم', 'ورزش می‌کنیم', 'رانندگی می‌کنیم'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-05-q3',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-05-l6',
        prompt: 'upstairs',
        speak: 'upstairs',
        hintFa: 'معنی «upstairs» چیست؟',
        options: ['طبقهٔ بالا', 'بیرون خانه', 'روبه‌رو', 'پشت در'],
        answerIndex: 0,
      },
      {
        id: 'voa-lle1-05-q4',
        kind: 'reverse',
        sentenceId: 'voa-lle1-05-l7',
        prompt: 'آنا، کجایی؟',
        hintFa: 'کدام جمله درست است؟',
        options: ['Anna, who are you?', 'Anna, where are you?', 'Anna, how are you?', 'Anna, are you busy?'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-05-q5',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-05-l5',
        prompt: 'relax',
        speak: 'relax',
        hintFa: 'معنی فعل «relax» چیست؟',
        options: ['دویدن', 'استراحت کردن', 'شستن', 'پختن'],
        answerIndex: 1,
      },
    ],
  },
  {
    id: 'voa-lle1-06',
    lessonId: 'voa-lle1-06',
    levelId: 0,
    source: 'voa',
    cefr: 'A1',
    number: 6,
    title: 'Lesson 6: Where Is the Gym?',
    titleFa: 'باشگاه کجاست؟ (آدرس‌دهی در ساختمان)',
    subtitle: 'Prepositions of place',
    situation: 'آنا دنبال باشگاه ساختمان می‌گردد و با وجود راهنمایی پیت، از اتاق نامه تا پشت‌بام سر در می‌آورد!',
    grammarFocusFa: 'حروف اضافهٔ مکان: across from · next to · behind',
    accentFa: 'آمریکایی · آهسته و واضح',
    estimatedMinutes: 3,
    durationSec: 92,
    audioUrl: 'https://voa-audio.voanews.eu/vle/2016/03/10/66b63229-1dc5-40ab-886d-1f4b891adf6b.mp3',
    sourceUrl: 'https://learningenglish.voanews.com/a/lets-learn-english-lesson-6-where-is-the-gym/3225958.html',
    segments: [
      line('voa-lle1-06', 1, 'Anna', "Hi there! I'm Anna and I live in Washington, D.C. Every day I learn more about this great city. People in Washington like to work out! Oh, hi, Pete. How's it going?", 'سلام! من آنا هستم و در واشنگتن دی‌سی زندگی می‌کنم. هر روز بیشتر دربارهٔ این شهر عالی یاد می‌گیرم. مردم واشنگتن ورزش کردن را دوست دارند! اوه سلام پیت، اوضاع چطوره؟'),
      line('voa-lle1-06', 2, 'Pete', "Hi, Anna. It's going great. How's it going with you?", 'سلام آنا. عالی پیش می‌ره. برای تو چطوره؟'),
      line('voa-lle1-06', 3, 'Anna', 'Things are awesome! Pete, I want to work out. Where is the gym?', 'همه‌چیز فوق‌العاده‌ست! پیت، می‌خواهم ورزش کنم. باشگاه کجاست؟'),
      line('voa-lle1-06', 4, 'Pete', "The gym is across from the lounge. It's next to the mailroom. Go that way.", 'باشگاه روبه‌روی سالن استراحت است. کنار اتاق نامه‌هاست. از آن طرف برو.'),
      line('voa-lle1-06', 5, 'Anna', 'Thanks, Pete!', 'ممنون پیت!'),
      line('voa-lle1-06', 6, 'Pete', 'No, Anna! Not that way! Go that way!', 'نه آنا! از اون طرف نه! از این طرف برو!'),
      line('voa-lle1-06', 7, 'Anna', 'Oh, Pete. This is not the gym.', 'اوه پیت. اینجا باشگاه نیست.'),
      line('voa-lle1-06', 8, 'Pete', "That's right, Anna. This is the mailroom.", 'درسته آنا. اینجا اتاق نامه‌هاست.'),
      line('voa-lle1-06', 9, 'Anna', 'The gym is across from … what?', 'باشگاه روبه‌روی… چیه؟'),
      line('voa-lle1-06', 10, 'Pete', 'The gym is across from the lounge.', 'باشگاه روبه‌روی سالن استراحت است.'),
      line('voa-lle1-06', 11, 'Anna', 'Across from the lounge. Right. Thanks!', 'روبه‌روی سالن استراحت. درسته. ممنون!'),
      line('voa-lle1-06', 12, 'Anna', 'Pete! This is not the gym!', 'پیت! اینجا هم باشگاه نیست!'),
      line('voa-lle1-06', 13, 'Pete', 'The gym is across from the lounge. It is behind the lobby.', 'باشگاه روبه‌روی سالن استراحت است. پشتِ لابی قرار دارد.'),
      line('voa-lle1-06', 14, 'Anna', 'Right. Right. See you.', 'درسته، درسته. می‌بینمت.'),
      line('voa-lle1-06', 15, 'Pete', 'See you, Anna!', 'می‌بینمت آنا!'),
      line('voa-lle1-06', 16, 'Anna', 'This is not the gym. This is a parking garage. Hello? Pete?', 'اینجا باشگاه نیست. اینجا پارکینگ است. الو؟ پیت؟'),
      line('voa-lle1-06', 17, 'Anna', 'This is not a gym. This is a rooftop.', 'اینجا باشگاه نیست. اینجا پشت‌بام است!'),
      line('voa-lle1-06', 18, 'Pete', 'I want to work out too! Join me!', 'من هم می‌خواهم ورزش کنم! به من ملحق شو!'),
      line('voa-lle1-06', 19, 'Anna', "I'm good.", 'نه ممنون، دیگه کافیه! (بسّمه!)'),
    ],
    vocabulary: [
      { word: 'work out', meaning: 'ورزش کردن', partFa: 'فعل عبارتی' },
      { word: 'across from', meaning: 'روبه‌روی', partFa: 'حرف اضافه' },
      { word: 'next to', meaning: 'کنارِ', partFa: 'حرف اضافه' },
      { word: 'behind', meaning: 'پشتِ', partFa: 'حرف اضافه' },
      { word: 'rooftop', meaning: 'پشت‌بام', partFa: 'اسم' },
    ],
    quiz: [
      {
        id: 'voa-lle1-06-q1',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-06-l3',
        prompt: 'work out',
        speak: 'work out',
        hintFa: 'فعل «work out» در این اپیزود یعنی چه؟',
        options: ['خارج شدن', 'ورزش کردن', 'آشپزی کردن', 'نامه نوشتن'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-06-q2',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-06-l4',
        prompt: 'across from',
        speak: 'across from',
        hintFa: 'معنی «across from» چیست؟',
        options: ['روبه‌روی', 'داخلِ', 'زیرِ', 'رویِ'],
        answerIndex: 0,
      },
      {
        id: 'voa-lle1-06-q3',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-06-l13',
        prompt: 'behind the lobby',
        speak: 'behind the lobby',
        hintFa: 'باشگاه نسبت به لابی کجاست؟',
        options: ['پشت لابی', 'روی پشت‌بام', 'داخل پارکینگ', 'بالای لابی'],
        answerIndex: 0,
      },
      {
        id: 'voa-lle1-06-q4',
        kind: 'meaning',
        sentenceId: 'voa-lle1-06-l1',
        prompt: "How's it going?",
        speak: "How's it going?",
        hintFa: 'این احوال‌پرسی خودمونی یعنی چه؟',
        options: ['ساعت چنده؟', 'اوضاع چطوره؟', 'کجا می‌روی؟', 'اسمت چیست؟'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-06-q5',
        kind: 'meaning',
        sentenceId: 'voa-lle1-06-l19',
        prompt: "I'm good.",
        speak: "I'm good.",
        hintFa: 'وقتی پیت پیشنهاد ورزش می‌دهد و آنا خسته است، «I’m good» چه معنایی دارد؟',
        options: ['نه ممنون، کافی است / لازم ندارم.', 'من تازه شروع کردم.', 'بله، حتماً میام.', 'گم شده‌ام.'],
        answerIndex: 0,
      },
    ],
  },
  {
    id: 'voa-lle1-07',
    lessonId: 'voa-lle1-07',
    levelId: 0,
    source: 'voa',
    cefr: 'A1+',
    number: 7,
    title: 'Lesson 7: What Are You Doing?',
    titleFa: 'داری چه کار می‌کنی؟ (روز اول کار)',
    subtitle: 'Present continuous at work',
    situation: 'روز اول کار آناست! با رئیسش کتی آشنا می‌شود و هنگام سلام به همکاران، ناخواسته وسط کارشان می‌پرد.',
    grammarFocusFa: 'حال استمراری (-ing) · عذرخواهی در محیط کار',
    accentFa: 'آمریکایی · آهسته و واضح',
    estimatedMinutes: 3,
    durationSec: 118,
    audioUrl: 'https://voa-audio.voanews.eu/vle/2016/03/16/5d724fbc-a907-4a48-9221-c1813d248168.mp3',
    sourceUrl: 'https://learningenglish.voanews.com/a/lets-learn-english-lesson-7-what-are-you-doing/3240468.html',
    segments: [
      line('voa-lle1-07', 1, 'Caty', 'Come in. Well, Anna, welcome.', 'بفرمایید تو. خب آنا، خوش آمدی.'),
      line('voa-lle1-07', 2, 'Anna', 'Thank you.', 'ممنونم.'),
      line('voa-lle1-07', 3, 'Caty', 'I am your boss, Caty Weaver. But, please call me Caty.', 'من رئیست کتی ویور هستم. اما لطفاً من را کتی صدا بزن.'),
      line('voa-lle1-07', 4, 'Anna', 'Thank you, Ms. Weaver.', 'ممنونم خانم ویور.'),
      line('voa-lle1-07', 5, 'Caty', 'Just Caty. Okay then. Are you excited?', 'فقط کتی. خب پس، هیجان‌زده‌ای؟'),
      line('voa-lle1-07', 6, 'Anna', 'Yes, I am excited!', 'بله، خیلی هیجان‌زده‌ام!'),
      line('voa-lle1-07', 7, 'Caty', 'So sorry, but I am busy. Please meet your co-workers. But remember, they are busy working.', 'خیلی متأسفم اما سرم شلوغ است. لطفاً با همکارانت آشنا شو. ولی یادت باشد مشغول کارند.'),
      line('voa-lle1-07', 8, 'Anna', "Hi there! I'm Anna. Nice to meet you. What are you doing?", 'سلام! من آنا هستم. خوشبختم. داری چه کار می‌کنی؟'),
      line('voa-lle1-07', 9, 'Anne', "Hi, Anna. I'm Anne. Um, I'm writing.", 'سلام آنا. من اَن هستم. ام… دارم می‌نویسم.'),
      line('voa-lle1-07', 10, 'Anna', 'You are writing! You are writing a lot! Oh! Oh dear. I am sorry!', 'واقعاً داری می‌نویسی! خیلی زیاد می‌نویسی! اوه! وای خدای من! ببخشید!'),
      line('voa-lle1-07', 11, 'Anne', "That's okay. Really. Please stop. Please.", 'اشکالی ندارد. واقعاً. لطفاً دست نزن، لطفاً.'),
      line('voa-lle1-07', 12, 'Anna', 'Jonathan, hi! Remember me? I live in your building. What are you doing?', 'جاناتان، سلام! یادت هست؟ در ساختمان تو زندگی می‌کنم. داری چه کار می‌کنی؟'),
      line('voa-lle1-07', 13, 'Jonathan', 'I am doing my show!', 'دارم برنامه‌ام را اجرا می‌کنم!'),
      line('voa-lle1-07', 14, 'Anna', 'Oh, sorry. Are you recording?', 'اوه ببخشید. داری ضبط می‌کنی؟'),
      line('voa-lle1-07', 15, 'Jonathan', 'Yes! And, now I have to record again!', 'بله! و حالا باید از اول ضبط کنم!'),
      line('voa-lle1-07', 16, 'Anna', "Hi! I'm Anna! Nice to meet you! What are you doing?", 'سلام! من آنا هستم! خوشبختم! داری چه کار می‌کنی؟'),
      line('voa-lle1-07', 17, 'Amelia', "Hi. I'm Amelia. I'm reading for my show. Can I read again?", 'سلام. من آملیا هستم. دارم برای برنامه‌ام می‌خوانم. (به فیلم‌بردار) می‌تونم دوباره بخونم؟'),
      line('voa-lle1-07', 18, 'Anna', 'Sorry. This day is not going well.', 'ببخشید. امروز اصلاً خوب پیش نمی‌ره.'),
      line('voa-lle1-07', 19, 'Caty', "Anna! Hi! What're you doing?", 'آنا! سلام! داری چه کار می‌کنی؟'),
      line('voa-lle1-07', 20, 'Anna', 'I am bothering people, Ms. Weaver.', 'دارم مزاحم مردم می‌شوم خانم ویور.'),
      line('voa-lle1-07', 21, 'Caty', "Let's go to my office and talk.", 'بیا برویم دفتر من و صحبت کنیم.'),
    ],
    vocabulary: [
      { word: 'co-worker', meaning: 'همکار', partFa: 'اسم' },
      { word: 'excited', meaning: 'هیجان‌زده', partFa: 'صفت' },
      { word: 'recording', meaning: 'در حال ضبط کردن', partFa: 'فعل' },
      { word: 'bother', meaning: 'مزاحم شدن', partFa: 'فعل' },
      { word: 'boss', meaning: 'رئیس / مدیر', partFa: 'اسم' },
    ],
    quiz: [
      {
        id: 'voa-lle1-07-q1',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-07-l7',
        prompt: 'co-worker',
        speak: 'co-worker',
        hintFa: 'معنی «co-worker» چیست؟',
        options: ['هم‌اتاقی', 'همکار', 'همسایه', 'دوست قدیمی'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-07-q2',
        kind: 'meaning',
        sentenceId: 'voa-lle1-07-l14',
        prompt: 'Are you recording?',
        speak: 'Are you recording?',
        hintFa: 'آنا از جاناتان چه می‌پرسد؟',
        options: ['داری می‌نویسی؟', 'داری ضبط می‌کنی؟', 'داری می‌روی؟', 'داری شام می‌پزی؟'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-07-q3',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-07-l20',
        prompt: 'bothering people',
        speak: 'bothering people',
        hintFa: '«bothering people» یعنی چه؟',
        options: ['کمک به مردم', 'مزاحم مردم شدن', 'سلام کردن به مردم', 'معرفی کردن مردم'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-07-q4',
        kind: 'meaning',
        sentenceId: 'voa-lle1-07-l18',
        prompt: 'This day is not going well.',
        speak: 'This day is not going well.',
        hintFa: 'معنی این جمله چیست؟',
        options: ['امروز عالی است.', 'امروز خوب پیش نمی‌رود.', 'امروز هوا گرم است.', 'امروز تعطیل است.'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-07-q5',
        kind: 'reverse',
        sentenceId: 'voa-lle1-07-l6',
        prompt: 'بله، من هیجان‌زده‌ام!',
        hintFa: 'کدام گزینه درست است؟',
        options: ['Yes, I am busy.', 'Yes, I am sorry.', 'Yes, I am excited!', 'Yes, I am writing.'],
        answerIndex: 2,
      },
    ],
  },
  {
    id: 'voa-lle1-08',
    lessonId: 'voa-lle1-08',
    levelId: 0,
    source: 'voa',
    cefr: 'A1+',
    number: 8,
    title: 'Lesson 8: Are You Busy?',
    titleFa: 'سرت شلوغه؟ (زمان‌های روز و غافلگیری)',
    subtitle: 'Times of day & schedules',
    situation: 'آنا روز دوم کار می‌خواهد از همکارانش عذرخواهی کند؛ همه سرشان شلوغ است و ساعت ۵ یک سورپرایز در انتظارش است!',
    grammarFocusFa: 'زمان‌های روز (morning / afternoon / evening) · پاسخ کوتاه',
    accentFa: 'آمریکایی · آهسته و واضح',
    estimatedMinutes: 3,
    durationSec: 102,
    audioUrl: 'https://voa-audio.voanews.eu/vle/2016/03/25/ae6c5055-13ae-485b-995d-b347125ecf10.mp3',
    sourceUrl: 'https://learningenglish.voanews.com/a/lets-learn-english-lesson-8-are-you-busy/3253185.html',
    segments: [
      line('voa-lle1-08', 1, 'Anna', "Hello, everyone. Here I am at my new job! Yesterday at my first day of work … Well, let's not talk about yesterday. Today is a new day! Today I want to apologize to my co-workers.", 'سلام به همه. اینجا در شغل جدیدم هستم! دیروز در روز اول کار… خب، دربارهٔ دیروز حرف نزنیم. امروز روز جدیدی است! امروز می‌خواهم از همکارانم عذرخواهی کنم.'),
      line('voa-lle1-08', 2, 'Anna', 'Hi, Anne. Are you busy?', 'سلام اَن. سرت شلوغه؟'),
      line('voa-lle1-08', 3, 'Anne', 'Hi, Anna. Yes. At 10 a.m. I am writing. Every day I do my morning show. Sorry!', 'سلام آنا. بله. ساعت ۱۰ صبح دارم می‌نویسم. هر روز برنامهٔ صبحگاهی‌ام را دارم. ببخشید!'),
      line('voa-lle1-08', 4, 'Anna', 'Okay. See you later, maybe.', 'باشه. شاید بعداً ببینمت.'),
      line('voa-lle1-08', 5, 'Anna', 'Hi, Jonathan. Are you busy?', 'سلام جاناتان. سرت شلوغه؟'),
      line('voa-lle1-08', 6, 'Jonathan', "Yes, I'm busy. When the studio light is on, I am recording my evening show.", 'بله، سرم شلوغه. وقتی چراغ استودیو روشن است، دارم برنامهٔ عصرگاهی‌ام را ضبط می‌کنم.'),
      line('voa-lle1-08', 7, 'Anna', 'Right. Sorry about yesterday.', 'درسته. بابت دیروز ببخشید.'),
      line('voa-lle1-08', 8, 'Jonathan', 'No worries.', 'نگران نباش / مشکلی نیست.'),
      line('voa-lle1-08', 9, 'Anna', 'May I see the studio?', 'می‌تونم استودیو را ببینم؟'),
      line('voa-lle1-08', 10, 'Jonathan', 'Um, maybe another time? Right now I am busy.', 'ام… شاید یک وقت دیگر؟ الان سرم شلوغه.'),
      line('voa-lle1-08', 11, 'Anna', "Hi, Amelia! Are you busy? I want to say I'm sorry for yesterday.", 'سلام آملیا! سرت شلوغه؟ می‌خواستم بگویم بابت دیروز متأسفم.'),
      line('voa-lle1-08', 12, 'Amelia', "It's okay, Anna. Come by this afternoon.", 'اشکالی ندارد آنا. امروز بعدازظهر یک سر بزن.'),
      line('voa-lle1-08', 13, 'Caty', 'Anna. Are you busy? My office. 5:00 p.m.', 'آنا. سرت شلوغه؟ ساعت ۵ بعدازظهر، دفتر من.'),
      line('voa-lle1-08', 14, 'Anna', '5:00 p.m.', 'ساعت ۵ بعدازظهر…'),
      line('voa-lle1-08', 15, 'Co-Workers', 'Surprise!', 'سورپرایز!'),
      line('voa-lle1-08', 16, 'Anna', 'A party! Awesome! And I still have my job! Phew! Until next time!', 'یه مهمانی! فوق‌العاده‌ست! و هنوز شغلم را دارم! آخیش! تا دیدار بعدی!'),
    ],
    vocabulary: [
      { word: 'apologize', meaning: 'عذرخواهی کردن', partFa: 'فعل' },
      { word: 'no worries', meaning: 'نگران نباش / اشکالی ندارد', partFa: 'عبارت' },
      { word: 'morning', meaning: 'صبح', partFa: 'اسم' },
      { word: 'afternoon', meaning: 'بعدازظهر', partFa: 'اسم' },
      { word: 'evening', meaning: 'عصر / سر شب', partFa: 'اسم' },
    ],
    quiz: [
      {
        id: 'voa-lle1-08-q1',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-08-l1',
        prompt: 'apologize',
        speak: 'apologize',
        hintFa: 'معنی فعل «apologize» چیست؟',
        options: ['تشکر کردن', 'عذرخواهی کردن', 'خداحافظی کردن', 'دعوت کردن'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-08-q2',
        kind: 'meaning',
        sentenceId: 'voa-lle1-08-l8',
        prompt: 'No worries.',
        speak: 'No worries.',
        hintFa: 'پاسخ جاناتان («No worries») چه معنایی دارد؟',
        options: ['خیلی مهم است.', 'اشکالی ندارد / نگران نباش.', 'الان وقت ندارم.', 'حتماً بیا.'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-08-q3',
        kind: 'meaning',
        sentenceId: 'voa-lle1-08-l10',
        prompt: 'Maybe another time.',
        speak: 'Maybe another time.',
        hintFa: 'معنی این عبارت مؤدبانه چیست؟',
        options: ['همین الان!', 'شاید یک وقت دیگر.', 'دیروز دیدمش.', 'فردا صبح ساعت ۱۰.'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-08-q4',
        kind: 'meaning',
        sentenceId: 'voa-lle1-08-l15',
        prompt: 'What happens at 5:00 p.m. in Caty’s office?',
        hintFa: 'ساعت ۵ بعدازظهر در دفتر خانم ویور چه اتفاقی می‌افتد؟',
        options: ['آنا اخراج می‌شود.', 'همکارانش برایش جشن غافلگیری گرفته‌اند.', 'جلسهٔ طولانی شروع می‌شود.', 'برق قطع می‌شود.'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-08-q5',
        kind: 'reverse',
        sentenceId: 'voa-lle1-08-l2',
        prompt: 'سرت شلوغه؟',
        hintFa: 'کدام پرسش درست است؟',
        options: ['Are you ready?', 'Are you busy?', 'Are you excited?', 'Are you new?'],
        answerIndex: 1,
      },
    ],
  },
  {
    id: 'voa-lle1-09',
    lessonId: 'voa-lle1-09',
    levelId: 0,
    source: 'voa',
    cefr: 'A1+',
    number: 9,
    title: 'Lesson 9: Is It Cold?',
    titleFa: 'هوا سرده؟ (آب‌وهوا و پیش‌بینی اشتباه!)',
    subtitle: 'Weather & temperatures',
    situation: 'آنا از گوشی‌اش وضعیت هوا را می‌پرسد و با خیال راحت لباس بهاری می‌پوشد… اما گوشی هوای مکزیکوسیتی را گفته!',
    grammarFocusFa: 'واژگان آب‌وهوا · پرسش‌های بله/خیر · دما (سانتی‌گراد)',
    accentFa: 'آمریکایی · آهسته و واضح',
    estimatedMinutes: 3,
    durationSec: 86,
    audioUrl: 'https://voa-audio.voanews.eu/vle/2016/04/01/fe67e651-87d0-4b62-9c68-749b2d3c2f21.mp3',
    sourceUrl: 'https://learningenglish.voanews.com/a/lets-learn-english-lesson-9-is-it-cold/3261789.html',
    segments: [
      line('voa-lle1-09', 1, 'Anna', "Oh, hi, everyone! Here in Washington, DC, the weather changes often. One day is cold and windy. But the next day is warm and sunny! So, every day I check the forecast. Hello, Phone? What is today's temperature?", 'اوه سلام به همه! اینجا در واشنگتن دی‌سی هوا زود عوض می‌شود. یک روز سرد و بادی است، اما روز بعد گرم و آفتابی! پس هر روز پیش‌بینی هوا را چک می‌کنم. سلام گوشی؟ دمای امروز چنده؟'),
      line('voa-lle1-09', 2, 'Phone', 'Today it is 18 degrees ...', 'امروز ۱۸ درجه است…'),
      line('voa-lle1-09', 3, 'Anna', 'Eighteen degrees! That is cold!', 'هجده درجه! این که سرده!'),
      line('voa-lle1-09', 4, 'Phone', '… eighteen degrees Celsius.', '… هجده درجهٔ سانتی‌گراد.'),
      line('voa-lle1-09', 5, 'Anna', "Oh, Celsius. That is 65 degrees Fahrenheit. That's warm.", 'آها، سانتی‌گراد. یعنی ۶۵ درجهٔ فارنهایت. این که گرم و مطبوعه.'),
      line('voa-lle1-09', 6, 'Phone', 'Yes, Anna. It is warm.', 'بله آنا. هوا گرم است.'),
      line('voa-lle1-09', 7, 'Anna', 'Excuse me, Phone. Is it windy today?', 'ببخشید گوشی. امروز باد می‌آید؟'),
      line('voa-lle1-09', 8, 'Phone', 'No, it is not windy today.', 'نه، امروز باد نمی‌آید.'),
      line('voa-lle1-09', 9, 'Anna', 'Is it sunny today?', 'امروز آفتابی است؟'),
      line('voa-lle1-09', 10, 'Phone', 'Yes, Anna. It is sunny.', 'بله آنا. آفتابی است.'),
      line('voa-lle1-09', 11, 'Anna', 'Is it snowy today?', 'امروز برفی است؟'),
      line('voa-lle1-09', 12, 'Phone', 'No, it is not snowy.', 'نه، برفی نیست.'),
      line('voa-lle1-09', 13, 'Anna', 'Today the weather is warm and sunny -- great for seeing Washington, D.C.', 'امروز هوا گرم و آفتابی است — عالی برای گشت‌وگذار در واشنگتن دی‌سی!'),
      line('voa-lle1-09', 14, 'Anna', 'Phone! It is not warm and sunny! It is cold and windy and snowy!', 'گوشی! هوا گرم و آفتابی نیست! سرد و بادی و برفی است!'),
      line('voa-lle1-09', 15, 'Phone', 'Anna, it is not cold, windy, or snowy. It is warm and sunny … in Mexico City, Mexico.', 'آنا، سرد و بادی و برفی نیست. گرم و آفتابی است… در مکزیکوسیتی، مکزیک!'),
      line('voa-lle1-09', 16, 'Anna', 'Oh. I see. Mexico. Washington weather changes often. Remember to check the forecast -- the right forecast. Until next time!', 'آها، متوجه شدم. مکزیک! هوای واشنگتن زیاد عوض می‌شود. یادتان باشد پیش‌بینی هوا را چک کنید — پیش‌بینیِ درست را! تا دفعهٔ بعد!'),
    ],
    vocabulary: [
      { word: 'weather', meaning: 'آب‌وهوا', partFa: 'اسم' },
      { word: 'forecast', meaning: 'پیش‌بینی هوا', partFa: 'اسم' },
      { word: 'temperature', meaning: 'دما', partFa: 'اسم' },
      { word: 'windy', meaning: 'بادی', partFa: 'صفت' },
      { word: 'snowy', meaning: 'برفی', partFa: 'صفت' },
    ],
    quiz: [
      {
        id: 'voa-lle1-09-q1',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-09-l1',
        prompt: 'forecast',
        speak: 'forecast',
        hintFa: 'معنی «forecast» چیست؟',
        options: ['پیش‌بینی هوا', 'چتر', 'فصل زمستان', 'نقشهٔ شهر'],
        answerIndex: 0,
      },
      {
        id: 'voa-lle1-09-q2',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-09-l7',
        prompt: 'windy',
        speak: 'windy',
        hintFa: '«windy» به چه معناست؟',
        options: ['آفتابی', 'بادی', 'برفی', 'گرم'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-09-q3',
        kind: 'meaning',
        sentenceId: 'voa-lle1-09-l15',
        prompt: 'Which city was warm and sunny?',
        hintFa: 'گوشی آب‌وهوای کدام شهر را خوانده بود؟',
        options: ['واشنگتن دی‌سی', 'نیویورک', 'مکزیکوسیتی', 'شیکاگو'],
        answerIndex: 2,
      },
      {
        id: 'voa-lle1-09-q4',
        kind: 'meaning',
        sentenceId: 'voa-lle1-09-l1',
        prompt: 'The weather changes often.',
        speak: 'The weather changes often.',
        hintFa: 'معنی این جمله چیست؟',
        options: ['هوا همیشه گرم است.', 'هوا اغلب/زیاد تغییر می‌کند.', 'هوا فردا بارانی است.', 'دمای هوا صفر است.'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-09-q5',
        kind: 'reverse',
        sentenceId: 'voa-lle1-09-l9',
        prompt: 'آیا امروز آفتابی است؟',
        hintFa: 'کدام پرسش درست است؟',
        options: ['Is it snowy today?', 'Is it windy today?', 'Is it sunny today?', 'Is it cold today?'],
        answerIndex: 2,
      },
    ],
  },
  {
    id: 'voa-lle1-10',
    lessonId: 'voa-lle1-10',
    levelId: 0,
    source: 'voa',
    cefr: 'A1+',
    number: 10,
    title: 'Lesson 10: Come Over to My Place',
    titleFa: 'بیا خونهٔ من! (آدرس دادن در خیابان)',
    subtitle: 'Giving street directions',
    situation: 'دوست آنا (اشلی) می‌خواهد به خانهٔ جدیدش بیاید و آنا از ایستگاه مترو تا آپارتمان به او آدرس می‌دهد.',
    grammarFocusFa: 'آدرس‌دهی: turn right · turn left · straight ahead',
    accentFa: 'آمریکایی · آهسته و واضح',
    estimatedMinutes: 3,
    durationSec: 78,
    audioUrl: 'https://voa-audio.voanews.eu/vle/2016/04/14/442a6a50-693e-411f-8cff-99e40d16614c.mp3',
    sourceUrl: 'https://learningenglish.voanews.com/a/lets-learn-english-lesson-10/3285228.html',
    segments: [
      line('voa-lle1-10', 1, 'Anna', "Hi! Today, my friend Ashley is coming over. I am showing her my new apartment! Oh! That's Ashley calling. Hi Ashley!", 'سلام! امروز دوستم اشلی دارد می‌آید خانه‌ام. می‌خواهم آپارتمان جدیدم را نشانش بدهم! اوه، اشلی دارد زنگ می‌زند. سلام اشلی!'),
      line('voa-lle1-10', 2, 'Ashley', "Hi Anna! I'm coming to your apartment. Where is your apartment?", 'سلام آنا! دارم می‌آیم آپارتمانت. آپارتمانت کجاست؟'),
      line('voa-lle1-10', 3, 'Anna', 'My apartment is near the Columbia Heights Metro.', 'آپارتمانم نزدیک ایستگاه متروی کلمبیا هایتس است.'),
      line('voa-lle1-10', 4, 'Ashley', 'It is near the Columbia Heights Metro?', 'نزدیک متروی کلمبیا هایتس است؟'),
      line('voa-lle1-10', 5, 'Anna', 'Yes. Exit the Metro and turn right. Then at the bus station turn left. Then walk straight ahead.', 'بله. از مترو خارج شو و بپیچ به راست. بعد در ایستگاه اتوبوس بپیچ به چپ. بعد مستقیم برو جلو.'),
      line('voa-lle1-10', 6, 'Ashley', 'Okay. Exit Metro, turn right, turn left, then go straight ahead?', 'باشه. خروج از مترو، به راست، به چپ، بعد مستقیم جلو؟'),
      line('voa-lle1-10', 7, 'Anna', 'Yes. My apartment is near a coffee shop.', 'بله. آپارتمانم نزدیک یک کافی‌شاپ است.'),
      line('voa-lle1-10', 8, 'Ashley', 'Okay. See you soon!', 'باشه. به‌زودی می‌بینمت!'),
      line('voa-lle1-10', 9, 'Ashley', 'Anna, which coffee shop? There are three coffee shops.', 'آنا، کدام کافی‌شاپ؟ اینجا سه تا کافی‌شاپ هست!'),
      line('voa-lle1-10', 10, 'Anna', 'Okay, my apartment is across from a big department store.', 'باشه، آپارتمانم روبه‌روی یک فروشگاه بزرگ است.'),
      line('voa-lle1-10', 11, 'Ashley', 'A big department store? Ah, I see it!', 'یک فروشگاه بزرگ؟ آها، می‌بینمش!'),
      line('voa-lle1-10', 12, 'Anna', 'Okay! Bye, Ashley. See you soon!', 'باشه! خداحافظ اشلی. به‌زودی می‌بینمت!'),
      line('voa-lle1-10', 13, 'Anna', "Ashley! Over here! It's Anna! I love having my friends over. Come on!", 'اشلی! این‌ور! من آنام! عاشق اینم که دوستانم بیایند خانه‌ام. بیا تو!'),
      line('voa-lle1-10', 14, 'Ashley', 'Great!', 'عالیه!'),
    ],
    vocabulary: [
      { word: 'come over', meaning: 'سر زدن / آمدن به خانهٔ کسی', partFa: 'فعل عبارتی' },
      { word: 'turn right', meaning: 'به راست پیچیدن', partFa: 'عبارت' },
      { word: 'turn left', meaning: 'به چپ پیچیدن', partFa: 'عبارت' },
      { word: 'straight ahead', meaning: 'مستقیم به جلو', partFa: 'عبارت' },
      { word: 'department store', meaning: 'فروشگاه بزرگ', partFa: 'اسم' },
    ],
    quiz: [
      {
        id: 'voa-lle1-10-q1',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-10-l5',
        prompt: 'straight ahead',
        speak: 'straight ahead',
        hintFa: 'معنی «straight ahead» در آدرس‌دهی چیست؟',
        options: ['برگرد عقب', 'مستقیم به جلو', 'بپیچ به چپ', 'بپیچ به راست'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-10-q2',
        kind: 'vocabulary',
        sentenceId: 'voa-lle1-10-l10',
        prompt: 'department store',
        speak: 'department store',
        hintFa: 'معنی «department store» چیست؟',
        options: ['ایستگاه اتوبوس', 'کافی‌شاپ', 'فروشگاه بزرگ', 'اتاق نامه‌ها'],
        answerIndex: 2,
      },
      {
        id: 'voa-lle1-10-q3',
        kind: 'meaning',
        sentenceId: 'voa-lle1-10-l9',
        prompt: 'Why was Ashley confused by the coffee shop?',
        hintFa: 'چرا اشلی با نشانی کافی‌شاپ گیج شد؟',
        options: ['کافی‌شاپ بسته بود.', 'سه تا کافی‌شاپ آنجا بود.', 'مترو خراب بود.', 'باران می‌بارید.'],
        answerIndex: 1,
      },
      {
        id: 'voa-lle1-10-q4',
        kind: 'reverse',
        sentenceId: 'voa-lle1-10-l8',
        prompt: 'به‌زودی می‌بینمت!',
        hintFa: 'معادل انگلیسی درست کدام است؟',
        options: ['See you soon!', 'No worries!', 'I am sorry!', 'Excuse me!'],
        answerIndex: 0,
      },
      {
        id: 'voa-lle1-10-q5',
        kind: 'meaning',
        sentenceId: 'voa-lle1-10-l5',
        prompt: 'Exit the Metro and turn right.',
        speak: 'Exit the Metro and turn right.',
        hintFa: 'اولین کار اشلی بعد از خروج از مترو چیست؟',
        options: ['به چپ بپیچد', 'به راست بپیچد', 'سوار اتوبوس شود', 'برود طبقهٔ بالا'],
        answerIndex: 1,
      },
    ],
  },
];

/**
 * Copyright-safe directory for ELLLO Beginner English Podcast (3 official episodes)
 * plus 10 curated A1 free listening lessons from elllo.org.
 * Zero copyrighted transcripts or audio files are bundled here.
 */
export const ELLLO_BEGINNER_ITEMS: EllloBeginnerItem[] = [
  // --- 3 Official Podcast Episodes ---
  {
    id: 'elllo-pod-01',
    kind: 'podcast',
    code: 'EP 1',
    title: 'Mornings with Nerry',
    titleFa: 'صبح‌های نِری (روتین صبحگاهی)',
    speaker: 'Nerry',
    accentFa: 'بلیز (انگلیسی بین‌المللی) · آهسته',
    cefr: 'A1',
    durationLabel: '۱۱ دقیقه',
    grammarFocusFa: 'کارهای روزمره · زمان حال ساده',
    summaryFa: 'نِری در این قسمت رسمی پادکست ELLLO خیلی شمرده تعریف می‌کند صبح‌ها کجا می‌رود و روزش را چطور شروع می‌کند.',
    listeningGoalFa: 'روی زمان بیدار شدن و مکان‌هایی که صبح می‌رود تمرکز کنید.',
    prepWords: [
      { word: 'morning routine', meaning: 'برنامهٔ صبحگاهی' },
      { word: 'wake up', meaning: 'بیدار شدن' },
      { word: 'breakfast', meaning: 'صبحانه' },
      { word: 'go to work', meaning: 'سر کار رفتن' },
    ],
    officialUrl: 'https://elllo.org/podcast/A1POD/A1-BEG-01-Nerry-Morning.htm',
    podbeanUrl: 'https://elllobeginner.podbean.com/e/the-title-of-pod-a1-ep003-nerry-morning-routine/',
  },
  {
    id: 'elllo-pod-02',
    kind: 'podcast',
    code: 'EP 2',
    title: 'Things in the House',
    titleFa: 'وسایل خانه (با سارا)',
    speaker: 'Sarah',
    accentFa: 'آمریکایی · آهسته و واضح',
    cefr: 'A1',
    durationLabel: '۱۰ دقیقه',
    grammarFocusFa: 'حروف تعریف a / an / the · وسایل منزل',
    summaryFa: 'سارا ۱۰ وسیلهٔ روزمره در خانه‌اش (مثل یخچال، اجاق گاز و تلویزیون) را با جمله‌های ساده توضیح می‌دهد.',
    listeningGoalFa: 'دقت کنید کجا از «a / an» و کجا از «the» استفاده می‌کند.',
    prepWords: [
      { word: 'fridge', meaning: 'یخچال' },
      { word: 'stove', meaning: 'اجاق گاز' },
      { word: 'household item', meaning: 'وسیلهٔ خانه' },
      { word: 'everyday life', meaning: 'زندگی روزمره' },
    ],
    officialUrl: 'https://elllo.org/podcast/A1POD/A1-BEG-02-Sarah-House.htm',
    podbeanUrl: 'https://elllobeginner.podbean.com/e/household-wonders-exploring-sarahs-home/',
  },
  {
    id: 'elllo-pod-03',
    kind: 'podcast',
    code: 'EP 3',
    title: 'Is Your House Cold?',
    titleFa: 'خانه‌ات در زمستان سرد است؟',
    speaker: 'Julie',
    accentFa: 'آمریکایی · آهسته و واضح',
    cefr: 'A1',
    durationLabel: '۹ دقیقه',
    grammarFocusFa: 'آب‌وهوا و فصل‌ها · پرسش‌های ساده',
    summaryFa: 'جولی دربارهٔ خانه‌اش در فصل زمستان، گرما و سرما و راحتی خانه با واژگان پایه صحبت می‌کند.',
    listeningGoalFa: 'صفت‌های مربوط به دما و فصل زمستان را در صحبت جولی تشخیص دهید.',
    prepWords: [
      { word: 'winter', meaning: 'زمستان' },
      { word: 'cold', meaning: 'سرد' },
      { word: 'warm', meaning: 'گرم و مطبوع' },
      { word: 'heater', meaning: 'بخاری / وسیلهٔ گرمایشی' },
    ],
    officialUrl: 'https://elllo.org/podcast/A1POD/A1-BEG-03-Julie-House.htm',
    podbeanUrl: 'https://elllobeginner.podbean.com/e/chilly-homes-a-winter-warmth-challenge/',
  },

  // --- 10 Curated Free A1 Library Lessons (because the podcast feed itself has only 3 episodes) ---
  {
    id: 'elllo-a1-01',
    kind: 'library',
    code: 'A1-01',
    title: 'Meet the Teachers',
    titleFa: 'آشنایی با معلم‌ها',
    speaker: 'Aimee & Todd',
    accentFa: 'اسکاتلندی و آمریکایی',
    cefr: 'A1',
    durationLabel: '۳ دقیقه',
    grammarFocusFa: 'افعال Be (am / is / are)',
    summaryFa: 'گفت‌وگوی کوتاه معرفی با دو لهجهٔ واقعی همراه با متن، آزمون و برگهٔ تمرین رایگان در سایت رسمی ELLLO.',
    listeningGoalFa: 'تفاوت آهنگ صدای اسکاتلندی و آمریکایی را هنگام معرفی بشنوید.',
    prepWords: [
      { word: 'teacher', meaning: 'معلم' },
      { word: 'introduce', meaning: 'معرفی کردن' },
    ],
    officialUrl: 'https://elllo.org/english/grammar/A1-01-Be-Verbs-Aimee-Todd-Introductions.htm',
  },
  {
    id: 'elllo-a1-02',
    kind: 'library',
    code: 'A1-02',
    title: 'Colors!',
    titleFa: 'رنگ‌ها و علاقه‌مندی‌ها',
    speaker: 'Meg & Todd',
    accentFa: 'آمریکایی',
    cefr: 'A1',
    durationLabel: '۳ دقیقه',
    grammarFocusFa: 'افعال Be و نام رنگ‌ها',
    summaryFa: 'مکالمه‌ای ساده و شاد دربارهٔ رنگ‌های محبوب در لباس و وسایل روزمره.',
    listeningGoalFa: 'ببینید هر گوینده کدام رنگ را بیشتر دوست دارد.',
    prepWords: [
      { word: 'favorite', meaning: 'مورد علاقه' },
      { word: 'color', meaning: 'رنگ' },
    ],
    officialUrl: 'https://elllo.org/english/grammar/A1-02-Be-Verbs-Meg-Todd-Colors.htm',
  },
  {
    id: 'elllo-a1-03',
    kind: 'library',
    code: 'A1-03',
    title: 'Likes and Favorites',
    titleFa: 'چیزهایی که دوست داریم',
    speaker: 'Natalie & Todd',
    accentFa: 'بریتیش و آمریکایی',
    cefr: 'A1',
    durationLabel: '۳ دقیقه',
    grammarFocusFa: 'بیان علاقه و عدم علاقه (like / dislike)',
    summaryFa: 'دو گوینده با لهجهٔ انگلیسی و آمریکایی دربارهٔ علایق روزمره‌شان حرف می‌زنند.',
    listeningGoalFa: 'عبارت‌های گفتن «دوست دارم» و «دوست ندارم» را بشمارید.',
    prepWords: [
      { word: 'like', meaning: 'دوست داشتن' },
      { word: 'dislike', meaning: 'دوست نداشتن' },
    ],
    officialUrl: 'https://elllo.org/english/grammar/A1-03-Likes-Natalie-Todd-Farorites.htm',
  },
  {
    id: 'elllo-a1-04',
    kind: 'library',
    code: 'A1-04',
    title: 'What is a typical day for you?',
    titleFa: 'یک روز معمولی تو چطور می‌گذره؟',
    speaker: 'Natalie & Todd',
    accentFa: 'بریتیش و آمریکایی',
    cefr: 'A1',
    durationLabel: '۴ دقیقه',
    grammarFocusFa: 'حال ساده (Present Simple)',
    summaryFa: 'مرور کامل یک روز عادی از ساعت بیدار شدن تا کار، ناهار، عصر و زمان خواب.',
    listeningGoalFa: 'ساعت‌های مختلف روز را یادداشت کنید و بعد با متن سایت بسنجید.',
    prepWords: [
      { word: 'typical day', meaning: 'روز معمولی' },
      { word: 'schedule', meaning: 'برنامهٔ زمانی' },
    ],
    officialUrl: 'https://elllo.org/english/grammar/A1-04-Verbs-Nat-Todd-Schedule.htm',
  },
  {
    id: 'elllo-a1-05',
    kind: 'library',
    code: 'A1-05',
    title: 'Do you cook much?',
    titleFa: 'زیاد آشپزی می‌کنی؟',
    speaker: 'Daniel & Hana',
    accentFa: 'آمریکایی و شیلیایی',
    cefr: 'A1',
    durationLabel: '۳ دقیقه',
    grammarFocusFa: 'سؤالات بله/خیر (Do you ...?)',
    summaryFa: 'پرسش و پاسخ طبیعی دربارهٔ آشپزی در خانه و غذاهای روزمره.',
    listeningGoalFa: 'به پاسخ‌های کوتاه «Yes, I do» و «No, I don’t» دقت کنید.',
    prepWords: [
      { word: 'cook', meaning: 'آشپزی کردن' },
      { word: 'meal', meaning: 'وعدهٔ غذایی' },
    ],
    officialUrl: 'https://elllo.org/english/grammar/A1-05-Yes-No-Questions-Daniel-Hana-Cooking.htm',
  },
  {
    id: 'elllo-a1-06',
    kind: 'library',
    code: 'A1-06',
    title: 'My Family',
    titleFa: 'خانوادهٔ من',
    speaker: 'Katie & Todd',
    accentFa: 'بریتیش و آمریکایی',
    cefr: 'A1',
    durationLabel: '۳ دقیقه',
    grammarFocusFa: 'سوم‌شخص مفرد (he/she + s)',
    summaryFa: 'گفت‌وگو دربارهٔ اعضای خانواده و عادت‌های روزمرهٔ هر کدام.',
    listeningGoalFa: 'به صدای «-s» در پایان فعل برای he و she گوش دهید.',
    prepWords: [
      { word: 'family', meaning: 'خانواده' },
      { word: 'habit', meaning: 'عادت' },
    ],
    officialUrl: 'https://elllo.org/english/grammar/A1-06-Third-Person-KatieTodd-Habits-Family.htm',
  },
  {
    id: 'elllo-a1-07',
    kind: 'library',
    code: 'A1-07',
    title: 'My Hometown',
    titleFa: 'شهر زادگاه من',
    speaker: 'Meg & Todd',
    accentFa: 'آمریکایی',
    cefr: 'A1',
    durationLabel: '۴ دقیقه',
    grammarFocusFa: 'صفت‌های توصیفی (clean, safe, expensive)',
    summaryFa: 'توصیف دو شهر سانفرانسیسکو و شیکاگو با صفت‌های ساده و کاربردی.',
    listeningGoalFa: 'صفت‌های مثبت و منفی دربارهٔ هر شهر را جدا کنید.',
    prepWords: [
      { word: 'hometown', meaning: 'شهر زادگاه' },
      { word: 'expensive', meaning: 'گران' },
    ],
    officialUrl: 'https://elllo.org/english/grammar/A1-07-Adjectives-Meg-Todd-Cities.htm',
  },
  {
    id: 'elllo-a1-08',
    kind: 'library',
    code: 'A1-08',
    title: 'Days of the week',
    titleFa: 'روزهای هفته و برنامهٔ کاری',
    speaker: 'Meg & Todd',
    accentFa: 'آمریکایی',
    cefr: 'A1',
    durationLabel: '۴ دقیقه',
    grammarFocusFa: 'روزهای هفته · حروف اضافهٔ زمان (on / in / at)',
    summaryFa: 'گفت‌وگو دربارهٔ شلوغ‌ترین روز هفته، خرید و تفریح آخر هفته.',
    listeningGoalFa: 'ببینید کدام روز هفته برای هر گوینده شلوغ‌تر است.',
    prepWords: [
      { word: 'weekday', meaning: 'روز کاری هفته' },
      { word: 'weekend', meaning: 'آخر هفته' },
    ],
    officialUrl: 'https://elllo.org/english/grammar/A1-08-Days-of-Week-Meg-Todd-Busy.htm',
  },
  {
    id: 'elllo-a1-09',
    kind: 'library',
    code: 'A1-09',
    title: 'Guess the Celebrity',
    titleFa: 'حدس بزن کیه!',
    speaker: 'Shantel & Todd',
    accentFa: 'آمریکایی',
    cefr: 'A1',
    durationLabel: '۳ دقیقه',
    grammarFocusFa: 'ضمایر فاعلی (he / she / they)',
    summaryFa: 'یک بازی شنیداری کوتاه برای تمرین ضمایر فاعلی در جمله‌های واقعی.',
    listeningGoalFa: 'سرنخ‌ها را گوش دهید و قبل از جواب، خودتان حدس بزنید.',
    prepWords: [
      { word: 'guess', meaning: 'حدس زدن' },
      { word: 'famous', meaning: 'مشهور' },
    ],
    officialUrl: 'https://elllo.org/english/grammar/A1-09-ShantelTodd-Celebrities-SubjectPronoun.htm',
  },
  {
    id: 'elllo-a1-10',
    kind: 'library',
    code: 'A1-10',
    title: 'Keeping up with Family',
    titleFa: 'در ارتباط بودن با خانواده',
    speaker: 'Shantel & Todd',
    accentFa: 'آمریکایی',
    cefr: 'A1',
    durationLabel: '۳ دقیقه',
    grammarFocusFa: 'ضمایر مفعولی (me / him / her / them)',
    summaryFa: 'گفت‌وگو دربارهٔ تماس و خبر گرفتن از اعضای خانواده در طول هفته.',
    listeningGoalFa: 'کاربرد ضمایر مفعولی بعد از فعل را در جمله بشنوید.',
    prepWords: [
      { word: 'keep up with', meaning: 'در ارتباط ماندن / باخبر ماندن' },
      { word: 'call', meaning: 'تماس گرفتن' },
    ],
    officialUrl: 'https://elllo.org/english/grammar/A1-10-Object-Pronouns-Shantel-Todd-Family.htm',
  },
];

// ---------- Lookup helpers ----------

export const isVoaBeginnerEpisodeId = (id: string) => id.startsWith('voa-');

export const getVoaBeginnerEpisode = (id: string): VoaBeginnerEpisode | undefined =>
  VOA_BEGINNER_EPISODES.find((episode) => episode.id === id);

export function adjacentVoaBeginnerEpisode(id: string, direction: 1 | -1): VoaBeginnerEpisode | undefined {
  const idx = VOA_BEGINNER_EPISODES.findIndex((episode) => episode.id === id);
  if (idx < 0) return undefined;
  return VOA_BEGINNER_EPISODES[idx + direction];
}

// ---------- Local listened tracking for external ELLLO links ----------

export const ELLLO_PROGRESS_KEY = 'english_podcast_elllo_beginner_v1';

async function readEllloRaw(): Promise<string | null> {
  try {
    if (Platform.OS === 'web') {
      return typeof window === 'undefined' ? null : window.localStorage.getItem(ELLLO_PROGRESS_KEY);
    }
    return await AsyncStorage.getItem(ELLLO_PROGRESS_KEY);
  } catch {
    return null;
  }
}

async function writeEllloRaw(raw: string): Promise<void> {
  try {
    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined') window.localStorage.setItem(ELLLO_PROGRESS_KEY, raw);
      return;
    }
    await AsyncStorage.setItem(ELLLO_PROGRESS_KEY, raw);
  } catch {
    // Best-effort local persistence.
  }
}

export async function loadEllloCompleted(): Promise<Set<string>> {
  const raw = await readEllloRaw();
  if (!raw) return new Set();
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((item): item is string => typeof item === 'string'));
  } catch {
    return new Set();
  }
}

export async function toggleEllloCompleted(id: string): Promise<Set<string>> {
  const current = await loadEllloCompleted();
  if (current.has(id)) current.delete(id);
  else current.add(id);
  await writeEllloRaw(JSON.stringify(Array.from(current)));
  return current;
}

// ---------- Safe Public-Domain VOA RSS reader ----------

const MAX_RSS_BYTES = 2 * 1024 * 1024;
const ALLOWED_VOA_RSS_PREFIX = 'https://learningenglish.voanews.com/podcast/';
const ALLOWED_VOA_AUDIO_PREFIX = 'https://voa-audio.voanews.eu/';
const ALLOWED_VOA_PAGE_PREFIX = 'https://learningenglish.voanews.com/';

function decodeXmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .trim();
}

function readTag(block: string, tag: string): string {
  const match = block.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return match ? decodeXmlEntities(match[1]) : '';
}

/**
 * Parses a VOA Learning English RSS XML body safely:
 * - Rejects bodies over 2 MB or containing XML <!ENTITY declarations.
 * - Keeps only HTTPS links belonging to VOA's official domains.
 */
export function parseVoaRssXml(xml: string, limit = 10): VoaLiveFeedItem[] {
  if (!xml || xml.length > MAX_RSS_BYTES || /<!ENTITY\b/i.test(xml)) return [];
  const items: VoaLiveFeedItem[] = [];
  const regex = /<item\b[^>]*>([\s\S]*?)<\/item>/gi;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(xml)) !== null && items.length < limit) {
    const block = match[1];
    const title = readTag(block, 'title');
    const link = readTag(block, 'link');
    const pubDate = readTag(block, 'pubDate');
    const duration = readTag(block, 'itunes:duration') || undefined;
    const enclosureMatch = block.match(/<enclosure\b[^>]*\burl=["']([^"']+)["'][^>]*>/i);
    const rawAudio = enclosureMatch ? decodeXmlEntities(enclosureMatch[1]) : '';
    const audioUrl = rawAudio.startsWith(ALLOWED_VOA_AUDIO_PREFIX) ? rawAudio : undefined;
    if (!title || !link.startsWith(ALLOWED_VOA_PAGE_PREFIX)) continue;
    items.push({
      id: `${link}#${items.length}`,
      title,
      link,
      pubDate,
      duration,
      audioUrl,
    });
  }
  return items;
}

export async function fetchVoaLiveFeed(rssUrl: string, limit = 8): Promise<VoaLiveFeedItem[]> {
  if (!rssUrl.startsWith(ALLOWED_VOA_RSS_PREFIX)) {
    throw new Error('آدرس فید مجاز نیست.');
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch(rssUrl, { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const xml = await response.text();
    const parsed = parseVoaRssXml(xml, limit);
    if (!parsed.length) throw new Error('empty');
    return parsed;
  } finally {
    clearTimeout(timer);
  }
}
