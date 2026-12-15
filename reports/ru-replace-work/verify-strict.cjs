const taken=new Set(require('/tmp/ru-audit/taken.json')); // 232 = banks + dialogue tokens
const A=require('/tmp/ru-audit/final-assign.json');
const fold=w=>String(w).toLowerCase().replace(/\u0301/g,'').replace(/ё/g,'е').replace(/[^\p{L}\p{N}-]/gu,'').trim();
const clash=[];const used=new Set();
for(const[n,ws]of Object.entries(A))for(const[w]of ws){const k=fold(w);
  if(taken.has(k))clash.push(`L${n} ${w} in FULL universe (bank or dialogue)`);
  if(used.has(k))clash.push(`L${n} ${w} internal collision`);
  used.add(k);}
console.log('strict clashes vs full universe (232):',clash.length);
console.log(clash.join('\n')||'  NONE — all 73 new words absent from entire RU Pre-A1 (banks+dialogues)');
