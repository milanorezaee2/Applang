const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const before=require('../fixtures/arabic-a1-before.json');
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');

/** Narrow, exact exception for the approved 16-row Emirati Pre-A1 Q&A expansion. */
function verifyApprovedArabicA1(bank){
 const approvedUnvowelledCheck='ar-p1-10-c4-unvowelled-reading-v1';
 const lesson10=bank.find(l=>l.id==='ar-prea1-10-first-sentences-identity');
 assert.ok(lesson10?.checks.some(check=>check.id.startsWith(approvedUnvowelledCheck)),'the plain-script reading task is explicitly approved');
 const pairCounts={
  'ar-prea1-06-simple-phrases-intro':1,
  'ar-prea1-07-simple-phrases-requests':1,
  'ar-prea1-09-word-pairs-verbs-time-place':1,
  'ar-prea1-10-first-sentences-identity':1,
  'ar-prea1-12-simple-questions-who-what-where':2,
  'ar-prea1-13-simple-questions-yesno-count-age':1,
  'ar-prea1-17-everyday-shopping-food-directions':1,
 };
 const stripPatterns=v=>JSON.parse(JSON.stringify(v,(k,val)=>k==='pattern'?undefined:val));
 const additionsFor=(lessonId,count)=>Array.from({length:count},(_,index)=>{
  const suffix=index?`-${index+1}`:'';
  return [`${lessonId}-qa-question${suffix}-v1`,`${lessonId}-qa-answer${suffix}-v1`];
 }).flat();
 const preA1=bank.filter(l=>l.levelId===0);
 for(const [id,count] of Object.entries(pairCounts)){
  const lesson=preA1.find(l=>l.id===id);
  assert.ok(lesson,`${id}: Q&A lesson remains present`);
  const ids=additionsFor(id,count);
  assert.deepEqual(lesson.sentences.slice(-ids.length).map(s=>s.id),ids,`${id}: exactly the planned stable rows are appended`);
  assert.equal(lesson.dialogue.slice(-count*2).length,count*2,`${id}: each exchange is represented in dialogue`);
  assert.equal(lesson.checks.slice(-count).length,count,`${id}: each exchange has a linked recognition check`);
  for(let index=0;index<ids.length;index+=2) assert.match(lesson.sentences.at(-ids.length+index).ar,/[?؟]$/u,`${ids[index]}: question keeps its punctuation`);
 }
 const nonTarget=preA1.filter(l=>!(l.id in pairCounts));
 for(const lesson of nonTarget) assert.ok(lesson.sentences.every(s=>!s.id.includes('-qa-')),`${lesson.id}: no unapproved pair was added`);
 const withoutApprovedPairs=preA1.map(lesson=>{
  const count=pairCounts[lesson.id]??0;
  if(!count)return lesson;
  const n=count*2;
  return {
   ...lesson,
   sentences:lesson.sentences.slice(0,-n),
   dialogue:lesson.dialogue.slice(0,-n),
   checks:lesson.checks.filter(check=>!check.id.startsWith(approvedUnvowelledCheck)).slice(0,-count),
  };
 });
 assert.equal(hash(stripPatterns(withoutApprovedPairs)),before.protected.arPreA1,'Arabic Pre-A1 matches its historical snapshot after removing only the exact approved Q&A rows/exchanges/checks and one unvowelled-reading check; higher levels remain protected by their dedicated gates');
 assert.equal(preA1.reduce((sum,l)=>sum+l.sentences.length,0),205,'the Gulf Pre-A1 sentence inventory is exactly 205 after the 16-row expansion');
 const shape=l=>({id:l.id,levelId:l.levelId,sentenceIds:l.sentences.map(s=>s.id),checks:l.checks.length,scene:l.dialogue.length});
 assert.deepEqual(bank.filter(l=>l.levelId===1).map(shape).sort((a,b)=>a.id.localeCompare(b.id)),before.core.map(shape).sort((a,b)=>a.id.localeCompare(b.id)),'Arabic A1 stable lesson/row IDs and exact assessment/scene shape');
}
module.exports={verifyApprovedArabicA1};
