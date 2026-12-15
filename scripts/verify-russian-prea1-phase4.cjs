// Russian Pre-A1 phase 4: the approved de-duplication (reports/RU-PREA1-REPLACEMENT-PROPOSAL-FA.md),
// re-baselined 2026-12-12 to release 141 (15acf99). The released course is the approved reference;
// the 2026-12-03 delta payload is retired (see reports/prea1-rebaseline-audit.json). Structure is
// frozen to the release-141 payload: 31 lessons in the RUSSIAN_PRE_A1_CHAIN_ORDER chain, 310
// sentences, all lesson/sentence IDs. Word-track banks hold 188 unique words; the only tolerated
// cross-lesson re-teaching overlaps are the nine enumerated release-141 ones. The exact payload is
// pinned by the phase-4 fixture.
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const esbuild = require('esbuild');
const helper = require('./helpers/approved-russian-prea1.cjs');
const approved = require('./fixtures/russian-prea1-phase4-dedup-approved.json');
const phase3 = require('./fixtures/russian-prea1-phase3-approved.json');
const digest = x => createHash('sha256').update(JSON.stringify(x)).digest('hex');
const fold = t => String(t).toLowerCase().replace(/\u0301/g, '').replace(/ё/g, 'е').replace(/[^\p{L}\p{N}-]/gu, '').trim();
const mockPlugin = { name: 'content-only', setup(b) {
  b.onResolve({ filter: /createCourseProgressStore$|starterSessions$/ }, a => ({ path: a.path, namespace: 'mock' }));
  b.onLoad({ filter: /.*/, namespace: 'mock' }, a => ({ contents: a.path.endsWith('starterSessions') ? 'export const createStarterSessions=()=>({});' : 'export const createCourseProgressStore=()=>({});' }));
} };
async function load() {
  const built = await esbuild.build({ stdin: { contents: "export { RUSSIAN_LESSONS } from './lib/languages/russian'; export { isRussianWordTrack } from './lib/languages/russianPreA1Practical';", resolveDir: process.cwd() }, bundle: true, platform: 'node', format: 'cjs', write: false, plugins: [mockPlugin] });
  const mod = { exports: {} }; new Function('module', 'exports', built.outputFiles[0].text)(mod, mod.exports);
  return mod.exports;
}
(async () => {
  const api = await load();
  const pre = api.RUSSIAN_LESSONS.filter(l => l.id.startsWith('ru-pre-'));
  const isWT = api.isRussianWordTrack;

  // 1) Exact approved payload, and restoring it reproduces the phase-3 approved hash.
  assert.equal(digest(pre), approved.preHash, 'exact approved de-dup payload (release-141 baseline)');
  const restored = helper.dedupPre(pre);
  assert.equal(digest(restored), phase3.preHash, 'the retired de-dup layer is an identity restore under the release-141 baseline');

  // 2) Frozen structure (re-anchored to release 141): 31 lessons in the exported chain order,
  //    310 sentences, per-lesson sentence-ID patterns (hello ships 12, lesson 13 ships 8, others 10).
  assert.equal(pre.length, 31); assert.equal(pre.flatMap(l => l.sentences).length, 310);
  assert.deepEqual(pre.map(l => l.id), [
    'ru-pre-01-hello', 'ru-pre-02-i-you-this-that', 'ru-pre-03-family-home', 'ru-pre-05-pronouns-family',
    'ru-pre-06-people-objects', 'ru-pre-04-food-study-daily', 'ru-pre-07-food-drinks', 'ru-pre-08-animals-colors',
    'ru-pre-09-numbers', 'ru-pre-29-numbers-teens', 'ru-pre-10-days-places', 'ru-pre-11-adjectives',
    'ru-pre-31-more-descriptions', 'ru-pre-23-daily-descriptions', 'ru-pre-12-verbs', 'ru-pre-13-greeting-name-phrases',
    'ru-pre-14-polite-phrases', 'ru-pre-15-combos-pronoun-demo', 'ru-pre-16-combos-adj-verb', 'ru-pre-17-sentences-be-have',
    'ru-pre-18-sentences-verbs', 'ru-pre-22-daily-likes-needs-wants', 'ru-pre-21-daily-identity-family-age',
    'ru-pre-19-questions-basic', 'ru-pre-20-questions-whose-yesno-count', 'ru-pre-30-question-words-2',
    'ru-pre-24-conv-greeting-intro', 'ru-pre-25-conv-family-home', 'ru-pre-26-conv-objects',
    'ru-pre-27-conv-food-shopping', 'ru-pre-28-conv-classroom',
  ], 'RUSSIAN_PRE_A1_CHAIN_ORDER export pinned by release 141');
  const sentenceCount = id => id === 'ru-pre-01-hello' ? 12 : id === 'ru-pre-13-greeting-name-phrases' ? 8 : 10;
  for (const l of pre) {
    assert.deepEqual(l.sentences.map(s => s.id), Array.from({ length: sentenceCount(l.id) }, (_, i) => `${l.id}-${String(i + 1).padStart(2, '0')}`), `${l.id}: sentence IDs follow the released pattern`);
  }

  // 3) Word-track banks (re-anchored to release 141): 188 unique words. The 2026-12-03 zero-repeat
  //    invariant no longer holds: the release-141 rewrite of lesson 31 deliberately recycles taught
  //    words inside full sentences, producing exactly these nine folded re-teaching overlaps.
  //    Any other repeat — or a changed total — fails the guard.
  const seen = new Set(); let unique = 0; const cross = [];
  for (const l of pre.filter(l => isWT(l.id))) {
    const bank = new Set();
    for (const s of l.sentences) for (const e of s.vocabulary) {
      const k = fold(e.word); if (bank.has(k)) continue; bank.add(k);
      if (seen.has(k)) cross.push(`${l.id}:${k}`); else { seen.add(k); unique++; }
    }
  }
  assert.equal(unique, 188, '188 unique word-track words in the release-141 banks');
  assert.deepEqual([...cross].sort(), [
    'ru-pre-20-questions-whose-yesno-count:рюкзак',
    'ru-pre-23-daily-descriptions:карандаш',
    'ru-pre-23-daily-descriptions:стол',
    'ru-pre-23-daily-descriptions:суп',
    'ru-pre-23-daily-descriptions:текст',
    'ru-pre-23-daily-descriptions:телефон',
    'ru-pre-23-daily-descriptions:учитель',
    'ru-pre-23-daily-descriptions:хороший',
    'ru-pre-23-daily-descriptions:чай',
  ], 'only the nine enumerated release-141 re-teaching overlaps');

  // 5) The four repeated multi-word sentences were swapped; first occurrences stay.
  const text = (id, i) => pre.find(l => l.id === id).sentences[i].text;
  assert.equal(text('ru-pre-14-polite-phrases', 0), 'Спаси́бо! Не́ за что.');
  assert.equal(text('ru-pre-14-polite-phrases', 5), 'Спаси́бо, не на́до.');
  assert.equal(text('ru-pre-14-polite-phrases', 7), 'До свида́ния!');
  assert.equal(text('ru-pre-24-conv-greeting-intro', 7), 'До встре́чи!');
  assert.ok(pre.find(l => l.id === 'ru-pre-01-hello').sentences.some(s => s.text === 'Спаси́бо. Пожа́луйста.'), 'lesson 1 keeps the first thank-you');
  assert.ok(pre.find(l => l.id === 'ru-pre-13-greeting-name-phrases').sentences.some(s => s.text === 'Пока́! Уви́димся!'), 'lesson 13 keeps the first goodbye');

  // 6) The nine repeated dialogue lines were swapped in their lessons.
  const dlg = id => pre.find(l => l.id === id).dialogue.map(d => d.text);
  assert.ok(dlg('ru-pre-18-sentences-verbs').includes('Благодарю́!'));
  assert.ok(dlg('ru-pre-26-conv-objects').includes('Большо́е спаси́бо!'));
  assert.ok(dlg('ru-pre-27-conv-food-shopping').includes('Спаси́бо, о́чень вку́сно!'));
  assert.ok(dlg('ru-pre-14-polite-phrases').includes('Чай и́ли сок?'));
  assert.ok(dlg('ru-pre-22-daily-likes-needs-wants').includes('Ка́ша, ры́ба.'));
  assert.ok(dlg('ru-pre-31-more-descriptions').includes('Ора́нжевый, ро́зовый.'));
  assert.ok(dlg('ru-pre-31-more-descriptions').includes('Се́рый, кори́чневый.'));
  assert.ok(dlg('ru-pre-28-conv-classroom').includes('Извини́те, повтори́те ещё раз, пожа́луйста.'));
  assert.ok(dlg('ru-pre-25-conv-family-home').includes('Э́то твой дом?'), 'release 141 switched the scene to informal ты');

  console.log('Russian Pre-A1 phase 4 PASS: exact release-141 payload, 31/310 frozen structure, 188 unique word-track words with nine enumerated re-teaching overlaps, 4 sentence swaps and 9 dialogue swaps.');
})().catch(e => { console.error(e); process.exitCode = 1; });
