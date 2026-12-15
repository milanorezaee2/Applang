// Gate proposal for de/fr/es A2 (not wired yet — see package.json).
const assert=require('node:assert/strict'),crypto=require('node:crypto'),esbuild=require('esbuild'),path=require('node:path');
(async()=>{
 const outfile=path.resolve('node_modules/.cache/a2-defrs-check.cjs');
 await esbuild.build({stdin:{contents:"export {NEW_COURSES} from './lib/languages/newCourses'; export {a2GrammarPatterns,countA2GrammarPatterns} from './lib/languages/a2Grammar'; export {A2_EXPANSION_SLUGS,a2ExpansionSkills} from './lib/languages/a2Expansion';",resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'cjs',outfile,plugins:[{name:'stubs',setup(build){
  build.onResolve({filter:/^\.\/supabase$/},args=>args.importer.endsWith('createCourseProgressStore.ts')?{path:'supabase',namespace:'stub'}:null);
  build.onResolve({filter:/^@react-native-async-storage\/async-storage$|^react-native$/},args=>({path:args.path,namespace:'stub'}));
  build.onLoad({filter:/.*/,namespace:'stub'},args=>({loader:'js',contents:args.path==='react-native'?'export const Platform={OS:"web"};':args.path==='supabase'?'export const supabase={};':'export default {};'}));
 }}]});
 const {NEW_COURSES,a2GrammarPatterns,countA2GrammarPatterns,A2_EXPANSION_SLUGS,a2ExpansionSkills}=require(outfile);
 for(const id of ['de','fr','es']){
  const a2=NEW_COURSES[id].lessons.filter(l=>l.levelId===2);
  assert.equal(a2.length,37,`${id}: 27 canonical + 10 lab A2 lessons expected`);
  const canonical=a2.filter(l=>!l.id.startsWith('lab-'));
  assert.equal(canonical.length,27,`${id}: 27 canonical A2 lessons expected`);
  const forms=[];let expansionLinks=0;
  for(const lesson of canonical){
   const pats=a2GrammarPatterns(id,lesson.id);
   assert(pats.length>=2,`${lesson.id}: no curated grammar patterns`);
   assert.equal(new Set(pats.map(p=>p.form)).size,pats.length,`${lesson.id}: duplicate pattern forms`);
   assert.equal(new Set(pats.map(p=>p.example)).size,pats.length,`${lesson.id}: duplicate example indices`);
   for(const p of pats){assert(p.form&&p.explanationFa&&p.explanationFa.length>10,`${lesson.id}: pattern needs form + Persian explanation`);assert(Number.isInteger(p.example)&&p.example>=1&&p.example<=lesson.sentences.length,`${lesson.id}: example index out of range`);}
   forms.push(...pats.map(p=>p.form));
  }
  assert.equal(a2GrammarPatterns(id,`${id}-a1-present`).length,0);
  assert.equal(a2GrammarPatterns(id,`${id}-a2-missing`).length,0);
  console.log(id,`27/27 canonical A2 lessons carry curated patterns (${forms.length} links, ${new Set(forms).size} distinct forms); ${a2.length} A2 lessons total.`);
 }
})().catch(e=>{console.error(e);process.exitCode=1});
