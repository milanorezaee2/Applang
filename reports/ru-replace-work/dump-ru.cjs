const esbuild = require('/home/user/App/node_modules/esbuild');
const fs = require('fs');
(async () => {
  const b = await esbuild.build({
    stdin: {
      contents: `export { RUSSIAN_PRE_A1_LESSONS as ru } from './lib/languages/russianPreA1';
export { isRussianWordTrack } from './lib/languages/russianPreA1Practical';`,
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
  const out = m.exports.ru.map((l, i) => ({
    n: i + 1, id: l.id, title: l.title, wordTrack: m.exports.isRussianWordTrack(l.id),
    sentences: l.sentences.map(s => ({
      text: s.text, fa: s.fa,
      vocab: (s.vocabulary || []).map(v => [v.word, v.meaning]),
    })),
    dialogue: (l.dialogue || []).map(d => [d.text, d.fa]),
    checks: (l.checks || []).length,
  }));
  fs.writeFileSync('/tmp/ru-audit/dump-ru.json', JSON.stringify(out, null, 1));
  console.log('lessons', out.length, 'sentences', out.reduce((n, l) => n + l.sentences.length, 0));
})().catch(e => { console.error(e.message); process.exit(1); });
