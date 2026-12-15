const assert = require('node:assert/strict');
const fs = require('node:fs');

const route = fs.readFileSync('app/learn/iq/index.tsx', 'utf8');
const home = fs.readFileSync('components/iraqi/IraqiHomeScreen.tsx', 'utf8');
const content = fs.readFileSync('lib/iraqi/content.ts', 'utf8');
const preA1 = fs.readFileSync('lib/iraqi/preA1.ts', 'utf8');
const part1 = fs.readFileSync('lib/iraqi/preA1Part1.ts', 'utf8');
const part2 = fs.readFileSync('lib/iraqi/preA1Part2.ts', 'utf8');
const starter = fs.readFileSync('lib/languages/iraqiCourse.ts', 'utf8');
const registry = fs.readFileSync('lib/languages/newCourses.ts', 'utf8');
const doc = fs.readFileSync('docs/IRAQI-COURSE-ROUTES-FA.md', 'utf8');

assert.match(route, /IraqiHomeScreen/);
assert.match(home, /IRAQI_LESSONS/);
assert.doesNotMatch(home, /NEW_COURSES|IRAQI_COURSE/);
assert.match(content, /\.\.\.IRAQI_PRE_A1_LESSONS/);
assert.match(preA1, /IRAQI_PRE_A1_PART1/);
assert.match(preA1, /IRAQI_PRE_A1_PART2/);
// 2026-12-12 (unreviewed fix, disclosed — NOT approved yet): exclude any check id segment matching
// -c<digit>/-s<digit> (the previous /-[sc]\d+'$/ only excluded ids ENDING in -cN/-sN and leaked the
// two release-141 check ids iq-prea1-18-c7-reading-passage-v1 / iq-prea1-18-c8-turn-sequence-v1,
// which are checks inside lesson 18, not lessons). Lesson count stays 20.
const activePreA1Ids = ([part1, part2].join('\n').match(/id:\s*'iq-prea1-\d{2}-[a-z0-9-]+'/g) ?? []).filter(id => !/-[sc]\d/.test(id));
assert.equal(activePreA1Ids.length, 20, 'dedicated Iraqi route has its separate 20-lesson Pre-A1 source');
const legacySeedIds = starter.match(/slug:\s*'pre-[a-z0-9-]+'/g) ?? [];
assert.equal(legacySeedIds.length, 4, 'legacy Iraqi Starter source remains a distinct four-seed course');
assert.match(registry, /id === 'iq' \? IRAQI_COURSE/);
assert.match(doc, /هیچ ادغام، حذف، تغییر مقصد مسیر یا انتقال ذخیره‌سازی/);
assert.match(doc, /۲۰ درس Pre-A1/);
assert.match(doc, /۴ درس seed/);
console.log('Iraqi route separation passed: dedicated /learn/iq uses 20 Pre-A1 lessons; legacy NEW_COURSES.iq remains four seeds and is not implicitly connected.');
