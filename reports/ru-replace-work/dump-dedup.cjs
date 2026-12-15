const fs=require('fs');const {execSync}=require('child_process');const {createHash}=require('crypto');
const esbuild=require('/home/user/App/node_modules/esbuild');
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const fold=t=>String(t).toLowerCase().replace(/\u0301/g,'').replace(/ё/g,'е').replace(/[^\p{L}\p{N}-]/gu,'').trim();
const words=t=>String(t).toLowerCase().replace(/\u0301/g,'').replace(/ё/g,'е').match(/[а-я]+/g)??[];
const mockPlugin={name:'m',setup(b){b.onResolve({filter:/createCourseProgressStore$|starterSessions$/},a=>({path:a.path,namespace:'mock'}));b.onLoad({filter:/.*/,namespace:'mock'},a=>({contents:a.path.endsWith('starterSessions')?'export const createStarterSessions=()=>({});':'export const createCourseProgressStore=()=>({});'}));}};
function overridePlugin(files){return {name:'ov',setup(b){for(const[f,content]of Object.entries(files)){b.onResolve({filter:new RegExp(f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$')},a=>({path:f,namespace:'ov'}));}b.onLoad({filter:/.*/,namespace:'ov'},a=>({contents:files[a.path],loader:'ts'}));}};}
async function load(plugins){
  const built=await esbuild.build({stdin:{contents:"export { RUSSIAN_PRE_A1_LESSONS } from './lib/languages/russianPreA1';",resolveDir:'/home/user/App'},bundle:true,platform:'node',format:'cjs',write:false,plugins});
  const mod={exports:{}};new Function('module','exports',built.outputFiles[0].text)(mod,mod.exports);
  return mod.exports.RUSSIAN_PRE_A1_LESSONS;
}
(async()=>{
  const current=await load([mockPlugin]);
  const beforeFiles={
    'lib/languages/russianPreA1.ts':execSync('git show HEAD:lib/languages/russianPreA1.ts',{encoding:'utf8',maxBuffer:1e8}),
    'lib/languages/russianPreA1Practical.ts':execSync('git show HEAD:lib/languages/russianPreA1Practical.ts',{encoding:'utf8',maxBuffer:1e8}),
  };
  const before=await load([overridePlugin(beforeFiles),mockPlugin]);
  // structure
  console.log('current lessons:',current.length,'sentences:',current.flatMap(l=>l.sentences).length);
  console.log('ids identical:',JSON.stringify(current.map(l=>l.id))===JSON.stringify(before.map(l=>l.id)));
  console.log('titles identical:',JSON.stringify(current.map(l=>l.title))===JSON.stringify(before.map(l=>l.title)));
  console.log('counts identical:',JSON.stringify(current.map(l=>l.sentences.length))===JSON.stringify(before.map(l=>l.sentences.length)));
  console.log('sentence ids identical:',JSON.stringify(current.map(l=>l.sentences.map(s=>s.id)))===JSON.stringify(before.map(l=>l.sentences.map(s=>s.id))));
  // bank uniqueness (sequential exposure)
  const seen=new Set();let unique=0,ret=0;const cross=[];
  for(const l of current){const bank=new Set();for(const s of l.sentences)for(const e of s.vocabulary){const k=fold(e.word);if(bank.has(k))continue;bank.add(k);if(seen.has(k)){ret++;cross.push(l.id+':'+e.word);}else{seen.add(k);unique++;}}}
  console.log('bank unique words:',unique,'re-taught cross-lesson:',ret);
  console.log('cross-lesson repeats:',cross.length?cross.join(', '):'NONE');
  // recycling (sentences+dialogues)
  const steps=new Map();
  current.forEach((l,i)=>{const txt=[...l.sentences.map(s=>s.text),...l.dialogue.map(d=>d.text)];for(const t of txt)for(const w of fold(t).split(' ').filter(Boolean)){if(!steps.has(w))steps.set(w,new Set());steps.get(w).add(i);}});
  // use the recycling guard's fold (space-based)
  const rfold=t=>t.toLowerCase().replace(/\u0301/g,'').replace(/\u0401/g,'е').replace(/\u0451/g,'е').replace(/[^а-я\s]/g,' ').replace(/\s+/g,' ').trim();
  const rsteps=new Map();
  current.forEach((l,i)=>{const txt=[...l.sentences.map(s=>s.text),...l.dialogue.map(d=>d.text)];for(const t of txt)for(const w of rfold(t).split(' ').filter(Boolean)){if(!rsteps.has(w))rsteps.set(w,new Set());rsteps.get(w).add(i);}});
  const recycled=[...rsteps.values()].filter(s=>s.size>=2).length;
  console.log('recycling inventory:',rsteps.size,'recycled>=2:',recycled,'share:',(recycled/rsteps.size*100).toFixed(1)+'%');
  // changed lessons
  const changed=[];for(let i=0;i<current.length;i++){if(JSON.stringify(current[i])!==JSON.stringify(before[i]))changed.push(current[i].id);}
  console.log('changed lessons:',changed.length);
  // hashes
  const strip=l=>{const{levelId,module,subtitle,order,...raw}=l;return raw;};
  console.log('current preHash(with levelId):',digest(current));
  console.log('current rawPreHash:',digest(current.map(strip)));
  console.log('before preHash(with levelId):',digest(before));
  console.log('before rawPreHash:',digest(before.map(strip)));
  const approved=require('/home/user/App/scripts/fixtures/russian-prea1-phase3-approved.json');
  console.log('phase3-approved.preHash:',approved.preHash);
  console.log('before matches phase3 preHash:',digest(before)===approved.preHash,'raw:',digest(before.map(strip))===approved.rawPreHash);
  fs.writeFileSync('/tmp/ru-audit/dedup-current.json',JSON.stringify(current,null,1));
  fs.writeFileSync('/tmp/ru-audit/dedup-before.json',JSON.stringify(before,null,1));
  fs.writeFileSync('/tmp/ru-audit/dedup-changed.json',JSON.stringify(changed,null,1));
})().catch(e=>{console.error(e);process.exit(1);});
