import type { IraqiLesson } from './content';

/**
 * Iraqi (Baghdadi) A2 — Part 2 (Lessons 08 to 14)
 * Education & enrollment -> shopping & services -> weather & holidays ->
 * leisure & sports -> technology & messages -> grammar consolidation -> A2 capstone.
 */
export const IRAQI_A2_PART2: IraqiLesson[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // درس ۸ (A2): تحصیل، ثبت‌نام در دوره و مهارت‌ها
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'iq-a2-08-education-courses-enrollment',
    levelId: 2,
    order: 8,
    section: 'everyday',
    unitId: 'iq-a2-u3',
    unitTitle: 'بخش ۳: کار و خدمات',
    unitTitleAr: 'الشغل والخدمات',
    title: 'تحصیل، ثبت‌نام در دوره و مهارت‌ها',
    subtitle: 'التسجيل بالدورة، الشهادات و الأوقات',
    situation: 'بحث ثبت‌نام در یک دورهٔ مهارت در کربلا/نجف: مدرس، ساعت، گواهی و هزینه.',
    teachingFa:
      'هدف: دربارهٔ دوره‌ها بپرسید و ثبت‌نام کنید: «شنو تگدرون تدرسون هالدورة؟»، ساعت و گواهی («الشهادة من هنا؟»).\n' +
      'نکته‌های بغدادی: «دورة» = دوره؛ «الشهادة» = گواهی؛ «المحاضرات» = جلسات کلاس؛ «تختبر» = امتحان می‌دهی؛ «رسوم» = شهریه.',
    durationMinutes: 9,
    sentences: [
      {
        id: 'iq-a2-08-s1',
        ar: 'أريد أتعلم شي جديد',
        fa: 'می‌خواهم چیز جدیدی یاد بگیرم',
        pronunciation: 'a-RID at-ʿa-LLAM SHI ja-DĪD',
        pattern: 'أريد + فعل + مفعول',
        vocabulary: [
          { word: 'جديد', meaning: 'جدید', root: 'ج د د', core: true },
        ],
      },
      {
        id: 'iq-a2-08-s2',
        ar: 'شنو الدورات عندهم؟',
        fa: 'چه دوره‌هایی دارند؟',
        pronunciation: 'SHI-nu d-dō-RĀT ʿind-hum?',
        pattern: 'شنو + جمع + عندهم',
        vocabulary: [
          { word: 'الدورات', meaning: 'دوره‌ها', root: 'د و ر', core: true },
        ],
      },
      {
        id: 'iq-a2-08-s3',
        ar: 'الشهادة من هنا؟',
        fa: 'گواهی از اینجا صادر می‌شود؟',
        pronunciation: 'ish-sha-HĀ-da min hi-NĀ?',
        pattern: 'سؤال عن جهة الإصدار',
        vocabulary: [
          { word: 'الشهادة', meaning: 'گواهی', root: 'ش هـ د', core: true },
        ],
      },
      {
        id: 'iq-a2-08-s4',
        ar: 'عندنا دورة ست أسابيع',
        fa: 'دورهٔ ۶ هفته‌ای داریم',
        pronunciation: 'ʿIN-dna DAW-ra sit a-sā-BĪʿ',
        pattern: 'دورة + رقم + أسابيع',
        vocabulary: [
          { word: 'أسابيع', meaning: 'هفته‌ها', root: 'س ب ع', core: true },
        ],
      },
      {
        id: 'iq-a2-08-s5',
        ar: 'رسوم الدورة بيش؟',
        fa: 'شهریهٔ دوره چقدر است؟',
        pronunciation: 'ru-SŌM id-DAW-ra BĒSH?',
        pattern: 'رسوم + اسم + سؤال سعر',
        vocabulary: [
          { word: 'رسوم', meaning: 'شهریه/رسوم', root: 'ر س م', core: true },
        ],
      },
      {
        id: 'iq-a2-08-s6',
        ar: 'المحاضرات أيام السبت والاثنين',
        fa: 'جلسات شنبه و دوشنبه است',
        pronunciation: 'il-mu-ḥā-ḍa-RĀT ay-YĀM is-SA-bit wil-ith-NĒN',
        pattern: 'أيام + اسم يوم + و + اسم يوم',
        vocabulary: [
          { word: 'المحاضرات', meaning: 'جلسات کلاس / درس‌ها', root: 'ح ض ر', core: true },
        ],
      },
      {
        id: 'iq-a2-08-s7',
        ar: 'تختبرون قبل ما تسجلون؟',
        fa: 'قبل از ثبت‌نام امتحان می‌گیرید؟',
        pronunciation: 'tikh-tab-RŪN GA-bul mā tsaj-ji-LŪN?',
        pattern: 'تختبرون + قبل + ظرف زمان',
        vocabulary: [
          { word: 'تختبرون', meaning: 'امتحان می‌گیرید', root: 'خ ب ر', core: true },
        ],
      },
      {
        id: 'iq-a2-08-s8',
        ar: 'تمام، أسجل هسة',
        fa: 'باشه، الان ثبت‌نام می‌کنم',
        pronunciation: 'ta-MĀM, a-SAJ-jil HES-sa',
        pattern: 'تمام + مضارع',
        vocabulary: [
          { word: 'أسجل', meaning: 'ثبت‌نام می‌کنم', root: 'س ج ل', core: true },
        ],
      },
    ],
    dialogue: [
      { speaker: 'learner', ar: 'أريد أتعلم شي جديد. عندكم دورات؟', fa: 'چیز جدیدی می‌خواهم یاد بگیرم؛ دوره دارید؟', pronunciation: 'rĪD at-ʿAL-lam SHI ja-DĪD. ʿIN-dkum daw-RĀT?' },
      { speaker: 'partner', name: 'موظف المركز', ar: 'إي، عندنا دورة ست أسابيع.', fa: 'بله، دورهٔ ۶ هفته‌ای داریم.', pronunciation: 'Ē, ʿIN-dna DAW-ra sit a-sā-BĪʿ' },
      { speaker: 'learner', ar: 'الشهادة من هنا؟', fa: 'گواهی از اینجا صادر می‌شود؟', pronunciation: 'ish-sha-HĀ-da min hi-NĀ?' },
      { speaker: 'partner', name: 'موظف المركز', ar: 'إي، ويوم السبت عندنا محاضرة افتتاحية.', fa: 'بله؛ و شنبه جلسهٔ افتتاحیه داریم.', pronunciation: 'Ē, w YŌM is-SABT ʿIN-dna mu-ḥĀ-ḍa-ra if-ti-TĀ-ḥiy-ya' },
      { speaker: 'learner', ar: 'تمام، أسجل هسة.', fa: 'باشه، الان ثبت‌نام می‌کنم.', pronunciation: 'ta-MĀM, AS-jil HES-sa' },
    ],
    checks: [
      { id: 'iq-a2-08-c1', skill: 'reading', prompt: '«رسوم الدورة» یعنی؟', options: ['شهریهٔ دوره', 'گواهی دوره', 'برنامهٔ دوره', 'مکان دوره'], answers: ['شهریهٔ دوره'], explanation: '«رسوم» = شهریه/هزینه‌ها.' },
      { id: 'iq-a2-08-c2', skill: 'listening', audio: 'تختبرون قبل ما تسجلون؟', prompt: '«تختبرون قبل ما تسجلون؟» را بشنوید؛ یعنی چه؟', options: ['امتحان نمی‌گیرید؟', 'قبل از ثبت‌نام امتحان می‌گیرید؟', 'قبل از امتحان ثبت‌نام می‌کنید؟', 'بعد از ثبت‌نام امتحان می‌گیرید؟'], answers: ['قبل از ثبت‌نام امتحان می‌گیرید؟'], explanation: 'ترتیب: امتحان ← ثبت‌نام.' },
      { id: 'iq-a2-08-c3', skill: 'grammar', prompt: '«ثبت‌نام می‌کنم» به عراقی کدام است؟', options: ['أشتغل', 'أروح', 'أسجل', 'أدرس'], answers: ['أسجل'], explanation: '«أسجل» = ثبت‌نام می‌کنم.' },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // درس ۹ (A2): خرید، تعویض کالا و خدمات
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'iq-a2-09-shopping-returns-services',
    levelId: 2,
    order: 9,
    section: 'everyday',
    unitId: 'iq-a2-u3',
    unitTitle: 'بخش ۳: کار و خدمات',
    unitTitleAr: 'الشغل والخدمات',
    title: 'خرید، تعویض کالا و خدمات',
    subtitle: 'استرداد، مقايسة أسعار و تبادل',
    situation: 'بازار کربلا: کالایی خریده‌اید و حالا دربارهٔ تعویض یا بازگشت پول یا مقایسهٔ قیمت می‌پرسید.',
    teachingFa:
      'هدف: سه گفت‌وگوی رایج: استرداد («أريد أرجع هذا»), مقایسه («هذا أغلى لو هذا؟»), و درخواست خدمات («تگدرون تصلحوه؟»).\n' +
      'نکته‌های بغدادی: «استرداد/إرجاع» = برگشت؛ «يصلحون» = تعمیر می‌کنند؛ «ضامن» = گارانتی؛ «إيصال» = رسید.',
    durationMinutes: 9,
    sentences: [
      {
        id: 'iq-a2-09-s1',
        ar: 'أريد أرجع هذا',
        fa: 'می‌خواهم این را برگردانم',
        pronunciation: 'a-RID ar-jeʿ HA-tha',
        pattern: 'أريد + مضارع + مفعول',
        vocabulary: [
          { word: 'أرجع', meaning: 'برمی‌گردانم', root: 'ر ج ع', core: true },
        ],
      },
      {
        id: 'iq-a2-09-s2',
        ar: 'معاي الإيصال',
        fa: 'رسید همراهم است',
        pronunciation: 'ma-ʿĀI l-ī-ṢĀL',
        pattern: 'مع + ضمير + اسم',
        vocabulary: [
          { word: 'الإيصال', meaning: 'رسید', root: 'و ص ل', core: true },
        ],
      },
      {
        id: 'iq-a2-09-s3',
        ar: 'هذا أغلى لو ذاك؟',
        fa: 'این گران‌تر است یا آن؟',
        pronunciation: 'HĀ-tha AGH-la lō THĀK?',
        pattern: 'مقارنة تفضيل',
        vocabulary: [
          { word: 'أغلى', meaning: 'گران‌تر', root: 'غ ل و', core: true },
        ],
      },
      {
        id: 'iq-a2-09-s4',
        ar: 'هاي تحسها غالية هواية',
        fa: 'این را خیلی گران حس می‌کنی',
        pronunciation: 'HĀY t-ḤIS-ha GHĀL-ya hi-WĀ-ya',
        pattern: 'تحس + ضمير + صفة',
        vocabulary: [
          { word: 'تحسها', meaning: 'حسش می‌کنی', root: 'ح س س', core: true },
        ],
      },
      {
        id: 'iq-a2-09-s5',
        ar: 'عندكم ضمان لهذا؟',
        fa: 'برای این گارانتی دارید؟',
        pronunciation: 'ʿind-kum ḍa-MĀN li-HA-tha?',
        pattern: 'عند + ضمير + اسم',
        vocabulary: [
          { word: 'ضمان', meaning: 'گارانتی', root: 'ض م ن', core: true },
        ],
      },
      {
        id: 'iq-a2-09-s6',
        ar: 'تگدرون تصلحوه باچر؟',
        fa: 'می‌توانید فردا تعمیرش کنید؟',
        pronunciation: 'ti-gad-RŪN t-ṣal-li-ḤŪ BĀ-chir?',
        pattern: 'تگدرون + مضارع',
        vocabulary: [
          { word: 'تصلحوه', meaning: 'تعمیرش کنید', root: 'ص ل ح', core: true },
        ],
      },
      {
        id: 'iq-a2-09-s7',
        ar: 'إذا ما يصلح، نرجع إليكم',
        fa: 'اگر درست نشد، پیش شما برمی‌گردیم',
        pronunciation: 'i-tha mā yi-ṢLAḤ, na-RJEʿ i-lei-kum',
        pattern: 'إذا + نفي + نتيجة',
        vocabulary: [
          { word: 'إذا ما', meaning: 'اگر… نشد', root: 'ء ذ ا', core: true },
        ],
      },
      {
        id: 'iq-a2-09-s8',
        ar: 'نحسبها بعد المراجعة',
        fa: 'بعد از بررسی حساب می‌کنیم',
        pronunciation: 'naḥ-sab-ha baʿ-d il-mu-RĀ-ja-ʿa',
        pattern: 'مضارع جمع + ظرف',
        vocabulary: [
          { word: 'المراجعة', meaning: 'بررسی/بازبینی', root: 'ر ج ع', core: true },
        ],
      },
    ],
    dialogue: [
      { speaker: 'learner', ar: 'أريد أرجع هذا، فيه خلل.', fa: 'می‌خواهم این را برگردانم؛ ایراد دارد.', pronunciation: 'a-RĪD a-RAJ-jiʿ HĀ-tha, bī KHA-lal' },
      { speaker: 'partner', name: 'صاحب المحل', ar: 'تفضل، ومعك الإيصال؟', fa: 'بفرمایید؛ رسید همراهتان است؟', pronunciation: 't-FAḌ-ḍal, w MA-ʿak il-ī-ṢĀL?' },
      { speaker: 'learner', ar: 'إي، وياي الإيصال.', fa: 'بله، رسید همراهم است.', pronunciation: 'Ē, wi-YĀY il-ī-ṢĀL' },
      { speaker: 'partner', name: 'صاحب المحل', ar: 'نحسبها بعد المراجعة.', fa: 'بعد از بررسی حساب می‌کنیم.', pronunciation: 'ni-ḤSI-bha baʿd il-mu-RĀ-ja-ʿa' },
    ],
    checks: [
      { id: 'iq-a2-09-c1', skill: 'reading', prompt: '«الإيصال» یعنی؟', options: ['فاکتور خرید', 'کارت ملی', 'بیمه', 'رسید'], answers: ['رسید'], explanation: '«الإيصال» = رسید/رسیدنامه.' },
      { id: 'iq-a2-09-c2', skill: 'listening', audio: 'عندكم ضمان لهذا؟', prompt: '«عندكم ضمان لهذا؟» را بشنوید؛ یعنی چه؟', options: ['برای این گارانتی دارید؟', 'این مال کیست؟', 'این چقدر است؟', 'این کار می‌کند؟'], answers: ['برای این گارانتی دارید؟'], explanation: '«ضمان» = گارانتی.' },
      { id: 'iq-a2-09-c3', skill: 'grammar', prompt: 'برای «تعمیرش کنید» کدام درست است؟', options: ['تأكلوه', 'تصلحوه', 'تقرأُوه', 'تشتغلوه'], answers: ['تصلحوه'], explanation: 'فعل «صلّح» = تعمیر کرد.' },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // درس ۱۰ (A2): آب‌وهوا، طبیعت و برنامه‌ریزی تعطیلات
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'iq-a2-10-weather-nature-holidays',
    levelId: 2,
    order: 10,
    section: 'everyday',
    unitId: 'iq-a2-u3',
    unitTitle: 'بخش ۳: کار و خدمات',
    unitTitleAr: 'الشغل والخدمات',
    title: 'آب‌وهوا، طبیعت و تعطیلات',
    subtitle: 'صيف ببغداد، عيد الأضحى و أجمل الجو',
    situation: 'صحبت با مهمان بغدادی دربارهٔ آب‌وهوای عراق، مسافرت‌های تابستانی و مناسبت‌های محرم/اربعین.',
    teachingFa:
      'هدف: دربارهٔ آب‌وهوا حرف بزنید و تعطیلات را برنامه‌ریزی کنید: «صيف بغداد خمسين درجة»، مناسبت‌هایی مثل «اربعین» و «محرم».\n' +
      'نکته‌های بغدادی: «الجو حار» هوا گرم است؛ «الجو معتدل» = هوا ملایم؛ «موسم» = فصل؛ «راح نصيف بحيل» = تابستان را خوب سر می‌کنیم؟',
    durationMinutes: 9,
    sentences: [
      {
        id: 'iq-a2-10-s1',
        ar: 'صيف ببغداد خمسين درجة',
        fa: 'تابستان بغداد پنجاه درجه است',
        pronunciation: 'ṢEIF bi-BAGH-dād KHAM-sin DA-ra-ja',
        pattern: 'اسم فصل + مكان + عدد + درجة',
        vocabulary: [
          { word: 'صيف', meaning: 'تابستان', root: 'ص ي ف', core: true },
          { word: 'درجة', meaning: 'درجه', root: 'د ر ج', core: true },
        ],
      },
      {
        id: 'iq-a2-10-s2',
        ar: 'الجو معتدل بهاي المنطقة',
        fa: 'هوا در این منطقه معتدل است',
        pronunciation: 'il-JŌ muʿ-TA-dil b-HĀY il-min-ṬA-qa',
        pattern: 'الجو + صفة + مكان',
        vocabulary: [
          { word: 'معتدل', meaning: 'معتدل', root: 'ع د ل', core: true },
        ],
      },
      {
        id: 'iq-a2-10-s3',
        ar: 'راح نسافر للبصرة بآب',
        fa: 'در ماه آب (آگوست/مرداد) به بصره سفر می‌کنیم',
        pronunciation: 'RĀḤ n-SĀ-fir lil-BAṢ-ra b-ĀB',
        pattern: 'راح + مضارع جمع + مكان + زمان',
        vocabulary: [
          { word: 'للبصرة', meaning: 'به بصره', root: 'ب ص ر', core: true },
          { word: 'آب', meaning: 'ماه آگوست (تقویم رایج عراق)', root: 'ء ب ب', core: true },
        ],
      },
      {
        id: 'iq-a2-10-s4',
        ar: 'عيد الأضحى زين هاي السنة',
        fa: 'عید قربان امسال خوبه',
        pronunciation: 'ʿĪD il-AḌ-ḥa ZĒN HĀY is-SA-na',
        pattern: 'مناسبة + ظرف',
        vocabulary: [
          { word: 'عيد الأضحى', meaning: 'عید قربان', root: 'ء ض ح', core: true },
        ],
      },
      {
        id: 'iq-a2-10-s5',
        ar: 'دجلة حلو بالشتاء',
        fa: 'دجله در زمستان دیدنی است',
        pronunciation: 'DIJ-la ḤIL-wi bish-SHI-ta',
        pattern: 'مكان + صفة + زمان',
        vocabulary: [
          { word: 'الشتاء', meaning: 'زمستان', root: 'ش ت و', core: true },
        ],
      },
      {
        id: 'iq-a2-10-s6',
        ar: 'تگدر تجي بالأربعين؟',
        fa: 'می‌توانی در اربعین بیایی؟',
        pronunciation: 'TIG-dar TI-ji bil-ar-ba-ʿĪN?',
        pattern: 'تگدر + فعل (سؤال بالنبرة)',
        vocabulary: [
          { word: 'الأربعين', meaning: 'اربعین (چهلمین روز پس از عاشورا)', root: 'ر ب ع', core: true },
        ],
      },
      {
        id: 'iq-a2-10-s7',
        ar: 'الجو بارد الشتاء ودافئ الربيع',
        fa: 'هوا در زمستان سرد و در بهار معتدل است',
        pronunciation: 'il-JAWW BĀ-rid ish-SHI-ta wi DĀ-feh ir-RAB-yeʿ',
        pattern: 'مقارنة فصلية',
        vocabulary: [
          { word: 'الربيع', meaning: 'بهار', root: 'ر ب ع', core: true },
          { word: 'دافئ', meaning: 'معتدل/گرم', root: 'د ف ء', core: true },
        ],
      },
      {
        id: 'iq-a2-10-s8',
        ar: 'باچر راح يكون أحسن',
        fa: 'فردا بهتر خواهد بود',
        pronunciation: 'BĀ-chir RĀḤ y-KŪN AḤ-san',
        pattern: 'راح + يكون + أفعل تفضيل',
        vocabulary: [
          { word: 'أحسن', meaning: 'بهتر', root: 'ح س ن', core: true },
        ],
      },
    ],
    dialogue: [
      { speaker: 'partner', name: 'الجار البغدادي', ar: 'الجو حار هواية بهاي الأيام.', fa: 'این روزها هوا خیلی گرم است.', pronunciation: 'il-JŌ ḤĀR hi-WĀ-ya b-HĀY il-ay-YĀM' },
      { speaker: 'learner', ar: 'إي، صيف ببغداد خمسين درجة.', fa: 'بله؛ تابستان بغداد پنجاه درجه است.', pronunciation: 'Ē, ṢĒF b-BAGH-dād kham-SĪN DAR-ja' },
      { speaker: 'partner', name: 'الجار البغدادي', ar: 'وتروح للبصرة بآب؟', fa: 'و در ماه آب (آگوست) به بصره می‌روی؟', pronunciation: 'w t-RŪḤ lil-BAṢ-ra b-ĀB?' },
      { speaker: 'learner', ar: 'إي، راح نسافر للبصرة إن شاء الله.', fa: 'بله؛ ان‌شاءالله به بصره سفر می‌کنیم.', pronunciation: 'Ē, RĀḤ n-SĀ-fir lil-BAṢ-ra in SHĀ allāh' },
    ],
    checks: [
      { id: 'iq-a2-10-c1', skill: 'reading', prompt: '«صيف» یعنی؟', options: ['بهار', 'پاییز', 'تابستان', 'زمستان'], answers: ['تابستان'], explanation: '«صيف» = تابستان.' },
      { id: 'iq-a2-10-c2', skill: 'listening', audio: 'الجو معتدل بهاي المنطقة', prompt: '«الجو معتدل بهاي المنطقة» را بشنوید؛ یعنی چه؟', options: ['هوا در این منطقه گرم است', 'هوا در این منطقه سرد است', 'هوا در این منطقه بارانی است', 'هوا در این منطقه معتدل است'], answers: ['هوا در این منطقه معتدل است'], explanation: '«معتدل» = معتدل.' },
      { id: 'iq-a2-10-c3', skill: 'writing', prompt: '«بهار» به عراقی کدام است؟', options: ['الربيع', 'الشتاء', 'الصيف', 'الخريف'], answers: ['الربيع'], explanation: '«الربيع» = بهار.' },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // درس ۱۱ (A2): سرگرمی، ورزش، روابط اجتماعی و پیشنهادها
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'iq-a2-11-leisure-sports-social-events',
    levelId: 2,
    order: 11,
    section: 'everyday',
    unitId: 'iq-a2-u4',
    unitTitle: 'بخش ۴: زندگی اجتماعی و تثبیت',
    unitTitleAr: 'الحياة الاجتماعية وتثبيت A2',
    title: 'سرگرمی، ورزش و روابط اجتماعی',
    subtitle: 'كورة، حفلات الأعراس و هوايات',
    situation: 'با دوستان عراقی دربارهٔ ورزش (فوتبال، بسکتبال)، جشن‌های عروسی و سرگرمی‌های محلی حرف می‌زنید.',
    teachingFa:
      'هدف: پیشنهاد بدهید و در مورد علاقه‌ها حرف بزنید: «تحب تلعب كورة؟». «هوايتي…». شرکت در «الأعراس» (جشن‌های عروسی) در عراق سنت بزرگی است.\n' +
      'نکته‌های بغدادی: «الكورة» همهٔ انواع توپ؛ «الترفيه» = تفریح؛ «حفل/حفلة» = جشن؛ «تشريف» = تشریف‌فرمایی.',
    durationMinutes: 9,
    sentences: [
      {
        id: 'iq-a2-11-s1',
        ar: 'تحب تلعب كورة؟',
        fa: 'دوست داری فوتبال بازی کنی؟',
        pronunciation: 'ti-ḤIB TIL-ʿab KOO-ra?',
        pattern: 'تحب + فعل + كورة',
        vocabulary: [
          { word: 'كورة', meaning: 'فوتبال/توپ', root: 'ك و ر', core: true },
        ],
      },
      {
        id: 'iq-a2-11-s2',
        ar: 'هوايتي الموسيقى',
        fa: 'سرگرمی‌ام موسیقی است',
        pronunciation: 'hi-WĀ-ya-ti l-moo-SEE-qa',
        pattern: 'هوايتي + اسم',
        vocabulary: [
          { word: 'هوايتي', meaning: 'سرگرمی من', root: 'هـ و ي', core: true },
        ],
      },
      {
        id: 'iq-a2-11-s3',
        ar: 'العراق مشهور بكرة القدم',
        fa: 'عراق به فوتبال مشهور است',
        pronunciation: 'il-ʿI-rāq mash-HOOR bi-ku-rat il-qa-DAM',
        pattern: 'مكان + مشهور + بـ + سبب',
        vocabulary: [
          { word: 'كرة القدم', meaning: 'فوتبال', root: 'ك ر ي', core: true },
        ],
      },
      {
        id: 'iq-a2-11-s4',
        ar: 'عندنا حفلة اليوم ببيت عمّي',
        fa: 'امروز خانهٔ عمویم جشن داریم',
        pronunciation: 'ʿind-na ḤAF-la il-yōm bi-BEIT ʿAM-mi',
        pattern: 'عندنا + حفلة + مكان',
        vocabulary: [
          { word: 'حفلة', meaning: 'جشن', root: 'ح ف ل', core: true },
        ],
      },
      {
        id: 'iq-a2-11-s5',
        ar: 'تيجي وياي؟',
        fa: 'با من می‌آیی؟',
        pronunciation: 'ti-JI wa-YĀI?',
        pattern: 'تيجي + وياي',
        vocabulary: [
          { word: 'تيجي', meaning: 'می‌آیی', root: 'ج ي ء', core: true },
        ],
      },
      {
        id: 'iq-a2-11-s6',
        ar: 'أغاني عراقية تقليدية',
        fa: 'آهنگ‌های سنتی عراقی',
        pronunciation: 'a-GHĀ-ni ʿi-rā-QIY-ya taq-lī-DIY-ya',
        pattern: 'وصف + جنسية + وصف نسبي',
        vocabulary: [
          { word: 'أغاني', meaning: 'آهنگ‌ها', root: 'غ ن ي', core: true },
          { word: 'تقليدية', meaning: 'سنتی', root: 'ق ل د', core: true },
        ],
      },
      {
        id: 'iq-a2-11-s7',
        ar: 'باچر عرس عند خالتي',
        fa: 'فردا عروسی خاله‌ام است',
        pronunciation: 'BĀ-chir ʿU-rus ʿind KHĀL-ti',
        pattern: 'ظرف + مناسبة + مكان',
        vocabulary: [
          { word: 'عرس', meaning: 'عروسی', root: 'ع ر س', core: true },
        ],
      },
      {
        id: 'iq-a2-11-s8',
        ar: 'الجو زين، نگدر نطلع اليوم',
        fa: 'هوا خوب است؛ می‌توانیم امروز بریم بیرون',
        pronunciation: 'il-JAWW ZĒN, NIG-dar NIṬ-laʿ il-YŌM',
        pattern: 'الجو + صفة ثم يتبعها فعل',
        vocabulary: [
          { word: 'نگدر', meaning: 'می‌توانیم', root: 'ق د ر', core: true },
        ],
      },
    ],
    dialogue: [
      { speaker: 'partner', name: 'الأستاذ فهد', ar: 'تحب تلعب كورة اليوم؟', fa: 'دوست داری امروز فوتبال بازی کنی؟', pronunciation: 'TḤIB TIL-ʿab KŪ-ra il-YŌM?' },
      { speaker: 'learner', ar: 'إي، الجو زين.', fa: 'بله؛ هوا خوبه.', pronunciation: 'Ē, il-JŌ ZĒN' },
      { speaker: 'partner', name: 'الأستاذ فهد', ar: 'وعندنا حفلة باچر هم.', fa: 'و فردا هم جشن داریم.', pronunciation: 'w ʿIN-dna ḤAF-la BĀ-chir HAM' },
      { speaker: 'learner', ar: 'تيجي وياي؟', fa: 'با من می‌آیی؟', pronunciation: 'ti-JI wa-YĀI?' },
    ],
    checks: [
      { id: 'iq-a2-11-c1', skill: 'listening', audio: 'تحب تلعب كورة؟', prompt: '«تحب تلعب كورة؟» را بشنوید؛ یعنی چه؟', options: ['فوتبال بازی نمی‌کنی؟', 'دوست داری فوتبال بازی کنی؟', 'فوتبال دوست داری؟', 'فوتبال بازی کردی؟'], answers: ['دوست داری فوتبال بازی کنی؟'], explanation: 'الگوی پیشنهاد با «تحب + فعل».' },
      { id: 'iq-a2-11-c2', skill: 'reading', prompt: '«عرس» یعنی؟', options: ['تولد', 'مسافرت', 'عروسی', 'جشن'], answers: ['عروسی'], explanation: '«عرس» = عروسی.' },
      { id: 'iq-a2-11-c3', skill: 'grammar', prompt: '«سرگرمی‌ام» به عراقی کدام است؟', options: ['شغلي', 'فصلتي', 'رأيي', 'هوايتي'], answers: ['هوايتي'], explanation: '«هوايتي» = سرگرمی من.' },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // درس ۱۲ (A2): فناوری، ارتباطات و پیام/ایمیل
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'iq-a2-12-technology-communication-messages',
    levelId: 2,
    order: 12,
    section: 'everyday',
    unitId: 'iq-a2-u4',
    unitTitle: 'بخش ۴: زندگی اجتماعی و تثبیت',
    unitTitleAr: 'الحياة الاجتماعية وتثبيت A2',
    title: 'فناوری و ارتباطات؛ پیام و ایمیل',
    subtitle: 'وايفاي، واتساب وإيميل',
    situation: 'در یک کافه یا فرودگاه عراق: دربارهٔ اینترنت، واتساپ و ایمیل حرف می‌زنید و پیام می‌فرستید.',
    teachingFa:
      'هدف: دربارهٔ اینترنت و ارتباطات روزمره حرف بزنید: «الوايفاي اكو؟» (وای‌فای هست؟)، «دزّيتلك واتساب» (برایت واتساپ فرستادم).\n' +
      'نکته‌های بغدادی: «دزّيتلك» (از فعل «دزّ» = فرستاد) فعل شاخص عراقی برای ارسال پیام است. «النت» = اینترنت؛ «كلمة السر» = رمز (مضاف اول «ال» نمی‌گیرد!)؛ «الواتس» = واتساپ.',
    durationMinutes: 9,
    sentences: [
      {
        id: 'iq-a2-12-s1',
        ar: 'الوايفاي اكو؟',
        fa: 'وای‌فای هست؟',
        pronunciation: 'il-way-FI a-KO?',
        pattern: 'اكو + وسيلة اتصال',
        vocabulary: [
          { word: 'الوايفاي', meaning: 'وای‌فای', root: 'و ي ف', core: true },
        ],
      },
      {
        id: 'iq-a2-12-s2',
        ar: 'النت بطيء هواية',
        fa: 'اینترنت خیلی کنده',
        pronunciation: 'in-NET ba-ṬĪʾ hi-WĀ-ya',
        pattern: 'ال + اسم + صفة',
        vocabulary: [
          { word: 'النت', meaning: 'اینترنت', root: 'ن ت', core: true },
          { word: 'بطيء', meaning: 'کند', root: 'ب ط ء', core: true },
        ],
      },
      {
        id: 'iq-a2-12-s3',
        ar: 'دزّيتلك واتساب للتوصيل',
        fa: 'برای ارسال (پیک) برایت واتساپ فرستادم',
        pronunciation: 'daz-ZĒT-lak WĀT-sāb lit-taw-ṢĪL',
        pattern: 'ماضي (دزّيتلك) + اسم وسيلة',
        vocabulary: [
          { word: 'دزّيتلك', meaning: 'برایت فرستادم (بغدادی)', root: 'د ز ز', core: true },
          { word: 'واتساب', meaning: 'واتساپ', root: 'و ت س', core: true },
        ],
      },
      {
        id: 'iq-a2-12-s4',
        ar: 'رديت على إيميلي؟',
        fa: 'جواب ایمیل من را دادی؟',
        pronunciation: 'rad-DEIT ‘a-la ī-MEL-ay?',
        pattern: 'ماضي + على + ضمير',
        vocabulary: [
          { word: 'رديت', meaning: 'جواب دادی/پاسخ دادم', root: 'ر د د', core: true },
        ],
      },
      {
        id: 'iq-a2-12-s5',
        ar: 'التلفون ما يشتغل',
        fa: 'تلفن کار نمی‌کند',
        pronunciation: 'it-tal-fo-N mā yish-TA-ghil',
        pattern: 'اسم + نفي + مضارع',
        vocabulary: [
          { word: 'التلفون', meaning: 'تلفن', root: 'ت ل ف', core: true },
        ],
      },
      {
        id: 'iq-a2-12-s6',
        ar: 'نشرت الصورة على إنستغرام؟',
        fa: 'عکس را در اینستاگرام پست کردی؟',
        pronunciation: 'ni-SHA-rit iṣ-ṢŪ-ra ʿa-la IN-sta-grām?',
        pattern: 'ماضي + مفعول + مكان',
        vocabulary: [
          { word: 'نشرت', meaning: 'پست کردی / منتشر کردی', root: 'ن ش ر', core: true },
        ],
      },
      {
        id: 'iq-a2-12-s7',
        ar: 'هم تگدر تتصل بيّه بالتلفون',
        fa: 'هم می‌توانی با تلفن با من تماس بگیری',
        pronunciation: 'HAM TIG-dar tit-TA-ṣil BIY-ya bit-ta-li-FŌN',
        pattern: 'هم + تگدر + فعل',
        vocabulary: [
          { word: 'هم', meaning: 'هم/نیز', root: 'هـ م م', core: true },
        ],
      },
      {
        id: 'iq-a2-12-s8',
        ar: 'الواتس أسرع من الإيميل',
        fa: 'واتساپ از ایمیل سریع‌تر است',
        pronunciation: 'il-WĀTS AS-raʿ min il-ī-MĒL',
        pattern: 'مقارنة بين وسيلة وأخرى',
        vocabulary: [
          { word: 'أسرع', meaning: 'سریع‌تر', root: 'س ر ع', core: true },
        ],
      },
    ],
    dialogue: [
      { speaker: 'partner', name: 'الموظف', ar: 'أهلاً بيك، اكو وايفاي مجاني بالمحل.', fa: 'خوش آمدی، در مغازه وای‌فای رایگان هست.', pronunciation: 'AH-lan BĪK, A-ku WĀY-fāy maj-JĀ-ni bil-ma-ḤAL' },
      { speaker: 'learner', ar: 'عاشت إيدك، ممكن كلمة السر بلا زحمة؟', fa: 'دستت درد نکند، بی‌زحمت رمز وای‌فای را می‌دهی؟', pronunciation: 'ʿĀ-shat Ī-dak, MUM-kin KIL-mat is-SIR bi-LĀ ZAḤ-ma?' },
      { speaker: 'partner', name: 'الموظف', ar: 'تدلّل، كلمة السر عندي. وهم تگدر تتصل بيّه.', fa: 'با کمال میل، رمز پیش منه؛ هم می‌توانی بهم زنگ بزنی.', pronunciation: 'tid-DAL-lal, KIL-mat is-SIR ʿIN-di. w HAM TIG-dar tit-TA-ṣil BIY-ya' },
      { speaker: 'learner', ar: 'دزّيتلك واتساب هسة، مشكور.', fa: 'همین الان برایت واتساپ فرستادم، ممنون.', pronunciation: 'daz-ZĒT-lak WĀT-sāb HES-sa, mash-KŪR' },
    ],
    checks: [
      { id: 'iq-a2-12-c1', skill: 'reading', prompt: '«النت بطيء هواية» یعنی؟', options: ['اینترنت خیلی کنده', 'اینترنت عالیه', 'اینترنت رایگانه', 'اینترنت خالیه'], answers: ['اینترنت خیلی کنده'], explanation: '«بطيء» = کند؛ «هواية» = خیلی.' },
      { id: 'iq-a2-12-c2', skill: 'listening', audio: 'دزّيتلك واتساب', prompt: '«دزّيتلك واتساب» را بشنوید؛ یعنی چه؟', options: ['شماره‌ات را بده', 'برایت واتساپ فرستادم', 'واتساپ نصب کن', 'واتساپ حذف کن'], answers: ['برایت واتساپ فرستادم'], explanation: '«دزّيتلك» (از دزّ) = برایت فرستادم.' },
      { id: 'iq-a2-12-c3', skill: 'grammar', prompt: '«تلفن کار نمی‌کند» به عراقی کدام است؟', options: ['التلفون بطيء هواية', 'التلفون زين', 'التلفون ما يشتغل', 'التلفون اكو يشتغل'], answers: ['التلفون ما يشتغل'], explanation: 'نفی مضارع با «ما».' },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // درس ۱۳ (A2): تثبیت دستور A2: نفی زمان‌ها، ربط، جمع‌ها و تطابق
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'iq-a2-13-grammar-consolidation-tenses-connectors',
    levelId: 2,
    order: 13,
    section: 'fluency',
    unitId: 'iq-a2-u4',
    unitTitle: 'بخش ۴: زندگی اجتماعی و تثبیت',
    unitTitleAr: 'الحياة الاجتماعية وتثبيت A2',
    title: 'کارگاه هماهنگی و تغییر برنامه در بغداد',
    subtitle: 'ما، ما عندي، مو، اللي وتطابق المفرد والجمع في موقف حقيقي',
    situation: 'کارگاه موقعیت‌محور با همکاران بغدادی: برنامهٔ رفت‌وآمد گروه را هماهنگ و جابه‌جا می‌کنید، دلیل نبود وقت را می‌آورید و سوءتفاهم را روشن می‌کنید.',
    teachingFa:
      'هدف: در یک موقعیت واقعی هماهنگی، نفی فعل و مالکیت با «ما» (ما أروح، ما عندي وقت)، نفی اسم/صفت با «مو» (مو زين، مو شغلتي)، و موصول «اللي» («اللي يريد يروح») را یک‌جا به کار ببرید.\n' +
      'نکتهٔ مهم بغدادی: نفی «عندي» همیشه «ما عندي» است (نه «مو عندي»!). تطابق صفت و اسم در جمع مکسر: «بنت طويلة / بنات طوال»، «بيت چبير / بيوت چبار» در گفتار روزمرهٔ عراقی پرکاربرد است.',
    durationMinutes: 10,
    sentences: [
      {
        id: 'iq-a2-13-s1',
        ar: 'ما أروح اليوم وما عندي وقت',
        fa: 'امروز نمی‌روم و وقت ندارم',
        pronunciation: 'MĀ a-RŪḤ il-YŌM w MĀ ʿIN-di WA-git',
        pattern: 'ما + مضارع + وما عندي',
        vocabulary: [
          { word: 'ما أروح', meaning: 'نمی‌روم', root: 'ر و ح', core: true },
          { word: 'ما عندي', meaning: 'ندارم (نفی مالکیت)', root: 'ع ن د', core: true },
        ],
      },
      {
        id: 'iq-a2-13-s2',
        ar: 'اللي يريد يروح يروح',
        fa: 'هر کسی می‌خواهد برود، برود',
        pronunciation: 'il-LE yir-EED yi-rooḥ yi-ROOH',
        pattern: 'الموصول اللي + مضارع',
        vocabulary: [
          { word: 'اللي', meaning: 'کسی/چیزی که', root: 'ل ء ي', core: true },
        ],
      },
      {
        id: 'iq-a2-13-s3',
        ar: 'ما فهمت اللي گلت',
        fa: 'نفهمیدم چی گفتی',
        pronunciation: 'MĀ fi-HA-mit il-LI GI-lit',
        pattern: 'ما + ماضي + اللي + ماضي',
        vocabulary: [
          { word: 'گلت', meaning: 'گفتی / گفتم (بغدادی)', root: 'ق و ل', core: true },
        ],
      },
      {
        id: 'iq-a2-13-s4',
        ar: 'بنت طويلة وبنات طوال',
        fa: 'دختر بلند (مفرد) و دخترهای بلند (جمع)',
        pronunciation: 'BINT ṭa-WĪ-la w ba-NĀT ṭ-ṬWĀL',
        pattern: 'تطابق صفة وعدد',
        vocabulary: [
          { word: 'طوال', meaning: 'بلندها', root: 'ط و ل', core: true },
        ],
      },
      {
        id: 'iq-a2-13-s5',
        ar: 'بيت چبير و بيوت چبار',
        fa: 'خانهٔ بزرگ و خانه‌های بزرگ',
        pronunciation: 'BEIT cha-BEER w bu-YŌT CHE-bar',
        pattern: 'تطابق صفة جمع',
        vocabulary: [
          { word: 'بيوت', meaning: 'خانه‌ها', root: 'ب ي ت', core: true },
        ],
      },
      {
        id: 'iq-a2-13-s6',
        ar: 'نفس الشي، چان زين بس مو هسة',
        fa: 'همین‌طور، خوب بود ولی الان نه',
        pronunciation: 'NAFS ish-SHI, CHĀN ZĒN bas MŌ HES-sa',
        pattern: 'تأييد + تباين (بس)',
        vocabulary: [
          { word: 'نفس الشي', meaning: 'همین‌طور / فرقی ندارد', root: 'ن ف س', core: true },
        ],
      },
      {
        id: 'iq-a2-13-s7',
        ar: 'ما عندي سيارة بس عندي دراجة',
        fa: 'ماشین ندارم ولی موتور دارم',
        pronunciation: 'MĀ ʿIN-di say-YĀ-ra bas ʿIN-di dar-RĀ-ja',
        pattern: 'ما عندي + اسم + بس + عندي',
        vocabulary: [
          { word: 'دراجة', meaning: 'موتورسیکلت/دوچرخه', root: 'د ر ج', core: true },
        ],
      },
      {
        id: 'iq-a2-13-s8',
        ar: 'ذيچ مو شغلتي، شغلتي هاي',
        fa: 'آن کار من نیست؛ کار من اینه',
        pronunciation: 'THĪCH mū SHUGH-ul-ti, SHUGH-ul-ti HĀY',
        pattern: 'ذيچ + مو + اسم + شغلتي + هاي',
        vocabulary: [
          { word: 'شغلتي', meaning: 'کار من / وظیفهٔ من', root: 'ش غ ل', core: true },
        ],
      },
    ],
    dialogue: [
      { speaker: 'partner', name: 'عباس (المنسّق)', ar: 'أبو علي، تروح ويانا اليوم للمشروع؟', fa: 'ابوعلی، امروز با ما به پروژه می‌آیی؟', pronunciation: 'a-BU ʿA-li, t-RŪḤ wi-YĀ-na il-YŌM lil-mash-RŪʿ?' },
      { speaker: 'learner', ar: 'العفو، ما فهمت اللي گلت. اليوم ما عندي وقت وما عندي سيارة.', fa: 'ببخشید، نفهمیدم چی گفتی. امروز وقت ندارم و ماشین هم ندارم.', pronunciation: 'il-ʿA-fu, MĀ fi-HA-mit il-LI GI-lit. il-YŌM MĀ ʿIN-di WA-git w MĀ ʿIN-di say-YĀ-ra' },
      { speaker: 'partner', name: 'عباس (المنسّق)', ar: 'مو مشكلة، اللي يريد يروح يروح اليوم، وشغلتك باچر.', fa: 'اشکالی ندارد، هر کی می‌خواهد امروز برود، و کار تو فرداست.', pronunciation: 'MŌ mush-KI-la, il-LI y-RĪD y-RŪḤ y-RŪḤ il-YŌM, w SHUGH-ul-tak BĀ-chir' },
      { speaker: 'learner', ar: 'آه، فهمت هسة. تسلم، أشوفكم باچر إن شاء الله.', fa: 'آه، الان فهمیدم. ممنون، ان‌شاءالله فردا می‌بینمتان.', pronunciation: 'ĀH, fi-HA-mit HES-sa. TIS-lam, a-SHŪF-kum BĀ-chir in SHĀ allāh' },
    ],
    checks: [
      { id: 'iq-a2-13-c1', skill: 'grammar', prompt: 'نفی «دارم» (عندي ← ندارم) در عراقی کدام است؟', options: ['لا عندي', 'بس عندي', 'مو عندي', 'ما عندي'], answers: ['ما عندي'], explanation: 'در عراقی بغدادی نفی مالکیت و فعل با «ما» است: «ما عندي» (ندارم)؛ «مو» برای نفی اسم و صفت می‌آید (مثل «مو زين» و «مو شغلتي»).' },
      { id: 'iq-a2-13-c2', skill: 'reading', prompt: '«اللي يريد يروح يروح» یعنی؟', options: ['هر کی می‌خواد بره، بره', 'هر کی می‌خواد بیاد، بیاد', 'رفتن برای کسی ممنوع است', 'فقط تو می‌توانی بروی'], answers: ['هر کی می‌خواد بره، بره'], explanation: '«اللي» = کسی که.' },
      { id: 'iq-a2-13-c3', skill: 'writing', prompt: '«دخترهای بلند» (جمع) به عراقی کدام است؟', options: ['بنت طوال', 'بنات طوال', 'بنت طويلة', 'بنات طويلة'], answers: ['بنات طوال'], explanation: 'جمع مکسر صفت «طوال».' },
    ],
  },
  // ═══════════════════════════════════════════════════════════════════════════
  // درس ۱۴ (A2): جمع‌بندی جامع مهارت‌های A2 — کپستن
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'iq-a2-14-a2-extended-conversations-capstone',
    levelId: 2,
    order: 14,
    section: 'fluency',
    unitId: 'iq-a2-u4',
    unitTitle: 'بخش ۴: زندگی اجتماعی و تثبیت',
    unitTitleAr: 'الحياة الاجتماعية وتثبيت A2',
    title: 'جمع‌بندی A2',
    subtitle: 'همهٔ آنچه تا اینجا آموخته‌ایم — در یک سفر کامل',
    situation: 'یک سفر کامل به کربلا و نجف: از حرکت تا برگشت — همهٔ مهارت‌های A2 را در یک سناریوی طولانی به کار می‌برید.',
    teachingFa:
      'هدف: یعنی A2 موفق: همهٔ مباحث A2 را در یک گفت‌وگوی چندمرحله‌ای از لحظهٔ تصمیم‌گیری سفر تا بازگشت اجرا کنید.\n' +
      'موفقیت در این درس یعنی آمادگی برای B1.',
    durationMinutes: 10,
    sentences: [
      {
        id: 'iq-a2-14-s1',
        ar: 'قررت أسافر لكربلاء الشهر الجاي',
        fa: 'تصمیم گرفتم ماه آینده به کربلا سفر کنم',
        pronunciation: 'qa-RAR-it a-SA-fir li-kar-bi-LĀ ish-shah-ir il-JĀ-yi',
        pattern: 'قررت + مضارع + مقصد',
        vocabulary: [
          { word: 'قررت', meaning: 'تصمیم گرفتم', root: 'ق ر ر', core: true },
          { word: 'الشهر الجاي', meaning: 'ماه آینده', root: 'ش هـ ر', core: true },
        ],
      },
      {
        id: 'iq-a2-14-s2',
        ar: 'حجزت غرفة لشخصين بالمبيت والفطور مشمول',
        fa: 'اتاق دونفره رزرو کردم با اسکان و صبحانهٔ شامل',
        pronunciation: 'ḥa-JAZ-it GHUR-fa li-shakh-ṢEÍN bil-ma-BEIT wil-fu-ṬŌR mash-MŌL',
        pattern: 'ماضي + مفعول + صفة',
        vocabulary: [
          { word: 'حجزت', meaning: 'رزرو کردم', root: 'ح ج ز', core: true },
        ],
      },
      {
        id: 'iq-a2-14-s3',
        ar: 'رايحين على شلمچه باچر الصبح',
        fa: 'فردا صبح به شلمچه می‌رویم',
        pronunciation: 'RĀY-ḥīn ʿa-la shal-ma-CHA BĀ-chir iṣ-ṢU-buḥ',
        pattern: 'رايحين + مكان + زمان',
        vocabulary: [
          { word: 'رايحين', meaning: '(جمع) می‌رویم / در راه رفتن', root: 'ر و ح', core: true },
        ],
      },
      {
        id: 'iq-a2-14-s4',
        ar: 'الطريق طويل بس حلو',
        fa: 'راه طولانی ولی دیدنی است',
        pronunciation: 'iṭ-ṬA-reeq ṭa-WEEL bas ḤIL-wi',
        pattern: 'اسم + صفة + بس + صفة',
        vocabulary: [
          { word: 'طويل', meaning: 'طولانی', root: 'ط و ل', core: true },
        ],
      },
      {
        id: 'iq-a2-14-s5',
        ar: 'وصلنا كربلاء الساعة خمسة المغرب',
        fa: 'ساعت پنج مغرب به کربلا رسیدیم',
        pronunciation: 'wa-ṣIL-na kar-bi-LĀ is-SĀ-ʿa KHAM-sa l-magh-RIB',
        pattern: 'ماضي + مكان + زمان',
        vocabulary: [
          { word: 'وصلنا', meaning: 'رسیدیم', root: 'و ص ل', core: true },
        ],
      },
      {
        id: 'iq-a2-14-s6',
        ar: 'رحت للحرم بعدين أكلت برياني',
        fa: 'رفتم حرم و بعدش بریانی خوردم',
        pronunciation: 'RI-ḥit lil-ḤA-ram baʿ-DĒN a-KA-lit bir-YĀ-ni',
        pattern: 'ماضي + بعدين + ماضي',
        vocabulary: [
          { word: 'بعدين', meaning: 'بعدش', root: 'ب ع د', core: true },
        ],
      },
      {
        id: 'iq-a2-14-s7',
        ar: 'هاي أحلى رحلة إلي بهاي السنة',
        fa: 'این بهترین سفر من امسال بود',
        pronunciation: 'HĀY AḤ-la RIḤ-la I-li b-HĀY is-SA-na',
        pattern: 'هذا + أفعل تفضيل + إضافة',
        vocabulary: [
          { word: 'أحلى', meaning: 'بهترین/دیدنی‌ترین', root: 'ح ل و', core: true },
          { word: 'رحلة', meaning: 'سفر', root: 'ر ح ل', core: true },
        ],
      },
      {
        id: 'iq-a2-14-s8',
        ar: 'أكيد راح أرجع السنة الجاية',
        fa: 'حتماً سال آینده برمی‌گردم',
        pronunciation: 'a-KEED RAḤ ar-jaʿ is-sa-NA il-JĀ-ya',
        pattern: 'تأكيد + راح + مضارع + زمان',
        vocabulary: [
          { word: 'السنة الجاية', meaning: 'سال آینده', root: 'س ن و', core: true },
        ],
      },
    ],
    dialogue: [
      { speaker: 'partner', name: 'الجار في الغرفة', ar: 'قررت تسافر لو لا؟', fa: 'تصمیم گرفتی سفر کنی یا نه؟', pronunciation: 'gar-RART ti-SĀ-fir LAW LĀ?' },
      { speaker: 'learner', ar: 'قررت أسافر لكربلاء الشهر الجاي.', fa: 'تصمیم گرفتم ماه آینده به کربلا سفر کنم.', pronunciation: 'gar-RART A-SĀ-fir li-KAR-ba-LĀ ish-SHAH-rib il-JĀ-y' },
      { speaker: 'partner', name: 'الجار في الغرفة', ar: 'حجزت وين؟', fa: 'کجا رزرو کردی؟', pronunciation: 'ḤA-jazt WEIN?' },
      { speaker: 'learner', ar: 'حجزت بالمبيت والفطور مشمول.', fa: 'با هتل و صبحانهٔ شامل رزرو کردم.', pronunciation: 'ḤA-jazt bil-MA-bēt wil-fu-ṬŌR mash-MŌL' },
      { speaker: 'partner', name: 'الجار في الغرفة', ar: 'بالسلامة إن شاء الله، أكيد راح تكون رحلة حلوة.', fa: 'به سلامت ان‌شاءالله، حتماً سفر خوبی خواهد بود.', pronunciation: 'bis-sa-LĀ-ma in SHĀ allāh, a-KĪD RĀḤ t-KŪN RIḤ-la ḤIL-wa' },
      { speaker: 'learner', ar: 'الله يسلّمك، أكيد!', fa: 'خدا سلامتت دارد، حتماً!', pronunciation: 'al-LĀH y-SAL-mak, a-KĪD!' },
    ],
    checks: [
      { id: 'iq-a2-14-c1', skill: 'reading', prompt: '«قررت أسافر لكربلاء» یعنی؟', options: ['سفر به کربلا را دوست ندارم', 'اکنون در کربلا هستم', 'تصمیم گرفتم به کربلا سفر کنم', 'کربلا را دوست دارم'], answers: ['تصمیم گرفتم به کربلا سفر کنم'], explanation: '«قررت» = تصمیم گرفتم.' },
      { id: 'iq-a2-14-c2', skill: 'listening', audio: 'رايحين على شلمچه', prompt: '«رايحين على شلمچه» را بشنوید؛ یعنی چه؟', options: ['از شلمچه می‌آییم', 'شلمچه را دوست داریم', 'نزدیک شلمچه هستیم', 'می‌رویم به شلمچه'], answers: ['می‌رویم به شلمچه'], explanation: '«رايحين» = (جمع) در حال رفتن / می‌رویم.' },
      { id: 'iq-a2-14-c3', skill: 'grammar', prompt: '«حتما سال آینده برمی‌گردم» به عراقی کدام است؟', options: ['أكيد راح أرجع السنة الجاية', 'أكيد رجعت السنة الجاية', 'أكيد راجع اليوم', 'أكيد راح أرجع البارحة'], answers: ['أكيد راح أرجع السنة الجاية'], explanation: '«السنة الجاية» = سال آینده.' },
      { id: 'iq-a2-14-c4', skill: 'writing', prompt: '«رزرو کردم» به عراقی کدام است؟', options: ['رحت', 'حجزت', 'وصلت', 'قررت'], answers: ['حجزت'], explanation: '«حجزت» = رزرو کردم.' },
    ],
  },
];
