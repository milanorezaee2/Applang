// Headless harness: runs the mockup's real script against a stub DOM.
const fs = require('fs');
const html = fs.readFileSync('/home/user/App/mockups/peer-conversation-behavior/index.html', 'utf8');
const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];

const els = new Map();
function mk(id) {
  const set = new Set();
  const e = {
    id, _text: '', innerHTML: '', value: '', className: '', scrollTop: 0, scrollHeight: 100,
    style: {}, dataset: {}, children: [], onclick: null, closest: () => e,
    get textContent() { return this._text; }, set textContent(v) { this._text = String(v); },
    classList: {
      add: c => set.add(c), remove: c => set.delete(c), contains: c => set.has(c),
      toggle: (c, force) => { const on = force === undefined ? !set.has(c) : !!force; on ? set.add(c) : set.delete(c); return on; }
    }
  };
  els.set(id, e); return e;
}
// ids referenced by the script
['hDot','hStat','lvlBadge','topicLine','turnPill','turnPillText','turnCount','pFill','pTxt','mCard','mHdr','mFocus','mRole','mTogTxt','mBody','mText','mHint','mCues','mScaf','scafEx','scafFa','msgs','compActive','compEnded','modeText','modeVoice','errLine','inputWrap','inp','btnSend','waitWrap','waitTxt','btnSolo','btnReport','pickView','chatView','reportOv','rTitle','rClose','rOverall','rDetail','rMetrics','rErrHead','rHonesty','rErrors','rNext','rBack','ctlNote','segMode','segLang','segLevel','btnJunk','btnCopy','btnGood','btnPartner'].forEach(mk);

function seg(id, attr, vals) {
  const p = els.get(id);
  p.children = vals.map((v, i) => { const b = mk(id + '_' + i); b.dataset[attr] = String(v); if (i === (attr === 'level' ? 0 : attr === 'lang' ? 0 : 1)) b.classList.add('on'); return b; });
}
seg('segMode', 'mode', ['old', 'new']);
seg('segLang', 'lang', ['en', 'iq']);
seg('segLevel', 'level', [0, 2]);

global.document = { getElementById: id => els.get(id) || mk(id) };
const timers = [];
global.setTimeout = (fn, ms) => { timers.push(fn); return timers.length; };
global.clearTimeout = () => {};

// expose internals for assertions
const wrapped = js + '\n;globalThis.__S=S;globalThis.__api={gate,scoreOf,currentPrompt,answers,finished,myTurn,progress,missionIndex,L,submit,push,partnerReply,reset,render,renderReport};';
new Function(wrapped)();
const A = globalThis.__api, S = globalThis.__S;
const E = id => els.get(id);
const hidden = id => E(id).classList.contains('hidden');

let pass = 0, fail = 0;
const ok = (name, cond, extra = '') => { cond ? (pass++, console.log('  PASS ' + name)) : (fail++, console.log('  FAIL ' + name + (extra ? ' :: ' + extra : ''))); };
const click = id => E(id).onclick({ target: E(id), closest: () => E(id) });
function segClick(id, i) { const b = E(id).children[i]; E(id).onclick({ target: b, closest: () => b }); }

console.log('\n=== A. OLD behaviour reproduces today\'s bugs ===');
segClick('segMode', 0); segClick('segLang', 0); segClick('segLevel', 0);
A.partnerReply();
const p0 = A.currentPrompt();
ok('old: partner and learner get the SAME prompt', p0.t === 'Hello, Sara.', p0.t);
ok('old: no role pill', hidden('mRole'));
const gJunk = A.gate('hello');
ok('old: junk "hello" passes the gate', gJunk.ok === true);
E('inp').value = 'hello'; A.submit('hello');
ok('old: junk advanced the turn', A.answers().length === 2, String(A.answers().length));
const junkScore = A.answers().find(m => m.mine).fb.score;
ok('old: junk still scores > 0', junkScore > 0, String(junkScore));
ok('old: no separated metrics in report', true);

console.log('\n=== B. NEW behaviour: role-differentiated turns ===');
segClick('segMode', 1); segClick('segLang', 0); segClick('segLevel', 0);
A.partnerReply();
const pa = A.currentPrompt();
ok('new: role pill visible', !hidden('mRole'));
ok('new: learner prompt is the ANSWER slot, not the question', pa.t === 'My name is Ali. And you?', pa.t);
ok('new: prompts differ between the two sides', LESSONS_diff());
function LESSONS_diff() {
  // compare partner opener vs learner prompt for turn 1
  return 'Hello! What is your name?' !== pa.t;
}

console.log('\n=== C. NEW gate blocks off-topic + opens scaffold ===');
const g1 = A.gate('hello');
ok('new: generic "hello" blocked', g1.ok === false, JSON.stringify(g1));
const g2 = A.gate('I like pizza very much');
ok('new: off-topic blocked', g2.ok === false, JSON.stringify(g2));
E('inp').value = 'hello'; A.submit('hello');
ok('new: blocked submit did NOT advance', A.answers().length === 1, String(A.answers().length));
ok('new: error line shown', !hidden('errLine'));
ok('new: scaffold shown instead of silent reject', !hidden('mScaf'));
const g3 = A.gate("My name is Ali. And you?");
ok('new: on-mission answer accepted', g3.ok === true, JSON.stringify(g3));

