const ls = require('/tmp/ru-audit/dump-ru.json');
const fold = w => String(w).toLowerCase().replace(/\u0301/g,'').replace(/ё/g,'е');
const tok = t => (fold(t).match(/[а-я]+/g) || []);
// COMPLETE universe: every sentence text + every dialogue line + every bank word, with first display position
const first = new Map();
for (const l of ls) {
  const add = t => { for (const w of tok(t)) if (!first.has(w)) first.set(w, l.n); };
  for (const s of l.sentences) { add(s.text); for (const [w] of s.vocab) add(w); }
  for (const d of l.dialogue) add(d[0]);
}
require('fs').writeFileSync('/tmp/ru-audit/universe.json', JSON.stringify([...first.entries()]));
console.log('complete universe tokens:', first.size);
// question words present anywhere
const qw = ['что','кто','где','как','когда','почему','какой','сколько','зачем','куда','откуда','чей','который','почем','разве','неужели','отчего','каков','ли'];
for (const q of qw) console.log(' QW', q, '→', first.has(q) ? ('L'+first.get(q)) : 'FREE');
