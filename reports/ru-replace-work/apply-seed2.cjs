const fs=require('fs');
const P='/home/user/App/lib/languages/russianPreA1.ts';
let src=fs.readFileSync(P,'utf8');
const problems=[];let applied=0;
function rep(old,nw,label){const c=src.split(old).length-1;if(c!==1){problems.push(`${label}: count ${c}`);return;}src=src.replace(old,nw);applied++;}
// L14 idx0
rep("{ text: 'Спаси́бо! Пожа́луйста.', fa: 'متشکرم! خواهش می‌کنم.', pronunciation: 'سْپاسیبا! پاژالُیْسْتا.', vocabulary: [['Спаси́бо', 'ممنون / متشکرم'], ['Пожа́луйста', 'لطفاً / خواهش می‌کنم']] }",
    "{ text: 'Спаси́бо! Не́ за что.', fa: 'ممنون! خواهش می‌کنم.', pronunciation: 'سْپاسیبا! نِزا شْتُو.', vocabulary: [['Спаси́бо', 'ممنون / متشکرم'], ['Не́ за что', 'خواهش می‌کنم']] }",'L14 idx0');
// L14 idx5
rep("{ text: 'Нет, спаси́бо.', fa: 'نه، متشکرم. (مخالفت مؤدبانه)', pronunciation: 'نِت، سْپاسیبا.', pattern: 'Нет, + спаси́бо', vocabulary: [['Нет', 'نه'], ['спаси́бо', 'متشکرم']] }",
    "{ text: 'Спаси́бо, не на́до.', fa: 'ممنون، لازم نیست. (رد مؤدبانه)', pronunciation: 'سْپاسیبا، نی نادا.', vocabulary: [['Спаси́бо', 'ممنون'], ['не на́до', 'لازم نیست']] }",'L14 idx5');
// L14 idx7
rep("{ text: 'Пока́! Уви́димся.', fa: 'خداحافظ! بعداً می‌بینمتان.', pronunciation: 'پاکا! اوویدیمسیا.', vocabulary: [['Пока́', 'خداحافظ (دوستانه)'], ['Уви́димся', 'بعداً می‌بینمتان']] }",
    "{ text: 'До свида́ния!', fa: 'خداحافظ! (رسمی)', pronunciation: 'دا سْویدانیا!', vocabulary: [['До свида́ния', 'خداحافظ (رسمی)']] }",'L14 idx7');
// L14 checks[0] (retainedCheck - live)
rep("{ promptFa: 'برای گفتن «متشکرم! خواهش می‌کنم.» کدام گزینه درست است؟', choices: ['Спаси́бо! Пожа́луйста.', 'Извини́те, помоги́те, пожа́луйста.', 'Извини́те, я не понима́ю.', 'Извини́те, повтори́те, пожа́луйста.'], correctIndex: 0, explanationFa: '«Спаси́бо! Пожа́луйста.» یعنی «متشکرم! خواهش می‌کنم.».' }",
    "{ promptFa: 'برای گفتن «ممنون! خواهش می‌کنم.» کدام گزینه درست است؟', choices: ['Спаси́бо! Не́ за что.', 'Извини́те, помоги́те, пожа́луйста.', 'Извини́те, я не понима́ю.', 'Извини́те, повтори́те, пожа́луйста.'], correctIndex: 0, explanationFa: '«Спаси́бо! Не́ за что.» یعنی «ممنون! خواهش می‌کنم.».' }",'L14 check0');
// L14 checks[2] (quotes swapped idx5)
rep("{ promptFa: 'برای رد مؤدبانهٔ یک پیشنهاد چه می‌گوییم؟', choices: ['Да, коне́чно.', 'Повтори́те, пожа́луйста.', 'Нет, спаси́бо.', 'Я хочу́ э́то.'], correctIndex: 2, explanationFa: '«Нет, спаси́бо» مخالفت مؤدبانه است.' }",
    "{ promptFa: 'برای رد مؤدبانهٔ یک پیشنهاد چه می‌گوییم؟', choices: ['Да, коне́чно.', 'Повтори́те, пожа́луйста.', 'Спаси́бо, не на́до.', 'Я хочу́ э́то.'], correctIndex: 2, explanationFa: '«Спаси́бо, не на́до» مخالفت مؤدبانه است.' }",'L14 check2');
// L27 (ru-pre-24) idx7
rep("{ text: 'Пока́! Уви́димся!', fa: 'خداحافظ! بعداً می‌بینمتان!', pronunciation: 'پاکا! اوویدیمسیا!', vocabulary: [['Пока́', 'خداحافظ (دوستانه)'], ['Уви́димся', 'بعداً می‌بینمتان']] }",
    "{ text: 'До встре́чи!', fa: 'تا دیدار بعدی!', pronunciation: 'دا فْسْتریچی!', vocabulary: [['До встре́чи', 'تا دیدار بعدی']] }",'L27 idx7');
// L25 idx7 fa typo (double question mark)
rep('{"text":"Неуже́ли?","fa":"واقعاً؟؟","pronunciation":"نیوژِلی؟","vocabulary":[["Неуже́ли","واقعاً؟"]]}',
    '{"text":"Неуже́ли?","fa":"واقعاً؟","pronunciation":"نیوژِلی؟","vocabulary":[["Неуже́ли","واقعاً؟"]]}','L25 fa typo');
fs.writeFileSync(P,src);
console.log('applied:',applied,'/ 7');
console.log('problems:',problems.length?problems.join('\n'):'NONE');