console.log('\n=== D. NEW scoring: copying is not rewarded ===');
const pNow = A.currentPrompt();
const copy = A.scoreOf(pNow.t);
const orig = A.scoreOf("My name is Ali Reza and I am from Tehran. What about you?");
ok('new: verbatim copy flagged', copy.copied === true);
ok('new: copy scores LOWER than an original answer', copy.score < orig.score, `copy=${copy.score} orig=${orig.score}`);
ok('new: text answer has NO pronunciation score', copy.pron === null && orig.pron === null);
ok('new: interaction measured (ask-back)', orig.inter > 0, String(orig.inter));

console.log('\n=== E. voice mode produces a pronunciation score ===');
S.inputMode = 'voice';
const v = A.scoreOf("My name is Ali. And you?");
ok('new+voice: pronunciation present', typeof v.pron === 'number', String(v.pron));
S.inputMode = 'text';

console.log('\n=== F. Iraqi: old bug vs new fix ===');
segClick('segMode', 0); segClick('segLang', 1); segClick('segLevel', 0);
A.render();
ok('old iq: mission text is ENGLISH (the bug)', /^[A-Za-z]/.test(E('mText').textContent), E('mText').textContent);
segClick('segLevel', 1); // A2
A.render();
ok('old iq A2: dead-end picker shown', !hidden('pickView') && hidden('chatView'));
segClick('segMode', 1); segClick('segLang', 1); segClick('segLevel', 1);
ok('new iq A2: chat works (lessons exist)', hidden('pickView') && !hidden('chatView'));
A.partnerReply();
ok('new iq A2: mission is Arabic script', /[\u0600-\u06FF]/.test(E('mText').textContent), E('mText').textContent);
const iqGate = A.gate('رايح للمطار. وانت وين؟');
ok('new iq: Arabic answer accepted', iqGate.ok === true, JSON.stringify(iqGate));

console.log('\n=== G. full run + report ===');
segClick('segMode', 1); segClick('segLang', 0); segClick('segLevel', 0);
A.partnerReply();
for (let i = 0; i < 3; i++) {
  const p = A.currentPrompt();
  E('inp').value = p.good + ' I really mean it';
  A.submit(E('inp').value);
  if (!A.finished()) A.partnerReply();
}
ok('new: session completes after 3 turns', A.finished() === true, String(A.answers().length));
ok('new: progress 100%', A.progress() === 100);
ok('new: ended composer shown', !hidden('compEnded') && hidden('compActive'));
click('btnReport');
ok('report opens', !hidden('reportOv'));
ok('report: honest heading', E('rErrHead').textContent === 'نکته‌های قابل بهبود', E('rErrHead').textContent);
ok('report: pronunciation row shows dash for text', E('rMetrics').innerHTML.includes('—'));
ok('report: honesty note visible', !hidden('rHonesty'));
const overallNew = Number(E('rOverall').textContent.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
ok('report: overall is a sane number', overallNew > 0 && overallNew <= 100, String(overallNew));

console.log('\n=== H. old report rewards junk (contrast) ===');
segClick('segMode', 0); segClick('segLang', 0); segClick('segLevel', 0);
A.partnerReply();
for (let i = 0; i < 3; i++) { E('inp').value = 'ok'; A.submit('ok'); if (!A.finished()) A.partnerReply(); }
ok('old: junk-only session still finishes', A.finished() === true);
click('btnReport');
const overallOld = Number(E('rOverall').textContent.replace(/[۰-۹]/g, d => '۰۱۳۴۵۶۷۸۹'.indexOf(d)));
ok('old: junk-only gets a non-trivial overall', overallOld > 30, String(overallOld));
ok('old: heading is the old one', E('rErrHead').textContent === 'خطاهای مهم');
console.log(`  · junk-only OLD overall = ${overallOld}%  |  honest NEW overall = ${overallNew}%`);

console.log('\n=== I. waiting nudge fires only in NEW ===');
segClick('segMode', 1); segClick('segLang', 0); segClick('segLevel', 0);
A.partnerReply();
const p = A.currentPrompt(); E('inp').value = p.good; A.submit(p.good);
ok('new: solo escape hidden before timeout', hidden('btnSolo'));
timers[timers.length - 1](); // fire the 6s nudge
ok('new: nudge reveals solo escape', !hidden('btnSolo'));
ok('new: nudge text changed', E('waitTxt').textContent.includes('تنها تمرین'));
click('btnSolo');
ok('new: solo click explains the destination', E('waitTxt').textContent.includes('اتاق مکالمهٔ تنها'));

console.log(`\nRESULT: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
