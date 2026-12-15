const fs=require('fs');
const prac=fs.readFileSync('/home/user/App/lib/languages/russianPreA1Practical.ts','utf8');
// which lessons have targets / examples / editorial dialogue
const ids=['ru-pre-01-hello','ru-pre-13-greeting-name-phrases','ru-pre-14-polite-phrases','ru-pre-17-sentences-be-have','ru-pre-18-sentences-verbs','ru-pre-24-conv-greeting-intro','ru-pre-25-conv-family-home','ru-pre-26-conv-objects','ru-pre-27-conv-food-shopping','ru-pre-28-conv-classroom','ru-pre-03-family-home','ru-pre-04-food-study-daily','ru-pre-07-food-drinks','ru-pre-15-combos-pronoun-demo','ru-pre-16-combos-adj-verb','ru-pre-19-questions-basic','ru-pre-23-daily-descriptions'];
// extract each plan block
const re=/  '(ru-pre-[a-z0-9-]+)': \{/g;let m;const starts=[];
while((m=re.exec(prac)))starts.push({id:m[1],pos:m.index});
const blocks={};
for(let i=0;i<starts.length;i++){const end=i+1<starts.length?starts[i+1].pos:prac.length;blocks[starts[i].id]=prac.slice(starts[i].pos,end);}
const ed=[...prac.matchAll(/  '(ru-pre-[a-z0-9-]+)': \[\[/g)].map(m=>m[1]);
for(const id of ids){
  const b=blocks[id]||'';
  console.log(id.padEnd(34),'targets:',/targets:/.test(b),'examples:',/examples:/.test(b),'editorialDlg:',ed.includes(id));
}
