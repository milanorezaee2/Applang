const fs=require('fs');const {execSync}=require('child_process');const {createHash}=require('crypto');
const esbuild=require('/home/user/App/node_modules/esbuild');
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const fold=t=>String(t).toLowerCase().replace(/\u0301/g,'').replace(/ё/g,'е').replace(/[^\p{L}\p{N}-]/gu,'').trim();
const mockPlugin={name:'m',setup(b){b.onResolve({filter:/createCourseProgressStore$|starterSessions$/},a=>({path:a.path,namespace:'mock'}));b.onLoad({filter:/.*/,namespace:'mock'},a=>({contents:a.path.endsWith('starterSessions')?'export const createStarterSessions=()=>({});':'export const createCourseProgressStore=()=>({});'}));}};
const head={
  'russianPreA1':execSync('git show HEAD:lib/languages/russianPreA1.ts',{encoding:'utf8',maxBuffer:1e8}),
  'russianPreA1Practical':execSync('git show HEAD:lib/languages/russianPreA1Practical.ts',{encoding:'utf8',maxBuffer:1e8}),
};
const overridePlugin={name:'ov',setup(b){
  b.onResolve({filter:/russianPreA1Practical$/},a=>({path:'russianPreA1Practical',namespace:'ov'}));
  b.onResolve({filter:/russianPreA1$/},a=>({path:'russianPreA1',namespace:'ov'}));
  b.onLoad({filter:/.*/,namespace:'ov'},a=>({contents:head[a.path],loader:'ts',resolveDir:'/home/user/App/lib/languages'}));
}};
async function load(plugins){
  const built=await esbuild.build({stdin:{contents:"export { RUSSIAN_LESSONS } from './lib/languages/russian'; export { isRussianWordTrack } from './lib/languages/russianPreA1Practical';",resolveDir:'/home/user/App'},bundle:true,platform:'node',format:'cjs',write:false,plugins});
  const mod={exports:{}};new Function('module','exports',built.outputFiles[0].text)(mod,mod.exports);
  return mod.exports;
}
(async()=>{
  const cur=await load([mockPlugin]);const current=cur.RUSSIAN_LESSONS.filter(l=>l.id.startsWith('ru-pre-'));const isWT=cur.isRussianWordTrack;
  const bef=await load([overridePlugin,mockPlugin]);const before=bef.RUSSIAN_LESSONS.filter(l=>l.id.startsWith('ru-pre-'));
  const changed=[];for(let i=0;i<current.length;i++)if(JSON.stringify(current[i])!==JSON.stringify(before[i]))changed.push(current[i].id);
  console.log('changed lessons:',changed.length,changed.join(', '));
  // word-track bank uniqueness
  const seen=new Set();let unique=0,ret=0;const cross=[];
  for(const l of current.filter(l=>isWT(l.id))){const bank=new Set();for(const s of l.sentences)for(const e of s.vocabulary){const k=fold(e.word);if(bank.has(k))continue;bank.add(k);if(seen.has(k)){ret++;cross.push(l.id+':'+e.word);}else{seen.add(k);unique++;}}}
  console.log('WORD-TRACK bank unique:',unique,'cross-lesson re-taught:',ret,cross.length?cross.join(', '):'(none)');
  // recycling original vs current
  const rfold=t=>t.toLowerCase().replace(/\u0301/g,'').replace(/\u0401/g,'е').replace(/\u0451/g,'е').replace(/[^а-я\s]/g,' ').replace(/\s+/g,' ').trim();
  function share(lessons){const m=new Map();lessons.forEach((l,i)=>{for(const t of [...l.sentences.map(s=>s.text),...l.dialogue.map(d=>d.text)])for(const w of rfold(t).split(' ').filter(Boolean)){if(!m.has(w))m.set(w,new Set());m.get(w).add(i);}});const r=[...m.values()].filter(s=>s.size>=2).length;return {inv:m.size,rec:r,pct:(r/m.size*100).toFixed(1)};}
  console.log('recycling BEFORE:',JSON.stringify(share(before)));
  console.log('recycling CURRENT:',JSON.stringify(share(current)));
  const strip=l=>{const{levelId,module,subtitle,order,...raw}=l;return raw;};
  const approved=require('/home/user/App/scripts/fixtures/russian-prea1-phase3-approved.json');
  console.log('before digest:',digest(before),'matches phase3.preHash:',digest(before)===approved.preHash);
  console.log('before raw digest:',digest(before.map(strip)),'matches phase3.rawPreHash:',digest(before.map(strip))===approved.rawPreHash);
  console.log('current digest:',digest(current));
  fs.writeFileSync('/tmp/ru-audit/dedup-current.json',JSON.stringify(current,null,1));
  fs.writeFileSync('/tmp/ru-audit/dedup-before.json',JSON.stringify(before,null,1));
  fs.writeFileSync('/tmp/ru-audit/dedup-changed.json',JSON.stringify(changed,null,1));
})().catch(e=>{console.error(e);process.exit(1);});
