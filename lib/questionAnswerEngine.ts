import type { LanguageId } from './languages/types';
import { getQATopic, QA_CURRICULUM, type QADifficulty, type QALevel } from './questionAnswerCurriculum';

export type QALanguage = 'en' | 'de' | 'fr' | 'es' | 'ru' | 'tr' | 'ar' | 'iq';
export type QASkill = 'questionComprehension' | 'questionFormation' | 'answerComprehension' | 'answerFormation';
export type QASection = QASkill | 'conversation';
export type QAExchangePair = {
  lessonId: string;
  topicId: string;
  level: QALevel;
  difficulty: QADifficulty;
  question: { id: string; pattern: string; examples: string[] };
  answer: { id: string; questionId: string; answerType: string; examples: string[]; alternatives: string[] };
};

export type QAActivity = {
  id: string;
  section: QASection;
  kind: 'choice' | 'complete' | 'order' | 'free';
  level: QALevel;
  difficulty: QADifficulty;
  topicId: string;
  lessonId: string;
  questionId: string;
  answerId: string;
  promptFa: string;
  prompt?: string;
  audioText?: string;
  options?: string[];
  answer?: string;
  alternatives?: string[];
  acceptedPrefixes?: string[];
  hint?: string;
  explanationFa: string;
  targetLanguage: QALanguage;
};

export type QAConversationTurn = {
  id: string;
  speaker: 'coach' | 'learner';
  text: string;
  fa: string;
  lessonId: string;
  topicId: string;
  linkedQuestionId: string;
  linkedAnswerId: string;
  expected?: string[];
  expectedPrefixes?: string[];
  scenarioTitleFa: string;
  scenarioNumber: number;
  turnNumber: number;
  turnsPerScenario: number;
};

export type QALanguagePack = {
  id: QALanguage;
  nameFa: string;
  nativeName: string;
  locale: string;
  activities: QAActivity[];
  pairs: QAExchangePair[];
  conversation: QAConversationTurn[];
};

type Exchange = {
  topicId?: string;
  topic: string;
  question: string;
  answer: string;
  alternatives?: string[];
  acceptedPrefixes?: string[];
  hint: string;
  explanationFa: string;
};

type LanguageSeed = {
  id: QALanguage;
  nameFa: string;
  nativeName: string;
  locale: string;
  exchanges: Exchange[];
};

