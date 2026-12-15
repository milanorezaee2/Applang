const ls=require('/tmp/ru-audit/dump-ru.json');
const plan=require('/tmp/ru-audit/replace-plan.json');
const A=require('/tmp/ru-audit/final-assign.json');
const fold=w=>String(w).toLowerCase().replace(/\u0301/g,'').replace(/ё/g,'е').replace(/[^\p{L}\p{N}-]/gu,'').trim();
const WT=new Set(['ru-pre-02-i-you-this-that','ru-pre-03-family-home','ru-pre-04-food-study-daily','ru-pre-05-pronouns-family','ru-pre-06-people-objects','ru-pre-07-food-drinks','ru-pre-08-animals-colors','ru-pre-09-numbers','ru-pre-10-days-places','ru-pre-11-adjectives','ru-pre-12-verbs','ru-pre-15-combos-pronoun-demo','ru-pre-16-combos-adj-verb','ru-pre-19-questions-basic','ru-pre-20-questions-whose-yesno-count','ru-pre-21-daily-identity-family-age','ru-pre-22-daily-likes-needs-wants','ru-pre-23-daily-descriptions','ru-pre-29-numbers-teens','ru-pre-30-question-words-2','ru-pre-31-more-descriptions']);
// build replacement lookup: lessonId -> {oldFold -> newWord}
const rep={};
for(const p of plan){const nw=A[p.n];rep[p.id]={};p.dup.forEach((d,i)=>{rep[p.id][fold(d.w)]=nw[i][0];});}
// simulate word-track banks after replacement
const seen=new Map();let slots=0;const dups=[];
for(const l of ls){if(!WT.has(l.id))continue;
  for(const s of l.sentences)for(const[w]of s.vocab){
    const k=fold(w);const final=rep[l.id]&&rep[l.id][k]?rep[l.id][k]:w;const fk=fold(final);slots++;
    if(seen.has(fk))dups.push(`${final}: L${seen.get(fk)} & L${l.n}`);else seen.set(fk,l.n);
  }}
console.log('word-track slots:',slots,'unique after replacement:',seen.size);
console.log('remaining cross-lesson dups:',dups.length?dups.join(' | '):'NONE ✓');
