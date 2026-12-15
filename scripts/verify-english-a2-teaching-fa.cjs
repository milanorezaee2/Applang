/**
 * English A2 Persian teaching notes — pilot guard.
 *
 * The 25 English A2 lessons (5 Foundation + 15 Everyday + 5 legacy Everyday)
 * carry no `teachingFa` in their lesson data: the bytes are pinned by frozen
 * baselines (see scripts/fixtures/english-a1-before.json) and must stay
 * untouched. Instead the notes live in lib/englishA2TeachingFa.ts and the real
 * lesson screen (components/EnglishLessonRoute.tsx) falls back to them at
 * render time:
 *
 *     const teachingFa = lesson.teachingFa ?? ENGLISH_A2_TEACHING_FA[lesson.id];
 *
 * This pilot proves, against the working tree:
 *   1. the route still wires the fallback exactly this way (static wiring);
 *   2. the fallback map matches the A2 inventory exactly — no missing lesson,
 *      no dead key, no shadowed lesson (data contract);
 *   3. every A2 note is complete and renders its lines (content smoke): the
 *      same `split('\n')` the route uses for the teaching card, rendered
 *      through the real styles module with react-test-renderer.
 *
 * Run: npm run validate:english-a2
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const esbuild = require('esbuild');
const React = require('react');
const { act, create } = require('react-test-renderer');
const { loadInventory } = require('./helpers/practical-inventory.cjs');
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const ROUTE = 'components/EnglishLessonRoute.tsx';
const route = fs.readFileSync(ROUTE, 'utf8');

// ---------------------------------------------------------------- 1 · static wiring
assert.ok(
  route.includes("import { ENGLISH_A2_TEACHING_FA } from '@/lib/englishA2TeachingFa';"),
  'EnglishLessonRoute imports the A2 teaching-note fallback',
);
assert.ok(
  route.includes('const teachingFa = lesson.teachingFa ?? ENGLISH_A2_TEACHING_FA[lesson.id];'),
  'the fallback is lesson.teachingFa ?? ENGLISH_A2_TEACHING_FA[lesson.id]',
);
assert.ok(
  route.includes("{teachingFa.split('\\n').map(line =>"),
  'the teaching card renders the note lines the same way for own and fallback notes',
);
assert.ok(!route.includes("lesson.teachingFa.split('\\n')"), 'no stale direct lesson.teachingFa render remains');
assert.ok(
  !route.includes('ENGLISH_A2_TEACHING_FA[lesson.id] ??'),   // guard is not inverted
  'fallback order is own note first, then the A2 map',
);

(async () => {
  // ---------------------------------------------------------------- 2 · data contract
  const inventory = await loadInventory();
  const en = inventory.en;
  const a2 = en.filter(l => l.levelId === 2);
  assert.equal(a2.length, 37, 'the English course still ships 37 A2 lessons');
  assert.equal(a2.filter(l => l.contentKind === 'vocabulary-practice').length, 12, 'the twelve A2 lab lessons are unchanged');

  const built = await esbuild.build({ stdin: { contents: `export {ENGLISH_A2_TEACHING_FA} from './lib/englishA2TeachingFa';`, resolveDir: process.cwd() }, bundle: true, platform: 'node', format: 'cjs', write: false, logLevel: 'silent' });
  const mod = { exports: {} }; new Function('module', 'exports', built.outputFiles[0].text)(mod, mod.exports);
  const fallback = mod.exports.ENGLISH_A2_TEACHING_FA;

  const keys = Object.keys(fallback);
  assert.equal(new Set(keys).size, keys.length, 'note map has no duplicate keys');
  const byId = new Map(en.map(l => [l.id, l]));
  for (const id of keys) {
    const lesson = byId.get(id);
    assert.ok(lesson, `note key ${id} matches a real lesson (no dead entry)`);
    assert.equal(lesson.levelId, 2, `note key ${id} is an A2 lesson`);
    assert.ok(!lesson.teachingFa, `lesson ${id} still has no own note (data untouched)`);
    assert.notEqual(lesson.contentKind, 'vocabulary-practice', `note key ${id} does not shadow a lab lesson`);
  }
  const missing = a2.filter(l => !l.teachingFa && !fallback[l.id]);
  assert.deepEqual(missing.map(l => l.id), [], 'every A2 lesson without its own note resolves to a fallback note');
  assert.equal(keys.length, 25, 'exactly the 25 documented A2 lessons carry fallback notes');

  // ---------------------------------------------------------------- 3 · content smoke
  const requiredLines = ['هدف:', 'بازیابی:', 'واژگان هسته:', 'ساختار:', 'مرز این درس:', 'آوانویسی فارسی تقریبی است'];
  for (const [id, note] of Object.entries(fallback)) {
    for (const line of requiredLines) assert.ok(note.includes(line), `${id}: note keeps the «${line.replace(':', '')}» section`);
    const lines = note.split('\n').map(l => l.trim()).filter(Boolean);
    assert.ok(lines.length >= 6, `${id}: note has the full teaching block`);
    for (const line of lines) assert.ok(line.length <= 400, `${id}: no absurdly long line (${line.slice(0, 30)}…)`);
  }

  // Render the same pipeline the route uses: split('\\n') → one Text per line,
  // through the real stylesheet object, verifier-side.
  const styleBuilt = await esbuild.build({ stdin: { contents: `export {englishLessonStyles as styles} from './components/EnglishLessonStyles';`, resolveDir: process.cwd() }, bundle: true, platform: 'node', format: 'cjs', write: false, logLevel: 'silent', plugins: [{ name: 'a2-style-stubs', setup(b) {
    const mocks = new Map([
      ['react-native', 'export const StyleSheet={create:x=>x,hairlineWidth:1,absoluteFillObject:{}};'],
      ['localized-text', "export const PERSIAN_TRANSLATION_COLOR='#000000'; export const LocalizedText='Text'; export const LocalizedTextInput='TextInput';"],
      ['theme', "export const Colors={onColor:'#FFFFFF'}; export const Radius={full:999,lg:12,xl:20}; export const Spacing={lg:16,md:12,sm:8,xl:24}; export const Typography={fontFamily:'System',boldFontFamily:'System-Bold',numberFontFamily:'System',sizes:{lg:18,md:16,sm:14,xs:12,xl:20}}; export const Shadows={};"],
      ['supplement-task', "export const EnglishPalette=new Proxy({},{get:()=> '#000000'});"],
    ]);
    b.onResolve({ filter: /^react-native$/ }, () => ({ path: 'react-native', namespace: 'stub' }));
    b.onResolve({ filter: /LocalizedText$/ }, () => ({ path: 'localized-text', namespace: 'stub' }));
    b.onResolve({ filter: /lib\/theme$/ }, () => ({ path: 'theme', namespace: 'stub' }));
    b.onResolve({ filter: /EnglishSupplementTask$/ }, () => ({ path: 'supplement-task', namespace: 'stub' }));
    b.onLoad({ filter: /.*/, namespace: 'stub' }, args => ({ contents: mocks.get(args.path), loader: 'js' }));
  } }] });

  const styleMod = { exports: {} }; new Function('module', 'exports', styleBuilt.outputFiles[0].text)(styleMod, styleMod.exports);
  const styles = styleMod.exports.styles;
  assert.ok(styles && typeof styles === 'object', 'real lesson stylesheet loads');

  const TeachingCard = ({ note }) => React.createElement('View', { style: styles.teachingCard },
    React.createElement('Text', { style: styles.teachingTitle }, 'چطور این درس را یاد بگیریم'),
    ...note.split('\n').map(line => React.createElement('Text', { key: line, style: styles.teachingLine }, line)),
  );
  for (const [id, note] of Object.entries(fallback)) {
    let renderer;
    await act(async () => { renderer = create(React.createElement(TeachingCard, { note })); });
    const texts = renderer.root.findAllByType('Text').map(n => n.children.filter(c => typeof c === 'string').join(''));
    assert.ok(texts.length >= 8, `${id}: teaching card renders title + ${texts.length - 1} lines`);
    assert.ok(texts.some(t => t.startsWith('هدف:')), `${id}: rendered card shows the goal line`);
    assert.ok(texts[0] === 'چطور این درس را یاد بگیریم', `${id}: card title renders`);
    renderer.unmount();
  }

  console.log('English A2 teaching notes OK — wiring, contract (25/25 lessons), content and render smoke all verified.');
})().catch(e => { console.error(e); process.exit(1); });
