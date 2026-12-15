const esbuild = require('/home/user/App/node_modules/esbuild');
(async () => {
  const b = await esbuild.build({
    stdin: {
      contents: `
        export {ARABIC_LESSONS as ar} from './lib/arabic/content';
        export {IRAQI_LESSONS as iq} from './lib/iraqi/content';
        export {isArabicWordTrack} from './lib/languages/preA1Practical/arabic';
        export {isIraqiWordTrack} from './lib/languages/preA1Practical/iraqi';
      `,
      resolveDir: '/home/user/App', loader: 'ts',
    },
    bundle: true, write: false, platform: 'node', format: 'cjs',
    plugins: [{ name: 'm', setup(x) {
      x.onResolve({ filter: /createCourseProgressStore$|starterSessions$/ }, a => ({ path: a.path, namespace: 'm' }));
      x.onLoad({ filter: /.*/, namespace: 'm' }, a => ({ contents: a.path.endsWith('starterSessions') ? 'export const createStarterSessions=()=>({});' : 'export const createCourseProgressStore=()=>({});', loader: 'js' }));
    } }],
  });
  const m = { exports: {} };
  new Function('module', 'exports', 'require', b.outputFiles[0].text)(m, m.exports, require);
  const fold = w => String(w).toLowerCase().replace(/[ً-ْٰ]/g, '').replace(/[^\p{L}\p{N}]/gu, '');
  for (const [k, pred] of [['ar', m.exports.isArabicWordTrack], ['iq', m.exports.isIraqiWordTrack]]) {
    const pre = m.exports[k].filter(l => l.levelId === 0);
    const wl = new Map();
    pre.filter(l => pred(l.id)).forEach(l => {
      const seen = new Set();
      for (const s of l.sentences) for (const v of (s.vocabulary || [])) {
        const w = fold(v.word); if (!w || seen.has(w)) continue; seen.add(w);
        if (!wl.has(w)) wl.set(w, new Set()); wl.get(w).add(l.id);
      }
    });
    const rep = [...wl.entries()].filter(([, s]) => s.size > 1);
    console.log(k + ' word-track targets: unique=' + wl.size + ' cross-lesson-repeats=' + rep.length);
    for (const [w, s] of rep) console.log('   ' + w + ' [' + [...s].join(',') + ']');
  }
})().catch(e => { console.error(e.message); process.exit(1); });
