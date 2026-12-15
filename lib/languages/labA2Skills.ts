import type { EuropeanLanguageId } from './newLanguageIds';
import type { A1SkillTask } from './a1Skills';

/** A2 laboratory lessons («مرور واژگان پرتکرار · A2»): high-frequency vocabulary
 * drilled inside short classroom sentences. One authored listening passage and
 * one authored reading passage per lab lesson; passages are fresh sentences
 * built from the lesson's own high-frequency words — never a copy of a lesson
 * sentence. Tasks carry Persian prompts, choices and explanations. */
export const LAB_A2_SKILLS: Readonly<Record<EuropeanLanguageId, Readonly<Record<string, readonly A1SkillTask[]>>>> = {
  de: {
    'lab-de-a2-01': [
      { kind: 'listening', passage: 'Wir sprechen heute über das Wetter.', promptFa: 'متن دربارهٔ چیست؟', choices: ['آب‌وهوا', 'خانواده', 'کارهای خانه'], correctIndex: 0, explanationFa: '«über» یعنی دربارۀ؛ «Wir sprechen heute über das Wetter» یعنی امروز دربارهٔ آب‌وهوا صحبت می‌کنیم.' },
      { kind: 'reading', passage: 'Alle Schüler kommen immer pünktlich.', promptFa: 'دانش‌آموزان همیشه چه کار می‌کنند؟', choices: ['غیبت می‌کنند', 'سر وقت می‌آیند', 'دیر می‌رسند'], correctIndex: 1, explanationFa: '«immer» یعنی همیشه و «alle» یعنی همه؛ یعنی همهٔ دانش‌آموزان همیشه سر وقت می‌آیند.' },
    ],
    'lab-de-a2-02': [
      { kind: 'listening', passage: 'Du sollst heute früh schlafen.', promptFa: 'به شنونده چه توصیه‌ای می‌کنند؟', choices: ['تلویزیون ببیند', 'تا دیر وقت بیدار بماند', 'زود بخوابد'], correctIndex: 2, explanationFa: '«sollst» یعنی باید/بهتر است؛ یعنی بهتر است امروز زود بخوابی.' },
      { kind: 'reading', passage: 'Die Menschen leben in diesem Dorf.', promptFa: 'طبق متن چه کسانی در این روستا زندگی می‌کنند؟', choices: ['مردم', 'دانش‌آموزان', 'هنرمندان'], correctIndex: 0, explanationFa: '«Menschen» یعنی آدم‌ها؛ «Die Menschen leben in diesem Dorf» یعنی مردم در این روستا زندگی می‌کنند.' },
    ],
    'lab-de-a2-03': [
      { kind: 'listening', passage: 'Ich weiss nicht, wo mein Heft ist.', promptFa: 'گوینده چه چیزی را نمی‌داند؟', choices: ['ساعت را', 'جای دفترش را', 'اسم معلمش را'], correctIndex: 1, explanationFa: '«Ich weiss nicht» یعنی نمی‌دانم؛ «wo mein Heft ist» یعنی دفترم کجاست.' },
      { kind: 'reading', passage: 'Während der Pause sprechen wir mit den Leuten.', promptFa: 'در زمان استراحت با چه کسانی صحبت می‌کنند؟', choices: ['با کودکان', 'با پزشکان', 'با آدم‌ها'], correctIndex: 2, explanationFa: '«Während der Pause» یعنی در وقت استراحت؛ «Leute» یعنی آدم‌ها.' },
    ],
    'lab-de-a2-04': [
      { kind: 'listening', passage: 'Jeder Schüler bekommt ein Buch.', promptFa: 'به هر دانش‌آموز چه می‌دهند؟', choices: ['یک کتاب', 'یک قلم', 'یک دفتر'], correctIndex: 0, explanationFa: '«Jeder» یعنی هر؛ یعنی هر دانش‌آموز یک کتاب می‌گیرد.' },
      { kind: 'reading', passage: 'Der Zug kommt etwa in zehn Minuten zurück.', promptFa: 'قطار تقریباً چه وقت برمی‌گردد؟', choices: ['همین حالا', 'ده دقیقهٔ دیگر', 'یک ساعت دیگر'], correctIndex: 1, explanationFa: '«etwa» یعنی تقریباً؛ «zurück» یعنی برگشت.' },
    ],
    'lab-de-a2-05': [
      { kind: 'listening', passage: 'Ich weiss die Antwort sicher.', promptFa: 'گوینده دربارهٔ پاسخش چه می‌گوید؟', choices: ['مطمئن نیست', 'اصلاً نمی‌داند', 'مطمئن است'], correctIndex: 2, explanationFa: '«sicher» یعنی مطمئن؛ «Ich weiss die Antwort sicher» یعنی پاسخش را مطمئن می‌داند.' },
      { kind: 'reading', passage: 'Das Auto fährt sehr schnell durch die Stadt.', promptFa: 'ماشین در شهر چگونه می‌رود؟', choices: ['سریع', 'آهسته', 'با احتیاط'], correctIndex: 0, explanationFa: '«schnell» یعنی سریع؛ «durch die Stadt» یعنی از میان شهر.' },
    ],
    'lab-de-a2-06': [
      { kind: 'listening', passage: 'Jemand hat an der Tür geklopft.', promptFa: 'چه کسی در زد؟', choices: ['هیچ‌کس', 'همهٔ همسایه‌ها', 'یک نفر'], correctIndex: 2, explanationFa: '«Jemand» یعنی کسی/یک نفر؛ یعنی یک نفر در زد.' },
      { kind: 'reading', passage: 'Wir helfen dir gerne bei den Hausaufgaben.', promptFa: 'گوینده دربارهٔ کمک به تکلیف چه می‌گوید؟', choices: ['کمک نمی‌کنند', 'با علاقه کمک می‌کنند', 'بعداً کمک می‌کنند'], correctIndex: 1, explanationFa: '«gerne» یعنی با علاقه/با خوشحالی؛ یعنی با علاقه به انجام تکالیفت کمک می‌کنیم.' },
    ],
    'lab-de-a2-07': [
      { kind: 'listening', passage: 'Die Polizei ist schon unterwegs.', promptFa: 'طبق پیام چه کسی در راه است؟', choices: ['آمبولانس', 'پلیس', 'آتش‌نشانی'], correctIndex: 1, explanationFa: '«Die Polizei» یعنی پلیس؛ «ist schon unterwegs» یعنی همین حالا در راه است.' },
      { kind: 'reading', passage: 'Viele Unternehmen arbeiten heute online.', promptFa: 'شرکت‌ها امروز چگونه کار می‌کنند؟', choices: ['فقط حضوری', 'در تعطیلی', 'آنلاین'], correctIndex: 2, explanationFa: '«Unternehmen» یعنی شرکت‌ها؛ «online» یعنی آنلاین.' },
    ],
    'lab-de-a2-08': [
      { kind: 'listening', passage: 'Der Kurs dauert drei Stunden.', promptFa: 'این کلاس چند ساعت طول می‌کشد؟', choices: ['سه ساعت', 'یک ساعت', 'پنج ساعت'], correctIndex: 0, explanationFa: '«Stunden» یعنی ساعت‌ها؛ یعنی کلاس سه ساعت طول می‌کشد.' },
      { kind: 'reading', passage: 'Bitte antworten Sie sofort auf die E-Mail.', promptFa: 'از شما می‌خواهند چه کاری فوری انجام دهید؟', choices: ['ایمیل را پاک کنید', 'به ایمیل جواب دهید', 'ایمیل را فوروارد کنید'], correctIndex: 1, explanationFa: '«sofort» یعنی فوراً؛ یعنی لطفاً فوراً به ایمیل پاسخ دهید.' },
    ],
    'lab-de-a2-09': [
      { kind: 'listening', passage: 'Es ist wichtig, jeden Tag zu lernen.', promptFa: 'چه چیزی مهم است؟', choices: ['خرید کردن', 'مهمانی رفتن', 'درس خواندنِ هر روز'], correctIndex: 2, explanationFa: '«wichtig» یعنی مهم؛ یعنی درس خواندنِ هر روز مهم است.' },
      { kind: 'reading', passage: 'Endlich ist der Sommer da.', promptFa: 'احساس گوینده نسبت به تابستان چیست؟', choices: ['سال‌ها انتظارش را می‌کشید', 'از آن ناراحت است', 'برایش فرقی ندارد'], correctIndex: 0, explanationFa: '«Endlich» یعنی بالاخره/سرانجام؛ یعنی تابستان بالاخره رسید.' },
    ],
    'lab-de-a2-10': [
      { kind: 'listening', passage: 'Diese Strasse führt direkt zum Bahnhof.', promptFa: 'این خیابان مستقیم به کجا می‌رسد؟', choices: ['به رودخانه', 'به ایستگاه قطار', 'به بازار'], correctIndex: 1, explanationFa: '«Strasse» یعنی خیابان؛ «Bahnhof» یعنی ایستگاه راه‌آهن.' },
      { kind: 'reading', passage: 'Die Gruppe trifft sich trotzdem am Sonntag.', promptFa: 'با این حال گروه چه کار کرد؟', choices: ['جلسه را به تعویق انداخت', 'جلسه را لغو کرد', 'باز هم یکشنبه قرار گذاشت'], correctIndex: 2, explanationFa: '«trotzdem» یعنی با این حال/با وجود این؛ «Gruppe» یعنی گروه.' },
    ],
  },
  fr: {
    'lab-fr-a2-01': [
      { kind: 'listening', passage: 'Elle parle toujours français chez elle.', promptFa: 'کجا همیشه فرانسوی صحبت می‌کند؟', choices: ['در خانه', 'در مدرسه', 'در بازار'], correctIndex: 0, explanationFa: '«toujours» یعنی همیشه؛ «chez elle» یعنی در خانه‌اش.' },
      { kind: 'reading', passage: 'Les gens dans ce quartier sont très gentils.', promptFa: 'مردم این محله چطورند؟', choices: ['عبوساَند', 'شلوغ‌اند', 'مهربان‌اند'], correctIndex: 2, explanationFa: '«gens» یعنی مردم؛ «gentils» یعنی مهربان.' },
    ],
    'lab-fr-a2-02': [
      { kind: 'listening', passage: "J'ai lu plusieurs livres pendant l'été.", promptFa: 'تابستان چند کتاب خواند؟', choices: ['فقط یک کتاب', 'هیچ‌کدام', 'چندین کتاب'], correctIndex: 2, explanationFa: '«plusieurs» یعنی چندین/چند کتاب؛ «pendant l’été» یعنی در طول تابستان.' },
      { kind: 'reading', passage: "L'histoire de ce pays est très ancienne.", promptFa: 'این جمله دربارهٔ چیست؟', choices: ['تاریخ این کشور', 'قیمت خانه‌ها', 'اسم پایتخت'], correctIndex: 0, explanationFa: '«histoire» یعنی تاریخ/داستان؛ یعنی تاریخ این کشور خیلی قدیمی است.' },
    ],
    'lab-fr-a2-03': [
      { kind: 'listening', passage: "Cette femme travaille à l'hôpital.", promptFa: 'این خانم کجا کار می‌کند؟', choices: ['در مدرسه', 'در بیمارستان', 'در فروشگاه'], correctIndex: 1, explanationFa: '«femme» یعنی زن/خانم؛ «à l’hôpital» یعنی در بیمارستان.' },
      { kind: 'reading', passage: "Le groupe d'élèves visite le musée demain.", promptFa: 'چه کسانی فردا موزه می‌روند؟', choices: ['معلمان', 'خانواده‌ها', 'گروه دانش‌آموزان'], correctIndex: 2, explanationFa: '«groupe» یعنی گروه؛ یعنی گروه دانش‌آموزان فردا از موزه بازدید می‌کنند.' },
    ],
    'lab-fr-a2-04': [
      { kind: 'listening', passage: 'Notre équipe a gagné le match hier.', promptFa: 'دیروز چه اتفاقی افتاد؟', choices: ['بازی لغو شد', 'تیم ما برد', 'تیم ما باخت'], correctIndex: 1, explanationFa: '«équipe» یعنی تیم؛ «a gagné» یعنی برد.' },
      { kind: 'reading', passage: "Le nombre d'élèves dans cette classe est grand.", promptFa: 'این جمله دربارهٔ چیست؟', choices: ['رنگ کلاس', 'اسم آموزگار', 'تعداد دانش‌آموزان'], correctIndex: 2, explanationFa: '«nombre» یعنی تعداد/عدد؛ یعنی تعداد دانش‌آموزان این کلاس زیاد است.' },
    ],
    'lab-fr-a2-05': [
      { kind: 'listening', passage: 'Je vais passer mes vacances chez ma grand-mère.', promptFa: 'تعطیلاتش را کجا می‌گذراند؟', choices: ['خانهٔ مادربزرگ', 'پیش دوستان', 'کنار دریا'], correctIndex: 0, explanationFa: '«passer les vacances» یعنی تعطیلات را گذراندن؛ «chez ma grand-mère» یعنی در خانهٔ مادربزرگ.' },
      { kind: 'reading', passage: 'Le service client de ce magasin est excellent.', promptFa: 'چه چیزی عالی است؟', choices: ['کیفیت کالا', 'قیمت‌ها', 'خدمات مشتری'], correctIndex: 2, explanationFa: '«service client» یعنی خدمات مشتری؛ «excellent» یعنی عالی.' },
    ],
    'lab-fr-a2-06': [
      { kind: 'listening', passage: 'Mon fils commence un nouveau projet au travail.', promptFa: 'پسرش چه چیزی را شروع می‌کند؟', choices: ['یک تمرین ورزشی', 'یک پروژهٔ کاری', 'درس‌های مدرسه'], correctIndex: 1, explanationFa: '«fils» یعنی پسر/فرزند؛ «projet» یعنی پروژه.' },
      { kind: 'reading', passage: 'Au début du film, il pleut beaucoup.', promptFa: 'اول فیلم چگونه است؟', choices: ['برف می‌بارد', 'آفتابی است', 'خیلی باران می‌بارد'], correctIndex: 2, explanationFa: '«au début» یعنی در آغاز؛ «il pleut beaucoup» یعنی خیلی باران می‌بارد.' },
    ],
    'lab-fr-a2-07': [
      { kind: 'listening', passage: 'Il fait très froid pendant la nuit.', promptFa: 'چه وقت هوا خیلی سرد است؟', choices: ['شب‌ها', 'در ظهر', 'صبح‌ها'], correctIndex: 0, explanationFa: '«nuit» یعنی شب؛ «pendant la nuit» یعنی در طول شب.' },
      { kind: 'reading', passage: "L'Europe compte beaucoup de pays différents.", promptFa: 'این جمله دربارهٔ چیست؟', choices: ['زبان فرانسوی', 'پول اروپا', 'کشورهای اروپا'], correctIndex: 2, explanationFa: '«Europe» یعنی اروپا؛ «compte beaucoup de pays différents» یعنی کشورهای متفاوتی دارد.' },
    ],
    'lab-fr-a2-08': [
      { kind: 'listening', passage: "L'été est ma saison préférée.", promptFa: 'کدام فصل مورد علاقهٔ گوینده است؟', choices: ['زمستان', 'تابستان', 'پاییز'], correctIndex: 1, explanationFa: '«saison» یعنی فصل؛ «préférée» یعنی مورد علاقه.' },
      { kind: 'reading', passage: "Vous devez faire un choix aujourd'hui.", promptFa: 'از مخاطب چه می‌خواهند؟', choices: ['انتخابی انجام دهد', 'منتظر بماند', 'بازگردد'], correctIndex: 0, explanationFa: '«choix» یعنی انتخاب؛ یعنی امروز باید انتخابی انجام دهی.' },
    ],
    'lab-fr-a2-09': [
      { kind: 'listening', passage: 'Nous allons voyager en mars.', promptFa: 'چه ماهی سفر می‌کنند؟', choices: ['ژوئن', 'سپتامبر', 'مارس'], correctIndex: 2, explanationFa: '«mars» یعنی ماه مارس؛ «en mars» یعنی در ماه مارس.' },
      { kind: 'reading', passage: 'Cette entreprise emploie beaucoup de jeunes.', promptFa: 'چه کسانی در این شرکت کار می‌کنند؟', choices: ['بازنشستگان', 'جوانان', 'کودکان'], correctIndex: 1, explanationFa: '«entreprise» یعنی شرکت؛ «jeunes» یعنی جوانان.' },
    ],
    'lab-fr-a2-10': [
      { kind: 'listening', passage: "L'école recommence en septembre.", promptFa: 'مدرسه چه ماهی شروع می‌شود؟', choices: ['مارس', 'ژوئن', 'سپتامبر'], correctIndex: 2, explanationFa: '«septembre» یعنی سپتامبر؛ «recommence» یعنی دوباره شروع می‌شود.' },
      { kind: 'reading', passage: 'La police arrive très vite sur les lieux.', promptFa: 'چه کسی سریع به صحنه می‌رسد؟', choices: ['آتشنشانی', 'پلیس', 'آمبولانس'], correctIndex: 1, explanationFa: '«police» یعنی پلیس؛ «sur les lieux» یعنی در محل حادثه.' },
    ],
  },
  es: {
    'lab-es-a2-01': [
      { kind: 'listening', passage: 'Él siempre llega temprano al trabajo.', promptFa: 'همیشه چه کار می‌کند؟', choices: ['دیر می‌رسد', 'نمی‌رود', 'زود می‌رسد'], correctIndex: 2, explanationFa: '«siempre» یعنی همیشه؛ «llega temprano» یعنی زود می‌رسد.' },
      { kind: 'reading', passage: 'La gente en este pueblo es muy amable.', promptFa: 'مردم این روستا چطورند؟', choices: ['مهربان‌اند', 'عصبانی‌اند', 'مشغول‌اند'], correctIndex: 0, explanationFa: '«gente» یعنی مردم؛ «amable» یعنی مهربان.' },
    ],
    'lab-es-a2-02': [
      { kind: 'listening', passage: 'Yo nunca como carne.', promptFa: 'گوینده چه وقت گوشت می‌خورد؟', choices: ['فقط یکشنبه‌ها', 'هرگز', 'همیشه'], correctIndex: 1, explanationFa: '«nunca» یعنی هرگز؛ یعنی من هرگز گوشت نمی‌خورم.' },
      { kind: 'reading', passage: 'Durante la reunión, todos escucharon con atención.', promptFa: 'چه وقت همه با دقت گوش دادند؟', choices: ['بعد از ناهار', 'هنگام سفر', 'هنگام جلسه'], correctIndex: 2, explanationFa: '«durante» یعنی در طولِ؛ یعنی در طول جلسه همه با دقت گوش دادند.' },
    ],
    'lab-es-a2-03': [
      { kind: 'listening', passage: 'Dime la verdad, por favor.', promptFa: 'از مخاطب چه می‌خواهند؟', choices: ['حقیقت را بگوید', 'تلفن را بیاورد', 'پول بدهد'], correctIndex: 0, explanationFa: '«verdad» یعنی حقیقت/راستی؛ یعنی لطفاً حقیقت را بگو.' },
      { kind: 'reading', passage: 'Es una historia muy interesante sobre la ciudad.', promptFa: 'این متن دربارهٔ چیست؟', choices: ['قیمت بلیت', 'اسم کتابخانه', 'داستانی دربارهٔ شهر'], correctIndex: 2, explanationFa: '«historia» یعنی داستان/تاریخ؛ «sobre la ciudad» یعنی دربارهٔ شهر.' },
    ],
    'lab-es-a2-04': [
      { kind: 'listening', passage: 'El grupo sale mañana por la mañana.', promptFa: 'چه کسانی فردا صبح می‌روند؟', choices: ['هیچ‌کس', 'گروه', 'فقط رئیس'], correctIndex: 1, explanationFa: '«grupo» یعنی گروه؛ «sale mañana» یعنی فردا می‌رود.' },
      { kind: 'reading', passage: 'El hombre trabaja en el hospital.', promptFa: 'این مرد کجا کار می‌کند؟', choices: ['در بانک', 'در مدرسه', 'در بیمارستان'], correctIndex: 2, explanationFa: '«hombre» یعنی مرد؛ «en el hospital» یعنی در بیمارستان.' },
    ],
    'lab-es-a2-05': [
      { kind: 'listening', passage: 'Vivo en un pueblo pequeño cerca del mar.', promptFa: 'گوینده کجا زندگی می‌کند؟', choices: ['در شهر بزرگ کوهستانی', 'در پایتخت', 'در روستای کوچکی نزدیک دریا'], correctIndex: 2, explanationFa: '«pueblo pequeño» یعنی روستای کوچک؛ «cerca del mar» یعنی نزدیک دریا.' },
      { kind: 'reading', passage: 'El equipo de fútbol ganó el domingo.', promptFa: 'چه چیزی یکشنبه برد؟', choices: ['تیم فوتبال', 'مسابقهٔ تنیس', 'قایق‌سواری'], correctIndex: 0, explanationFa: '«equipo» یعنی تیم؛ «ganó el domingo» یعنی یکشنبه برد.' },
    ],
    'lab-es-a2-06': [
      { kind: 'listening', passage: 'El trabajo dura ocho horas.', promptFa: 'کار چند ساعت طول می‌کشد؟', choices: ['چهار ساعت', 'دوازده ساعت', 'هشت ساعت'], correctIndex: 2, explanationFa: '«horas» یعنی ساعت‌ها؛ «dura ocho horas» یعنی هشت ساعت طول می‌کشد.' },
      { kind: 'reading', passage: 'La realidad es distinta de nuestros sueños.', promptFa: 'این جمله چه می‌گوید؟', choices: ['همه چیز رؤیاست', 'واقعیت با رؤیاها فرق دارد', 'فرقی نمی‌کند'], correctIndex: 1, explanationFa: '«realidad» یعنی واقعیت؛ «distinta de nuestros sueños» یعنی با رؤیاهایمان متفاوت است.' },
    ],
    'lab-es-a2-07': [
      { kind: 'listening', passage: 'Mi hijo estudia medicina.', promptFa: 'پسرش چه چیزی می‌خواند؟', choices: ['پزشکی', 'مهندسی', 'حقوق'], correctIndex: 0, explanationFa: '«hijo» یعنی پسر/فرزند؛ «estudia medicina» یعنی پزشکی می‌خواند.' },
      { kind: 'reading', passage: 'El proyecto empieza el próximo mes.', promptFa: 'چه چیزی ماه آینده شروع می‌شود؟', choices: ['تعطیلات', 'امتحانات', 'پروژه'], correctIndex: 2, explanationFa: '«proyecto» یعنی پروژه؛ «empieza el próximo mes» یعنی ماه آینده شروع می‌شود.' },
    ],
    'lab-es-a2-08': [
      { kind: 'listening', passage: 'La seguridad de los pasajeros es la prioridad.', promptFa: 'چه چیزی اولویت است؟', choices: ['سرعت قطار', 'قیمت بلیت', 'امنیت مسافران'], correctIndex: 2, explanationFa: '«seguridad» یعنی امنیت؛ یعنی امنیت مسافران اولویت است.' },
      { kind: 'reading', passage: 'Ella todavía estudia en la universidad.', promptFa: 'او هنوز چه کار می‌کند؟', choices: ['کار می‌کند', 'در دانشگاه درس می‌خواند', 'تعطیل است'], correctIndex: 1, explanationFa: '«todavía» یعنی هنوز؛ «universidad» یعنی دانشگاه.' },
    ],
    'lab-es-a2-09': [
      { kind: 'listening', passage: 'El servicio de autobuses es muy rápido.', promptFa: 'چه چیزی سریع است؟', choices: ['سرویس اتوبوس', 'تاکسی', 'مترو'], correctIndex: 0, explanationFa: '«servicio» یعنی سرویس/خدمات؛ یعنی سرویس اتوبوس خیلی سریع است.' },
      { kind: 'reading', passage: 'El orden en la oficina es importante.', promptFa: 'چه چیزی در اداره مهم است؟', choices: ['دوستی', 'دکوراسیون', 'نظم'], correctIndex: 2, explanationFa: '«orden» یعنی نظم/ترتیب؛ یعنی نظم در اداره مهم است.' },
    ],
    'lab-es-a2-10': [
      { kind: 'listening', passage: 'Trabajo en una empresa de tecnología.', promptFa: 'کجا کار می‌کند؟', choices: ['در فروشگاه', 'در شرکت فناوری', 'در بیمارستان'], correctIndex: 1, explanationFa: '«empresa» یعنی شرکت؛ «tecnología» یعنی فناوری.' },
      { kind: 'reading', passage: 'La salud es lo más importante en la vida.', promptFa: 'چه چیزی از همه مهم‌تر است؟', choices: ['پول', 'شهرت', 'سلامتی'], correctIndex: 2, explanationFa: '«salud» یعنی سلامتی؛ یعنی سلامتی از همه چیز زندگی مهم‌تر است.' },
    ],
  },
};

export function labA2Skills(id: EuropeanLanguageId): Readonly<Record<string, readonly A1SkillTask[]>> {
  return LAB_A2_SKILLS[id];
}
