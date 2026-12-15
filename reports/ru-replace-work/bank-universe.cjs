const ls = require('/tmp/ru-audit/dump-ru.json');
const fold = w => String(w).toLowerCase().replace(/\u0301/g,'').replace(/ё/g,'е').replace(/[^\p{L}\p{N}-]/gu,'').trim();
// BANK-ONLY universe: words actually taught in any lesson's vocabulary bank
const bank = new Map();
for (const l of ls) for (const s of l.sentences) for (const [w] of s.vocab) {
  const k = fold(w); if (k && !bank.has(k)) bank.set(k, l.n);
}
require('fs').writeFileSync('/tmp/ru-audit/bank-universe.json', JSON.stringify([...bank.entries()]));
console.log('bank-only unique words:', bank.size);
// Is Как in L1 bank?
const l1 = ls.find(x=>x.n===1);
console.log('L1 bank words:', l1.sentences.flatMap(s=>s.vocab.map(v=>v[0])).join(', '));
// question words in BANK only
const qw=['что','кто','где','как','когда','почему','какой','сколько','зачем','куда','откуда','чей','который','почем','разве','неужели','отчего','каков','ли'];
console.log('QW bank status:', qw.map(q=>q+(bank.has(q)?('=L'+bank.get(q)):'=FREE')).join('  '));
