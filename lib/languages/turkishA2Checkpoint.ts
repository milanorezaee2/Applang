import type { A1Checkpoint } from './a1Checkpoint';

/** Independent self-practice for the Istanbul Turkish A2 ladder — not an
 * assessment or a certificate. IDs are keyed by question index; they do not
 * share storage with lesson progress. */
export const TURKISH_A2_CHECKPOINT: A1Checkpoint = {
  questions: [
    { kind: 'listening', text: 'Dün akşam sinemaya gittim, film çok güzeldi.', question: 'دیشب چه کار کرد؟', choices: ['به سینما رفت', 'در خانه ماند', 'پیش دوستانش رفت'], correctIndex: 0, explanation: '«sinemaya gittim» یعنی به سینما رفتم.' },
    { kind: 'listening', text: 'Yarın sabah saat dokuzda doktor randevum var.', question: 'قرار ملاقات با پزشک کی است؟', choices: ['فردا ساعت نه صبح', 'امروز ساعت نه صبح', 'فردا ساعت ده صبح'], correctIndex: 0, explanation: '«Yarın sabah saat dokuzda» یعنی فردا صبح ساعت نه.' },
    { kind: 'listening', text: 'Bence bu kitabı okumalısın, çok faydalı.', question: 'توصیهٔ گوینده چیست؟', choices: ['این کتاب را بخوان', 'این فیلم را ببین', 'این بازی را بکن'], correctIndex: 0, explanation: '«bu kitabı okumalısın» یعنی باید این کتاب را بخوانی.' },
    { kind: 'reading', text: 'Otelimizde kahvaltı 07:00 ile 10:00 arasındadır.', question: 'صبحانهٔ هتل از چه ساعتی تا چه ساعتی است؟', choices: ['هفت تا ده', 'هشت تا یازده', 'شش تا نه'], correctIndex: 0, explanation: '«07:00 ile 10:00 arasındadır» یعنی بین هفت تا ده است.' },
    { kind: 'reading', text: 'Türkçe kursu pazartesi ve çarşamba günleri, saat 19:00’da.', question: 'کلاس ترکی چه روزها و چه ساعتی است؟', choices: ['دوشنبه و چهارشنبه ساعت هفت عصر', 'سه‌شنبه و پنج‌شنبه ساعت هفت', 'شنبه و یکشنبه صبح'], correctIndex: 0, explanation: '«pazartesi ve çarşamba, saat 19:00» یعنی دوشنبه و چهارشنبه ساعت هفت عصر.' },
    { kind: 'reading', text: 'Kiralık daire: iki odalı, güneş alır, aylık 500 avro.', question: 'اجارهٔ ماهی چند است؟', choices: ['پانصد یورو', 'چهارصد یورو', 'ششصد یورو'], correctIndex: 0, explanation: '«aylık 500 avro» یعنی ماهی پانصد یورو.' },
  ],
  speaking: [
    { prompt: 'دو جمله دربارهٔ آخر هفتهٔ خود بگویید.', stimulus: 'Hafta sonu ne yaptın?', stimulusFa: 'آخر هفته چه کار کردی؟', model: 'Cumartesi sinemaya gittim. Pazar ailemle kahvaltı yaptık.' },
    { prompt: 'یک قرار را مودبانه رد کنید و زمان دیگری پیشنهاد دهید.', stimulus: 'Saat üçte buluşalım mı?', stimulusFa: 'ساعت سه دیدار کنیم؟', model: 'Üzgünüm, saat üçte çalışıyorum. Saat beşte buluşabilir miyiz?' },
  ],
  writing: [
    { prompt: 'به دوستی پیام کوتاه بنویسید: او را به جشن تولدتان دعوت کنید و زمان و مکان را بگویید.', model: 'Merhaba! Seni cumartesi günü saat sekizde eve doğum günüme bekliyorum.' },
    { prompt: 'در دو سه جمله از شهر خود بگویید؛ یک چیز را که دوست دارید بنویسید.', model: 'Küçük bir şehirde yaşıyorum. Burada çok yeşil var. Parkta yürümeyi seviyorum.' },
  ],
};