// Eight varied, reusable Pre-A1 exchanges become 8 activities in each of the four skills.
const seeds: Record<QALanguage, LanguageSeed> = {
  en: {
    id:'en', nameFa:'انگلیسی', nativeName:'English', locale:'en-US', exchanges:[
      {topic:'نام مخاطب',question:'What is your name?',answer:'My name is Sara.',alternatives:['I am Sara.','I’m Sara.'],acceptedPrefixes:['My name is'],hint:'با My name is … شروع کن.',explanationFa:'این پرسش نام مخاطب را می‌خواهد.'},
      {topic:'کشور مبدأ',question:'Where are you from?',answer:'I am from Iran.',alternatives:['I’m from Iran.'],acceptedPrefixes:['I am from','I’m from'],hint:'از الگوی I am from … استفاده کن.',explanationFa:'Where are you from? دربارهٔ کشور یا شهر مبدأ می‌پرسد.'},
      {topic:'حال شخص',question:'How are you?',answer:'I am fine, thank you.',alternatives:['I’m fine, thank you.','I am good, thanks.','Fine, thanks.'],acceptedPrefixes:['I am','I’m','Fine'],hint:'یک پاسخ کوتاه دربارهٔ حالت خودت بده.',explanationFa:'این پرسش دربارهٔ حال شخص است.'},
      {topic:'جای مدرسه',question:'Where is the school?',answer:'The school is here.',alternatives:["It’s here."],acceptedPrefixes:['The school is','It is','It’s'],hint:'با The school is … یا It is … پاسخ بده.',explanationFa:'Where is the school? جای مدرسه را می‌پرسد.'},
      {topic:'نیاز',question:'What do you need?',answer:'I need a pen.',alternatives:['I need a pencil.'],acceptedPrefixes:['I need'],hint:'با I need … چیزی را که لازم داری بگو.',explanationFa:'این پرسش دربارهٔ چیزی است که لازم داری.'},
      {topic:'انتخاب نوشیدنی',question:'Tea or coffee?',answer:'Tea, please.',alternatives:['Coffee, please.'],hint:'یکی از دو نوشیدنی را انتخاب کن و please را به کار ببر.',explanationFa:'گوینده بین چای و قهوه انتخاب می‌خواهد.'},
      {topic:'قیمت',question:'How much is this?',answer:'It is ten euros.',alternatives:['It’s ten euros.','It costs ten euros.'],acceptedPrefixes:['It is','It’s','It costs'],hint:'قیمت را با It is … یا It costs … بگو.',explanationFa:'How much is this? قیمت را می‌پرسد.'},
      {topic:'روز هفته',question:'What day is it today?',answer:'Today is Monday.',alternatives:['It is Monday.','It’s Monday.'],acceptedPrefixes:['Today is','It is','It’s'],hint:'نام یک روز هفته را در پاسخ بیاور.',explanationFa:'این پرسش نام روز امروز را می‌خواهد.'},
    ]
  },
  de: {
    id:'de', nameFa:'آلمانی', nativeName:'Deutsch', locale:'de-DE', exchanges:[
      {topic:'نام مخاطب',question:'Wie heißt du?',answer:'Ich heiße Sara.',alternatives:['Ich bin Sara.'],acceptedPrefixes:['Ich heiße','Ich bin'],hint:'با Ich heiße … یا Ich bin … شروع کن.',explanationFa:'این پرسش نام مخاطب را می‌خواهد.'},
      {topic:'کشور مبدأ',question:'Woher kommst du?',answer:'Ich komme aus dem Iran.',alternatives:['Ich komme aus Iran.'],acceptedPrefixes:['Ich komme aus'],hint:'با Ich komme aus … مبدأ را بگو.',explanationFa:'Woher kommst du? دربارهٔ مبدأ می‌پرسد.'},
      {topic:'حال شخص',question:'Wie geht es dir?',answer:'Mir geht es gut, danke.',alternatives:['Gut, danke.'],acceptedPrefixes:['Mir geht es','Gut'],hint:'با Mir geht es gut … پاسخ بده.',explanationFa:'این پرسش دربارهٔ حال شخص است.'},
      {topic:'جای مدرسه',question:'Wo ist die Schule?',answer:'Die Schule ist hier.',alternatives:['Sie ist hier.'],acceptedPrefixes:['Die Schule ist','Sie ist'],hint:'با Die Schule ist … جای مدرسه را بگو.',explanationFa:'این پرسش جای مدرسه را می‌خواهد.'},
      {topic:'نیاز',question:'Was brauchst du?',answer:'Ich brauche einen Stift.',alternatives:['Ich brauche einen Bleistift.'],acceptedPrefixes:['Ich brauche'],hint:'با Ich brauche … چیزی را که لازم داری بگو.',explanationFa:'این پرسش دربارهٔ نیاز توست.'},
      {topic:'انتخاب نوشیدنی',question:'Tee oder Kaffee?',answer:'Tee, bitte.',alternatives:['Kaffee, bitte.'],hint:'یکی را انتخاب کن و bitte را به کار ببر.',explanationFa:'گوینده بین چای و قهوه انتخاب می‌خواهد.'},
      {topic:'قیمت',question:'Wie viel kostet das?',answer:'Das kostet zehn Euro.',alternatives:['Es kostet zehn Euro.'],acceptedPrefixes:['Das kostet','Es kostet'],hint:'با Das kostet … قیمت را بگو.',explanationFa:'این پرسش قیمت را می‌پرسد.'},
      {topic:'روز هفته',question:'Welcher Tag ist heute?',answer:'Heute ist Montag.',alternatives:['Es ist Montag.'],acceptedPrefixes:['Heute ist','Es ist'],hint:'نام روز هفته را در پاسخ بیاور.',explanationFa:'این پرسش نام روز امروز را می‌خواهد.'},
    ]
  },
  fr: {
    id:'fr', nameFa:'فرانسوی', nativeName:'Français', locale:'fr-FR', exchanges:[
      {topic:'نام مخاطب',question:'Comment tu t’appelles ?',answer:'Je m’appelle Sara.',alternatives:['Je suis Sara.'],acceptedPrefixes:["Je m’appelle","Je suis"],hint:'با Je m’appelle … یا Je suis … شروع کن.',explanationFa:'این پرسش نام مخاطب را می‌خواهد.'},
      {topic:'کشور مبدأ',question:'D’où viens-tu ?',answer:'Je viens d’Iran.',alternatives:['Je viens de l’Iran.'],acceptedPrefixes:['Je viens de','Je viens d'],hint:'با Je viens de … مبدأ را بگو.',explanationFa:'D’où viens-tu ? دربارهٔ مبدأ می‌پرسد.'},
      {topic:'حال شخص',question:'Comment vas-tu ?',answer:'Je vais bien, merci.',alternatives:['Ça va bien, merci.','Très bien, merci.'],acceptedPrefixes:['Je vais bien','Ça va bien','Très bien'],hint:'با Je vais bien … یا Ça va bien … پاسخ بده.',explanationFa:'این پرسش دربارهٔ حال شخص است.'},
      {topic:'جای مدرسه',question:'Où est l’école ?',answer:'L’école est ici.',alternatives:['Elle est ici.'],acceptedPrefixes:['L’école est','Elle est'],hint:'با L’école est … جای مدرسه را بگو.',explanationFa:'این پرسش جای مدرسه را می‌خواهد.'},
      {topic:'نیاز',question:'De quoi as-tu besoin ?',answer:'J’ai besoin d’un stylo.',alternatives:['J’ai besoin d’un crayon.'],acceptedPrefixes:['J’ai besoin'],hint:'با J’ai besoin de … چیزی را که لازم داری بگو.',explanationFa:'این پرسش دربارهٔ نیاز توست.'},
      {topic:'انتخاب نوشیدنی',question:'Thé ou café ?',answer:'Un thé, s’il vous plaît.',alternatives:['Un café, s’il vous plaît.'],hint:'یکی را انتخاب کن و s’il vous plaît را به کار ببر.',explanationFa:'گوینده بین چای و قهوه انتخاب می‌خواهد.'},
      {topic:'قیمت',question:'Combien ça coûte ?',answer:'Ça coûte dix euros.',alternatives:['C’est dix euros.'],acceptedPrefixes:['Ça coûte','C’est'],hint:'با Ça coûte … قیمت را بگو.',explanationFa:'این پرسش قیمت را می‌پرسد.'},
      {topic:'روز هفته',question:'Quel jour sommes-nous ?',answer:'Nous sommes lundi.',alternatives:['C’est lundi.','Aujourd’hui, c’est lundi.'],acceptedPrefixes:['Nous sommes','C’est lundi','Aujourd’hui'],hint:'نام روز هفته را در پاسخ بیاور.',explanationFa:'این پرسش نام روز امروز را می‌خواهد.'},
    ]
  },
  es: {
    id:'es', nameFa:'اسپانیایی', nativeName:'Español', locale:'es-ES', exchanges:[
      {topic:'نام مخاطب',question:'¿Cómo te llamas?',answer:'Me llamo Sara.',alternatives:['Soy Sara.'],acceptedPrefixes:['Me llamo','Soy'],hint:'با Me llamo … یا Soy … شروع کن.',explanationFa:'این پرسش نام مخاطب را می‌خواهد.'},
      {topic:'کشور مبدأ',question:'¿De dónde eres?',answer:'Soy de Irán.',alternatives:['Vengo de Irán.'],acceptedPrefixes:['Soy de','Vengo de'],hint:'با Soy de … مبدأ را بگو.',explanationFa:'این پرسش دربارهٔ مبدأ می‌پرسد.'},
      {topic:'حال شخص',question:'¿Cómo estás?',answer:'Estoy bien, gracias.',alternatives:['Muy bien, gracias.','Bien, gracias.'],acceptedPrefixes:['Estoy bien','Muy bien','Bien'],hint:'با Estoy bien … پاسخ بده.',explanationFa:'این پرسش دربارهٔ حال شخص است.'},
      {topic:'جای مدرسه',question:'¿Dónde está la escuela?',answer:'La escuela está aquí.',alternatives:['Está aquí.'],acceptedPrefixes:['La escuela está','Está aquí'],hint:'با La escuela está … جای مدرسه را بگو.',explanationFa:'این پرسش جای مدرسه را می‌خواهد.'},
      {topic:'نیاز',question:'¿Qué necesitas?',answer:'Necesito un bolígrafo.',alternatives:['Necesito un lápiz.'],acceptedPrefixes:['Necesito'],hint:'با Necesito … چیزی را که لازم داری بگو.',explanationFa:'این پرسش دربارهٔ نیاز توست.'},
      {topic:'انتخاب نوشیدنی',question:'¿Té o café?',answer:'Té, por favor.',alternatives:['Café, por favor.'],hint:'یکی را انتخاب کن و por favor را به کار ببر.',explanationFa:'گوینده بین چای و قهوه انتخاب می‌خواهد.'},
      {topic:'قیمت',question:'¿Cuánto cuesta esto?',answer:'Cuesta diez euros.',alternatives:['Esto cuesta diez euros.'],acceptedPrefixes:['Cuesta','Esto cuesta'],hint:'با Cuesta … قیمت را بگو.',explanationFa:'این پرسش قیمت را می‌پرسد.'},
      {topic:'روز هفته',question:'¿Qué día es hoy?',answer:'Hoy es lunes.',alternatives:['Es lunes.'],acceptedPrefixes:['Hoy es','Es lunes'],hint:'نام روز هفته را در پاسخ بیاور.',explanationFa:'این پرسش نام روز امروز را می‌خواهد.'},
    ]
  },
  ru: {
    id:'ru', nameFa:'روسی', nativeName:'Русский', locale:'ru-RU', exchanges:[
      {topic:'نام مخاطب',question:'Как тебя́ зову́т?',answer:'Меня́ зову́т Са́ра.',alternatives:['Я Са́ра.'],acceptedPrefixes:['Меня зовут'],hint:'با Меня зовут … نامت را بگو.',explanationFa:'این پرسش نام مخاطب را می‌خواهد.'},
      {topic:'کشور مبدأ',question:'Отку́да ты?',answer:'Я из Ира́на.',acceptedPrefixes:['Я из'],hint:'با Я из … مبدأ را بگو.',explanationFa:'این پرسش می‌پرسد اهل کجا هستی.'},
      {topic:'حال شخص',question:'Как дела́?',answer:'Хорошо́, спаси́бо.',alternatives:['Норма́льно, спаси́бо.'],hint:'یک پاسخ کوتاه دربارهٔ حالتت بده.',explanationFa:'این پرسش دربارهٔ حال شخص است.'},
      {topic:'جای مدرسه',question:'Где шко́ла?',answer:'Шко́ла здесь.',alternatives:['Шко́ла там.'],hint:'با Шко́ла … جای مدرسه را بگو.',explanationFa:'این پرسش جای مدرسه را می‌خواهد.'},
      {topic:'نیاز',question:'Что тебе́ ну́жно?',answer:'Мне ну́жна ру́чка.',alternatives:['Мне ну́жен каранда́ш.'],acceptedPrefixes:['Мне нужно','Мне нужна','Мне нужен'],hint:'با Мне нужно/нужна/нужен … وسیله را بگو.',explanationFa:'این پرسش دربارهٔ چیزی است که لازم داری.'},
      {topic:'انتخاب نوشیدنی',question:'Чай и́ли ко́фе?',answer:'Чай, пожа́луйста.',alternatives:['Ко́фе, пожа́луйста.'],hint:'یکی را انتخاب کن و пожа́луйста را به کار ببر.',explanationFa:'گوینده بین چای و قهوه انتخاب می‌خواهد.'},
      {topic:'قیمت',question:'Ско́лько э́то сто́ит?',answer:'Де́сять рубле́й.',alternatives:['Э́то сто́ит де́сять рубле́й.'],acceptedPrefixes:['Это стоит','Десять'],hint:'برای پاسخ کوتاه، تعداد و روبل را بگو.',explanationFa:'این پرسش قیمت را می‌پرسد.'},
      {topic:'روز هفته',question:'Како́й сего́дня день?',answer:'Сего́дня понеде́льник.',alternatives:['Понеде́льник.'],acceptedPrefixes:['Сегодня','Понедельник'],hint:'نام روز هفته را در پاسخ بیاور.',explanationFa:'این پرسش نام روز امروز را می‌خواهد.'},
    ]
  },
  tr: {
    id:'tr', nameFa:'ترکی استانبولی', nativeName:'Türkçe', locale:'tr-TR', exchanges:[
      {topic:'نام مخاطب',question:'Adın ne?',answer:'Benim adım Sara.',alternatives:['Ben Sara.'],acceptedPrefixes:['Benim adım','Ben'],hint:'با Benim adım … یا Ben … شروع کن.',explanationFa:'این پرسش نام مخاطب را می‌خواهد.'},
      {topic:'کشور مبدأ',question:'Nerelisin?',answer:'İranlıyım.',alternatives:["İran’danım."],hint:'با نام ملیت یا مبدأ پاسخ بده.',explanationFa:'این پرسش دربارهٔ مبدأ می‌پرسد.'},
      {topic:'حال شخص',question:'Nasılsın?',answer:'İyiyim, teşekkürler.',alternatives:['İyiyim, sağ ol.'],acceptedPrefixes:['İyiyim'],hint:'با İyiyim … پاسخ بده.',explanationFa:'این پرسش دربارهٔ حال شخص است.'},
      {topic:'جای مدرسه',question:'Okul nerede?',answer:'Okul burada.',alternatives:['Okul şurada.'],acceptedPrefixes:['Okul burada','Okul şurada'],hint:'با Okul burada … جای مدرسه را بگو.',explanationFa:'این پرسش جای مدرسه را می‌خواهد.'},
      {topic:'نیاز',question:'Neye ihtiyacın var?',answer:'Bir kaleme ihtiyacım var.',alternatives:['Bir deftere ihtiyacım var.'],acceptedPrefixes:['Bir kaleme ihtiyacım','Bir deftere ihtiyacım'],hint:'با Bir … ihtiyacım var ساختار نیاز را بگو.',explanationFa:'این پرسش دربارهٔ نیاز توست.'},
      {topic:'انتخاب نوشیدنی',question:'Çay mı, kahve mi?',answer:'Çay, lütfen.',alternatives:['Kahve, lütfen.'],hint:'یکی را انتخاب کن و lütfen را به کار ببر.',explanationFa:'گوینده بین چای و قهوه انتخاب می‌خواهد.'},
      {topic:'قیمت',question:'Bu ne kadar?',answer:'On lira.',alternatives:['Bu on lira.'],acceptedPrefixes:['On','Bu on'],hint:'مقدار و واحد پول را بگو.',explanationFa:'این پرسش قیمت را می‌پرسد.'},
      {topic:'روز هفته',question:'Bugün günlerden ne?',answer:'Bugün pazartesi.',alternatives:['Pazartesi.'],acceptedPrefixes:['Bugün','Pazartesi'],hint:'نام روز هفته را در پاسخ بیاور.',explanationFa:'این پرسش نام روز امروز را می‌خواهد.'},
    ]
  },
  ar: {
    id:'ar', nameFa:'عربی خلیجی', nativeName:'العربية', locale:'ar', exchanges:[
      {topic:'نام مخاطب',question:'شنو اسمك؟',answer:'اسمي سارة.',alternatives:['أنا سارة.'],acceptedPrefixes:['اسمي','أنا'],hint:'با اسمي … یا أنا … شروع کن.',explanationFa:'این پرسش نام مخاطب را می‌خواهد.'},
      {topic:'کشور مبدأ',question:'من وين إنت؟',answer:'أنا من إيران.',acceptedPrefixes:['أنا من'],hint:'با أنا من … مبدأ را بگو.',explanationFa:'این پرسش می‌پرسد اهل کجا هستی.'},
      {topic:'حال شخص',question:'شلونك؟',answer:'زين، الحمد لله.',alternatives:['بخير، الحمد لله.'],acceptedPrefixes:['زين','بخير'],hint:'یک پاسخ کوتاه دربارهٔ حالتت بده.',explanationFa:'این پرسش دربارهٔ حال شخص است.'},
      {topic:'جای مدرسه',question:'وين المدرسة؟',answer:'المدرسة هني.',alternatives:['المدرسة هناك.'],acceptedPrefixes:['المدرسة'],hint:'با المدرسة … جای مدرسه را بگو.',explanationFa:'این پرسش جای مدرسه را می‌خواهد.'},
      {topic:'نیاز',question:'شنو تحتاج؟',answer:'أحتاج قلم.',alternatives:['أحتاج كتاب.'],acceptedPrefixes:['أحتاج'],hint:'با أحتاج … چیزی را که لازم داری بگو.',explanationFa:'این پرسش دربارهٔ نیاز توست.'},
      {topic:'انتخاب نوشیدنی',question:'شاي لو قهوة؟',answer:'شاي، لو سمحت.',alternatives:['قهوة، لو سمحت.'],hint:'یکی را انتخاب کن و لو سمحت را به کار ببر.',explanationFa:'گوینده بین چای و قهوه انتخاب می‌خواهد.'},
      {topic:'قیمت',question:'بكم هذا؟',answer:'السعر عشرة.',alternatives:['بعشرة.'],acceptedPrefixes:['السعر','بعشرة'],hint:'قیمت را با السعر … یا بعشرة بگو.',explanationFa:'این پرسش قیمت را می‌پرسد.'},
      {topic:'روز هفته',question:'أي يوم اليوم؟',answer:'اليوم الاثنين.',alternatives:['الاثنين.'],acceptedPrefixes:['اليوم','الاثنين'],hint:'نام روز هفته را در پاسخ بیاور.',explanationFa:'این پرسش نام روز امروز را می‌خواهد.'},
    ]
  },
  iq: {
    id:'iq', nameFa:'عربی عراقی', nativeName:'العراقي', locale:'ar-IQ', exchanges:[
      {topic:'نام مخاطب',question:'شنو اسمك؟',answer:'اسمي سارة.',alternatives:['آني سارة.'],acceptedPrefixes:['اسمي','آني'],hint:'با اسمي … یا آني … شروع کن.',explanationFa:'این پرسش نام مخاطب را می‌خواهد.'},
      {topic:'کشور مبدأ',question:'منين إنت؟',answer:'آني من إيران.',acceptedPrefixes:['آني من'],hint:'با آني من … مبدأ را بگو.',explanationFa:'این پرسش می‌پرسد اهل کجا هستی.'},
      {topic:'حال شخص',question:'شلونك؟',answer:'زين، شكراً.',alternatives:['تمام، شكراً.'],acceptedPrefixes:['زين','تمام'],hint:'یک پاسخ کوتاه دربارهٔ حالتت بده.',explanationFa:'این پرسش دربارهٔ حال شخص است.'},
      {topic:'جای مدرسه',question:'وين المدرسة؟',answer:'المدرسة هنا.',alternatives:['المدرسة هناك.'],acceptedPrefixes:['المدرسة'],hint:'با المدرسة … جای مدرسه را بگو.',explanationFa:'این پرسش جای مدرسه را می‌خواهد.'},
      {topic:'نیاز',question:'شنو تحتاج؟',answer:'أحتاج قلم.',alternatives:['أحتاج كتاب.'],acceptedPrefixes:['أحتاج'],hint:'با أحتاج … چیزی را که لازم داری بگو.',explanationFa:'این پرسش دربارهٔ نیاز توست.'},
      {topic:'انتخاب نوشیدنی',question:'چاي لو قهوة؟',answer:'چاي، لو سمحت.',alternatives:['قهوة، لو سمحت.'],hint:'یکی را انتخاب کن و لو سمحت را به کار ببر.',explanationFa:'گوینده بین چای و قهوه انتخاب می‌خواهد.'},
      {topic:'قیمت',question:'بشكد هذا؟',answer:'بعشرة آلاف دينار.',alternatives:['هذا بعشرة آلاف دينار.'],acceptedPrefixes:['بعشرة','هذا بعشرة'],hint:'قیمت را با بعشرة آلاف دينار بگو.',explanationFa:'این پرسش قیمت را می‌پرسد.'},
      {topic:'روز هفته',question:'شنو اليوم؟',answer:'اليوم الاثنين.',alternatives:['الاثنين.'],acceptedPrefixes:['اليوم','الاثنين'],hint:'نام روز هفته را در پاسخ بیاور.',explanationFa:'این پرسش نام روز امروز را می‌خواهد.'},
    ]
  }
};

