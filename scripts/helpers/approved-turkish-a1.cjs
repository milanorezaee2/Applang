const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const before=require('../fixtures/turkish-a1-before.json');
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
/** Keep the approved A1 shape and A2–C1 course payload protected while Pre-A1 is authored separately. */
function verifyApprovedTurkishA1(bank){
 assert.equal(hash(bank.filter(l=>l.levelId>=2)),before.protected.trA2Plus,'Turkish A2–C1 protected');
 const shape=l=>({id:l.id,levelId:l.levelId,sentenceIds:l.sentences.map(s=>s.id),checks:l.checks.length,scene:l.dialogue.length});
 assert.deepEqual(bank.filter(l=>l.levelId===1).map(shape).sort((a,b)=>a.id.localeCompare(b.id)),before.core.map(shape).sort((a,b)=>a.id.localeCompare(b.id)),'Turkish A1 stable lesson/row IDs and exact assessment/scene shape');
}
module.exports={verifyApprovedTurkishA1};
