const assert=require('node:assert/strict');

// These are the exact additive Q&A rows currently authorized in the five non-English courses.
const lessonPairCounts={
 de:['de-pre-2','de-pre-3','de-pre-4','de-pre-6','de-pre-7','de-pre-9','de-pre-11','de-pre-14','de-pre-18'],
 fr:['fr-pre-2','fr-pre-3','fr-pre-4','fr-pre-6','fr-pre-7','fr-pre-9','fr-pre-11','fr-pre-14','fr-pre-18'],
 es:['es-pre-2','es-pre-3','es-pre-4','es-pre-6','es-pre-7','es-pre-9','es-pre-11','es-pre-14','es-pre-18'],
 ar:['ar-prea1-06-simple-phrases-intro','ar-prea1-07-simple-phrases-requests','ar-prea1-09-word-pairs-verbs-time-place','ar-prea1-10-first-sentences-identity','ar-prea1-12-simple-questions-who-what-where','ar-prea1-13-simple-questions-yesno-count-age','ar-prea1-17-everyday-shopping-food-directions'],
 iq:['iq-pre-04-essentials'],
};
function stripApprovedCorePreA1Pairs(bank,language){
 const targetIds=lessonPairCounts[language]??[];
 return bank.map(lesson=>{
  if(!targetIds.includes(lesson.id))return lesson;
  const count=language==='ar'&&lesson.id==='ar-prea1-12-simple-questions-who-what-where'?2:1;
  const suffixes=Array.from({length:count},(_,index)=>index?`-${index+1}`:'');
  const expected=suffixes.flatMap(suffix=>[`${lesson.id}-qa-question${suffix}-v1`,`${lesson.id}-qa-answer${suffix}-v1`]);
  const n=expected.length;
  assert.deepEqual(lesson.sentences.slice(-n).map(item=>item.id),expected,`${lesson.id}: only its explicitly approved Q&A rows are appended`);
  assert.ok(lesson.dialogue.length>=n,`${lesson.id}: appended Q&A dialogue exists`);
  assert.ok(lesson.checks.length>=count,`${lesson.id}: appended Q&A check exists`);
  const recentChecks=lesson.checks.slice(-count);
  assert.ok(recentChecks.every(check=>(check.id??'').includes('-qa-check')||check.promptFa?.includes('در گفت‌وگوی همین درس')||check.prompt?.includes('در گفت‌وگوی همین درس')),`${lesson.id}: only its Q&A check(s) are removed from this projection`);
  return {
   ...lesson,
   sentences:lesson.sentences.slice(0,-n),
   dialogue:lesson.dialogue.slice(0,-n),
   checks:lesson.checks.slice(0,-count),
  };
 });
}
module.exports={stripApprovedCorePreA1Pairs};
