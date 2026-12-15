const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

/** Structural check of the mockup: script parses, every screen renders, no empty/undefined output. */
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const script = /<script>([\s\S]*?)<\/script>/.exec(html)[1];

const elements = new Map();
const make = id => {
  const el = {
    id, innerHTML: '', scrollTop: 0, dataset: {},
    classList: { toggle() {}, add() {}, remove() {} },
    closest: () => null,
  };
  elements.set(id, el);
  return el;
};
['rail', 'screen', 'notes'].forEach(make);
const document = {
  getElementById: id => elements.get(id),
  querySelectorAll: () => [],
  addEventListener: () => {},
};
let checks = 0;
const ok = (cond, label) => { assert.ok(cond, label); checks += 1; };

const run = new Function('document', 'window', `${script};return {AREAS,NOTES,paint,setArea:(a,m,s)=>{area=a;mode=m;step=s;paint();},screen:()=>document.getElementById('screen').innerHTML,notes:()=>document.getElementById('notes').innerHTML};`);
const api = run(document, {});

for (const area of Object.keys(api.AREAS)) {
  for (const mode of Object.keys(api.AREAS[area])) {
    const list = api.AREAS[area][mode];
    ok(list.length > 0, `${area}/${mode}: has screens`);
    list.forEach((entry, index) => {
      api.setArea(area, mode, index);
      const out = api.screen();
      ok(out.length > 400, `${area}/${mode}/${entry.label}: renders real markup (${out.length} chars)`);
      ok(!/undefined|NaN|\[object Object\]/.test(out), `${area}/${mode}/${entry.label}: no undefined/NaN leakage`);
      ok(!/>div |>span |>button /.test(out), `${area}/${mode}/${entry.label}: no broken tag opening`);
      const note = api.notes();
      ok(note.length > 100, `${area}/${mode}/${entry.label}: has explanatory notes`);
      ok(!/undefined|NaN/.test(note), `${area}/${mode}/${entry.label}: notes are clean`);
      // balanced div count is a cheap proxy for well-formed screens
      const open = (out.match(/<div\b/g) || []).length;
      const close = (out.match(/<\/div>/g) || []).length;
      ok(open === close, `${area}/${mode}/${entry.label}: div tags balanced (${open}/${close})`);
    });
  }
}
ok(fs.existsSync(path.join(__dirname, 'fonts/Vazirmatn-Regular.woff2')), 'font is bundled locally (no external request)');
ok(!/https?:\/\//.test(html), 'mockup makes no external network request');
console.log(`Mockup checks passed: ${checks} assertions across ${Object.keys(api.AREAS).length} areas, before/after, all screens.`);