// Carefully localized foundations for the first twelve Pre-A1 topics. These are
// authored per language (including Iraqi Arabic) rather than generated by translating English.
const foundationExtras: Record<QALanguage, Exchange[]> = {
  en: [
    {topicId:'recognize-question',topic:'شناخت سؤال',question:'Is this a book?',answer:'Yes, it is.',alternatives:['Yes.'],hint:'به علامت سؤال و آهنگ پرسش دقت کن.',explanationFa:'این جمله دربارهٔ یک شیء پرسش می‌کند؛ پاسخ کوتاه آن Yes, it is است.'},
    {topicId:'yes-no',topic:'بله و خیر',question:'Are you ready?',answer:'Yes, I am.',alternatives:['No, I am not.','No.'],hint:'برای پاسخ کوتاه از Yes یا No و فعل جمله کمک بگیر.',explanationFa:'پرسش بله/خیر است؛ پاسخ مثبت و منفی هر دو ممکن‌اند.'},
    {topicId:'people',topic:'هویت اشخاص',question:'Who is he?',answer:'He is my friend.',alternatives:["He's my friend."],acceptedPrefixes:['He is','He’s'],hint:'با He is … یک نفر را معرفی کن.',explanationFa:'Who دربارهٔ هویت شخص می‌پرسد.'},
    {topicId:'objects',topic:'اشیا',question:'What is this?',answer:'It is a key.',alternatives:["It's a key."],acceptedPrefixes:['It is','It’s'],hint:'با It is … نام شیء را بگو.',explanationFa:'What is this? نام شیء نزدیک را می‌پرسد.'},
    {topicId:'age',topic:'سن',question:'How old are you?',answer:'I am ten years old.',alternatives:["I'm ten.",'Ten.'],acceptedPrefixes:['I am','I’m'],hint:'سن را با I am … years old بگو.',explanationFa:'How old دربارهٔ سن می‌پرسد؛ سن نمونه ساختگی است.'},
    {topicId:'numbers',topic:'اعداد',question:'How many books?',answer:'Two books.',alternatives:['Two.'],acceptedPrefixes:['Two'],hint:'عدد را بگو؛ می‌توانی نام چیز را هم تکرار کنی.',explanationFa:'How many دربارهٔ تعداد قابل‌شمارش می‌پرسد.'},
    {topicId:'time',topic:'زمان',question:'What time is it?',answer:"It is three o'clock.",alternatives:["It's three.",'Three o’clock.'],acceptedPrefixes:['It is','It’s'],hint:'از یک زمان تمرینی ساده استفاده کن.',explanationFa:'What time ساعت را می‌پرسد؛ زمان این تمرین نمونه است.'},
    {topicId:'contact-number',topic:'شمارهٔ تماس',question:'What is your phone number?',answer:'My practice number is 2048.',alternatives:['It is 2048.'],acceptedPrefixes:['My practice number is','It is','It’s'],hint:'فقط شمارهٔ تمرینی را بگو؛ شمارهٔ واقعی لازم نیست.',explanationFa:'از یک شمارهٔ ساختگی برای تمرین گفتن عددها استفاده کن.'},
    {topicId:'residence',topic:'محل زندگی',question:'Where do you live?',answer:'I live in Tehran.',alternatives:['I live in a city.'],acceptedPrefixes:['I live in'],hint:'با I live in … یک شهر یا محل نمونه بگو.',explanationFa:'Where do you live? محل زندگی را می‌پرسد؛ می‌توانی از محل ساختگی استفاده کنی.'},
  ],
  de: [
    {topicId:'recognize-question',topic:'شناخت سؤال',question:'Ist das ein Buch?',answer:'Ja, das ist es.',alternatives:['Ja.'],hint:'به آهنگ پرسش و جای فعل دقت کن.',explanationFa:'این جمله دربارهٔ یک شیء سؤال می‌کند و پاسخ کوتاه با Ja آغاز می‌شود.'},
    {topicId:'yes-no',topic:'بله و خیر',question:'Bist du bereit?',answer:'Ja, ich bin bereit.',alternatives:['Nein, ich bin nicht bereit.','Ja.','Nein.'],hint:'برای پاسخ مثبت یا منفی از Ja یا Nein کمک بگیر.',explanationFa:'پرسش بله/خیر است و پاسخ مثبت یا منفی می‌پذیرد.'},
    {topicId:'people',topic:'هویت اشخاص',question:'Wer ist er?',answer:'Er ist mein Freund.',alternatives:['Das ist mein Freund.'],acceptedPrefixes:['Er ist','Das ist'],hint:'با Er ist … یک نفر را معرفی کن.',explanationFa:'Wer دربارهٔ هویت شخص می‌پرسد.'},
    {topicId:'objects',topic:'اشیا',question:'Was ist das?',answer:'Das ist ein Schlüssel.',alternatives:['Es ist ein Schlüssel.'],acceptedPrefixes:['Das ist','Es ist'],hint:'با Das ist … نام شیء را بگو.',explanationFa:'Was ist das? نام شیء را می‌پرسد.'},
    {topicId:'age',topic:'سن',question:'Wie alt bist du?',answer:'Ich bin zehn Jahre alt.',alternatives:['Ich bin zehn.','Zehn.'],acceptedPrefixes:['Ich bin'],hint:'سن را با Ich bin … Jahre alt بگو.',explanationFa:'Wie alt دربارهٔ سن می‌پرسد؛ سن نمونه ساختگی است.'},
    {topicId:'numbers',topic:'اعداد',question:'Wie viele Bücher?',answer:'Zwei Bücher.',alternatives:['Zwei.'],acceptedPrefixes:['Zwei'],hint:'عدد را بگو؛ می‌توانی نام چیز را هم تکرار کنی.',explanationFa:'Wie viele تعداد را می‌پرسد.'},
    {topicId:'time',topic:'زمان',question:'Wie spät ist es?',answer:'Es ist drei Uhr.',alternatives:['Drei Uhr.'],acceptedPrefixes:['Es ist','Drei'],hint:'از یک ساعت تمرینی ساده استفاده کن.',explanationFa:'Wie spät ist es? ساعت را می‌پرسد؛ زمان تمرینی است.'},
    {topicId:'contact-number',topic:'شمارهٔ تماس',question:'Wie ist deine Telefonnummer?',answer:'Meine Übungsnummer ist 2048.',alternatives:['Sie ist 2048.'],acceptedPrefixes:['Meine Übungsnummer ist','Sie ist'],hint:'فقط شمارهٔ تمرینی را بگو؛ شمارهٔ واقعی لازم نیست.',explanationFa:'این شماره فقط برای تمرین شنیدن و گفتن رقم‌هاست.'},
    {topicId:'residence',topic:'محل زندگی',question:'Wo wohnst du?',answer:'Ich wohne in Teheran.',alternatives:['Ich wohne in einer Stadt.'],acceptedPrefixes:['Ich wohne in'],hint:'با Ich wohne in … یک محل نمونه بگو.',explanationFa:'Wo wohnst du? محل زندگی را می‌پرسد؛ محل نمونه کافی است.'},
  ],
  fr: [
    {topicId:'recognize-question',topic:'شناخت سؤال',question:'Est-ce un livre ?',answer:'Oui, c’est un livre.',alternatives:['Oui.'],hint:'به آهنگ و نشانهٔ سؤال توجه کن.',explanationFa:'این جمله دربارهٔ یک شیء سؤال می‌کند؛ پاسخ نمونه با Oui آغاز می‌شود.'},
    {topicId:'yes-no',topic:'بله و خیر',question:'Tu es prêt ?',answer:'Oui, je suis prêt.',alternatives:['Non, je ne suis pas prêt.','Oui.','Non.'],hint:'با Oui یا Non پاسخ بده و در صورت تمایل جمله را کامل کن.',explanationFa:'این پرسش بله/خیر است و هر دو پاسخ ممکن‌اند.'},
    {topicId:'people',topic:'هویت اشخاص',question:'Qui est-il ?',answer:'C’est mon ami.',alternatives:['Il est mon ami.'],acceptedPrefixes:['C’est','Il est'],hint:'با C’est … یک نفر را معرفی کن.',explanationFa:'Qui دربارهٔ هویت یک شخص می‌پرسد.'},
    {topicId:'objects',topic:'اشیا',question:'Qu’est-ce que c’est ?',answer:'C’est une clé.',alternatives:['C’est une clef.'],acceptedPrefixes:['C’est'],hint:'با C’est … نام شیء را بگو.',explanationFa:'این پرسش نام شیء را می‌خواهد.'},
    {topicId:'age',topic:'سن',question:'Quel âge as-tu ?',answer:'J’ai dix ans.',alternatives:['Dix ans.'],acceptedPrefixes:['J’ai'],hint:'در فرانسوی سن با J’ai … ans بیان می‌شود.',explanationFa:'این پرسش سن را می‌خواهد؛ سن نمونه ساختگی است.'},
    {topicId:'numbers',topic:'اعداد',question:'Combien de livres ?',answer:'Deux livres.',alternatives:['Deux.'],acceptedPrefixes:['Deux'],hint:'عدد را بگو؛ می‌توانی نام چیز را هم تکرار کنی.',explanationFa:'Combien تعداد را می‌پرسد.'},
    {topicId:'time',topic:'زمان',question:'Quelle heure est-il ?',answer:'Il est trois heures.',alternatives:['Trois heures.'],acceptedPrefixes:['Il est','Trois'],hint:'از یک ساعت تمرینی ساده استفاده کن.',explanationFa:'این پرسش ساعت را می‌پرسد؛ زمان تمرینی است.'},
    {topicId:'contact-number',topic:'شمارهٔ تماس',question:'Quel est ton numéro de téléphone ?',answer:'Mon numéro d’exercice est le 2048.',alternatives:['C’est le 2048.'],acceptedPrefixes:['Mon numéro d’exercice est','C’est'],hint:'فقط شمارهٔ تمرینی را بگو؛ شمارهٔ واقعی لازم نیست.',explanationFa:'از شمارهٔ ساختگی برای تمرین گفتن عددها استفاده کن.'},
    {topicId:'residence',topic:'محل زندگی',question:'Où habites-tu ?',answer:'J’habite à Téhéran.',alternatives:['J’habite dans une ville.'],acceptedPrefixes:['J’habite à','J’habite dans'],hint:'با J’habite à … یک محل نمونه بگو.',explanationFa:'این پرسش محل زندگی را می‌خواهد؛ محل نمونه کافی است.'},
  ],
  es: [
    {topicId:'recognize-question',topic:'شناخت سؤال',question:'¿Es un libro?',answer:'Sí, lo es.',alternatives:['Sí.'],hint:'به علامت آغاز و پایان سؤال توجه کن.',explanationFa:'این جمله دربارهٔ یک شیء سؤال می‌کند و پاسخ کوتاه با Sí آغاز می‌شود.'},
    {topicId:'yes-no',topic:'بله و خیر',question:'¿Estás listo?',answer:'Sí, estoy listo.',alternatives:['No, no estoy listo.','Sí.','No.'],hint:'با Sí یا No پاسخ بده و در صورت تمایل جمله را کامل کن.',explanationFa:'این پرسش بله/خیر است و پاسخ مثبت یا منفی می‌پذیرد.'},
    {topicId:'people',topic:'هویت اشخاص',question:'¿Quién es él?',answer:'Es mi amigo.',alternatives:['Él es mi amigo.'],acceptedPrefixes:['Es','Él es'],hint:'با Es mi … یک نفر را معرفی کن.',explanationFa:'Quién دربارهٔ هویت شخص می‌پرسد.'},
    {topicId:'objects',topic:'اشیا',question:'¿Qué es esto?',answer:'Es una llave.',alternatives:['Esto es una llave.'],acceptedPrefixes:['Es','Esto es'],hint:'با Es … نام شیء را بگو.',explanationFa:'این پرسش نام شیء را می‌خواهد.'},
    {topicId:'age',topic:'سن',question:'¿Cuántos años tienes?',answer:'Tengo diez años.',alternatives:['Diez años.'],acceptedPrefixes:['Tengo'],hint:'سن را با Tengo … años بگو.',explanationFa:'این پرسش سن را می‌خواهد؛ سن نمونه ساختگی است.'},
    {topicId:'numbers',topic:'اعداد',question:'¿Cuántos libros?',answer:'Dos libros.',alternatives:['Dos.'],acceptedPrefixes:['Dos'],hint:'عدد را بگو؛ می‌توانی نام چیز را هم تکرار کنی.',explanationFa:'Cuántos تعداد را می‌پرسد.'},
    {topicId:'time',topic:'زمان',question:'¿Qué hora es?',answer:'Son las tres.',alternatives:['Las tres.'],acceptedPrefixes:['Son las','Las'],hint:'از یک ساعت تمرینی ساده استفاده کن.',explanationFa:'این پرسش ساعت را می‌پرسد؛ زمان تمرینی است.'},
    {topicId:'contact-number',topic:'شمارهٔ تماس',question:'¿Cuál es tu número de teléfono?',answer:'Mi número de práctica es 2048.',alternatives:['Es el 2048.'],acceptedPrefixes:['Mi número de práctica es','Es el'],hint:'فقط شمارهٔ تمرینی را بگو؛ شمارهٔ واقعی لازم نیست.',explanationFa:'شمارهٔ ساختگی برای تمرین گفتن رقم‌هاست.'},
    {topicId:'residence',topic:'محل زندگی',question:'¿Dónde vives?',answer:'Vivo en Teherán.',alternatives:['Vivo en una ciudad.'],acceptedPrefixes:['Vivo en'],hint:'با Vivo en … یک محل نمونه بگو.',explanationFa:'این پرسش محل زندگی را می‌خواهد؛ محل نمونه کافی است.'},
  ],
  ru: [
    {topicId:'recognize-question',topic:'شناخت سؤال',question:'Э́то кни́га?',answer:'Да, э́то кни́га.',alternatives:['Да.'],hint:'به آهنگ پرسش و علامت سؤال توجه کن.',explanationFa:'این جمله دربارهٔ یک شیء سؤال می‌کند و پاسخ کوتاه با Да آغاز می‌شود.'},
    {topicId:'yes-no',topic:'بله و خیر',question:'Ты гото́в?',answer:'Да, я гото́в.',alternatives:['Нет, я не гото́в.','Да.','Нет.'],hint:'با Да یا Нет پاسخ بده و در صورت تمایل جمله را کامل کن.',explanationFa:'این پرسش بله/خیر است؛ پاسخ مثبت یا منفی می‌پذیرد.'},
    {topicId:'people',topic:'هویت اشخاص',question:'Кто он?',answer:'Он мой друг.',alternatives:['Это мой друг.'],acceptedPrefixes:['Он','Это'],hint:'با Он … یا Это … یک نفر را معرفی کن.',explanationFa:'Кто دربارهٔ هویت شخص می‌پرسد.'},
    {topicId:'objects',topic:'اشیا',question:'Что э́то?',answer:'Э́то ключ.',alternatives:['Ключ.'],acceptedPrefixes:['Это','Ключ'],hint:'با Это … نام شیء را بگو.',explanationFa:'این پرسش نام شیء را می‌خواهد.'},
    {topicId:'age',topic:'سن',question:'Ско́лько тебе́ лет?',answer:'Мне де́сять лет.',alternatives:['Де́сять лет.'],acceptedPrefixes:['Мне','Десять'],hint:'در روسی از الگوی Мне … лет استفاده کن.',explanationFa:'این پرسش سن را می‌خواهد؛ سن نمونه ساختگی است.'},
    {topicId:'numbers',topic:'اعداد',question:'Ско́лько книг?',answer:'Две книги.',alternatives:['Две.'],acceptedPrefixes:['Две'],hint:'عدد را بگو؛ می‌توانی نام چیز را هم تکرار کنی.',explanationFa:'این پرسش تعداد را می‌خواهد.'},
    {topicId:'time',topic:'زمان',question:'Ско́лько сейча́с вре́мени?',answer:'Сейча́с три часа́.',alternatives:['Три часа.'],acceptedPrefixes:['Сейчас','Три'],hint:'از یک ساعت تمرینی ساده استفاده کن.',explanationFa:'این پرسش ساعت را می‌خواهد؛ زمان تمرینی است.'},
    {topicId:'contact-number',topic:'شمارهٔ تماس',question:'Како́й у тебя́ но́мер телефо́на?',answer:'Мой уче́бный но́мер — 2048.',alternatives:['Но́мер — 2048.'],acceptedPrefixes:['Мой учебный номер','Номер'],hint:'فقط شمارهٔ تمرینی را بگو؛ شمارهٔ واقعی لازم نیست.',explanationFa:'از شمارهٔ ساختگی برای تمرین گفتن رقم‌ها استفاده کن.'},
    {topicId:'residence',topic:'محل زندگی',question:'Где ты живёшь?',answer:'Я живу́ в Тегера́не.',alternatives:['Я живу в городе.'],acceptedPrefixes:['Я живу'],hint:'با Я живу … یک محل نمونه بگو.',explanationFa:'این پرسش محل زندگی را می‌خواهد؛ محل نمونه کافی است.'},
  ],
  tr: [
    {topicId:'recognize-question',topic:'شناخت سؤال',question:'Bu bir kitap mı?',answer:'Evet, bu bir kitap.',alternatives:['Evet.'],hint:'پسوند پرسشی mı و آهنگ جمله را پیدا کن.',explanationFa:'این جمله دربارهٔ یک شیء سؤال می‌کند و پاسخ کوتاه با Evet آغاز می‌شود.'},
    {topicId:'yes-no',topic:'بله و خیر',question:'Hazır mısın?',answer:'Evet, hazırım.',alternatives:['Hayır, hazır değilim.','Evet.','Hayır.'],hint:'با Evet یا Hayır پاسخ بده و در صورت تمایل جمله را کامل کن.',explanationFa:'این پرسش بله/خیر است و هر دو پاسخ را می‌پذیرد.'},
    {topicId:'people',topic:'هویت اشخاص',question:'O kim?',answer:'O benim arkadaşım.',alternatives:['Bu benim arkadaşım.'],acceptedPrefixes:['O benim','Bu benim'],hint:'با O benim … یک نفر را معرفی کن.',explanationFa:'Kim دربارهٔ هویت شخص می‌پرسد.'},
    {topicId:'objects',topic:'اشیا',question:'Bu ne?',answer:'Bu bir anahtar.',alternatives:['Bir anahtar.'],acceptedPrefixes:['Bu','Bir'],hint:'با Bu … نام شیء را بگو.',explanationFa:'Bu ne? نام شیء را می‌پرسد.'},
    {topicId:'age',topic:'سن',question:'Kaç yaşındasın?',answer:'On yaşındayım.',alternatives:['On yaşındayım.'],acceptedPrefixes:['On yaşındayım'],hint:'سن را با … yaşındayım بگو.',explanationFa:'این پرسش سن را می‌خواهد؛ سن نمونه ساختگی است.'},
    {topicId:'numbers',topic:'اعداد',question:'Kaç kitap var?',answer:'İki kitap var.',alternatives:['İki.'],acceptedPrefixes:['İki'],hint:'عدد را بگو؛ می‌توانی نام چیز را هم تکرار کنی.',explanationFa:'این پرسش تعداد را می‌خواهد.'},
    {topicId:'time',topic:'زمان',question:'Saat kaç?',answer:'Saat üç.',alternatives:['Üç.'],acceptedPrefixes:['Saat','Üç'],hint:'از یک ساعت تمرینی ساده استفاده کن.',explanationFa:'این پرسش ساعت را می‌خواهد؛ زمان تمرینی است.'},
    {topicId:'contact-number',topic:'شمارهٔ تماس',question:'Telefon numaran ne?',answer:'Deneme numaram 2048.',alternatives:['Numaram 2048.'],acceptedPrefixes:['Deneme numaram','Numaram'],hint:'فقط شمارهٔ تمرینی را بگو؛ شمارهٔ واقعی لازم نیست.',explanationFa:'از شمارهٔ ساختگی برای تمرین گفتن رقم‌ها استفاده کن.'},
    {topicId:'residence',topic:'محل زندگی',question:'Nerede yaşıyorsun?',answer:'Tahran’da yaşıyorum.',alternatives:['Bir şehirde yaşıyorum.'],acceptedPrefixes:['Tahran’da','Bir şehirde'],hint:'با … yaşıyorum یک محل نمونه بگو.',explanationFa:'این پرسش محل زندگی را می‌خواهد؛ محل نمونه کافی است.'},
  ],
  ar: [
    {topicId:'recognize-question',topic:'شناخت سؤال',question:'هذا كتاب؟',answer:'إي، هذا كتاب.',alternatives:['إي.'],hint:'به آهنگ پرسش و علامت سؤال دقت کن.',explanationFa:'این جمله دربارهٔ یک شیء سؤال می‌کند و پاسخ کوتاه با إي آغاز می‌شود.'},
    {topicId:'yes-no',topic:'بله و خیر',question:'إنت جاهز؟',answer:'إي، أنا جاهز.',alternatives:['لا، مو جاهز.','إي.','لا.'],hint:'با إي یا لا پاسخ بده و در صورت تمایل جمله را کامل کن.',explanationFa:'پرسش بله/خیر است و پاسخ مثبت یا منفی می‌پذیرد.'},
    {topicId:'people',topic:'هویت اشخاص',question:'منو هو؟',answer:'هو صديقي.',alternatives:['هذا صديقي.'],acceptedPrefixes:['هو','هذا'],hint:'با هو … یا هذا … یک نفر را معرفی کن.',explanationFa:'منو دربارهٔ هویت شخص می‌پرسد.'},
    {topicId:'objects',topic:'اشیا',question:'شنو هذا؟',answer:'هذا مفتاح.',alternatives:['مفتاح.'],acceptedPrefixes:['هذا','مفتاح'],hint:'با هذا … نام شیء را بگو.',explanationFa:'این پرسش نام شیء را می‌خواهد.'},
    {topicId:'age',topic:'سن',question:'شكد عمرك؟',answer:'عمري عشر سنين.',alternatives:['عشر سنين.'],acceptedPrefixes:['عمري','عشر'],hint:'با عمري … سنتين سن را بگو.',explanationFa:'این پرسش سن را می‌خواهد؛ سن نمونه ساختگی است.'},
    {topicId:'numbers',topic:'اعداد',question:'شكد كتاب؟',answer:'كتابين.',alternatives:['اثنين.'],acceptedPrefixes:['كتابين','اثنين'],hint:'عدد را بگو؛ می‌توانی نام چیز را هم تکرار کنی.',explanationFa:'این پرسش تعداد را می‌خواهد.'},
    {topicId:'time',topic:'زمان',question:'شكد الساعة؟',answer:'الساعة ثلاثة.',alternatives:['ثلاثة.'],acceptedPrefixes:['الساعة','ثلاثة'],hint:'از یک ساعت تمرینی ساده استفاده کن.',explanationFa:'این پرسش ساعت را می‌خواهد؛ زمان تمرینی است.'},
    {topicId:'contact-number',topic:'شمارهٔ تماس',question:'شنو رقم تلفونك؟',answer:'رقمي للتدريب ٢٠٤٨.',alternatives:['للتدريب ٢٠٤٨.'],acceptedPrefixes:['رقمي للتدريب','للتدريب'],hint:'فقط شمارهٔ تمرینی را بگو؛ شمارهٔ واقعی لازم نیست.',explanationFa:'از شمارهٔ ساختگی برای تمرین گفتن رقم‌ها استفاده کن.'},
    {topicId:'residence',topic:'محل زندگی',question:'وين ساكن؟',answer:'ساكن في طهران.',alternatives:['ساكن في مدينة.'],acceptedPrefixes:['ساكن في'],hint:'با ساكن في … یک محل نمونه بگو.',explanationFa:'این پرسش محل زندگی را می‌خواهد؛ محل نمونه کافی است.'},
  ],
  iq: [
    {topicId:'recognize-question',topic:'شناخت سؤال',question:'هذا كتاب؟',answer:'إي، هذا كتاب.',alternatives:['إي.'],hint:'به آهنگ جمله و علامت سؤال دقت کن.',explanationFa:'این جمله دربارهٔ یک شیء سؤال می‌کند و پاسخ کوتاه با إي آغاز می‌شود.'},
    {topicId:'yes-no',topic:'بله و خیر',question:'إنت جاهز؟',answer:'إي، آني جاهز.',alternatives:['لا، آني مو جاهز.','إي.','لا.'],hint:'با إي یا لا پاسخ بده و در صورت تمایل جمله را کامل کن.',explanationFa:'این پرسش بله/خیر است و پاسخ مثبت یا منفی می‌پذیرد.'},
    {topicId:'people',topic:'هویت اشخاص',question:'منو هو؟',answer:'هو صديقي.',alternatives:['هذا صديقي.'],acceptedPrefixes:['هو','هذا'],hint:'با هو … یا هذا … یک نفر را معرفی کن.',explanationFa:'منو دربارهٔ هویت شخص می‌پرسد.'},
    {topicId:'objects',topic:'اشیا',question:'شنو هذا؟',answer:'هذا مفتاح.',alternatives:['مفتاح.'],acceptedPrefixes:['هذا','مفتاح'],hint:'با هذا … نام شیء را بگو.',explanationFa:'این پرسش نام شیء را می‌خواهد.'},
    {topicId:'age',topic:'سن',question:'شكد عمرك؟',answer:'عمري عشر سنين.',alternatives:['عشر سنين.'],acceptedPrefixes:['عمري','عشر'],hint:'با عمري … سنتين سن نمونه را بگو.',explanationFa:'این پرسش سن را می‌خواهد؛ سن نمونه ساختگی است.'},
    {topicId:'numbers',topic:'اعداد',question:'شكد كتاب؟',answer:'كتابين.',alternatives:['اثنين.'],acceptedPrefixes:['كتابين','اثنين'],hint:'عدد را بگو؛ می‌توانی نام چیز را هم تکرار کنی.',explanationFa:'این پرسش تعداد را می‌خواهد.'},
    {topicId:'time',topic:'زمان',question:'شكد الساعة؟',answer:'الساعة ثلاثة.',alternatives:['ثلاثة.'],acceptedPrefixes:['الساعة','ثلاثة'],hint:'از یک ساعت تمرینی ساده استفاده کن.',explanationFa:'این پرسش ساعت را می‌خواهد؛ زمان تمرینی است.'},
    {topicId:'contact-number',topic:'شمارهٔ تماس',question:'شنو رقم تلفونك؟',answer:'رقمي للتدريب ٢٠٤٨.',alternatives:['للتدريب ٢٠٤٨.'],acceptedPrefixes:['رقمي للتدريب','للتدريب'],hint:'فقط شمارهٔ تمرینی را بگو؛ شمارهٔ واقعی لازم نیست.',explanationFa:'از شمارهٔ ساختگی برای تمرین گفتن رقم‌ها استفاده کن.'},
    {topicId:'residence',topic:'محل زندگی',question:'وين ساكن؟',answer:'آني ساكن ببغداد.',alternatives:['ساكن بمدينة.'],acceptedPrefixes:['آني ساكن','ساكن'],hint:'با آني ساكن … یک محل نمونه بگو.',explanationFa:'این پرسش محل زندگی را می‌خواهد؛ محل نمونه کافی است.'},
  ],
};

