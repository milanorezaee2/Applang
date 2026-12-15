const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const esbuild = require('esbuild');
const before = require('../fixtures/six-prea1-before.json');
const balanceBefore = require('../fixtures/prea1-balance-before.json');
const balance = require('../../lib/languages/preA1Practical/balanceManifest.json');
const digest = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
async function loadInventory() {
  const built = await esbuild.build({ stdin: { contents: `export {SENTENCE_LESSONS as en} from './lib/courseContent';export {RUSSIAN_LESSONS as ru} from './lib/languages/russian';export {TURKISH_LESSONS as tr} from './lib/languages/turkish';export {ARABIC_LESSONS as ar} from './lib/arabic/content';export {NEW_COURSES} from './lib/languages/newCourses';`, resolveDir: process.cwd() }, bundle: true, platform: 'node', format: 'cjs', write: false, plugins: [{ name: 'content-only', setup(build) {
    build.onResolve({ filter: /createCourseProgressStore$|starterSessions$/ }, args => ({ path: args.path, namespace: 'mock' }));
    build.onLoad({ filter: /.*/, namespace: 'mock' }, args => ({ contents: args.path.endsWith('starterSessions') ? 'export const createStarterSessions=()=>({});' : 'export const createCourseProgressStore=()=>({});' }));
  } }] });
  const mod = { exports: {} }; new Function('module', 'exports', built.outputFiles[0].text)(mod, mod.exports);
  return Object.fromEntries(['en', 'ru', 'tr', 'ar', 'de', 'fr', 'es'].map(language => [language, mod.exports[language] || mod.exports.NEW_COURSES[language].lessons]));
}
function verifyScope(inventory) {
  for (const [language, lessons] of Object.entries(inventory)) {
    if (language === 'ar') { require('./approved-arabic-a1.cjs').verifyApprovedArabicA1(lessons); continue; }
    if (language === 'tr') { require('./approved-turkish-a1.cjs').verifyApprovedTurkishA1(lessons); continue; }
    if (language === 'es') {
      const approved = require('../fixtures/spanish-a1-before.json');
      assert.equal(digest(lessons.filter(l=>l.levelId>1)),approved.protected.a2Plus,'Spanish A2–C1 stays byte-identical while Pre-A1 has its own append-only gate');
      const shape = l=>({id:l.id,sentenceIds:l.sentences.map(s=>s.id),checks:l.checks.length,dialogue:l.dialogue.length});
      assert.deepEqual(lessons.filter(l=>l.levelId===1).map(shape).sort((a,b)=>a.id.localeCompare(b.id)),approved.core.map(shape).sort((a,b)=>a.id.localeCompare(b.id)));
      continue;
    }
    if (language === 'fr') {
      const approved = require('../fixtures/french-a1-before.json');
      assert.equal(digest(lessons.filter(l=>l.levelId>1)),approved.protected.a2Plus,'French A2–C1 stays byte-identical while Pre-A1 has its own append-only gate');
      const shape = l=>({id:l.id,sentenceIds:l.sentences.map(s=>s.id),checks:l.checks.length,dialogue:l.dialogue.length});
      assert.deepEqual(lessons.filter(l=>l.levelId===1).map(shape).sort((a,b)=>a.id.localeCompare(b.id)),approved.core.map(shape).sort((a,b)=>a.id.localeCompare(b.id)));
      continue;
    }
    if (language === 'de') {
      const approved = require('../fixtures/german-a1-before.json');
      assert.equal(digest(lessons.filter(l=>l.levelId>1)),approved.protected.a2Plus,'German A2–C1 stays byte-identical while Pre-A1 has its own append-only gate');
      const shape = l=>({id:l.id,sentenceIds:l.sentences.map(s=>s.id),checks:l.checks.length,dialogue:l.dialogue.length});
      assert.deepEqual(lessons.filter(l=>l.levelId===1).map(shape).sort((a,b)=>a.id.localeCompare(b.id)),approved.core.map(shape).sort((a,b)=>a.id.localeCompare(b.id)));
      continue;
    }
    if (language === 'en') {
      // English A1 and Pre-A1 have separate approved scopes; all other assembled content stays fixed.
      const approved = require('../fixtures/english-a1-before.json');
      const ids = new Set(approved.core.map(l => l.id));
      const protectedLessons = lessons.filter(l => l.levelId !== 0 && !ids.has(l.id));
      assert.equal(digest(protectedLessons), approved.protectedOutsidePreA1.en, 'English outside A1 and Pre-A1 stays byte-identical');
      assert.deepEqual(lessons.filter(l => ids.has(l.id)).map(l => ({id:l.id, sentenceIds:l.sentences.map(s=>s.id)})).sort((a,b)=>a.id.localeCompare(b.id)), approved.core.map(l=>({id:l.id, sentenceIds:l.sentences.map(s=>s.id)})).sort((a,b)=>a.id.localeCompare(b.id)));
      const pre = lessons.filter(l => l.levelId === 0);
      const approvedPreCounts = { 'prea1-01-hello':10, 'prea1-02-bye':10, 'prea1-03-yes-no':8, 'prea1-04-i-am':12, 'prea1-05-numbers':12, 'prea1-06-how-are-you':8, 'prea1-07-i-have':12, 'prea1-14-i-like':13, 'prea1-08-please-thankyou':8, 'prea1-09-this-is':11, 'prea1-11-at-home':10, 'prea1-12-people':12, 'prea1-13-every-day':12, 'prea1-10-review':10 };
      assert.deepEqual(Object.fromEntries(pre.map(l => [l.id, l.sentences.length])), approvedPreCounts, 'English Pre-A1 keeps the reviewed lesson structure');
      continue;
    }
    if (language === 'ru') {
      const a1Before = require('../fixtures/russian-a1-before.json');
      assert.equal(digest(require('./approved-russian-prea1.cjs').historicalPre(lessons).filter(l => l.levelId !== 1)), a1Before.protected.ru, 'Russian A2–C1 unchanged; Pre-A1 matches separately approved phase-1 corrections');
      const current = lessons.filter(l => l.levelId === 1).map(l => ({ id: l.id, sentenceIds: l.sentences.map(s => s.id), dialogueCount: l.dialogue.length, checksCount: l.checks.length }));
      assert.deepEqual(current.sort((a,b) => a.id.localeCompare(b.id)), [...a1Before.a1Structure].sort((a,b) => a.id.localeCompare(b.id)), 'A1 keeps every lesson, sentence ID and assessment/dialogue shape');
      continue;
    }
    assert.equal(digest(lessons.filter(l => l.levelId !== 0)), before.protected[language], language + ': all A1–C1 content stays byte-identical');
    const structure = lessons.map(l => ({ id: l.id, levelId: l.levelId, order: l.order, sentences: l.sentences.filter(s => !balance[l.id]?.newIds.includes(s.id)).map(s => s.id), learningMode: l.learningMode, checks: l.checks?.length }));
    assert.equal(digest(structure), before.structure[language], language + ': lesson count/order/IDs, all original sentence IDs, learning modes and check counts stay stable');
    for (const old of balanceBefore[language]) {
      const lesson = lessons.find(l => l.id === old.id);
      if (language === 'en' && lesson.levelId === 0) {
        for (const sentence of old.sentences) assert.ok(lesson.sentences.some(current => current.id === sentence.id), sentence.id + ': original Pre-A1 position ID is retained');
      } else if (!balance[old.id]) assert.equal(digest(lesson), old.hash, old.id + ': lessons outside the targeted balance plan stay identical');
      else {
        assert.equal(lesson.sentences.length, balance[old.id].count, old.id + ': individually authorised count');
        for (const sentence of old.sentences) {
          const current = lesson.sentences.find(s => s.id === sentence.id);
          assert.ok(current, sentence.id + ': original ID is retained');
          if (!balance[old.id].split) assert.equal(digest(current), sentence.hash, sentence.id + ': additive lessons preserve old examples exactly');
        }
      }
    }
  }
}
module.exports = { loadInventory, verifyScope };
