/**
 * Build the committed A2 «سنجش» banks for German, French and Spanish.
 *
 * The bank replaces the runtime-computed evidence tasks (expandedEvidenceTasks) with one static,
 * reviewable file: `lib/languages/a2ScriptEvidence.generated.ts`. The listening and reading tasks
 * reuse the hand-authored A2 skill tables shipped with the course (a2FirstLessons, a2Units,
 * a2Expansion, labA2Skills) — fresh passages, never lesson-sentence copies. The meaning, recognize
 * and writing tasks reference the lesson's own sentences with explicit, stable indices. Everything
 * is validated before the file is written: unique ids, unique options, answers present, 5 tasks
 * per lesson, all 37 lessons per language.
 *
 * Usage: node scripts/build-a2-script-evidence.cjs
 */
const esbuild = require('esbuild');
const fs = require('fs');
const path = require('node:path');
const root = process.cwd();
const outfile = path.resolve('node_modules/.cache/a2-script-evidence.cjs');
const stubPlugin = { name: 'stubs', setup(build) {
  build.onResolve({ filter: /^\.\/supabase$/ }, args => args.importer.endsWith('createCourseProgressStore.ts') ? { path: 'supabase', namespace: 'stub' } : null);
  build.onResolve({ filter: /^@react-native-async-storage\/async-storage$|^react-native$/ }, args => ({ path: args.path, namespace: 'stub' }));
  build.onLoad({ filter: /.*/, namespace: 'stub' }, args => ({ loader: 'js', contents: args.path === 'react-native' ? 'export const Platform={OS:"web"};' : args.path === 'supabase' ? 'export const supabase={};' : 'export default {};' }));
}};

const bundleMarker = `export { NEW_COURSES } from './lib/languages/newCourses';
export { A2_FIRST_SKILLS } from './lib/languages/a2FirstLessons';
export { a2UnitSkills } from './lib/languages/a2Units';
export { a2ExpansionSkills } from './lib/languages/a2Expansion';
export { labA2Skills } from './lib/languages/labA2Skills';`;
const entry = path.join(root, '.build-a2-script-evidence-entry.ts');

