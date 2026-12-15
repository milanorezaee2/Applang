const fs=require('fs');
const src=fs.readFileSync('/home/user/App/lib/languages/russianPreA1.ts','utf8');
const plan=require('/tmp/ru-audit/replace-plan.json');
// Split into lesson blocks
const blocks={};
const re=/id: '(ru-pre-[a-z0-9-]+)',/g;let m;const starts=[];
while((m=re.exec(src)))starts.push({id:m[1],pos:m.index});
for(let i=0;i<starts.length;i++){
  const end=i+1<starts.length?starts[i+1].pos:src.length;
  blocks[starts[i].id]=src.slice(starts[i].pos,end);
}
// For each affected lesson, extract the sentences array lines
const out={};
for(const p of plan){
  const b=blocks[p.id];
  const s=b.indexOf('sentences: [');
  const e=b.indexOf('],',s);
  const arr=b.slice(s+'sentences: ['.length,e);
  const lines=arr.split('\n').map(x=>x.trim()).filter(x=>x.startsWith('{'));
  out[p.id]=lines;
}
fs.writeFileSync('/tmp/ru-audit/seed-sentences.json',JSON.stringify(out,null,1));
for(const[id,lines]of Object.entries(out))console.log(id,lines.length,'sentences');
