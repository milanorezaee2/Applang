#!/usr/bin/env node
// Build the small, precomputed admin report without bundling learner course data into AdminApp.
const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');

(async () => {
  const root = path.resolve(__dirname, '..');
  const result = await esbuild.build({
    stdin: {
      contents: "import { allCourseReadiness, COURSE_NAMES_FA } from '../lib/content/allCourses'; export { allCourseReadiness, COURSE_NAMES_FA };",
      resolveDir: __dirname,
      sourcefile: 'generate-admin-readiness.ts',
    },
    bundle: true,
    platform: 'node',
    format: 'cjs',
    write: false,
    tsconfig: path.join(root, 'tsconfig.json'),
    plugins: [{
      name: 'admin-readiness-native-stubs',
      setup(build) {
        build.onResolve({ filter: /^(react-native|@react-native-async-storage\/async-storage|expo(?:-[^/]+)?|@expo\/[^/]+|@supabase\/supabase-js)$/ }, args => ({ path: args.path, namespace: 'admin-stub' }));
        build.onLoad({ filter: /.*/, namespace: 'admin-stub' }, () => ({
          contents: `export default {}; export const Platform={OS:'node',select:v=>v.default??v.native}; export const StyleSheet={create:v=>v}; export const I18nManager={}; export const requireNativeModule=()=>({}); export const createClient=()=>({auth:{getSession:async()=>({data:{session:null}})}});`,
        }));
      },
    }],
  });
  const compiledModule = { exports: {} };
  new Function('module', 'exports', result.outputFiles[0].text)(compiledModule, compiledModule.exports);
  const courses = compiledModule.exports.allCourseReadiness();
  const names = compiledModule.exports.COURSE_NAMES_FA;
  if (!courses || !names || !Object.keys(courses).length) throw new Error('Admin readiness data is empty.');
  const output = path.join(root, '.milo-build', 'admin-readiness.json');
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, `${JSON.stringify({ courses, names })}\n`);
  console.log(`Wrote admin-only readiness snapshot for ${Object.keys(courses).length} courses.`);
})().catch(error => { console.error(error); process.exitCode = 1; });
