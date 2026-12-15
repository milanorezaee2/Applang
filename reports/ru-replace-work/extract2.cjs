const fs=require('fs');
const src=fs.readFileSync('/home/user/App/lib/languages/russianPreA1.ts','utf8');
const plan=require('/tmp/ru-audit/replace-plan.json');
const idx=require('/tmp/ru-audit/index-map.json');
// lesson blocks
const re=/id: '(ru-pre-[a-z0-9-]+)',/g;let m;const starts=[];
while((m=re.exec(src)))starts.push({id:m[1],pos:m.index});
const blocks={};
for(let i=0;i<starts.length;i++){const end=i+1<starts.length?starts[i+1].pos:src.length;blocks[starts[i].id]=src.slice(starts[i].pos,end);}
// extract sentences array via bracket balance
function sentArray(block){
  const s=block.indexOf('sentences: [');
  let i=block.indexOf('[',s),depth=0,j=i;
  for(;j<block.length;j++){if(block[j]==='[')depth++;else if(block[j]===']'){depth--;if(depth===0)break;}}
  return block.slice(i+1,j);
}
// split top-level objects
function objects(arr){
  const out=[];let depth=0,cur='',inStr=false,q='';
  for(let k=0;k<arr.length;k++){const c=arr[k];
    if(inStr){cur+=c;if(c===q&&arr[k-1]!=='\\')inStr=false;continue;}
    if(c==='"'||c==="'"){inStr=true;q=c;cur+=c;continue;}
    if(c==='{'){depth++;cur+=c;continue;}
    if(c==='}'){depth--;cur+=c;if(depth===0){out.push(cur.trim());cur='';}continue;}
    if(depth>0)cur+=c;
  }
  return out;
}
const out={};
for(const p of plan){
  const arr=sentArray(blocks[p.id]);
  out[p.id]=objects(arr);
}
fs.writeFileSync('/tmp/ru-audit/seed-objects.json',JSON.stringify(out,null,1));
for(const[id,objs]of Object.entries(out))console.log(id,objs.length);
