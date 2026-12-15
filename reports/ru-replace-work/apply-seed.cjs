const fs=require('fs');
const P='/home/user/App/lib/languages/russianPreA1.ts';
let src=fs.readFileSync(P,'utf8');
const seed=require('/tmp/ru-audit/seed-objects.json');
const repl=require('/tmp/ru-audit/repl-objects.json');
// lesson blocks boundaries
const re=/id: '(ru-pre-[a-z0-9-]+)',/g;let m;const starts=[];
while((m=re.exec(src)))starts.push({id:m[1],pos:m.index});
const blocks={};
for(let i=0;i<starts.length;i++){const end=i+1<starts.length?starts[i+1].pos:src.length;blocks[starts[i].id]={text:src.slice(starts[i].pos,end),start:starts[i].pos,end};}
let applied=0;const problems=[];
// apply per lesson (work on block text, then reassemble)
for(const[id,idxMap]of Object.entries(repl)){
  let b=blocks[id].text;
  for(const[idxStr,newObj]of Object.entries(idxMap)){
    const idx=+idxStr;const oldObj=seed[id][idx];
    const cnt=b.split(oldObj).length-1;
    if(cnt!==1){problems.push(`${id}[${idx}] old object found ${cnt} times`);continue;}
    b=b.replace(oldObj,newObj);applied++;
  }
  blocks[id].text=b;
}
// reassemble
let out=src.slice(0,starts[0].pos);
for(let i=0;i<starts.length;i++){out+=blocks[starts[i].id].text;}
fs.writeFileSync(P,out);
console.log('applied:',applied,'/ 73');
console.log('problems:',problems.length?problems.join('\n'):'NONE');
