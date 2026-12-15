import type { IraqiLesson } from './content';

/**
 * Iraqi (Baghdadi) A1 — Part 2 (Lessons 12, 08, 07, 09, 10, 11, 14)
 * Ability/wants/needs -> food & restaurant -> clothes & shopping ->
 * city & directions -> transport & tickets -> intro past tense -> A1 capstone.
 */
export const IRAQI_A1_PART2: IraqiLesson[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // درس ۸ (A1): سفارش غذا و نوشیدنی در رستوران عراقی
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'iq-a1-08-food-drinks-restaurant-orders',
    levelId: 1,
    order: 8,
    section: 'everyday',
    unitId: 'iq-a1-u3',
    unitTitle: 'بخش ۳: خرید و خوراک',
    unitTitleAr: 'السوق والأكل',
    title: 'غذا و نوشیدنی؛ سفارش در رستوران',
    subtitle: 'برياني، كباب، تشريب وقوزي عراقي',
    situation: 'در یک رستوران معروف بازار کربلا: منو را می‌خوانید، غذا را انتخاب می‌کنید و سفارش می‌دهید.',
    teachingFa:
      'هدف: غذاها و نوشیدنی‌های عراقی را بشناسید و یک سفارش کامل بدهید.\n' +
      'غذاهای ملی: «برياني» (بریانی عراقی)، «قوزي» (پلو و گوشت مجلسی)، «كباب» و «كباب طاووق»، «تشريب» (خورشت گوشت با نان عراقی)، «مرق البامية» (خورش بامیه)، «گيمة» (قیمهٔ عراقی). نوشیدنی: «چاي»، «تمر هندي».',
    durationMinutes: 8,
    sentences: [
      {
        id: 'iq-a1-08-s1',
        ar: 'شنو اكو بالمينو؟',
        fa: 'منو چه دارد؟',
        pronunciation: 'SHI-nu a-KO bil-mi-NOO?',
        pattern: 'شنو + اكو + مكان',
        vocabulary: [
          { word: 'المينو', meaning: 'منو', root: 'م ن و', core: true },
        ],
      },
      {
        id: 'iq-a1-08-s2',
        ar: 'أريد واحد برياني',
        fa: 'یک بریانی می‌خواهم',
        pronunciation: 'a-RĪD WĀ-ḥid bir-YĀ-ni',
        pattern: 'أريد + رقم + مأكول',
        vocabulary: [
          { word: 'برياني', meaning: 'بریانی عراقی', root: 'ب ر ن', core: true },
        ],
      },
      {
        id: 'iq-a1-08-s3',
        ar: 'الكباب طاووق حار؟',
        fa: 'کباب طاووق تند است؟',
        pronunciation: 'il-ka-BĀB ṬĀ-woq ḤĀR?',
        pattern: 'اسم + صفة + سؤال',
        vocabulary: [
          { word: 'الكباب طاووق', meaning: 'کباب مرغ تند عراقی', root: 'ك ب ب', core: true },
          { word: 'حار', meaning: 'تند', root: 'ح ر ر', core: true },
        ],
      },
      {
        id: 'iq-a1-08-s4',
        ar: 'ولا مشكلة، هذا مناسب للعائلة',
        fa: 'اشکال ندارد؛ این برای خانواده مناسب است',
        pronunciation: 'wa-LĀ MUSH-ki-la, HĀ-tha mu-NĀ-sib lil-ʿĀ-i-la',
        pattern: 'تطمين + صفة',
        vocabulary: [
          { word: 'مناسب', meaning: 'مناسب', root: 'ن س ب', core: true },
        ],
      },
      {
        id: 'iq-a1-08-s5',
        ar: 'وياه چاي لو تمر هندي؟',
        fa: 'باهاش چای می‌خوری یا تمبر هندی؟',
        pronunciation: 'wi-YĀH CHĀY lo TAM-ur HIN-di?',
        pattern: 'وياه + اسم + لو + اسم',
        vocabulary: [
          { word: 'تمر هندي', meaning: 'نوشیدنی تمرهندی', root: 'هـ ن د', core: true },
        ],
      },
      {
        id: 'iq-a1-08-s6',
        ar: 'أريد تمر هندي بارد',
        fa: 'یک تمبر هندی سرد می‌خواهم',
        pronunciation: 'a-RID tamr HIN-di BĀ-rid',
        pattern: 'اريد + مشروب + صفة',
        vocabulary: [
          { word: 'بارد', meaning: 'سرد', root: 'ب ر د', core: true },
        ],
      },
      {
        id: 'iq-a1-08-s7',
        ar: 'أريد أگعد على الشط',
        fa: 'می‌خواهم کنار ساحل دجله بنشینم',
        pronunciation: 'a-RID a-G‘OD ‘a-sh-SHAṬ',
        pattern: 'اريد + مضارع + مكان',
        vocabulary: [
          { word: 'الشط', meaning: 'دجله / ساحل رود', root: 'ش ط ط', core: true },
        ],
      },
      {
        id: 'iq-a1-08-s8',
        ar: 'أريد الحساب بلا زحمة',
        fa: 'بی‌زحمت فاکتور لطفاً',
        pronunciation: 'a-RĪD il-ḥi-SĀB bi-LĀ ZAḤ-ma',
        pattern: 'أريد + الحساب',
        vocabulary: [
          { word: 'الحساب', meaning: 'فاکتور', root: 'ح س ب', core: true },
        ],
      },
    ],
    dialogue: [
      { speaker: 'partner', name: 'النادل', ar: 'أهلاً وسهلاً، تفضل. شنو تريد؟', fa: 'خوش آمدید، بفرمایید. چی می‌خواهید؟', pronunciation: 'AH-lan wa SAH-lan, t-FAḌ-ḍal. SHI-nu trĪD?' },
      { speaker: 'learner', ar: 'أريد واحد برياني والحساب بلا زحمة.', fa: 'یک بریانی و بی‌زحمت فاکتور می‌خواهم.', pronunciation: 'a-RĪD WĀ-ḥid bir-YĀ-ni wil-ḥi-SĀB bi-LĀ ZAḤ-ma' },
      { speaker: 'partner', name: 'النادل', ar: 'ووياه تمر هندي لو چاي؟', fa: 'باهاش تمبر هندی می‌خواهید یا چای؟', pronunciation: 'w-wi-YĀH TAM-ur HIN-di lo CHĀY?' },
      { speaker: 'learner', ar: 'أريد تمر هندي بارد، عاشت إيدك.', fa: 'یک تمبر هندی سرد می‌خواهم، دستت درد نکند.', pronunciation: 'a-RĪD TAM-ur HIN-di BĀ-rid, ʿĀ-shat Ī-dak' },
      { speaker: 'partner', name: 'النادل', ar: 'تدلّل، هسة نبدي نحضّره.', fa: 'با کمال میل، الان آماده می‌کنیم.', pronunciation: 'tid-DAL-lal, HES-sa NIB-di n-ḤAḌ-ḍi-ra' },
    ],
    checks: [
      { id: 'iq-a1-08-c1', skill: 'reading', prompt: '«برياني» چیست؟', options: ['بریانی عراقی', 'نان عراقی', 'شیرینی عراقی', 'سوپ عدس'], answers: ['بریانی عراقی'], explanation: 'بریانی عراقی از مشهورترین غذاهای برنج و گوشت بغداد و کربلاست.' },
      { id: 'iq-a1-08-c2', skill: 'listening', audio: 'أريد واحد برياني', prompt: '«أريد واحد برياني» را بشنوید؛ یعنی چه؟', options: ['دو بریانی می‌خواهم', 'یک بریانی می‌خواهم', 'بریانی دوست ندارم', 'یک بریانی آوردند'], answers: ['یک بریانی می‌خواهم'], explanation: '«أريد» = می‌خواهم.' },
      { id: 'iq-a1-08-c3', skill: 'grammar', prompt: 'برای درخواست فاکتور چه می‌گویید؟', options: ['أريد الحلو', 'أريد الحار', 'أريد الحساب', 'أريد الحليب'], answers: ['أريد الحساب'], explanation: '«الحساب» = فاکتور.' },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // درس ۷ (A1): رنگ و اندازه؛ خرید لباس
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'iq-a1-07-clothes-colors-shopping',
    levelId: 1,
    order: 9,
    section: 'everyday',
    unitId: 'iq-a1-u3',
    unitTitle: 'بخش ۳: خرید و خوراک',
    unitTitleAr: 'السوق والأكل',
    title: 'رنگ و اندازه؛ خرید لباس',
    subtitle: 'قياسي…، هذا چبير هواية، هذا يناسبني',
    situation: 'در فروشگاه لباس در بازار کربلا: سایز، رنگ و مناسب بودن لباس را با فروشنده چک می‌کنید.',
    teachingFa:
      'هدف: اندازه و رنگ را درست بیان کنید: «چبير» (بزرگ)، «صغير» (کوچک)، «هواية» (خیلی/زیاد) و «مناسب» (مناسب).\n' +
      'نکته‌های بغدادی: «يناسبني» = برای من مناسب است؛ «مقاس» یا «قياس» = سایز؛ «تجربة» = پرو (امتحان کردن لباس).',
    durationMinutes: 8,
    sentences: [
      {
        id: 'iq-a1-07-s1',
        ar: 'هذا چبير هواية',
        fa: 'این خیلی بزرگ است',
        pronunciation: 'HA-tha cha-BĪR hi-WĀ-ya',
        pattern: 'اسم + صفة + هواية',
        vocabulary: [
          { word: 'چبير', meaning: 'بزرگ (بغدادی)', root: 'ك ب ر', core: true },
          { word: 'هواية', meaning: 'خیلی / زیاد (بغدادی)', root: 'هـ و ي', core: true },
        ],
      },
      {
        id: 'iq-a1-07-s2',
        ar: 'عندكم مقاس متوسط؟',
        fa: 'سایز متوسط دارید؟',
        pronunciation: 'ʿind-kum ma-QĀS mu-ta-WASSIT?',
        pattern: 'عند + كم + مقاس + صفة',
        vocabulary: [
          { word: 'مقاس', meaning: 'سایز', root: 'ق و س', core: true },
          { word: 'متوسط', meaning: 'متوسط', root: 'و س ط', core: true },
        ],
      },
      {
        id: 'iq-a1-07-s3',
        ar: 'هذا يناسبني؟',
        fa: 'این به من می‌آید؟',
        pronunciation: 'HA-tha yi-NĀ-sib-ni?',
        pattern: 'اسم + فعل مضارع + ضمير',
        vocabulary: [
          { word: 'يناسبني', meaning: 'به من می‌آید', root: 'ن س ب', core: true },
        ],
      },
      {
        id: 'iq-a1-07-s4',
        ar: 'أريد لون أزرق',
        fa: 'یک رنگ آبی می‌خواهم',
        pronunciation: 'a-RĪD LŌN AZ-rag',
        pattern: 'اريد + لون + صفة',
        vocabulary: [
          { word: 'لون', meaning: 'رنگ', root: 'ل و ن', core: true },
          { word: 'ازرق', meaning: 'آبی', root: 'ز ر ق', core: true },
        ],
      },
      {
        id: 'iq-a1-07-s5',
        ar: 'هذا غالي هواية، اكو شي أرخص؟',
        fa: 'این خیلی گرانه؛ چیز ارزان‌تری هست؟',
        pronunciation: 'HA-tha GHĀ-li hi-WĀ-ya, A-ku SHI AR-khaṣ?',
        pattern: 'تعليق + سؤال عن بديل',
        vocabulary: [
          { word: 'اكو شي', meaning: 'چیزی هست؟', root: 'ك و ن', core: true },
        ],
      },
      {
        id: 'iq-a1-07-s6',
        ar: 'تگدر تجرب هذا؟',
        fa: 'می‌توانید این را امتحان کنید؟',
        pronunciation: 'TIG-dar t-JAR-rib HĀ-tha?',
        pattern: 'تگدر + فعل مضارع',
        vocabulary: [
          { word: 'تجرب', meaning: 'امتحان کردن', root: 'ج ر ب', core: true },
        ],
      },
      {
        id: 'iq-a1-07-s7',
        ar: 'هذا چبير على ولدك؟',
        fa: 'این برای پسرت بزرگه؟',
        pronunciation: 'HA-tha cha-BEER ‘a-la wa-LAD-ak',
        pattern: 'اسم + صفة + على + اسم',
        vocabulary: [
          { word: 'ولدك', meaning: 'پسرت', root: 'و ل د', core: true },
        ],
      },
      {
        id: 'iq-a1-07-s8',
        ar: 'احسبه بلا زحمة',
        fa: 'بی‌زحمت برایم حساب کنید',
        pronunciation: 'iḥ-SI-ba bi-LĀ ZAḤ-ma',
        pattern: 'فعل أمر + ضمير + بلا زحمة',
        vocabulary: [
          { word: 'احسب', meaning: 'حساب کن', root: 'ح س ب', core: true },
        ],
      },
    ],
    dialogue: [
      { speaker: 'partner', name: 'البائع', ar: 'تفضل، جرب هذا اللون الأزرق.', fa: 'بفرمایید، این رنگ آبی را امتحان کنید.', pronunciation: 't-FAḌ-ḍal, JAR-rib HA-tha il-LŌN il-AZ-rag' },
      { speaker: 'learner', ar: 'عندكم مقاس چبير؟', fa: 'سایز بزرگ دارید؟', pronunciation: 'ʿIN-dkum ma-GĀS cha-BĪR?' },
      { speaker: 'partner', name: 'البائع', ar: 'إي، جرب هذا.', fa: 'بله، این را امتحان کنید.', pronunciation: 'Ē, JAR-rib HA-tha' },
      { speaker: 'learner', ar: 'هذا يناسبني، احسبه بلا زحمة.', fa: 'این به من می‌آید، بی‌زحمت حساب کنید.', pronunciation: 'HA-tha yi-NĀ-sib-ni, iḥ-SI-ba bi-LĀ ZAḤ-ma' },
      { speaker: 'partner', name: 'البائع', ar: 'أوكي، هذا بـ ٤٠ ألف.', fa: 'باشه، این ۴۰ هزار است.', pronunciation: 'Ō-kē, HA-tha bi ar-ba-ʿĪN ALF' },
    ],
    checks: [
      { id: 'iq-a1-07-c1', skill: 'listening', audio: 'هذا يناسبني', prompt: '«هذا يناسبني» را بشنوید؛ یعنی چه؟', options: ['این را دوست دارم', 'این را نمی‌خواهم', 'این برایم کوچک است', 'این به من می‌آید'], answers: ['این به من می‌آید'], explanation: '«يناسبني» = برای من مناسب است.' },
      { id: 'iq-a1-07-c2', skill: 'grammar', prompt: '«سایز متوسط دارید؟» به عراقی کدام است؟', options: ['عندكم مقاس متوسط؟', 'عندكم مقاس كبير؟', 'عندكم لون ازرق؟', 'عندكم تجربة؟'], answers: ['عندكم مقاس متوسط؟'], explanation: '«مقاس» = سایز.' },
      { id: 'iq-a1-07-c3', skill: 'reading', prompt: '«كو شي ارخص؟» یعنی؟', options: ['چیز بهتری داری؟', 'چیز ارزان‌تری هست؟', 'چیز گران‌تری هست؟', 'چه چیزی داری؟'], answers: ['چیز ارزان‌تری هست؟'], explanation: '«كو شي» = چیزی هست.' },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // درس ۹ (A1): شهر و مسیرها؛ دستور مؤدبانه
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'iq-a1-09-city-places-directions-imperative',
    levelId: 1,
    order: 10,
    section: 'everyday',
    unitId: 'iq-a1-u3',
    unitTitle: 'بخش ۳: خرید و خوراک',
    unitTitleAr: 'السوق والأكل',
    title: 'شهر و مسیرها؛ دستور مؤدبانه',
    subtitle: 'على طول، عاليمين/عليسار، وين … لو سمحت',
    situation: 'خیابان‌های کربلا و نجف: هتل، حرم، بازار را پیدا می‌کنید؛ مسیر می‌پرسید و دستور مؤدبانه می‌دهید.',
    teachingFa:
      'هدف: جهت‌ها را درست بگویید و بشنوید: «على طول» (مستقیم)، «عاليمين» (به راست)، «عليسار» (به چپ)، «بعدين» (بعد از آن).\n' +
      'دستور مؤدبانه: «لو سمحت» قبل از هر درخواست؛ «على طول» را همیشه با «لو سمحت» ترکیب کنید.',
    durationMinutes: 8,
    sentences: [
      {
        id: 'iq-a1-09-s1',
        ar: 'وين الحرم لو سمحت؟',
        fa: 'حرم کجاست، لطفاً؟',
        pronunciation: 'WEIN il-ḤA-ram, law sa-maḥT?',
        pattern: 'وين + اسم + لو سمحت',
        vocabulary: [
          { word: 'الحرم', meaning: 'حرم', root: 'ح ر م', core: true },
          { word: 'لو سمحت', meaning: 'لطفاً', root: 'س م ح', core: true },
        ],
      },
      {
        id: 'iq-a1-09-s2',
        ar: 'على طول وبعدين عاليمين',
        fa: 'مستقیم برو بعد سمت راست',
        pronunciation: 'ʿa-LĀ ṬŌL w baʿ-DEIN ʿa-l-yi-MĪN',
        pattern: 'تعبير اتجاهي مركب',
        vocabulary: [
          { word: 'بعدين', meaning: 'بعد از آن', root: 'ب ع د', core: true },
          { word: 'عاليمين', meaning: 'سمت راست', root: 'ي م ن', core: true },
        ],
      },
      {
        id: 'iq-a1-09-s3',
        ar: 'الفندق بعيد عن هنا؟',
        fa: 'هتل از اینجا دور است؟',
        pronunciation: 'il-FUN-dug ba-ʿĪD ʿan hi-NĀ?',
        pattern: 'اسم + صفة + عن',
        vocabulary: [
          { word: 'بعيد', meaning: 'دور', root: 'ب ع د', core: true },
        ],
      },
      {
        id: 'iq-a1-09-s4',
        ar: 'لا، قريب على طول',
        fa: 'نه، نزدیک است؛ همین‌جا مستقیم',
        pronunciation: 'lā, qur-EB ‘a-LĀ ṬŌL',
        pattern: 'نفي + صفة + تعبير',
        vocabulary: [
          { word: 'قريب', meaning: 'نزدیک', root: 'ق ر ب', core: true },
        ],
      },
      {
        id: 'iq-a1-09-s5',
        ar: 'تاكسي يوصلنا؟',
        fa: 'تاکسی ما را می‌برد؟',
        pronunciation: 'tak-SEE yi-WAṢ-ṣil-na?',
        pattern: 'وسيلة + مضارع',
        vocabulary: [
          { word: 'تاكسي', meaning: 'تاکسی', root: 'ت ك س', core: true },
        ],
      },
      {
        id: 'iq-a1-09-s6',
        ar: 'اكو ميدان هنا قرب الحرم؟',
        fa: 'اینجا نزدیک حرم میدانی هست؟',
        pronunciation: 'A-ku MAY-dān hi-NĀ gurb il-ḤA-ram?',
        pattern: 'اكو + مكان',
        vocabulary: [
          { word: 'ميدان', meaning: 'میدان', root: 'م ي د', core: true },
        ],
      },
      {
        id: 'iq-a1-09-s7',
        ar: 'بعدين عاليسار تلگونه',
        fa: 'بعدش سمت چپ پیدایش می‌کنید',
        pronunciation: 'baʿ-DĒN ʿal-ya-SĀR til-GŪ-na',
        pattern: 'بعدين + اتجاه + مضارع',
        vocabulary: [
          { word: 'عاليسار', meaning: 'سمت چپ', root: 'ي س ر', core: true },
          { word: 'تلگونه', meaning: 'پیدایش می‌کنید / می‌بینیدش', root: 'ل ق ي', core: true },
        ],
      },
      {
        id: 'iq-a1-09-s8',
        ar: 'فهمت، تسلم رحم الله والديك',
        fa: 'فهمیدم، ممنون خدا پدر و مادرت را بیامرزد',
        pronunciation: 'fi-HA-mit, TIS-lam, ra-ḤIM al-LĀH wāl-DĒK',
        pattern: 'شكر بلهجة عراقية',
        vocabulary: [
          { word: 'تسلم', meaning: 'ممنون / سلامت باشی (عراقی)', root: 'س ل م', core: true },
        ],
      },
    ],
    dialogue: [
      { speaker: 'learner', ar: 'وين الحرم لو سمحت؟', fa: 'حرم کجاست، لطفاً؟', pronunciation: 'WEIN il-ḤA-ram, law sa-maḥT?' },
      { speaker: 'partner', name: 'الحارس', ar: 'على طول وبعدين عاليمين.', fa: 'مستقیم برو بعد سمت راست.', pronunciation: 'ʿa-la ṬŪL w baʿ-DĒN ʿal-YA-mĪN' },
      { speaker: 'learner', ar: 'بعيد؟', fa: 'دوره؟', pronunciation: 'ba-ʿĪD?' },
      { speaker: 'partner', name: 'الحارس', ar: 'لا، قريب على طول.', fa: 'نه، نزدیک است؛ همین‌جا مستقیم.', pronunciation: 'LĀ, ga-RĪB ʿa-la ṬŪL' },
    ],
    checks: [
      { id: 'iq-a1-09-c1', skill: 'reading', prompt: '«عليسار» یعنی؟', options: ['مستقیم', 'پشت سر', 'سمت چپ', 'سمت راست'], answers: ['سمت چپ'], explanation: '«عليسار» = سمت چپ؛ «عاليمين» = سمت راست.' },
      { id: 'iq-a1-09-c2', skill: 'listening', audio: 'على طول وبعدين عاليمين', prompt: '«على طول وبعدين عاليمين» را بشنوید؛ یعنی چه؟', options: ['به چپ بپیچ', 'همین‌جا بایست', 'به عقب برگرد', 'مستقیم برو بعد سمت راست'], answers: ['مستقیم برو بعد سمت راست'], explanation: 'مسیرهای عراقی: «على طول» مستقیم؛ «عاليمين» راست.' },
      { id: 'iq-a1-09-c3', skill: 'grammar', prompt: 'برای درخواست مؤدبانهٔ آدرس کدام مناسب است؟', options: ['وين الحرم لو سمحت؟', 'وين الحرم بسرعة؟', 'وين الحرم إلا؟', 'وين الحرم لا؟'], answers: ['وين الحرم لو سمحت؟'], explanation: '«لو سمحت» = لطفاً.' },
      { id: 'iq-a1-09-c4', skill: 'writing', prompt: 'برای «هتل از اینجا دور است؟» جملهٔ همین درس را به عراقی بنویس.', answers: ['الفندق بعيد عن هنا؟'], explanation: 'الفندق بعيد عن هنا؟ — هتل از اینجا دور است؟' },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // درس ۱۲ (A1): خواسته، نیاز، توانایی و دعوت
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'iq-a1-12-ability-wants-needs-hobbies',
    levelId: 1,
    order: 11,
    section: 'survival',
    unitId: 'iq-a1-u3',
    unitTitle: 'بخش ۳: خرید و خوراک',
    unitTitleAr: 'السوق والأكل',
    title: 'خواسته، نیاز، توانایی و دعوت',
    subtitle: 'أريد، أگدر، أحتاج و تحب تروح وياي؟',
    situation: 'یک عراقی از شما دعوت می‌کند به دیدن بازی در کافه/چای‌خانهٔ کربلا بروید؛ خواسته، نیاز و توانایی‌تان را روشن می‌کنید.',
    teachingFa:
      'هدف: سه فعل حیاتی را درست بکار ببرید: «أريد» (می‌خواهم)، «أگدر» (می‌توانم)، «أحتاج» (نیاز دارم) + دعوت کردن و رد مؤدبانه.\n' +
      'الگوی دعوت: «تحب تروح وياي؟» (دوست داری باهم برویم؟). پاسخ بله: «إي، أكيد». پاسخ نه: «ما أگدر، آسف».',
    durationMinutes: 8,
    sentences: [
      {
        id: 'iq-a1-12-s1',
        ar: 'أريد چاي بس هسة',
        fa: 'الان فقط چای می‌خواهم',
        pronunciation: 'a-RID CHĀI bas HES-sa',
        pattern: 'أريد + اسم + بس',
        vocabulary: [
          { word: 'أريد', meaning: 'می‌خواهم', root: 'ر و د', core: true },
        ],
      },
      {
        id: 'iq-a1-12-s2',
        ar: 'أحتاج مساعدة',
        fa: 'یک کمکی نیاز دارم',
        pronunciation: 'aḥ-TĀJ mu-SĀ-ʿa-da',
        pattern: 'أحتاج + اسم',
        vocabulary: [
          { word: 'أحتاج', meaning: 'نیاز دارم', root: 'ح و ج', core: true },
          { word: 'مساعدة', meaning: 'کمک', root: 'س ع د', core: true },
        ],
      },
      {
        id: 'iq-a1-12-s3',
        ar: 'أگدر أجي الساعة أربعة',
        fa: 'می‌توانم ساعت چهار بیایم',
        pronunciation: 'AG-dar Ā-ji is-SĀ-ʿa AR-ba-ʿa',
        pattern: 'أگدر + فعل',
        vocabulary: [
          { word: 'أگدر', meaning: 'می‌توانم', root: 'ق د ر', core: true },
        ],
      },
      {
        id: 'iq-a1-12-s4',
        ar: 'تحب تروح وياي للكافيه؟',
        fa: 'دوست داری باهم به کافه برویم؟',
        pronunciation: 'ti-ḤIB T-rooḥ wa-YĀI lil-KĀ-fee?',
        pattern: 'هل + تحب + فعل + وياي',
        vocabulary: [
          { word: 'وياي', meaning: 'با هم', root: 'و ي ا', core: true },
          { word: 'للكافيه', meaning: 'به کافه', root: 'ك ف ي', core: true },
        ],
      },
      {
        id: 'iq-a1-12-s5',
        ar: 'إي، أكيد أريد أروح',
        fa: 'بله، حتماً می‌خواهم بروم',
        pronunciation: 'AI, a-KEED a-RID a-rooḥ',
        pattern: 'تأكيد + أريد + فعل',
        vocabulary: [
          { word: 'أكيد', meaning: 'حتماً', root: 'ء ك د', core: true },
        ],
      },
      {
        id: 'iq-a1-12-s6',
        ar: 'آسف ما أگدر اليوم',
        fa: 'متأسفم، امروز نمی‌توانم',
        pronunciation: 'A-sef mā AG-dar il-yōm',
        pattern: 'اعتذار + نفي',
        vocabulary: [
          { word: 'آسف', meaning: 'متأسفم', root: 'ء س ف', core: true },
        ],
      },
      {
        id: 'iq-a1-12-s7',
        ar: 'هوايتي السفر والقراءة',
        fa: 'سرگرمی‌ام سفر و کتاب خواندن است',
        pronunciation: 'hi-WĀ-ya-ti is-SA-far wa l-qi-RĀ-a',
        pattern: 'هوايتي + اسم',
        vocabulary: [
          { word: 'هوايتي', meaning: 'سرگرمی من', root: 'هـ و ي', core: true },
          { word: 'القراءة', meaning: 'خواندن', root: 'ق ر ء', core: true },
        ],
      },
      {
        id: 'iq-a1-12-s8',
        ar: 'ما أكلت شي اليوم',
        fa: 'امروز چیزی نخوردم',
        pronunciation: 'mĀ a-kalt SHI il-yōm',
        pattern: 'ما + ماضي (نفي)',
        vocabulary: [
          { word: 'ما أكلت', meaning: 'نخوردم', root: 'ء ك ل', core: true },
        ],
      },
    ],
    dialogue: [
      { speaker: 'partner', name: 'محمد', ar: 'تحب تروح وياي للكافيه هسة؟', fa: 'دوست داری الان باهم برویم کافه؟', pronunciation: 'TḤIB trūḥ wi-YĀ-y lil-kā-FĒ HES-sa?' },
      { speaker: 'learner', ar: 'إي، بس ما أگدر هسة؛ تنطيني ساعة؟', fa: 'بله، ولی الان نمی‌توانم؛ یک ساعت به من فرصت می‌دهی؟', pronunciation: 'Ī, bas mā AG-dar HES-sa; tin-ṬĪ-ni SĀ-ʿa?' },
      { speaker: 'partner', name: 'محمد', ar: 'أكيد، نشوفك الساعة سبعة.', fa: 'حتماً، ساعت هفت می‌بینمت.', pronunciation: 'a-KĪD, ni-SHŪ-fak is-SĀ-ʿa SAB-ʿa' },
      { speaker: 'learner', ar: 'زين، أكيد.', fa: 'خوبه، حتماً.', pronunciation: 'ZĒN, a-KĪD' },
    ],
    checks: [
      { id: 'iq-a1-12-c1', skill: 'reading', prompt: '«أگدر» یعنی چی؟', options: ['دوست دارم', 'می‌توانم', 'می‌خواهم', 'نیاز دارم'], answers: ['می‌توانم'], explanation: '«أگدر» = می‌توانم؛ «أريد» = می‌خواهم.' },
      { id: 'iq-a1-12-c2', skill: 'listening', audio: 'تحب تروح وياي؟', prompt: '«تحب تروح وياي؟» را بشنوید؛ یعنی چه؟', options: ['حتماً می‌روی؟', 'کجا می‌روی؟', 'دوست داری باهم برویم؟', 'نمی‌خواهی برویم؟'], answers: ['دوست داری باهم برویم؟'], explanation: 'الگوی دعوت با «وياي».' },
      { id: 'iq-a1-12-c3', skill: 'writing', prompt: '«متأسفم، امروز نمی‌توانم» به عراقی کدام است؟', options: ['آسف أنا أروح اليوم', 'آسف عندي مساعدة اليوم', 'آسف اريد چاي', 'آسف ما أگدر اليوم'], answers: ['آسف ما أگدر اليوم'], explanation: '«آسف» = متأسفم؛ «ما أگدر» = نمی‌توانم.' },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // درس ۱۰ (A1): مقصد، ساعت حرکت و بلیت؛ سفر و زیارت
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'iq-a1-10-transport-trips-tickets',
    levelId: 1,
    order: 12,
    section: 'everyday',
    unitId: 'iq-a1-u4',
    unitTitle: 'بخش ۴: سفر و گذشته',
    unitTitleAr: 'السفر والماضي',
    title: 'مقصد، ساعت حرکت و بلیت',
    subtitle: 'باص من طهران، بلیت اتجاه واحد و الوصول',
    situation: 'ایستگاه اتوبوس‌های زیارتی بین ایران و عراق: اتوبوس بین‌مرزی «شلمچه/مهران → نجف/کربلا» را رزرو می‌کنید.',
    teachingFa:
      'هدف: سفر را تنظیم کنید: مقصد («أريد أروح لكربلاء»)، ساعت حرکت («الباص يطلع الساعة ستة الصبح»)، بلیت یک‌طرفه/دوطرفه، و رسیدن.\n' +
      'نکته‌های بغدادی: «الباص» همان اتوبوس؛ «تكتك» سه‌چرخه‌های محلی؛ «الخطوط» کامیون‌های مسافربری. «اتجاه واحد» = یک‌طرفه؛ «راجع/ذهاب وإياب» = دوطرفه.',
    durationMinutes: 9,
    sentences: [
      {
        id: 'iq-a1-10-s1',
        ar: 'أريد أروح لكربلاء بالباص',
        fa: 'می‌خواهم با اتوبوس به کربلا بروم',
        pronunciation: 'a-RID a-rooḥ li-kar-bi-LĀ bil-BĀṢ',
        pattern: 'أريد + مضارع + وسيلة',
        vocabulary: [
          { word: 'الباص', meaning: 'اتوبوس', root: 'ب ص ص', core: true },
        ],
      },
      {
        id: 'iq-a1-10-s2',
        ar: 'الباص يطلع الساعة ستة الصبح',
        fa: 'اتوبوس ساعت شش صبح حرکت می‌کند',
        pronunciation: 'il-BĀṢ yiṭ-LAʿ is-SĀ-ʿa SIT-ta ṣ-ṢIB-iḥ',
        pattern: 'الوسيلة + مضارع + زمان',
        vocabulary: [
          { word: 'يطلع', meaning: 'حرکت می‌کند/می‌رود', root: 'ط ل ع', core: true },
        ],
      },
      {
        id: 'iq-a1-10-s3',
        ar: 'أريد تذكرة اتجاه واحد',
        fa: 'یک بلیت یک‌طرفه می‌خواهم',
        pronunciation: 'a-RĪD tath-KI-ra it-ti-JĀH WĀ-ḥid',
        pattern: 'أريد + تذكرة + نوع',
        vocabulary: [
          { word: 'تذكرة', meaning: 'بلیت', root: 'ذ ك ر', core: true },
          { word: 'اتجاه واحد', meaning: 'یک‌طرفه', root: 'و ج هـ', core: true },
        ],
      },
      {
        id: 'iq-a1-10-s4',
        ar: 'ذهاب وإياب لو اتجاه واحد؟',
        fa: 'دوطرفه یا یک‌طرفه؟',
        pronunciation: 'tha-HĀB wi i-YĀB lō it-ti-JĀH WĀ-ḥid?',
        pattern: 'خيار (ذهاب وإياب لو)',
        vocabulary: [
          { word: 'ذهاب وإياب', meaning: 'دوطرفه (رفت و برگشت)', root: 'ذ هـ ب', core: true },
        ],
      },
      {
        id: 'iq-a1-10-s5',
        ar: 'بيش التذكرة؟',
        fa: 'بلیت چند است؟',
        pronunciation: 'BĒSH it-tath-KI-ra?',
        pattern: 'بيش + اسم',
        vocabulary: [
          { word: 'التذكرة', meaning: 'بلیت', root: 'ذ ك ر', core: true },
        ],
      },
      {
        id: 'iq-a1-10-s6',
        ar: 'متى توصل لكربلاء؟',
        fa: 'کی به کربلا می‌رسید؟',
        pronunciation: 'MA-ta taw-ṢIL li-kar-bi-LĀ?',
        pattern: 'متى + مضارع (سؤال عن الوقت)',
        vocabulary: [
          { word: 'متى', meaning: 'کی/چه وقت', root: 'م ت ي', core: true },
        ],
      },
      {
        id: 'iq-a1-10-s7',
        ar: 'توصل بعد سبع ساعات',
        fa: 'بعد از هفت ساعت می‌رسد',
        pronunciation: 'taw-ṢIL baʿ-d SA-biʿ SĀ-ʿĀT',
        pattern: 'بعد + رقم + جمع مؤنث',
        vocabulary: [
          { word: 'سبع ساعات', meaning: 'هفت ساعت', root: 'س و ع', core: true },
        ],
      },
      {
        id: 'iq-a1-10-s8',
        ar: 'من مهران لو شلمچه؟',
        fa: 'از مهران می‌آید یا شلمچه؟',
        pronunciation: 'min mih-RĀN LAW shal-ma-CHE?',
        pattern: 'خيار مكان + لو',
        vocabulary: [
          { word: 'مهران', meaning: 'مهران (مرز)', root: 'م هـ ر', core: true },
          { word: 'شلمچه', meaning: 'شلمچه (مرز)', root: 'ش ل م', core: true },
        ],
      },
    ],
    dialogue: [
      { speaker: 'learner', ar: 'الباص متى يطلع لكربلاء؟', fa: 'اتوبوس کربلا کی حرکت می‌کند؟', pronunciation: 'il-BĀṣ MĀ-ta yiṭ-laʿ li-KAR-ba-LĀ?' },
      { speaker: 'partner', name: 'موظف الخطوط', ar: 'الباص يطلع الساعة ستة الصبح.', fa: 'اتوبوس ساعت شش صبح حرکت می‌کند.', pronunciation: 'il-BĀṣ yiṭ-laʿ is-SĀ-ʿa SIT-ta iṣ-ṣU-buḥ' },
      { speaker: 'learner', ar: 'أريد تذكرة اتجاه واحد.', fa: 'یک بلیت یک‌طرفه می‌خواهم.', pronunciation: 'rĪD TADH-ki-ra it-ti-JĀH WĀ-ḥid' },
      { speaker: 'partner', name: 'موظف الخطوط', ar: 'من مهران لو شلمچه؟', fa: 'از مهران یا شلمچه؟', pronunciation: 'min mih-RĀN LAW shal-ma-CHE?' },
      { speaker: 'learner', ar: 'من شلمچه.', fa: 'از شلمچه.', pronunciation: 'min SHAL-ma-che' },
    ],
    checks: [
      { id: 'iq-a1-10-c1', skill: 'reading', prompt: '«الباص يطلع الساعة ستة الصبح» یعنی؟', options: ['اتوبوس ساعت شش صبح حرکت می‌کند', 'اتوبوس ساعت شش عصر می‌رسد', 'اتوبوس ساعت هفت می‌آید', 'اتوبوس الان حرکت کرد'], answers: ['اتوبوس ساعت شش صبح حرکت می‌کند'], explanation: '«يطلع» = حرکت می‌کند.' },
      { id: 'iq-a1-10-c2', skill: 'listening', audio: 'ذهاب وإياب', prompt: '«ذهاب وإياب» را بشنوید؛ یعنی چه؟', options: ['اول صبح', 'دوطرفه (رفت و برگشت)', 'یک‌طرفه', 'بدون توقف'], answers: ['دوطرفه (رفت و برگشت)'], explanation: '«ذهاب» رفت؛ «إياب» برگشت.' },
      { id: 'iq-a1-10-c3', skill: 'writing', prompt: '«یک بلیت یک‌طرفه می‌خواهم» به عراقی کدام است؟', options: ['أريد تذكرة الباص', 'أريد باص واحد', 'أريد تذكرة اتجاه واحد', 'أريد تذكرة ذهاب وإياب'], answers: ['أريد تذكرة اتجاه واحد'], explanation: '«اتجاه واحد» = یک‌طرفه.' },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // درس ۱۱ (A1): ماضی سادهٔ اولیه؛ دیروز چه کردی؟
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'iq-a1-11-intro-past-tense-yesterday',
    levelId: 1,
    order: 13,
    section: 'everyday',
    unitId: 'iq-a1-u4',
    unitTitle: 'بخش ۴: سفر و گذشته',
    unitTitleAr: 'السفر والماضي',
    title: 'ماضی سادهٔ اولیه؛ دیروز چه کردی؟',
    subtitle: 'چان، رحت، أكلت و شفت',
    situation: 'شب اول سفر کربلا: با هم‌سفر ایرانی دربارهٔ این‌که در مسیر مرز چه دیدی حرف می‌زنید.',
    teachingFa:
      'هدف: فعل ماضی عراقی را یاد بگیرید: «رحت» (رفتم), «أكلت» (خوردم), «شفت» (دیدم), «چان» (بود).\n' +
      'نکته‌های بغدادی: حتی «چان» برای همهٔ زمان‌های گذشته به کار می‌رود: «الجو چان حار» (هوا گرم بود). ضمیر محذوف رایج است؛ با فعل خودش شخص مشخص می‌شود.',
    durationMinutes: 9,
    sentences: [
      {
        id: 'iq-a1-11-s1',
        ar: 'البارحة رحت النجف',
        fa: 'دیروز به نجف رفتم',
        pronunciation: 'il-BĀR-ḥa RI-ḥit lin-NA-jaf',
        pattern: 'البارحة + ماضي',
        vocabulary: [
          { word: 'رحت', meaning: 'رفتم', root: 'ر و ح', core: true },
          { word: 'النجف', meaning: 'نجف', root: 'ن ج ف', core: true },
        ],
      },
      {
        id: 'iq-a1-11-s2',
        ar: 'أكلت كباب بالكاظمية',
        fa: 'در کاظمیه کباب خوردم',
        pronunciation: 'a-kalt ka-BĀB bil-kā-ḍi-MI-yya',
        pattern: 'ماضي (أكلت) + مكان',
        vocabulary: [
          { word: 'أكلت', meaning: 'خوردم', root: 'ء ك ل', core: true },
        ],
      },
      {
        id: 'iq-a1-11-s3',
        ar: 'شفت المرقد',
        fa: 'حرم را دیدم',
        pronunciation: 'SHIFT il-MAR-qad',
        pattern: 'ماضي + مفعول',
        vocabulary: [
          { word: 'شفت', meaning: 'دیدم', root: 'ش و ف', core: true },
          { word: 'المرقد', meaning: 'حرم/مرقد', root: 'ر ق د', core: true },
        ],
      },
      {
        id: 'iq-a1-11-s4',
        ar: 'الجو چان حار هواية',
        fa: 'هوا خیلی گرم بود',
        pronunciation: 'il-JAWW CHĀN ḤĀR hi-WĀ-ya',
        pattern: 'ال + اسم + چان + صفة',
        vocabulary: [
          { word: 'چان', meaning: 'بود', root: 'ك و ن', core: true },
          { word: 'حار', meaning: 'گرم', root: 'ح ر ر', core: true },
        ],
      },
      {
        id: 'iq-a1-11-s5',
        ar: 'وين گعدت؟',
        fa: 'کجا نشستی / اقامت کردی؟',
        pronunciation: 'WEIN gi-ʿA-dit?',
        pattern: 'وين + ماضي (گعدت)',
        vocabulary: [
          { word: 'گعدت', meaning: 'نشستی / اقامت کردی (بغدادی)', root: 'ق ع د', core: true },
        ],
      },
      {
        id: 'iq-a1-11-s6',
        ar: 'گعدت بفندق قرب الحرم',
        fa: 'در هتلی نزدیک حرم ماندم',
        pronunciation: 'gi-ʿA-dit bi-FUN-dug gurb il-ḤA-ram',
        pattern: 'ماضي + مكان',
        vocabulary: [
          { word: 'فندق', meaning: 'هتل', root: 'ف ن د', core: true },
        ],
      },
      {
        id: 'iq-a1-11-s7',
        ar: 'ما أكلت شي الصبح',
        fa: 'صبح چیزی نخوردم',
        pronunciation: 'mĀ a-kalt SHI ṣ-ṢIB-iḥ',
        pattern: 'ما + ماضي (نفي)',
        vocabulary: [
          { word: 'ما أكلت', meaning: 'نخوردم', root: 'ء ك ل', core: true },
        ],
      },
      {
        id: 'iq-a1-11-s8',
        ar: 'چان يوم حافل',
        fa: 'روز پُری بود',
        pronunciation: 'CHĀN yōm ḤĀ-fil',
        pattern: 'چان + اسم جامد',
        vocabulary: [
          { word: 'حافل', meaning: 'پُر/پرحادثه', root: 'ح ف ل', core: true },
        ],
      },
    ],
    dialogue: [
      { speaker: 'partner', name: 'الرفيق بالتاكسي', ar: 'شنو سويت بالنجف؟', fa: 'در نجف چه کار کردی؟', pronunciation: 'SHI-nu SWĒT bin-NA-jaf?' },
      { speaker: 'learner', ar: 'رحت للمرقد وأكلت كباب بالكاظمية.', fa: 'رفتم حرم و در کاظمیه کباب خوردم.', pronunciation: 'RU-ḥit lil-MAR-gad w Ā-kalt ka-BĀB bil-kā-ḍi-MI-yya' },
      { speaker: 'partner', name: 'الرفيق بالتاكسي', ar: 'وشفتاش؟', fa: 'و چی دیدی؟', pronunciation: 'w SHIF-tāsh?' },
      { speaker: 'learner', ar: 'شفت كل شي، چان يوم حافل.', fa: 'همه‌چیز را دیدم؛ روز پُری بود.', pronunciation: 'SHIFT kul SHI, CHĀN YŌM ḤĀ-fil' },
    ],
    checks: [
      { id: 'iq-a1-11-c1', skill: 'reading', prompt: '«البارحة رحت النجف» یعنی؟', options: ['فردا به نجف می‌روم', 'نجف را دوست دارم', 'از نجف آمدم', 'دیروز به نجف رفتم'], answers: ['دیروز به نجف رفتم'], explanation: '«البارحة» = دیروز؛ «رحت» = رفتم.' },
      { id: 'iq-a1-11-c2', skill: 'listening', audio: 'الجو چان حار هواية', prompt: '«الجو چان حار هواية» را بشنوید؛ یعنی چه؟', options: ['هوا خیلی گرم بود', 'هوا خیلی گرم است', 'هوا سرد است', 'هوا عالی است'], answers: ['هوا خیلی گرم بود'], explanation: '«چان» = بود؛ «هواية» = خیلی.' },
      { id: 'iq-a1-11-c3', skill: 'grammar', prompt: '«دیدم» به عراقی کدام است؟', options: ['گعدت', 'شفت', 'رحت', 'أكلت'], answers: ['شفت'], explanation: '«شفت» = دیدم.' },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // درس ۱۴ (A1): جمع‌بندی گفت‌وگوی واقعی A1 — کپستن
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 'iq-a1-14-a1-real-life-conversations-capstone',
    levelId: 1,
    order: 14,
    section: 'fluency',
    unitId: 'iq-a1-u5',
    unitTitle: 'بخش ۵: گفت‌وگوی واقعی',
    unitTitleAr: 'محادثة حقيقية',
    title: 'جمع‌بندی گفت‌وگوی واقعی A1',
    subtitle: 'از آشنایی تا قرار: گفت‌وگوی پیوسته در زیارت',
    situation: 'یک روز کامل در کربلا: از استقبال تا سفارش غذا و قرار عصر؛ همهٔ A1 را در یک رشتهٔ گفت‌وگو به کار می‌برید.',
    teachingFa:
      'هدف: یعنی پایان A1 — همه‌چیزهایی که آموخته‌اید را پشت سر هم استفاده کنید: از «أهلاً وسهلاً» تا «بكم هذا؟» و «وين الحرم؟».\n' +
      'اگر این گفت‌وگو را روان انجام دهید، برای زندگی روزمره در عراق آماده‌اید.',
    durationMinutes: 10,
    sentences: [
      {
        id: 'iq-a1-14-s1',
        ar: 'أهلاً وسهلاً بيكم بكربلاء',
        fa: 'به کربلا خوش آمدید',
        pronunciation: 'AH-lan wa SA-hlan BEI-kum bi-kar-bi-LĀ',
        pattern: 'تحية ترحيبية',
        vocabulary: [
          { word: 'كربلاء', meaning: 'کربلا', root: 'ك ر ب', core: true },
        ],
      },
      {
        id: 'iq-a1-14-s2',
        ar: 'اسمي رضا وأنا من أصفهان',
        fa: 'اسم من رضاست و اهل اصفهانم',
        pronunciation: 'is-MI RI-ḍa wa a-na min iṣ-fa-HĀN',
        pattern: 'اسمي + من + مكان',
        vocabulary: [
          { word: 'اسمي', meaning: 'اسم من', root: 'س م و', core: true },
        ],
      },
      {
        id: 'iq-a1-14-s3',
        ar: 'أول زيارة لي للعراق',
        fa: 'اولین زیارتم به عراق است',
        pronunciation: 'a-wal zi-yĀ-ra LI lil-ʿI-rāq',
        pattern: 'أول + إضافة',
        vocabulary: [
          { word: 'زيارة', meaning: 'زیارت', root: 'ز و ر', core: true },
        ],
      },
      {
        id: 'iq-a1-14-s4',
        ar: 'أريد أروح للمرقد',
        fa: 'می‌خواهم به مرقد بروم',
        pronunciation: 'a-RID a-rooḥ lil-MAR-qad',
        pattern: 'أريد + مضارع + مكان',
        vocabulary: [
          { word: 'المرقد', meaning: 'حرم/مرقد', root: 'ر ق د', core: true },
        ],
      },
      {
        id: 'iq-a1-14-s5',
        ar: 'بيش التاكسي هنا؟',
        fa: 'تاکسی اینجا چند است؟',
        pronunciation: 'BĒSH it-TĀK-si hi-NĀ?',
        pattern: 'بيش + وسيلة + مكان',
        vocabulary: [
          { word: 'التاكسي', meaning: 'تاکسی', root: 'ت ك س', core: true },
          { word: 'بيش', meaning: 'چند است؟ (بغدادی)', root: 'ش ي ء', core: true },
        ],
      },
      {
        id: 'iq-a1-14-s6',
        ar: 'أريد واحد برياني بلا زحمة',
        fa: 'بی‌زحمت یک بریانی می‌خواهم',
        pronunciation: 'a-RĪD WĀ-ḥid bir-YĀ-ni bi-LĀ ZAḤ-ma',
        pattern: 'أريد + مأكول + بلا زحمة',
        vocabulary: [
          { word: 'برياني', meaning: 'بریانی عراقی', root: 'ب ر ن', core: true },
        ],
      },
      {
        id: 'iq-a1-14-s7',
        ar: 'مو مشكلة، نشوفك باچر بالفندق',
        fa: 'اشکال ندارد؛ فردا در هتل می‌بینمت',
        pronunciation: 'mū MUSH-ki-la, n-SHŪ-fak BĀ-chir bil-FUN-duq',
        pattern: 'مو مشكلة + مضارع + زمان',
        vocabulary: [
          { word: 'مو مشكلة', meaning: 'اشکال ندارد', root: 'ش ك ل', core: true },
          { word: 'نشوفك', meaning: 'می‌بینمت', root: 'ش و ف', core: true },
        ],
      },
      {
        id: 'iq-a1-14-s8',
        ar: 'شكراً على الضيافة والكرم',
        fa: 'ممنون از پذیرایی و مهمان‌نوازی',
        pronunciation: 'SHUK-ran ʿaḍ-ḍi-YĀ-fa wil-KA-ram',
        pattern: 'شكر + سبب',
        vocabulary: [
          { word: 'الضيافة', meaning: 'پذیرایی', root: 'ض ي ف', core: true },
          { word: 'الكرم', meaning: 'مهمان‌نوازی', root: 'ك ر م', core: true },
        ],
      },
    ],
    dialogue: [
      { speaker: 'partner', name: 'موظف الاستقبال', ar: 'أهلاً وسهلاً، هذا أول مرة بينا؟', fa: 'خوش آمدید؛ اولین بارت پیش ماست؟', pronunciation: 'AH-lan wa SAH-lan, HA-tha AW-wal MAR-ra BĒ-na?' },
      { speaker: 'learner', ar: 'إي، أول زيارة لي.', fa: 'بله، اولین زیارتم است.', pronunciation: 'Ē, AW-wal zi-YĀ-ra li' },
      { speaker: 'partner', name: 'موظف الاستقبال', ar: 'وتريد تروح للمرقد هسة لو باچر؟', fa: 'می‌خواهی الان به حرم بروی یا فردا؟', pronunciation: 'w-trĪD t-RŪḤ lil-MAR-gad HES-sa lo BĀ-chir?' },
      { speaker: 'learner', ar: 'أريد أروح هسة، بس الساعة بيش؟', fa: 'می‌خواهم الان بروم؛ ولی ساعت چنده؟', pronunciation: 'a-RĪD a-RŪḤ HES-sa, bas is-SĀ-ʿa BĒSH?' },
      { speaker: 'partner', name: 'موظف الاستقبال', ar: 'الساعة سبعة المغرب، زيارة مقبولة إن شاء الله.', fa: 'ساعت هفت مغرب است، زیارت قبول ان‌شاءالله.', pronunciation: 'is-SĀ-ʿa SAB-ʿa il-MAGH-rib, zi-YĀ-ra mag-BŪ-la in SHĀ allāh' },
      { speaker: 'learner', ar: 'تسلم، هسة أروح. في أمان الله.', fa: 'ممنون، الان می‌روم. خدانگهدار.', pronunciation: 'TIS-lam, HES-sa a-RŪḤ. fi a-MĀN il-LĀH' },
    ],
    checks: [
      { id: 'iq-a1-14-c1', skill: 'reading', prompt: '«أهلاً وسهلاً بكم بكربلاء» یعنی؟', options: ['کربلا دور است', 'کربلا را دوست دارم', 'به کربلا خوش آمدید', 'از کربلا آمده‌ام'], answers: ['به کربلا خوش آمدید'], explanation: '«أهلاً وسهلاً» = خوش آمدید.' },
      { id: 'iq-a1-14-c2', skill: 'listening', audio: 'بيش التاكسي هنا؟', prompt: '«بيش التاكسي هنا؟» را بشنوید؛ یعنی چه؟', options: ['تاکسی کجاست؟', 'تاکسی چیست؟', 'تاکسی هست؟', 'تاکسی اینجا چند است؟'], answers: ['تاکسی اینجا چند است؟'], explanation: '«بيش» = چند است؛ «هنا» = اینجا.' },
      { id: 'iq-a1-14-c3', skill: 'grammar', prompt: '«می‌خواهم به مرقد بروم» به عراقی کدام است؟', options: ['أريد أروح للمرقد', 'رحت للمرقد', 'أنا بالمرقد', 'مرقد چبير هواية'], answers: ['أريد أروح للمرقد'], explanation: '«أريد أروح» = می‌خواهم بروم.' },
      { id: 'iq-a1-14-c4', skill: 'writing', prompt: '«تشکر از پذیرایی» به عراقی کدام است؟', options: ['شكراً على الباب', 'شكراً على الضيافة', 'شكراً على التاكسي', 'شكراً على الكرسي'], answers: ['شكراً على الضيافة'], explanation: '«الضيافة» = پذیرایی.' },
    ],
  },
];