const questionPrompt = (exchange: Exchange) => `کدام پرسش ${exchange.topic} را می‌پرسد؟`;
const scrambledQuestion = (question: string) => {
  const words = question.trim().split(/\s+/);
  return words.length > 1 ? [...words.slice(1), words[0]].join(' / ') : question;
};
const choiceAt = (rows: Exchange[], index: number, key: 'question' | 'answer') => [
  rows[index][key], rows[(index + 3) % rows.length][key], rows[(index + 5) % rows.length][key],
];
const baseTopicIds: Record<string, string> = { 'نام مخاطب':'name', 'جای مدرسه':'places', 'روز هفته':'day-date' };
function getFoundationRows(seed: LanguageSeed): Exchange[] {
  const authored = seed.exchanges.filter(row => baseTopicIds[row.topic] || row.topicId);
  const taggedBase = authored.map(row => ({ ...row, topicId: row.topicId ?? baseTopicIds[row.topic] }));
  const byTopic = new Map([...taggedBase, ...foundationExtras[seed.id]].map(row => [row.topicId!, row]));
  return QA_CURRICULUM.filter(topic => topic.level === 'Pre-A1').map(topic => {
    const row = byTopic.get(topic.id);
    if (!row) throw new Error(`${seed.id}: missing authored Pre-A1 topic ${topic.id}`);
    return { ...row, topicId: topic.id };
  });
}
function lessonIdFor(language: QALanguage, topicId: string) { return `${language}-qa-${topicId}`; }
function pairFor(seed: LanguageSeed, row: Exchange): QAExchangePair {
  const topic = getQATopic(row.topicId!);
  if (!topic) throw new Error(`Missing curriculum topic ${row.topicId}`);
  const lessonId = lessonIdFor(seed.id, topic.id);
  const questionId = `${lessonId}-question`;
  const answerId = `${lessonId}-answer`;
  return {
    lessonId, topicId: topic.id, level: topic.level, difficulty: topic.difficulty,
    question: { id: questionId, pattern: row.question, examples: [row.question] },
    answer: { id: answerId, questionId, answerType: 'short-personal-answer', examples: [row.answer], alternatives: row.alternatives ?? [] },
  };
}
function makeActivities(seed: LanguageSeed, rows: Exchange[], pairs: QAExchangePair[]): QAActivity[] {
  const pairByTopic = new Map(pairs.map(pair => [pair.topicId, pair]));
  const make = (section: QASkill, row: Exchange, index: number): QAActivity => {
    const pair = pairByTopic.get(row.topicId!)!;
    const common = { level: pair.level, difficulty: pair.difficulty, topicId: pair.topicId, lessonId: pair.lessonId, questionId: pair.question.id, answerId: pair.answer.id, targetLanguage: seed.id };
    if (section === 'questionComprehension') return {
      ...common, id:`${pair.lessonId}-question-understanding`, section, kind:'choice',
      promptFa:questionPrompt(row), audioText:row.question, options:choiceAt(rows,index,'question'), answer:row.question,
      hint:'به واژهٔ پرسشی، آهنگ جمله و موضوع سؤال دقت کن.', explanationFa:row.explanationFa,
    };
    if (section === 'questionFormation') return {
      ...common, id:`${pair.lessonId}-question-building`, section, kind:'order',
      promptFa:'واژه‌ها را مرتب کن و سؤال را خودت بساز.', prompt:scrambledQuestion(row.question), answer:row.question,
      alternatives:[row.question.replace(/[؟?!]+$/u,'')], hint:'ترتیب واژه‌ها و نشانهٔ پرسش را بررسی کن.',
      explanationFa:`الگوی سؤال: «${row.question}»`,
    };
    if (section === 'answerComprehension') return {
      ...common, id:`${pair.lessonId}-answer-understanding`, section, kind:'choice',
      promptFa:'پاسخ مناسب این سؤال را پیدا کن.', prompt:row.question,
      options:choiceAt(rows,index,'answer'), answer:row.answer,
      hint:'پاسخ باید دقیقاً به همان موضوع سؤال مربوط باشد.',
      explanationFa:`پاسخ نمونه: «${row.answer}»`,
    };
    return {
      ...common, id:`${pair.lessonId}-answer-building`, section, kind:'free',
      promptFa:`خودت پاسخ بده؛ می‌توانی اطلاعات ساختگی یا اطلاعاتی را که مایل به اشتراک‌گذاری هستی به کار ببری: ${row.topic}.`, prompt:row.question,
      answer:row.answer, alternatives:row.alternatives, acceptedPrefixes:row.acceptedPrefixes,
      hint:row.hint, explanationFa:`یک پاسخ طبیعی: «${row.answer}»`,
    };
  };
  return (['questionComprehension','questionFormation','answerComprehension','answerFormation'] as const)
    .flatMap(section => rows.map((row,index) => make(section, row, index)));
}

