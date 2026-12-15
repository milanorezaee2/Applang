const fs=require('fs');const {execSync}=require('child_process');const {createHash}=require('crypto');
const esbuild=require('/home/user/App/node_modules/esbuild');
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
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
async function load(plugins,expr){
  const built=await esbuild.build({stdin:{contents:expr,resolveDir:'/home/user/App'},bundle:true,platform:'node',format:'cjs',write:false,plugins});
  const mod={exports:{}};new Function('module','exports',built.outputFiles[0].text)(mod,mod.exports);return mod.exports;
}
const INV="export { RUSSIAN_LESSONS } from './lib/languages/russian';";
const DIRECT="export { RUSSIAN_PRE_A1_LESSONS } from './lib/languages/russianPreA1';";
(async()=>{
  const after=(await load([mockPlugin],INV)).RUSSIAN_LESSONS.filter(l=>l.id.startsWith('ru-pre-'));
  const before=(await load([overridePlugin,mockPlugin],INV)).RUSSIAN_LESSONS.filter(l=>l.id.startsWith('ru-pre-'));
  const afterDirect=(await load([mockPlugin],DIRECT)).RUSSIAN_PRE_A1_LESSONS;
  const contexts=[];
  for(let i=0;i<after.length;i++){
    if(JSON.stringify(after[i])!==JSON.stringify(before[i]))contexts.push({id:after[i].id,before:before[i],after:after[i]});
  }
  const fixture={
    note:'Approved Russian Pre-A1 de-duplication (reports/RU-PREA1-REPLACEMENT-PROPOSAL-FA.md): 73 repeated word slots + 4 repeated sentences + 9 repeated dialogue lines replaced; first occurrences kept; 31 lessons / 252 sentences / IDs / titles / counts unchanged; word-track banks 182 unique, zero cross-lesson repeats. Restoring these deltas reproduces the exact phase-3 approved payload.',
    preHash:digest(after),
    rawPreHash:digest(afterDirect),
    contexts,
  };
  fs.writeFileSync('/home/user/App/scripts/fixtures/russian-prea1-phase4-dedup-approved.json',JSON.stringify(fixture,null,1)+'\n');
  console.log('phase4 fixture written. contexts:',contexts.length,'preHash:',fixture.preHash,'rawPreHash:',fixture.rawPreHash);
  // sanity: restoring deltas reproduces before exactly
  const restored=after.map(l=>{const d=contexts.find(c=>c.id===l.id);return d?{...l,...d.before}:l;});
  console.log('restored === before:',JSON.stringify(restored)===JSON.stringify(before));
  console.log('restored digest matches phase3.preHash:',digest(restored)===require('/home/user/App/scripts/fixtures/russian-prea1-phase3-approved.json').preHash);
})().catch(e=>{console.error(e);process.exit(1);});
