import type { A1SkillTask } from './a1Skills';

/** Authored A2 skill tasks for the Istanbul Turkish ladder (level 2): all
 * foundation and survival lessons. One listening passage and one reading
 * passage per lesson; passages are fresh sentences built around the lesson's
 * own vocabulary — never a copy of a lesson sentence. */
export const TURKISH_A2_SKILLS: Readonly<Record<string, readonly A1SkillTask[]>> = {
  'tr-a2-f-01-present-vs-aorist': [
    { kind: 'listening', passage: 'Genelde çay içerim ama şu anda kahve içiyorum.', promptFa: 'الان چه می‌نوشد؟', choices: ['قهوه', 'چای', 'آب'], correctIndex: 0, explanationFa: '«şu anda kahve içiyorum» یعنی همین الان دارم قهوه می‌نوشم.' },
    { kind: 'reading', passage: 'Ben her gün çalışıyorum ama şu anda evdeyim ve dinleniyorum.', promptFa: 'الان کجا است؟', choices: ['خانه', 'اداره', 'پارک'], correctIndex: 0, explanationFa: '«şu anda evdeyim» یعنی الان در خانه هستم.' },
  ],
  'tr-a2-f-02-habits-vs-now': [
    { kind: 'listening', passage: 'Her sabah kahve içerim; şu anda ise çay içiyorum.', promptFa: 'الان چه می‌نوشد؟', choices: ['چای', 'قهوه', 'آب‌میوه'], correctIndex: 0, explanationFa: '«şu anda ise çay içiyorum» یعنی اما همین الان چای می‌نوشم.' },
    { kind: 'reading', passage: 'Çocuklar genellikle bahçede oynar ama şimdi içeride kitap okuyorlar.', promptFa: 'بچه‌ها الان کجا هستند؟', choices: ['داخل خانه', 'حیاط', 'مدرسه'], correctIndex: 0, explanationFa: '«şimdi içeride kitap okuyorlar» یعنی الان داخل خانه کتاب می‌خوانند.' },
  ],
  'tr-a2-f-03-definite-past': [
    { kind: 'listening', passage: 'Dün sabah erken kalktım. Akşam eve geç geldim.', promptFa: 'صبح چه کار کرد؟', choices: ['زود بیدار شد', 'دیر بیدار شد', 'اصلاً بیدار نشد'], correctIndex: 0, explanationFa: '«Dün sabah erken kalktım» یعنی دیروز صبح زود بیدار شدم.' },
    { kind: 'reading', passage: 'Geçen ay taşındık. Yeni evimiz çok güzeldi ve mahalle sakindi.', promptFa: 'چه اتفاقی ماه گذشته افتاد؟', choices: ['اسباب‌کشی کردند', 'ازدواج کردند', 'به سفر رفتند'], correctIndex: 0, explanationFa: '«Geçen ay taşındık» یعنی ماه گذشته اسباب‌کشی کردیم.' },
  ],
  'tr-a2-f-04-reported-past': [
    { kind: 'listening', passage: 'Duydum ki dün gece yağmur yağmış.', promptFa: 'چه چیزی شنیده؟', choices: ['دیشب باران آمده', 'دیشب برف آمده', 'دیشب هوا خیلی گرم بوده'], correctIndex: 0, explanationFa: '«yağmur yağmış» یعنی (طبق گزارش) باران باریده.' },
    { kind: 'reading', passage: 'Uçak seferimiz ertelenmiş. Havalimanında bekliyoruz.', promptFa: 'چه اتفاقی برای پرواز افتاده؟', choices: ['به تعویق افتاده', 'لغو شده', 'زودتر از موعد'], correctIndex: 0, explanationFa: '«ertelenmiş» یعنی به تعویق افتاده.' },
  ],
  'tr-a2-f-05-experiences-completed': [
    { kind: 'listening', passage: 'Bu restorana daha önce gelmedim. İlk kez deniyorum.', promptFa: 'چندمین بار است که به این رستوران می‌آید؟', choices: ['اولین بار', 'دومین بار', 'سومین بار'], correctIndex: 0, explanationFa: '«İlk kez deniyorum» یعنی اولین بار است که امتحان می‌کنم.' },
    { kind: 'reading', passage: 'Şimdiye kadar üç kez Ankara’ya gittim. İki defa uçakla, bir kez otobüsle gittim.', promptFa: 'چند بار با هواپیما رفته؟', choices: ['دو بار', 'یک بار', 'سه بار'], correctIndex: 0, explanationFa: '«İki defa uçakla» یعنی دو بار با هواپیما.' },
  ],
  'tr-a2-f-06-future-tense': [
    { kind: 'listening', passage: 'Yarın İstanbul’a gideceğim. Trenle gideceğim çünkü uçak bileti pahalı.', promptFa: 'فردا کجا می‌رود؟', choices: ['استانبول', 'آنکارا', 'ازمیر'], correctIndex: 0, explanationFa: '«Yarın İstanbul’a gideceğim» یعنی فردا به استانبول می‌روم.' },
    { kind: 'reading', passage: 'Gelecek ay taşınacağız. Evimiz çok büyük olacak.', promptFa: 'ماه آینده چه اتفاقی می‌افتد؟', choices: ['اسباب‌کشی می‌کنند', 'به سفر می‌روند', 'تعمیر خانه می‌کنند'], correctIndex: 0, explanationFa: '«Gelecek ay taşınacağız» یعنی ماه آینده اسباب‌کشی می‌کنیم.' },
  ],
  'tr-a2-f-07-decisions-predictions': [
    { kind: 'listening', passage: 'Büyük ihtimalle yarın yağmur yağacak. Şemsiyeni al.', promptFa: 'به نظر گوینده چه می‌شود؟', choices: ['احتمالاً باران می‌بارد', 'احتمالاً آفتابی می‌شود', 'احتمالاً باد شدید می‌آید'], correctIndex: 0, explanationFa: '«Büyük ihtimalle yarın yağmur yağacak» یعنی به احتمال زیاد فردا باران می‌بارد.' },
    { kind: 'reading', passage: 'Yakında tatile çıkmayı düşünüyorum ama henüz karar vermedim.', promptFa: 'گوینده دربارهٔ چه چیزی فکر می‌کند؟', choices: ['تعطیلات', 'کار', 'خانه'], correctIndex: 0, explanationFa: '«tatile çıkmayı düşünüyorum» یعنی به تعطیلات رفتن فکر می‌کنم.' },
  ],
  'tr-a2-f-08-comparisons-superlatives': [
    { kind: 'listening', passage: 'Bu şehir eski hâlinden daha sakin. Otobüs çok daha hızlı şimdi.', promptFa: 'چه چیزی سریع‌تر شده؟', choices: ['اتوبوس', 'قطار', 'مترو'], correctIndex: 0, explanationFa: '«Otobüs çok daha hızlı» یعنی اتوبوس خیلی سریع‌تر شده.' },
    { kind: 'reading', passage: 'Bu otel diğerlerinden daha uygun fiyatlı ve çok konforlu.', promptFa: 'این هتل نسبت به بقیه چگونه است؟', choices: ['ارزان و راحت', 'گران و نامناسب', 'بزرگ و لوکس'], correctIndex: 0, explanationFa: '«daha uygun fiyatlı ve çok konforlu» یعنی ارزان‌تر و خیلی راحت.' },
  ],
  'tr-a2-f-09-quantifiers': [
    { kind: 'listening', passage: 'Masada biraz ekmek ve birkaç tabak var. Daha fazla sandalye lazım.', promptFa: 'چه چیزی کم است؟', choices: ['صندلی', 'بشقاب', 'نان'], correctIndex: 0, explanationFa: '«Daha fazla sandalye lazım» یعنی صندلی بیشتری لازم است.' },
    { kind: 'reading', passage: 'Bu mağazada çok çeşitli meyveler var. En çok elma satılıyor.', promptFa: 'کدام میوه بیشتر فروخته می‌شود؟', choices: ['سیب', 'پرتقال', 'موز'], correctIndex: 0, explanationFa: '«En çok elma satılıyor» یعنی سیب از همه بیشتر فروخته می‌شود.' },
  ],
  'tr-a2-f-10-possessive-relations': [
    { kind: 'listening', passage: 'Kardeşimin odası deniz manzaralı. Benim odam bahçeye bakıyor.', promptFa: 'اتاق چه کسی چشم‌انداز دریا دارد؟', choices: ['خواهرم/برادرم', 'پدرم', 'مادرم'], correctIndex: 0, explanationFa: '«Kardeşimin odası deniz manzaralı» یعنی اتاق برادر/خواهرم چشم‌انداز دریا دارد.' },
    { kind: 'reading', passage: 'Eve girmeden önce evin anahtarını çantamda buldum.', promptFa: 'کلید خانه را کجا پیدا کرد؟', choices: ['در کیفش', 'در جیبش', 'روی میز'], correctIndex: 0, explanationFa: '«evin anahtarını çantamda buldum» یعنی کلید خانه را در کیفم پیدا کردم.' },
  ],
  'tr-a2-f-11-necessity-prohibition': [
    { kind: 'listening', passage: 'Hastanede sigara içmek yasaktır. Lütfen dışarıda için.', promptFa: 'در بیمارستان چه چیزی ممنوع است؟', choices: ['سیگار کشیدن', 'غذا خوردن', 'تلفن زدن'], correctIndex: 0, explanationFa: '«sigara içmek yasaktır» یعنی سیگار کشیدن ممنوع است.' },
    { kind: 'reading', passage: 'Bu işi bugün bitirmek zorundayız. Yarın tatil başlıyor.', promptFa: 'چرا امروز باید کار را تمام کنند؟', choices: ['چون فردا تعطیلی است', 'چون مدیر عصبانی است', 'چون مشتری منتظر است'], correctIndex: 0, explanationFa: '«Yarın tatil başlıyor» یعنی فردا تعطیلی شروع می‌شود.' },
  ],
  'tr-a2-f-12-advice-suggestions': [
    { kind: 'listening', passage: 'Boğazın ağrıyorsa doktora gitmelisin. Dinlenmek iyi olur.', promptFa: 'توصیهٔ گوینده چیست؟', choices: ['به پزشک برود و استراحت کند', 'دارو بخورد و بدود', 'بیمارستان بستری شود'], correctIndex: 0, explanationFa: '«doktora gitmelisin. Dinlenmek iyi olur» یعنی باید به پزشک بروی؛ استراحت کردن خوب است.' },
    { kind: 'reading', passage: 'Bu filmi görmelisin. Bence çok iyi.', promptFa: 'گوینده دربارهٔ فیلم چه می‌گوید؟', choices: ['حتماً ببینی', 'نبینی بهتر است', 'فقط اگر وقت داشتی'], correctIndex: 0, explanationFa: '«Bu filmi görmelisin» یعنی حتماً این فیلم را ببین.' },
  ],
  'tr-a2-f-13-ability-possibility-permission': [
    { kind: 'listening', passage: 'Maalesef toplantıya katılamıyorum. Yarın olabilir mi?', promptFa: 'طرف چه می‌خواهد؟', choices: ['جلسه به فردا موکول شود', 'جلسه لغو شود', 'جلسه زودتر برگزار شود'], correctIndex: 0, explanationFa: '«Yarın olabilir mi?» یعنی آیا فردا ممکن است؟ (یعنی فردا برگزار شود؟)' },
    { kind: 'reading', passage: 'Bu soruyu anlayabiliyorum ama cevabı yazamadım.', promptFa: 'مشکل طرف چیست؟', choices: ['جواب را ننوشته', 'سوال را نفهمیده', 'وقت نداشته'], correctIndex: 0, explanationFa: '«cevabı yazamadım» یعنی نتوانستم جواب را بنویسم.' },
  ],
  'tr-a2-f-14-wishes-preferences-likes': [
    { kind: 'listening', passage: 'Bugün dinlenmek istiyorum. Hiçbir yere gitmek istemiyorum.', promptFa: 'امروز چه می‌خواهد؟', choices: ['استراحت کند', 'به سینما برود', 'خرید کند'], correctIndex: 0, explanationFa: '«Bugün dinlenmek istiyorum» یعنی امروز می‌خواهم استراحت کنم.' },
    { kind: 'reading', passage: 'Ben yürümeyi tercih ederim. Araba kullanmayı sevmiyorum.', promptFa: 'طرف چه چیزی را ترجیح می‌دهد؟', choices: ['پیاده‌روی', 'رانندگی', 'دوچرخه‌سواری'], correctIndex: 0, explanationFa: '«Ben yürümeyi tercih ederim» یعنی من پیاده‌روی را ترجیح می‌دهم.' },
  ],
  'tr-a2-f-15-cause-and-effect': [
    { kind: 'listening', passage: 'Bugün işe geç kaldım çünkü otobüs gelmedi.', promptFa: 'چرا دیر رسید؟', choices: ['اتوبوس نیامد', 'ترافیک بود', 'ساعت زنگ نخورد'], correctIndex: 0, explanationFa: '«çünkü otobüs gelmedi» یعنی چون اتوبوس نیامد.' },
    { kind: 'reading', passage: 'Fazla mesai yaptığım için çok yorgunum. Bu yüzden erken yatacağım.', promptFa: 'چرا زود می‌خوابد؟', choices: ['چون اضافه‌کاری کرده و خسته است', 'چون فردا صبح کلاس دارد', 'چون مریض است'], correctIndex: 0, explanationFa: '«Fazla mesai yaptığım için çok yorgunum» یعنی چون اضافه‌کاری کرده‌ام خیلی خسته‌ام.' },
  ],
  'tr-a2-f-16-simple-conditionals': [
    { kind: 'listening', passage: 'Boş vaktiniz varsa bize katılın, birlikte çıkarsak çok eğleniriz.', promptFa: 'شرط پیوستن به آن‌ها چیست؟', choices: ['وقت آزاد داشتن', 'پول داشتن', 'دعوت‌نامه داشتن'], correctIndex: 0, explanationFa: '«Boş vaktiniz varsa» یعنی اگر وقت آزاد دارید.' },
    { kind: 'reading', passage: 'Sorunuz olursa çekinmeden sorun. Size yardımcı oluruz.', promptFa: 'اگر سوالی داشتند چه کنند؟', choices: ['بپرسند', 'صبر کنند', 'به خانه بروند'], correctIndex: 0, explanationFa: '«Sorunuz olursa çekinmeden sorun» یعنی اگر سوالی داشتید بدون تردید بپرسید.' },
  ],
  'tr-a2-f-17-sequence-of-events': [
    { kind: 'listening', passage: 'Önce toplantıya gideceğim, daha sonra spora gideceğim.', promptFa: 'اول به کجا می‌رود؟', choices: ['جلسه', 'ورزش', 'خانه'], correctIndex: 0, explanationFa: '«Önce toplantıya gideceğim» یعنی اول به جلسه می‌روم.' },
    { kind: 'reading', passage: 'Yemekten önce ellerimizi yıkarız, yemekten sonra çay içeriz.', promptFa: 'بعد از غذا چه می‌کنند؟', choices: ['چای می‌نوشند', 'دست می‌شویند', 'می‌خوابند'], correctIndex: 0, explanationFa: '«yemekten sonra çay içeriz» یعنی بعد از غذا چای می‌نوشیم.' },
  ],
  'tr-a2-f-18-adverbs-frequency-time-degree': [
    { kind: 'listening', passage: 'Sık sık yürüyüşe çıkarım ama nadiren spor salonuna giderim.', promptFa: 'هر چند وقت یک‌بار باشگاه می‌رود؟', choices: ['خیلی به‌ندرت', 'هر روز', 'هر هفته'], correctIndex: 0, explanationFa: '«nadiren spor salonuna giderim» یعنی خیلی به‌ندرت باشگاه می‌روم.' },
    { kind: 'reading', passage: 'Az önce geldim, henüz çantamı açmadım.', promptFa: 'چه زمانی رسیده؟', choices: ['همین چند لحظه پیش', 'دیروز', 'صبح زود'], correctIndex: 0, explanationFa: '«Az önce geldim» یعنی همین چند لحظه پیش رسیدم.' },
  ],
  'tr-a2-f-19-infinitives-verbal-nouns': [
    { kind: 'listening', passage: 'Gitar çalmaya başladım. Her gün bir saat pratik yapıyorum.', promptFa: 'چه چیزی را تازه شروع کرده؟', choices: ['گیتار زدن', 'پیانو زدن', 'آواز خواندن'], correctIndex: 0, explanationFa: '«Gitar çalmaya başladım» یعنی تازه گیتار زدن را شروع کرده‌ام.' },
    { kind: 'reading', passage: 'Ders çalışmayı öğrendim; artık ertelemiyorum.', promptFa: 'چه چیزی را یاد گرفته؟', choices: ['درس خواندن منظم', 'تندخوانی', 'برنامه‌ریزی مالی'], correctIndex: 0, explanationFa: '«Ders çalışmayı öğrendim» یعنی یاد گرفتم درست درس بخوانم.' },
  ],
  'tr-a2-f-20-compound-sentences': [
    { kind: 'listening', passage: 'İşe giderken kitap okurum ya da müzik dinlerim.', promptFa: 'در راه چه کار می‌کند؟', choices: ['کتاب می‌خواند یا موسیقی گوش می‌دهد', 'می‌خوابد', 'با تلفن حرف می‌زند'], correctIndex: 0, explanationFa: '«kitap okurum ya da müzik dinlerim» یعنی کتاب می‌خوانم یا موسیقی گوش می‌دهم.' },
    { kind: 'reading', passage: 'Markete uğrayıp alışveriş yaptım, sonra eve döndüm.', promptFa: 'سر راه کجا رفت؟', choices: ['سوپرمارکت', 'بانک', 'اداره پست'], correctIndex: 0, explanationFa: '«Markete uğrayıp» یعنی سر راه به فروشگاه سر زدم.' },
  ],
  'tr-a2-f-21-purpose-and-reason': [
    { kind: 'listening', passage: 'İngilizcemi düzeltmek için kursa gidiyorum.', promptFa: 'چرا به کلاس می‌رود؟', choices: ['برای بهتر کردن انگلیسی‌اش', 'برای دوست پیدا کردن', 'برای تفریح'], correctIndex: 0, explanationFa: '«İngilizcemi düzeltmek için» یعنی برای تقویت انگلیسی‌ام.' },
    { kind: 'reading', passage: 'Üşütmemek için mont aldım. Hava çok soğuk.', promptFa: 'چرا کاپشن خریده؟', choices: ['برای اینکه سرما نخورد', 'چون ارزان بوده', 'چون مد بود'], correctIndex: 0, explanationFa: '«Üşütmemek için» یعنی برای اینکه سرما نخورم.' },
  ],
  'tr-a2-f-22-common-conjunctions': [
    { kind: 'listening', passage: 'Sinemaya gitmek istiyorum ama biletler tükendi.', promptFa: 'چرا به سینما نمی‌رود؟', choices: ['بلیت‌ها تمام شده', 'وقت ندارد', 'حالش خوب نیست'], correctIndex: 0, explanationFa: '«biletler tükendi» یعنی بلیت‌ها تمام شده‌اند.' },
    { kind: 'reading', passage: 'Bu kitap hem öğretici hem de eğlenceli. Üstelik çok ucuz.', promptFa: 'چه ویژگی‌ای از کتاب گفته؟', choices: ['هم آموزنده است هم ارزان', 'فقط آموزنده است', 'فقط گران است'], correctIndex: 0, explanationFa: '«hem öğretici hem de eğlenceli... üstelik çok ucuz» یعنی هم آموزنده و سرگرم‌کننده است و علاوه بر آن خیلی ارزان.' },
  ],
  'tr-a2-f-23-indirect-speech-basics': [
    { kind: 'listening', passage: 'Ayşe, yarın geleceğini söyledi.', promptFa: 'آیشه چه گفته؟', choices: ['فردا می‌آید', 'فردا نمی‌آید', 'دیر می‌آید'], correctIndex: 0, explanationFa: '«geleceğini söyledi» یعنی گفت که فردا می‌آید.' },
    { kind: 'reading', passage: 'Doktor dinlenmemi tavsiye etti. Üç gün evde kalmalıyım.', promptFa: 'پزشک چه توصیه‌ای کرد؟', choices: ['سه روز استراحت کند', 'ورزش کند', 'به بیمارستان برود'], correctIndex: 0, explanationFa: '«dinlenmemi tavsiye etti» یعنی توصیه کرد استراحت کنم.' },
  ],
  'tr-a2-f-24-cases-and-possessives': [
    { kind: 'listening', passage: 'Mesajımı görmedin mi? Sana az önce yazdım.', promptFa: 'چه چیزی را هنوز ندیده؟', choices: ['پیام', 'ایمیل', 'نامه'], correctIndex: 0, explanationFa: '«Mesajımı görmedin mi?» یعنی پیامم را ندیدی؟' },
    { kind: 'reading', passage: 'Kardeşine adresini verdim. Yarın bize gelecek.', promptFa: 'آدرس را به چه کسی داده؟', choices: ['خواهر/برادرش', 'دوستش', 'همکارش'], correctIndex: 0, explanationFa: '«Kardeşine adresini verdim» یعنی آدرسم را به برادر/خواهرم دادم.' },
  ],
  'tr-a2-f-25-multipart-questions-negation': [
    { kind: 'listening', passage: 'Nakit mi kart mı? — Kartla ödeyeceğim.', promptFa: 'با چه پرداخت می‌کند؟', choices: ['کارت', 'نقد', 'چک'], correctIndex: 0, explanationFa: '«Kartla ödeyeceğim» یعنی با کارت پرداخت می‌کنم.' },
    { kind: 'reading', passage: 'Bugün müsait değilim, yarın da olmayabilirim. Sadece hafta içi öğleden sonra müsaitim.', promptFa: 'کدام زمان آزاد است؟', choices: ['عصرهای روزهای هفته', 'تمام هفته', 'فقط آخر هفته'], correctIndex: 0, explanationFa: '«Sadece hafta içi öğleden sonra müsaitim» یعنی فقط عصرهای روزهای هفته آزادم.' },
  ],
  'tr-a2-f-26-vowel-harmony-suffix-mastery': [
    { kind: 'listening', passage: 'Gözlüklerimi mutfakta mı unuttum? Bulamıyorum.', promptFa: 'عینکش را کجا گم کرده؟', choices: ['در آشپزخانه', 'در اتاق', 'در ماشین'], correctIndex: 0, explanationFa: '«Gözlüklerimi mutfakta mı unuttum?» یعنی عینکم را در آشپزخانه جا گذاشتم؟' },
    { kind: 'reading', passage: 'Çiçekçiden üç kırmızı gül aldım. Anneme hediye edeceğim.', promptFa: 'از گل‌فروشی چه خریده؟', choices: ['سه گل رز قرمز', 'یک دسته گل', 'گلدان'], correctIndex: 0, explanationFa: '«üç kırmızı gül aldım» یعنی سه گل رز قرمز خریدم.' },
  ],
  'tr-a2-s-01-past-experiences-events': [
    { kind: 'listening', passage: 'Bodrum’a feribotla gittik. Yolculuk boyunca yağmur yağdı.', promptFa: 'با چه وسیله‌ای به بدروم رفتند؟', choices: ['با کشتی', 'با هواپیما', 'با ماشین'], correctIndex: 0, explanationFa: '«feribotla gittik» یعنی با کشتی (فری‌بوت) رفتیم.' },
    { kind: 'reading', passage: 'Vardığımızda hava açıktı ve güneş parlıyordu. Çok verimli bir tatil oldu.', promptFa: 'هوا هنگام رسیدن چگونه بود؟', choices: ['آفتابی', 'بارانی', 'برفی'], correctIndex: 0, explanationFa: '«hava açıktı ve güneş parlıyordu» یعنی هوا باز و آفتاب می‌تابید.' },
  ],
  'tr-a2-s-02-memories-personal-events': [
    { kind: 'listening', passage: 'Çocukluğumda yazları köyde geçirirdik. Akşamları büyükbabamla sohbet ederdik.', promptFa: 'تابستان‌ها را کجا می‌گذراند؟', choices: ['روستا', 'شهر بزرگ', 'کنار دریا'], correctIndex: 0, explanationFa: '«yazları köyde geçirirdik» یعنی تابستان‌ها را در روستا می‌گذراندیم.' },
    { kind: 'reading', passage: 'Mezun olduğum gün çok mutluydum. Ailem bana sürpriz yapmıştı.', promptFa: 'خانواده چه کار کرده بودند؟', choices: ['غافلگیری کرده بودند', 'مهمانی گرفته بودند', 'هدیه خریده بودند'], correctIndex: 0, explanationFa: '«Ailem bana sürpriz yapmıştı» یعنی خانواده‌ام برایم غافلگیری کرده بودند.' },
  ],
  'tr-a2-s-03-future-plans-appointments': [
    { kind: 'listening', passage: 'Öğleden sonra doktor randevum var. Sabah müsaitim.', promptFa: 'چه زمانی آزاد است؟', choices: ['صبح', 'بعد از ظهر', 'شب'], correctIndex: 0, explanationFa: '«Sabah müsaitim» یعنی صبح آزاد هستم.' },
    { kind: 'reading', passage: 'Salı günü toplantıya katılacağız. Uygun olursa erkenden buluşalım.', promptFa: 'چه روزی جلسه است؟', choices: ['سه‌شنبه', 'دوشنبه', 'چهارشنبه'], correctIndex: 0, explanationFa: '«Salı günü toplantıya katılacağız» یعنی سه‌شنبه در جلسه شرکت می‌کنیم.' },
  ],
  'tr-a2-s-04-inviting-coordinating-plans': [
    { kind: 'listening', passage: 'Bu cumartesi evde toplanıyoruz. Gelir misin?', promptFa: 'دعوت برای چیست؟', choices: ['جمع شدن آخر هفته در خانه', 'مهمانی رسمی', 'سفر گروهی'], correctIndex: 0, explanationFa: '«Bu cumartesi evde toplanıyoruz» یعنی این شنبه در خانه جمع می‌شویم.' },
    { kind: 'reading', passage: 'Memnuniyetle gelirim. Yanımda ne getireyim? — Zahmet etme.', promptFa: 'طرف مقابل چه پاسخ داد؟', choices: ['ممنون، اما چیزی نیاور', 'حتماً بیاور', 'دیرتر بیا'], correctIndex: 0, explanationFa: '«Zahmet etme» یعنی زحمت نکش.' },
  ],
  'tr-a2-s-05-shopping-comparing-goods': [
    { kind: 'listening', passage: 'Bu ceket pamuklu ve çok dayanıklı. Ayrıca iki yıl garanti süresi var.', promptFa: 'دربارهٔ کاپشن چه گفته؟', choices: ['نخی و مقاوم است و دو سال گارانتی دارد', 'ارزان است', 'مد جدید است'], correctIndex: 0, explanationFa: '«pamuklu ve çok dayanıklı... iki yıl garanti süresi var» یعنی نخی و خیلی مقاوم است و دو سال گارانتی دارد.' },
    { kind: 'reading', passage: 'Bu üründe indirim var ve taksit imkanı da var.', promptFa: 'چه مزیتی دارد؟', choices: ['تخفیف و امکان اقساط', 'فقط تخفیف', 'فقط اقساط'], correctIndex: 0, explanationFa: '«indirim var ve taksit imkanı da var» یعنی تخفیف دارد و امکان اقساط هم هست.' },
  ],
  'tr-a2-s-06-returning-items-shopping-issues': [
    { kind: 'listening', passage: 'Bu telefon arızalı çıktı. İade etmek istiyorum.', promptFa: 'مشکل گوشی چیست؟', choices: ['معیوب است', 'خط و خش دارد', 'گران است'], correctIndex: 0, explanationFa: '«arızalı çıktı» یعنی معیوب بیرون آمد.' },
    { kind: 'reading', passage: 'Ürünü değiştirebilir miyim? Etiketi hâlâ üzerinde ve iade süresi dolmadı.', promptFa: 'چرا می‌تواند تعویض کند؟', choices: ['چون برچسب دارد و مهلت قانونی تمام نشده', 'چون رسید دارد', 'چون خیلی گران خریده'], correctIndex: 0, explanationFa: '«Etiketi hâlâ üzerinde ve iade süresi dolmadı» یعنی برچسب هنوز روی آن است و مهلت بازگرداندن تمام نشده.' },
  ],
  'tr-a2-s-07-ordering-food-dietary-preferences': [
    { kind: 'listening', passage: 'İçinde kuruyemiş var mı? Alerjim var.', promptFa: 'چرا دربارهٔ مواد داخل غذا می‌پرسد؟', choices: ['حساسیت غذایی دارد', 'رژیم دارد', 'نمی‌پسندد'], correctIndex: 0, explanationFa: '«İçinde kuruyemiş var mı? Alerjim var» یعنی داخلش آجیل دارد؟ حساسیت دارم.' },
    { kind: 'reading', passage: 'Acısız olsun lütfen. Sosu ayrı bir kapta getirin.', promptFa: 'سس را چگونه می‌خواهد؟', choices: ['جدا در ظرف دیگر', 'روی غذا', 'اصلاً نباشد'], correctIndex: 0, explanationFa: '«Sosu ayrı bir kapta getirin» یعنی سس را در ظرف جدا بیارید.' },
  ],
  'tr-a2-s-08-hotel-booking-changes': [
    { kind: 'listening', passage: 'İki gece oda ayırtmak istiyorum. Kahvaltı dahil mi?', promptFa: 'چه چیزی می‌پرسد؟', choices: ['صبحانه شامل است یا نه', 'قیمت اتاق', 'ساعت تحویل اتاق'], correctIndex: 0, explanationFa: '«Kahvaltı dahil mi?» یعنی صبحانه شامل است؟' },
    { kind: 'reading', passage: 'Giriş tarihini değiştirmek istiyorum. Ücretsiz iptal edebilir miyim?', promptFa: 'چه چیزی را می‌خواهد تغییر دهد؟', choices: ['تاریخ ورود', 'نوع اتاق', 'تعداد نفرات'], correctIndex: 0, explanationFa: '«Giriş tarihini değiştirmek istiyorum» یعنی می‌خواهم تاریخ ورود را تغییر دهم.' },
  ],
  'tr-a2-s-09-travel-planning-tourist-info': [
    { kind: 'listening', passage: 'Müze ziyaret saatleri nedir? Sıra beklememek için sabah erken gelmek istiyoruz.', promptFa: 'چرا صبح زود می‌خواهند بروند؟', choices: ['برای اینکه صف نکشند', 'چون موزه زود بسته می‌شود', 'چون ورود رایگان است'], correctIndex: 0, explanationFa: '«Sıra beklememek için» یعنی برای اینکه منتظر نوبت نباشیم.' },
    { kind: 'reading', passage: 'Rehberli tur kaç dakikada bir kalkıyor? Haritasını da alabilir miyiz?', promptFa: 'چه چیزی می‌پرسد؟', choices: ['فاصله زمانی تور و نقشه', 'قیمت تور', 'زبان تور'], correctIndex: 0, explanationFa: '«kaç dakikada bir» یعنی هر چند دقیقه یک‌بار؛ «haritasını» یعنی نقشه‌اش را.' },
  ],
  'tr-a2-s-10-giving-directions': [
    { kind: 'listening', passage: 'Düz devam edin, ikinci ışıktan sola dönün. Müze tam yanınızda olacak.', promptFa: 'بعد از چراغ دوم چه کند؟', choices: ['به چپ بپیچد', 'مستقیم برود', 'به راست بپیچد'], correctIndex: 0, explanationFa: '«ikinci ışıktan sola dönün» یعنی از چراغ دوم به چپ بپیچید.' },
    { kind: 'reading', passage: 'Üst geçidi kullanın. Metro için bir kez aktarma yapmanız gerekiyor.', promptFa: 'برای مترو چه باید کرد؟', choices: ['یک بار خط عوض کرد', 'دو بار خط عوض کرد', 'پیاده رفت'], correctIndex: 0, explanationFa: '«bir kez aktarma yapmanız gerekiyor» یعنی باید یک بار خط عوض کنید.' },
  ],
  'tr-a2-s-11-health-problems-symptoms': [
    { kind: 'listening', passage: 'İki gündür öksürüyorum ve dün akşamdan beri midem bulandı.', promptFa: 'چند روز است سرفه می‌کند؟', choices: ['دو روز', 'یک روز', 'یک هفته'], correctIndex: 0, explanationFa: '«İki gündür öksürüyorum» یعنی دو روز است سرفه می‌کنم.' },
    { kind: 'reading', passage: 'Başım ağrıyor. Bir ağrı kesici alabilir miyim? Tansiyon ilacımla sorun olur mu?', promptFa: 'نگران چه چیزی است؟', choices: ['تداخل داروها', 'حساسیت', 'دوز دارو'], correctIndex: 0, explanationFa: '«Tansiyon ilacımla sorun olur mu?» یعنی با داروی فشارخونم مشکل ایجاد می‌کند؟' },
  ],
  'tr-a2-s-12-health-simple-advice': [
    { kind: 'listening', passage: 'Bu ilacı tok karnına, günde iki kez alın. Bol su için.', promptFa: 'دارو را چطور بخورد؟', choices: ['بعد از غذا روزی دو بار', 'با شکم خالی روزی یک بار', 'هر ساعت'], correctIndex: 0, explanationFa: '«tok karnına, günde iki kez» یعنی بعد از غذا، روزی دو بار.' },
    { kind: 'reading', passage: 'Düzenli uyku bağışıklığa çok faydalıdır. İyileşene kadar dinlenin.', promptFa: 'بهبودی چه چیز کمک می‌کند؟', choices: ['خواب منظم و استراحت', 'ورزش سنگین', 'غذای چرب'], correctIndex: 0, explanationFa: '«Düzenli uyku... faydalıdır» یعنی خواب منظم خیلی مفید است.' },
  ],
  'tr-a2-s-13-workplace-conversations-duties': [
    { kind: 'listening', passage: 'Bu projeden ben sorumluyum. Teslim tarihi cuma.', promptFa: 'مسئول پروژه چه کسی است و مهلت کی است؟', choices: ['گوینده — جمعه', 'همکارش — دوشنبه', 'مدیر — چهارشنبه'], correctIndex: 0, explanationFa: '«ben sorumluyum. Teslim tarihi cuma» یعنی من مسئولم؛ مهلت تحویل جمعه است.' },
    { kind: 'reading', passage: 'Dosyayı çevrim içi paylaşıyoruz. Toplantıdan önce gözden geçirebilir misiniz?', promptFa: 'چه کاری را از طرف می‌خواهد؟', choices: ['فایل را پیش از جلسه مرور کند', 'فایل را ارسال کند', 'جلسه بگذارد'], correctIndex: 0, explanationFa: '«Toplantıdan önce gözden geçirebilir misiniz?» یعنی پیش از جلسه می‌توانید مرور کنید؟' },
  ],
  'tr-a2-s-14-study-educational-programs': [
    { kind: 'listening', passage: 'Bilgisayar mühendisliği bölümünde okuyorum. Seçmeli ders olarak fotoğrafçılık alıyorum.', promptFa: 'رشتهٔ تحصیلی طرف چیست؟', choices: ['مهندسی کامپیوتر', 'مهندسی برق', 'معماری'], correctIndex: 0, explanationFa: '«Bilgisayar mühendisliği bölümünde okuyorum» یعنی در رشتۀ مهندسی کامپیوتر می‌خوانم.' },
    { kind: 'reading', passage: 'Vize sınavları gelecek hafta başlıyor. Danışman hocamla görüşeceğim.', promptFa: 'هفته آینده چه خبر است؟', choices: ['امتحان‌های میان‌ترم', 'شروع تعطیلات', 'پروژه پایانی'], correctIndex: 0, explanationFa: '«Vize sınavları gelecek hafta başlıyor» یعنی امتحان‌های میان‌ترم هفته آینده شروع می‌شود.' },
  ],
  'tr-a2-s-15-stating-problems-asking-solutions': [
    { kind: 'listening', passage: 'Hesabıma giremiyorum. Şifre hatalı diyor.', promptFa: 'مشکل چیست؟', choices: ['رمز عبور اشتباه است', 'اینترنت قطع است', 'حساب مسدود است'], correctIndex: 0, explanationFa: '«Şifre hatalı diyor» یعنی می‌گوید رمز عبور اشتباه است.' },
    { kind: 'reading', passage: 'Bankamatikte hata veriyor ve para ödenmemiş görünüyor. Sonuçlandırabilir misiniz?', promptFa: 'چه اتفاقی افتاده؟', choices: ['خودپرداز ایراد داده و پول پرداخت نشده', 'کارت بلعیده شده', 'حساب خالی است'], correctIndex: 0, explanationFa: '«hata veriyor ve para ödenmemiş» یعنی ایراد می‌دهد و پول پرداخت نشده است.' },
  ],
  'tr-a2-s-16-polite-complaints-follow-up': [
    { kind: 'listening', passage: 'Kusura bakmayın ama yemeğimiz hâlâ gelmedi.', promptFa: 'شکایت چیست؟', choices: ['غذا هنوز نیامده', 'غذا سرد است', 'اشتباه آورده شده'], correctIndex: 0, explanationFa: '«yemeğimiz hâlâ gelmedi» یعنی غذای ما هنوز نیامده.' },
    { kind: 'reading', passage: 'Bildirmek istedim: rezervasyonum var ama salon çok gürültülü. Sakin bir masaya alabilir miyim?', promptFa: 'چه می‌خواهد؟', choices: ['میز آرام‌تر', 'تخفیف', 'غذای رایگان'], correctIndex: 0, explanationFa: '«Sakin bir masaya alabilir miyim?» یعنی می‌توانم میز آرام‌تری داشته باشم؟' },
  ],
  'tr-a2-s-17-housing-rent-amenities': [
    { kind: 'listening', passage: 'İki artı bir kiralık daire arıyorum. Doğalgaz kombili ve güneş alıyor olmalı.', promptFa: 'چه ویژگی‌هایی می‌خواهد؟', choices: ['با پکیج و آفتاب‌گیر', 'مبله', 'همکف'], correctIndex: 0, explanationFa: '«Doğalgaz kombili ve güneş alıyor» یعنی با پکیج و آفتاب‌گیر.' },
    { kind: 'reading', passage: 'Apartman aidatı kira bedeline dahil mi? Depozito ne kadar?', promptFa: 'چه چیزی می‌پرسد؟', choices: ['شارژ ساختمان و ودیعه', 'قیمت خرید ملک', 'ساعت دیدار'], correctIndex: 0, explanationFa: '«Apartman aidatı dahil mi? Depozito ne kadar?» یعنی شارژ ساختمان شامل است؟ ودیعه چقدر است؟' },
  ],
  'tr-a2-s-18-everyday-mishaps-problems': [
    { kind: 'listening', passage: 'Anahtarlarımı evde unuttum, kapıda kaldım. Çilingir çağırmalıyım.', promptFa: 'چرا باید کلیدساز صدا کند؟', choices: ['چون پشت در مانده و کلید ندارد', 'چون قفل خراب است', 'چون منزل عوض کرده'], correctIndex: 0, explanationFa: '«kapıda kaldım» یعنی پشت در ماندم.' },
    { kind: 'reading', passage: 'Buzdolabı bozuldu. Neyse ki servis yarın geliyor.', promptFa: 'خبر خوب چیست؟', choices: ['سرویس فردا می‌آید', 'یخچال درست شد', 'یخچال جدید است'], correctIndex: 0, explanationFa: '«Neyse ki servis yarın geliyor» یعنی خوشبختانه سرویس فردا می‌آید.' },
  ],
  'tr-a2-s-19-hobbies-new-experiences': [
    { kind: 'listening', passage: 'Sulu boya yapmaya yeni başladım. Çok keyifli geliyor.', promptFa: 'سرگرمی تازهٔ طرف چیست؟', choices: ['آبرنگ', 'نقاشی دیجیتال', 'خطاطی'], correctIndex: 0, explanationFa: '«Sulu boya yapmaya yeni başladım» یعنی تازه آبرنگ را شروع کرده‌ام.' },
    { kind: 'reading', passage: 'Geçen yaz dalış eğitimi aldım. Suda olmak bana çok iyi geldi.', promptFa: 'تابستان گذشته چه کرد؟', choices: ['آموزش غواصی دید', 'شنا یاد گرفت', 'موج‌سواری کرد'], correctIndex: 0, explanationFa: '«dalış eğitimi aldım» یعنی آموزش غواصی دیدم.' },
  ],
  'tr-a2-s-20-personal-opinions-reasons': [
    { kind: 'listening', passage: 'Bence bu film çok abartılmış. Sence değil mi?', promptFa: 'نظر طرف دربارهٔ فیلم چیست؟', choices: ['اغراق‌آمیز است', 'عالی است', 'کسل‌کننده است'], correctIndex: 0, explanationFa: '«Bence bu film çok abartılmış» یعنی به نظرم این فیلم خیلی اغراق‌آمیز است.' },
    { kind: 'reading', passage: 'Benim açımdan en büyük sebep zaman. Bu yüzden bu işi ertelemek istemiyorum.', promptFa: 'از نظر طرف، دلیل اصلی چیست؟', choices: ['زمان', 'پول', 'علاقهٔ شخصی'], correctIndex: 0, explanationFa: '«Benim açımdan en büyük sebep zaman» یعنی از نظر من بزرگ‌ترین دلیل زمان است.' },
  ],
  'tr-a2-s-21-agreeing-disagreeing': [
    { kind: 'listening', passage: 'Haklısın, ama ben farklı yaklaşıyorum bu konuya.', promptFa: 'طرف چه می‌گوید؟', choices: ['حق با توست ولی من طور دیگری نگاه می‌کنم', 'اصلاً موافق نیستم', 'کاملاً موافقم'], correctIndex: 0, explanationFa: '«Haklısın, ama ben farklı yaklaşıyorum» یعنی حق با توست، اما من طور دیگری به این موضوع نگاه می‌کنم.' },
    { kind: 'reading', passage: 'Katılmıyorum ama karşı da değilim. Bir bakıma haklı olabilirsin.', promptFa: 'موضع طرف چیست؟', choices: ['مخالف کامل نیست؛ تا حدی حق می‌دهد', 'کاملاً مخالف است', 'کاملاً موافق است'], correctIndex: 0, explanationFa: '«karşı da değilim. Bir bakıma haklı olabilirsin» یعنی مخالف هم نیستم؛ از یک جهت ممکن است حق با تو باشد.' },
  ],
  'tr-a2-s-22-comparing-choosing-options': [
    { kind: 'listening', passage: 'İki teklif arasında kaldım. Artılarını ve eksilerini düşünüyorum.', promptFa: 'مشکل طرف چیست؟', choices: ['بین دو پیشنهاد گیر کرده', 'پولش کم است', 'کار را دوست ندارد'], correctIndex: 0, explanationFa: '«İki teklif arasında kaldım» یعنی بین دو پیشنهاد گیر کرده‌ام.' },
    { kind: 'reading', passage: 'Diğer yandan bu seçenek uzun vadede daha uygun. Sonuç olarak onu tercih ediyorum.', promptFa: 'چرا این گزینه را انتخاب می‌کند؟', choices: ['چون در درازمدت مناسب‌تر است', 'چون ارزان‌تر است', 'چون معرفی شده'], correctIndex: 0, explanationFa: '«uzun vadede daha uygun. Sonuç olarak onu tercih ediyorum» یعنی در درازمدت مناسب‌تر است؛ در نتیجه آن را ترجیح می‌دهم.' },
  ],
  'tr-a2-s-23-life-changes-habits': [
    { kind: 'listening', passage: 'Eskiden her gün spor yapardım. Artık vakit bulamıyorum.', promptFa: 'چه چیزی تغییر کرده؟', choices: ['دیگر وقت ورزش ندارد', 'بیشتر ورزش می‌کند', 'ورزش را دوست ندارد'], correctIndex: 0, explanationFa: '«Artık vakit bulamıyorum» یعنی دیگر وقت پیدا نمی‌کنم.' },
    { kind: 'reading', passage: 'Yeni düzene alışmam zaman aldı. Şimdi özen gösteriyorum.', promptFa: 'عادت کردن به وضع جدید چگونه بود؟', choices: ['زمان برد', 'سریع شد', 'هنوز اتفاق نیفتاده'], correctIndex: 0, explanationFa: '«alışmam zaman aldı» یعنی عادت کردنم زمان برد.' },
  ],
  'tr-a2-s-24-feelings-worries-hopes': [
    { kind: 'listening', passage: 'Sınav sonucumu öğrendim, çok sevindim! Geçtim.', promptFa: 'چرا خوشحال است؟', choices: ['چون امتحان را قبول شده', 'چون رد شده ولی ناراحت نیست', 'چون مصاحبه را رد شده'], correctIndex: 0, explanationFa: '«Geçtim» یعنی قبول شدم.' },
    { kind: 'reading', passage: 'Endişeleniyorum çünkü gecikti. Umarım her şey yolundadır.', promptFa: 'نگرانی طرف چیست؟', choices: ['دیر کرده و امیدوار است همه چیز خوب باشد', 'مریض شده', 'پرواز لغو شده'], correctIndex: 0, explanationFa: '«Endişeleniyorum çünkü gecikti. Umarım...» یعنی نگرانم چون دیر کرده؛ امیدوارم همه چیز خوب باشد.' },
  ],
  'tr-a2-s-25-explaining-rules-instructions': [
    { kind: 'listening', passage: 'Müzede flaşlı fotoğraf çekmek yasaktır. Lütfen kurallara uyun.', promptFa: 'در موزه چه چیزی ممنوع است؟', choices: ['عکس با فلش', 'صحبت کردن', 'دویدن'], correctIndex: 0, explanationFa: '«flaşlı fotoğraf çekmek yasaktır» یعنی عکس با فلش ممنوع است.' },
    { kind: 'reading', passage: 'Turnikeden geçmeden önce kartı okutun ve basılı tutarak geçin.', promptFa: 'هنگام عبور از گیت چه کند؟', choices: ['کارت را بکشد، نگه دارد و رد شود', 'سریع رد شود', 'بلیت کاغذی نشان دهد'], correctIndex: 0, explanationFa: '«kartı okutun ve basılı tutarak geçin» یعنی کارت را بکشد و نگه دارد و رد شود.' },
  ],
  'tr-a2-s-26-multipart-questions-answers': [
    { kind: 'listening', passage: 'Kurs hangi günler açık? İkişer saat mi sürüyor?', promptFa: 'چه چیزی می‌پرسد؟', choices: ['روزها و مدت کلاس', 'قیمت دوره', 'آدرس دوره'], correctIndex: 0, explanationFa: '«hangi günler» یعنی چه روزهایی؛ «İkişer saat mi sürüyor?» یعنی آیا هر جلسه دو ساعت است؟' },
    { kind: 'reading', passage: 'Siparişiniz kargoya verildi. Takip numarasını kısa mesajla göndereceğiz.', promptFa: 'شماره پیگیری را چگونه می‌فرستند؟', choices: ['با پیامک', 'با ایمیل', 'با تماس تلفنی'], correctIndex: 0, explanationFa: '«kısa mesajla göndereceğiz» یعنی با پیامک می‌فرستیم.' },
  ],
  'tr-a2-s-27-reporting-others-words': [
    { kind: 'listening', passage: 'Aysel, toplantıya geç kalacağını yazdı.', promptFa: 'آیسل چه نوشته؟', choices: ['دیر می‌رسد', 'نمی‌آید', 'زود می‌رسد'], correctIndex: 0, explanationFa: '«geç kalacağını yazdı» یعنی نوشت که دیر می‌رسد.' },
    { kind: 'reading', passage: 'Komşumuz bitkilerini sulamamızı rica etti. Yokluğunda biz sulayacağız.', promptFa: 'چه خواهشی کرده؟', choices: ['گلدانش را آب بدهند', 'خانه‌اش را تمیز کنند', 'پستش را بگیرند'], correctIndex: 0, explanationFa: '«bitkilerini sulamamızı rica etti» یعنی خواهش کرد گلدانش را آب بدهیم.' },
  ],
  'tr-a2-s-28-storytelling-chronological-order': [
    { kind: 'listening', passage: 'Geçen yaz çadır kiralayıp kamp yaptık. Tam fotoğraf çektiğimiz sırada yağmur başladı.', promptFa: 'درست موقع چه اتفاقی افتاد؟', choices: ['هنگام عکاسی باران شروع شد', 'هنگام غذا خوردن باران گرفت', 'هنگام خواب باران آمد'], correctIndex: 0, explanationFa: '«Tam fotoğraf çektiğimiz sırada yağmur başladı» یعنی درست همان لحظه که داشتیم عکس می‌گرفتیم باران شروع شد.' },
    { kind: 'reading', passage: 'Defalarca denedik ama olmadı, sonunda başardık.', promptFa: 'نتیجه چه شد؟', choices: ['بالاخره موفق شدند', 'ناامید شدند', 'شروع نکردند'], correctIndex: 0, explanationFa: '«sonunda başardık» یعنی بالاخره موفق شدیم.' },
  ],
  'tr-a2-s-29-heard-events-reported-experiences': [
    { kind: 'listening', passage: 'Duydum ki yeni alışveriş merkezi gelecek ay açılıyormuş.', promptFa: 'چه خبری شنیده؟', choices: ['مرکز خرید جدید ماه آینده باز می‌شود', 'مرکز خرید تعطیل شده', 'مرکز خرید تخریب می‌شود'], correctIndex: 0, explanationFa: '«açılıyormuş» یعنی (می‌گویند) باز می‌شود.' },
    { kind: 'reading', passage: 'Konser harikaymış, herkes çok eğlenmiş. Biletler çoktan satılmış.', promptFa: 'بلیط‌ها چه شده؟', choices: ['همه فروخته شده', 'هنوز مانده‌اند', 'نصفه فروخته شده‌اند'], correctIndex: 0, explanationFa: '«Biletler çoktan satılmış» یعنی بلیت‌ها مدت‌هاست فروخته شده‌اند.' },
  ],
  'tr-a2-s-30-extended-connected-conversations': [
    { kind: 'listening', passage: 'Anlıyorum, bu açıdan haklısın ama başka bir deyişle söyleyeyim.', promptFa: 'طرف چه می‌خواهد؟', choices: ['نظرش را جور دیگری بیان کند', 'بحث را تمام کند', 'موضوع را عوض کند'], correctIndex: 0, explanationFa: '«başka bir deyişle söyleyeyim» یعنی بگذارید جور دیگری بگویم.' },
    { kind: 'reading', passage: 'Konu açılmışken şunu da söyleyeyim: örneğin geçen hafta yaşadığım şey… Kısacası deneyim harikaydı.', promptFa: 'نهایتاً چه نتیجه می‌گیرد؟', choices: ['تجربه عالی بوده', 'تجربه بد بوده', 'تجربه عادی بوده'], correctIndex: 0, explanationFa: '«Kısacası deneyim harikaydı» یعنی خلاصه، تجربه عالی بود.' },
  ],
  'tr-a2-s-31-managing-conversation-start-to-finish': [
    { kind: 'listening', passage: 'Uzun zamandır görüşmeyeli, nasılsın? Her şey yolunda mı?', promptFa: 'چه چیزی می‌پرسد؟', choices: ['حال طرف و اوضاع کلی‌اش', 'کار طرف', 'خانوادهٔ طرف'], correctIndex: 0, explanationFa: '«Her şey yolunda mı?» یعنی همه چیز روبه‌راه است؟' },
    { kind: 'reading', passage: 'Yanlış anlamadıysam toplantı saat dörtte. Bu arada kalkmam lazım, haberleşelim!', promptFa: 'چرا خداحافظی می‌کند؟', choices: ['باید برود', 'حوصله‌اش سر رفت', 'کارش پیش آمد'], correctIndex: 0, explanationFa: '«kalkmam lazım» یعنی باید بروم.' },
  ],
};

export function turkishA2Skills(id: string): readonly A1SkillTask[] {
  return TURKISH_A2_SKILLS[id] ?? [];
}