const scenarioTitles = ['شناخت و پاسخ کوتاه','آشنایی و معرفی','گفت‌وگوی کاربردی','اطلاعات روزمره','مکالمهٔ دوطرفه','پرسش پیگیری'];
function makeConversation(seed: LanguageSeed, rows: Exchange[], pairs: QAExchangePair[]): QAConversationTurn[] {
  return rows.flatMap((row,index) => {
    const pair = pairs.find(item => item.topicId === row.topicId)!;
    const title = scenarioTitles[Math.min(Math.floor(index / 2), scenarioTitles.length - 1)];
    const common = { lessonId: pair.lessonId, topicId: pair.topicId, linkedQuestionId: pair.question.id, linkedAnswerId: pair.answer.id, scenarioTitleFa: title, scenarioNumber: 1, turnsPerScenario: 4 };
    const questionTask: QAConversationTurn = {
      ...common, id:`${pair.lessonId}-conversation-question`, speaker:'learner', text:'',
      fa:`در این موقعیت یک سؤال دربارهٔ «${row.topic}» بپرس.`, expected:[row.question, row.question.replace(/[؟?!]+$/u,'')],
      turnNumber:1,
    };
    const modelAnswer: QAConversationTurn = {
      ...common, id:`${pair.lessonId}-conversation-model-answer`, speaker:'coach', text:row.answer,
      fa:'نمونهٔ پاسخ طبیعی به سؤال تو', turnNumber:2,
    };
    const coachQuestion: QAConversationTurn = {
      ...common, id:`${pair.lessonId}-conversation-coach-question`, speaker:'coach', text:row.question,
      fa:row.explanationFa, turnNumber:3,
    };
    const learnerAnswer: QAConversationTurn = {
      ...common, id:`${pair.lessonId}-conversation-answer`, speaker:'learner', text:'',
      fa:`به «${row.question}» پاسخ بده.`, expected:[row.answer, ...(row.alternatives ?? [])], expectedPrefixes:row.acceptedPrefixes,
      turnNumber:4,
    };
    return [questionTask,modelAnswer,coachQuestion,learnerAnswer];
  });
}

