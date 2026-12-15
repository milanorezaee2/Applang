const fs = require('fs');
const others = JSON.parse(fs.readFileSync('/tmp/ru-audit/dump-others.json', 'utf8'));
const ariq = JSON.parse(fs.readFileSync('/tmp/ar-audit/dump.json', 'utf8'));

const fold = w => String(w).toLowerCase().replace(/́/g, '').replace(/ё/g, 'е').replace(/[^\p{L}\p{N}-]/gu, '').trim();

function analyze(name, lessons, getSent, getVocab) {
  const wordLessons = new Map();
  lessons.forEach((l, i) => {
    const seen = new Set();
    for (const s of getSent(l)) for (const v of getVocab(s)) {
      const k = fold(v[0]);
      if (!k || seen.has(k)) continue;
      seen.add(k);
      if (!wordLessons.has(k)) wordLessons.set(k, new Set());
      wordLessons.get(k).add(i + 1);
    }
  });
  const repeats = [...wordLessons.entries()].filter(([, s]) => s.size > 1);
  const total = wordLessons.size;
  const cum = [...wordLessons.values()].reduce((n, s) => n + s.size, 0);
  console.log(`${name}: unique=${total} cumulative=${cum} repeated-across-lessons=${repeats.length} (${(100 * repeats.length / total).toFixed(1)}%)`);
  const top = repeats.sort((a, b) => b[1].size - a[1].size).slice(0, 8);
  for (const [k, s] of top) console.log(`   ${k} ×${s.size} [${[...s].join(',')}]`);
  return { name, total, cum, repeats: repeats.length };
}

const rows = [];
for (const [k, ls] of Object.entries(others)) {
  rows.push(analyze(k, ls, l => l.sentences, s => s.vocab));
}
for (const k of ['ar', 'iq']) {
  rows.push(analyze(k, ariq[k], l => l.sentences, s => s.vocab));
}
fs.writeFileSync('/tmp/ru-audit/others-summary.json', JSON.stringify(rows, null, 1));
