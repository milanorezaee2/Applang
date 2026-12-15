const fs=require('fs');
const P='/home/user/App/lib/languages/russianPreA1Practical.ts';
let src=fs.readFileSync(P,'utf8');
// revision bump
src=src.replace("export const RUSSIAN_PRE_A1_PRACTICAL_REVISION = 'ru-pre-a1-practical-v7';","export const RUSSIAN_PRE_A1_PRACTICAL_REVISION = 'ru-pre-a1-practical-v8';");
// QUESTION_WORDS extension
src=src.replace("const QUESTION_WORDS = new Set(['что', 'кто', 'где', 'как', 'когда', 'почему', 'какой', 'сколько', 'зачем']);",
"const QUESTION_WORDS = new Set(['что', 'кто', 'где', 'как', 'когда', 'почему', 'какой', 'сколько', 'зачем', 'куда', 'откуда', 'чей', 'который', 'почем', 'отчего', 'разве', 'неужели']);");
// plan blocks
const re=/  '(ru-pre-[a-z0-9-]+)': \{/g;let m;const starts=[];
while((m=re.exec(src)))starts.push({id:m[1],pos:m.index});
const blocks={};
for(let i=0;i<starts.length;i++){const end=i+1<starts.length?starts[i+1].pos:src.length;blocks[starts[i].id]={text:src.slice(starts[i].pos,end),start:starts[i].pos};}
// editorial dialogue block (single const object) - handle separately via unique strings
const edits=[
 // [blockId, old, new]
 ['ru-pre-14-polite-phrases',"['Чай и́ли ко́фе?', 'چای یا قهوه؟', 'چای ایلی کُفِه؟']","['Чай и́ли сок?', 'چای یا آب‌میوه؟', 'چای ایلی سُک؟']"],
 ['ru-pre-14-polite-phrases',"response: ['انتخاب «Чай и́ли ко́фе?» را نفهمیده‌ای؛ از گوینده بخواه تکرار کند.'","response: ['انتخاب «Чай и́ли сок?» را نفهمیده‌ای؛ از گوینده بخواه تکرار کند.'"],
 ['ru-pre-18-sentences-verbs',"['Спаси́бо!', 'ممنون!', 'سْپاسیبا!']","['Благодарю́!', 'سپاسگزارم!', 'بْلاگاداریو!']"],
 ['ru-pre-25-conv-family-home',"['Э́то твой дом?', 'این خانهٔ توست؟', 'اِتا تْوُی دُم؟']","['Э́то ваш дом?', 'این خانهٔ شماست؟ (رسمی)', 'اِتا واش دُم؟']"],
 ['ru-pre-25-conv-family-home',"response: ['خانهٔ خانواده‌ات را نشان می‌دهی؛ به «Э́то твой дом?» جواب بده و بگو چه کسانی آنجا زندگی می‌کنند.'","response: ['خانهٔ خانواده‌ات را نشان می‌دهی؛ به «Э́то ваш дом?» جواب بده و بگو چه کسانی آنجا زندگی می‌کنند.'"],
 ['ru-pre-26-conv-objects',"['Спаси́бо!', 'ممنون!', 'سْپاسیبا!']","['Большо́е спаси́бо!', 'خیلی ممنون!', 'بالْشُیِ سْپاسیبا!']"],
 ['ru-pre-27-conv-food-shopping',"['Спаси́бо!', 'ممنون!', 'سْپاسیبا!']","['Спаси́бо, о́чень вку́сно!', 'ممنون، خیلی خوشمزه بود!', 'سْپاسیبا، اُچِن فْکوسْنا!']"],
 ['ru-pre-28-conv-classroom',"['Извини́те, я не понима́ю. Повтори́те, пожа́луйста.', 'ببخشید، متوجه نمی‌شوم. لطفاً تکرار کنید.', 'ایزْوینیتِه، یا نی پانیمایو. پافْتاریتِه، پاژالُیْسْتا.']","['Извини́те, повтори́те ещё раз, пожа́луйста.', 'ببخشید، لطفاً یک بار دیگر تکرار کنید.', 'ایزْوینیتِه، پافْتاریتِه یِشو راس، پاژالُیْسْتا.']"],
];
let applied=0;const problems=[];
for(const[id,old,nw]of edits){
  const b=blocks[id];if(!b){problems.push('no block '+id);continue;}
  const cnt=b.text.split(old).length-1;
  if(cnt!==1){problems.push(`${id}: found ${cnt} for ${old.slice(0,40)}`);continue;}
  b.text=b.text.replace(old,nw);applied++;
}
// reassemble plan blocks
let out=src.slice(0,starts[0].pos);
for(let i=0;i<starts.length;i++)out+=blocks[starts[i].id].text;
// editorial dialogues (unique full-line strings, global safe)
const ed=[
 ["['Чай, кофе.', 'چای، قهوه.', 'چای، کُفِه.']","['Ка́ша, ры́ба.', 'فرنی، ماهی.', 'کاشا، رِبا.']"],
 ["['Красный, зелёный.', 'قرمز، سبز.', 'کْراسنی، زیلیُنی.']","['Ора́нжевый, ро́зовый.', 'نارنجی، صورتی.', 'ارانژِوِی، رُزاوِی.']"],
 ["['Белый, чёрный.', 'سفید، سیاه.', 'بِلی، چُرنی.']","['Се́рый, кори́чневый.', 'خاکستری، قهوه‌ای.', 'سِیرِی، کاریچْنِوِی.']"],
];
for(const[old,nw]of ed){const cnt=out.split(old).length-1;if(cnt!==1){problems.push(`editorial found ${cnt}: ${old.slice(0,30)}`);continue;}out=out.replace(old,nw);applied++;}
fs.writeFileSync(P,out);
console.log('practical edits applied:',applied,'/ 11 (+revision +QW)');
console.log('problems:',problems.length?problems.join('\n'):'NONE');
