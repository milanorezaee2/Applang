const esbuild = require('/home/user/App/node_modules/esbuild');
const fs = require('fs');
(async () => {
  const b = await esbuild.build({
    stdin: {
      contents: `
        export { PRE_A1_LESSONS as en } from './lib/courseContentPreA1';
        export { NEW_COURSES as nc } from './lib/languages/newCourses';
        export { TURKISH_PRE_A1_LESSONS as tr } from './lib/languages/turkishPreA1';
      `,
      resolveDir: '/home/user/App', loader: 'ts',
    },
    bundle: true, write: false, platform: 'node', format: 'cjs',
    plugins: [{
      name: 'm', setup(x) {
        x.onResolve({ filter: /createCourseProgressStore$|starterSessions$/ }, a => ({ path: a.path, namespace: 'm' }));
        x.onLoad({ filter: /.*/, namespace: 'm' }, a => ({ contents: a.path.endsWith('starterSessions') ? 'export const createStarterSessions=()=>({});' : 'export const createCourseProgressStore=()=>({});', loader: 'js' }));
      },
    }],
  });
  const m = { exports: {} };
  new Function('module', 'exports', 'require', b.outputFiles[0].text)(m, m.exports, require);
  const out = {};
  const norm = (l, i) => ({
    n: i + 1, id: l.id, title: l.title,
    sentences: (l.sentences || []).map(s => ({ text: s.en ?? s.text ?? s.de ?? s.fr ?? s.es ?? s.tr, vocab: (s.vocabulary || []).map(v => [v.word, v.meaning]) })),
  });
  out.en = m.exports.en.map(norm);
  for (const id of ['de', 'fr', 'es']) out[id] = m.exports.nc[id].lessons.filter(l => l.levelId === 0).map(norm);
  out.tr = (m.exports.tr || []).map(norm);
  fs.writeFileSync('/tmp/ru-audit/dump-others.json', JSON.stringify(out, null, 1));
  for (const k of Object.keys(out)) console.log(k, out[k].length, 'lessons', out[k].reduce((n, l) => n + l.sentences.length, 0), 'sentences');
})().catch(e => { console.error(e.message); process.exit(1); });
