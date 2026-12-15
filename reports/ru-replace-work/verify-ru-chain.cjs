const {createHash}=require('crypto');
const {loadInventory}=require('/home/user/App/scripts/helpers/practical-inventory.cjs');
const helper=require('/home/user/App/scripts/helpers/approved-russian-prea1.cjs');
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
(async()=>{
  const inv=await loadInventory();
  // core ru hash chain (phase2-approved, phase1-approved, dialogue stability)
  helper.verifyApprovedRussianPreA1(inv.ru);
  console.log('PASS verifyApprovedRussianPreA1 (ru phase-1/2/3 hash chain + stable scenes)');
  const p3before=require('/home/user/App/scripts/fixtures/russian-prea1-phase3-before.json');
  console.log('PASS phase2Pre ru == phase3-before.hashes.ru:', digest(helper.phase2Pre(inv.ru))===p3before.hashes.ru);
  // dedup adapter exact payload
  const p4=require('/home/user/App/scripts/fixtures/russian-prea1-phase4-dedup-approved.json');
  const pre=inv.ru.filter(l=>l.id.startsWith('ru-pre-'));
  console.log('PASS current ru-pre digest == phase4.preHash:', digest(pre)===p4.preHash);
  // phase3 context checks via dedupPre
  const p3=require('/home/user/App/scripts/fixtures/russian-prea1-phase3-approved.json');
  const restored=helper.dedupPre(pre);
  let ok=true;
  for(const d of p3.contexts){const l=restored.find(x=>x.id===d.id);
    if(JSON.stringify(l.checks.map(c=>[c.choices,c.correctIndex,c.explanationFa]))!==JSON.stringify(d.after.checks.map(c=>[c.choices,c.correctIndex,c.explanationFa]))){ok=false;console.log('FAIL context checks',d.id);}
  }
  console.log('PASS phase3 context checks match after dedup restore:',ok);
  // structure
  console.log('lessons:',pre.length,'sentences:',pre.flatMap(l=>l.sentences).length);
})().catch(e=>{console.error('FAIL:',e.message);process.exit(1);});