const packs: Record<QALanguage, QALanguagePack> = Object.fromEntries(Object.values(seeds).map(seed => {
  const rows = getFoundationRows(seed);
  const pairs = rows.map(row => pairFor(seed, row));
  return [seed.id, { id:seed.id, nameFa:seed.nameFa, nativeName:seed.nativeName, locale:seed.locale,
    activities:makeActivities(seed,rows,pairs), pairs, conversation:makeConversation(seed,rows,pairs) }];
})) as Record<QALanguage, QALanguagePack>;

export function getQAPack(language: string): QALanguagePack { return packs[(language in packs ? language : 'en') as QALanguage]; }
export function qaLanguages() { return Object.values(packs); }
export function normalizeQA(value: string) { return value.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[؟?!.,؛،'’]/g, '').replace(/\s+/g, ' ').trim(); }

export function evaluateQA(activity: QAActivity, raw: string) {
  const input = normalizeQA(raw);
  const accepted = [activity.answer, ...(activity.alternatives ?? [])].filter((value): value is string => Boolean(value)).map(normalizeQA);
  if (activity.kind === 'free') {
    const exact = accepted.includes(input);
    const prefix = (activity.acceptedPrefixes ?? []).some(value => {
      const candidate = normalizeQA(value);
      return input.startsWith(`${candidate} `);
    });
    const correct = exact || prefix;
    return { correct, feedbackFa: correct ? 'پاسخ مرتبط و قابل قبول است.' : `به الگو توجه کن: ${activity.hint ?? activity.answer}` };
  }
  const correct = accepted.includes(input);
  return { correct, feedbackFa: correct ? 'درست است.' : `پاسخ درست: ${activity.answer}` };
}

export function evaluateQAConversation(turn: QAConversationTurn, raw: string) {
  const input = normalizeQA(raw);
  const exact = (turn.expected ?? []).some(value => normalizeQA(value) === input);
  const prefix = (turn.expectedPrefixes ?? []).some(value => {
    const candidate = normalizeQA(value);
    return input.startsWith(`${candidate} `);
  });
  const correct = exact || prefix;
  return { correct, feedbackFa: correct ? 'پاسخ طبیعی و مرتبط است.' : 'از الگوی این گفت‌وگو کمک بگیر و یک پاسخ مرتبط بنویس.' };
}

export type { LanguageId };
