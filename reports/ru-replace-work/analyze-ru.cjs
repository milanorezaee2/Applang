const fs = require('fs');
const lessons = JSON.parse(fs.readFileSync('/tmp/ru-audit/dump-ru.json', 'utf8'));

// Normalise a Russian token: strip stress marks, lowercase, ё→е, trim punctuation.
const fold = w => String(w).toLowerCase().replace(/\u0301/g, '').replace(/ё/g, 'е').replace(/[^а-яa-z0-9-]/gi, '').trim();

// 1) WORD-BANK entries per lesson (what the word lab / review drills teach).
const bankByLesson = lessons.map(l => {
  const map = new Map();
  for (const s of l.sentences) for (const [w, m] of s.vocab) {
    const k = fold(w);
    if (!k) continue;
    if (!map.has(k)) map.set(k, { raw: w, meaning: m, count: 0 });
    map.get(k).count += 1;
  }
  return map;
});

// word -> lessons where it is a bank entry
const wordLessons = new Map();
bankByLesson.forEach((map, i) => {
  for (const [k, v] of map) {
    if (!wordLessons.has(k)) wordLessons.set(k, []);
    wordLessons.get(k).push({ n: lessons[i].n, id: lessons[i].id, raw: v.raw, meaning: v.meaning, track: lessons[i].wordTrack ? 'word' : 'phrase' });
  }
});

const repeats = [...wordLessons.entries()].filter(([, ls]) => ls.length > 1).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
console.log('=== BANK WORDS IN MORE THAN ONE LESSON ===');
for (const [k, ls] of repeats) {
  console.log(`${k}  ×${ls.length}  [${ls.map(x => `${x.n}${x.track === 'word' ? 'w' : 'p'}:${x.raw}`).join(', ')}]`);
}
console.log('total repeated bank words:', repeats.length);

// 2) Consecutive-lesson repeats among first 8 lessons
console.log('\n=== FIRST 8 LESSONS: consecutive bank repeats ===');
for (let i = 0; i < 7; i++) {
  const a = bankByLesson[i], b = bankByLesson[i + 1];
  const shared = [...a.keys()].filter(k => b.has(k));
  console.log(`L${lessons[i].n}→L${lessons[i + 1].n}: ${shared.length ? shared.map(k => `${k}(${a.get(k).raw})`).join(', ') : '—'}`);
}

// 3) Exact sentence-text repeats across lessons (folded)
console.log('\n=== SENTENCE TEXT REPEATS ACROSS LESSONS ===');
const sentLessons = new Map();
lessons.forEach(l => l.sentences.forEach(s => {
  const k = fold(s.text);
  if (!k) return;
  if (!sentLessons.has(k)) sentLessons.set(k, []);
  sentLessons.get(k).push({ n: l.n, text: s.text });
}));
const sentRepeats = [...sentLessons.entries()].filter(([, ls]) => new Set(ls.map(x => x.n)).size > 1);
for (const [k, ls] of sentRepeats.sort((a, b) => b[1].length - a[1].length)) {
  console.log(`${ls[0].text}  ×${ls.length}  lessons [${[...new Set(ls.map(x => x.n))].join(',')}]`);
}
console.log('total repeated sentence texts:', sentRepeats.length);

// 4) Dialogue-line repeats across lessons
console.log('\n=== DIALOGUE LINE REPEATS ACROSS LESSONS ===');
const dlgLessons = new Map();
lessons.forEach(l => l.dialogue.forEach(([t]) => {
  const k = fold(t);
  if (!k) return;
  if (!dlgLessons.has(k)) dlgLessons.set(k, []);
  dlgLessons.get(k).push({ n: l.n, text: t });
}));
const dlgRepeats = [...dlgLessons.entries()].filter(([, ls]) => new Set(ls.map(x => x.n)).size > 1);
for (const [k, ls] of dlgRepeats.sort((a, b) => b[1].length - a[1].length)) {
  console.log(`${ls[0].text}  ×${ls.length}  lessons [${[...new Set(ls.map(x => x.n))].join(',')}]`);
}
console.log('total repeated dialogue lines:', dlgRepeats.length);

// 5) Per-lesson bank sizes (first 12)
console.log('\n=== BANK SIZE PER LESSON (first 12) ===');
lessons.slice(0, 12).forEach((l, i) => {
  console.log(`L${l.n} ${l.id} (${l.wordTrack ? 'word' : 'phrase'}): ${bankByLesson[i].size} bank words, ${l.sentences.length} sentences`);
});

fs.writeFileSync('/tmp/ru-audit/repeats.json', JSON.stringify({
  bankRepeats: repeats.map(([k, ls]) => ({ word: k, lessons: ls })),
  sentenceRepeats: sentRepeats.map(([k, ls]) => ({ text: ls[0].text, lessons: [...new Set(ls.map(x => x.n))] })),
  dialogueRepeats: dlgRepeats.map(([k, ls]) => ({ text: ls[0].text, lessons: [...new Set(ls.map(x => x.n))] })),
}, null, 1));