(async () => {
  fs.writeFileSync(entry, bundleMarker);
  await esbuild.build({ entryPoints: [entry], bundle: true, platform: 'node', format: 'cjs', outfile, plugins: [stubPlugin] });
  fs.rmSync(entry, { force: true });
  const { NEW_COURSES, A2_FIRST_SKILLS, a2UnitSkills, a2ExpansionSkills, labA2Skills } = require(outfile);

  const LANG_NAME = { de: 'آلمانی', fr: 'فرانسوی', es: 'اسپانیایی' };
  const bank = {};
  let taskCount = 0;

  for (const course of ['de', 'fr', 'es']) {
    const lessons = NEW_COURSES[course].lessons.filter(l => l.levelId === 2);
    if (lessons.length !== 37) throw new Error(`${course}: expected 37 A2 lessons, got ${lessons.length}`);
    const perLesson = {};
    for (const [order, lesson] of lessons.entries()) {
      const skills = lesson.id === `${course}-a2-present`
        ? A2_FIRST_SKILLS[course]
        : a2UnitSkills(course)[lesson.id] ?? a2ExpansionSkills(course)[lesson.id] ?? labA2Skills(course)[lesson.id];
      const listening = skills?.find(t => t.kind === 'listening');
      const reading = skills?.find(t => t.kind === 'reading');
      if (!listening || !reading) throw new Error(`${lesson.id}: authored listening/reading skill task missing`);

      const s = lesson.sentences;
      if (s.length < 8) throw new Error(`${lesson.id}: fewer than 8 sentences`);
      // Deterministic option rotation per lesson so the correct choice does not sit in one slot.
      const rotate = (items, offset) => { const copy = [...items]; copy.push(...copy.splice(0, offset % copy.length)); return copy; };

      // meaning: «در همین درس، «…» چه معنایی دارد؟» — FA options from this lesson only.
      const meaningIndexes = [[1, 3, 5], [1, 4, 6], [1, 2, 6], [0, 3, 5]];
      let meaningTask = null;
      for (const [t, d1, d2] of meaningIndexes) {
        const fa = [s[t].fa, s[d1].fa, s[d2].fa];
        if (new Set(fa).size !== 3) continue;
        const rotated = rotate(fa, order);
        meaningTask = { id: `${lesson.id}-evidence-meaning`, skill: 'reading',
          prompt: `در همین درس، «${s[t].text}» چه معنایی دارد؟`,
          options: rotated, answers: [s[t].fa],
          explanation: `${s[t].text} یعنی ${s[t].fa}` };
        break;
      }
      if (!meaningTask) throw new Error(`${lesson.id}: cannot build unique meaning choices`);

      // recognize: pick the Persian meaning, then point to the matching target-language line.
      const recognizeIndexes = [[6, 2, 4], [5, 1, 3], [7, 2, 4], [0, 3, 5]];
      let recognizeTask = null;
      for (const [t, d1, d2] of recognizeIndexes) {
        const text = [s[t].text, s[d1].text, s[d2].text];
        if (new Set(text).size !== 3) continue;
        const rotated = rotate(text, order + 1);
        recognizeTask = { id: `${lesson.id}-evidence-recognize`, skill: 'reading',
          prompt: `کدام جمله یعنی «${s[t].fa}»؟`,
          options: rotated, answers: [s[t].text],
          explanation: `${s[t].text} یعنی ${s[t].fa}` };
        break;
      }
      if (!recognizeTask) throw new Error(`${lesson.id}: cannot build unique recognize choices`);

      // writing: rewrite the lesson line for a Persian prompt from the same lesson.
      const writeIndex = s.length >= 7 ? 4 : s.length - 1;
      const writingTask = { id: `${lesson.id}-evidence-writing`, skill: 'writing',
        prompt: `جملهٔ ${LANG_NAME[course]}ِ متناظر با این معنی را مطابق متن همین درس بنویس.`,
        source: s[writeIndex].fa, answers: [s[writeIndex].text],
        explanation: `الگوی درس: ${s[writeIndex].text}` };

      const tasks = [
        { id: `${lesson.id}-evidence-listening`, skill: 'listening', prompt: listening.promptFa, audio: listening.passage,
          options: [...listening.choices], answers: [listening.choices[listening.correctIndex]], explanation: listening.explanationFa },
        { id: `${lesson.id}-evidence-reading`, skill: 'reading', prompt: reading.promptFa,
          options: [...reading.choices], answers: [reading.choices[reading.correctIndex]], explanation: reading.explanationFa },
        meaningTask,
        recognizeTask,
        writingTask,
      ];

      // Hard invariants before anything reaches the app.
      if (new Set(tasks.map(t => t.id)).size !== 5) throw new Error(`${lesson.id}: duplicate task id`);
      for (const t of tasks) {
        if (!t.prompt.trim() || !t.explanation.trim() || !t.answers.length) throw new Error(`${lesson.id}: task missing prompt/explanation/answers (${t.id})`);
        if (t.skill !== 'writing' && (!t.options || t.options.length < 3 || new Set(t.options).size !== t.options.length))
          throw new Error(`${lesson.id}: options invalid (${t.id})`);
        if (t.options && !t.answers.every(a => t.options.includes(a))) throw new Error(`${lesson.id}: answer not in options (${t.id})`);
        if (t.skill === 'listening' && !t.audio) throw new Error(`${lesson.id}: listening task has no audio (${t.id})`);
      }
      perLesson[lesson.id] = tasks;
      taskCount += tasks.length;
    }
    bank[course] = perLesson;
  }

  const emit = value => JSON.stringify(value, null, 2);
  const output = `/* AUTO-GENERATED by scripts/build-a2-script-evidence.cjs — do not edit by hand.
 * Static A2 «سنجش» banks for German, French and Spanish (levelId 2), replacing the runtime-computed
 * evidence tasks. Listening/reading passages come from the hand-authored A2 skill tables; the other
 * tasks reference the lesson's own sentences. Rebuilt once and committed; never computed at app runtime. */
import type { Task } from '../englishSupplement/content';

export const A2_SCRIPT_EVIDENCE: Readonly<Record<'de' | 'fr' | 'es', Readonly<Record<string, readonly Task[]>>>> = ${emit(bank)};
`;
  fs.writeFileSync(path.join(root, 'lib/languages/a2ScriptEvidence.generated.ts'), output);
  console.log(`A2_SCRIPT_EVIDENCE_OK: ${taskCount} tasks across ${['de','fr','es'].map(c => `${c}=${Object.keys(bank[c]).length}`).join(', ')} lessons`);
})().catch(error => { console.error(error); process.exitCode = 1; });
