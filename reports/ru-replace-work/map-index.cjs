const ls=require('/tmp/ru-audit/dump-ru.json');
const plan=require('/tmp/ru-audit/replace-plan.json');
const fold=w=>String(w).toLowerCase().replace(/\u0301/g,'').replace(/ё/g,'е').replace(/[^\p{L}\p{N}-]/gu,'').trim();
// For each affected lesson, find the sentence index of each dup word (first sentence whose vocab contains it)
const out={};
for(const p of plan){
  const l=ls.find(x=>x.n===p.n);
  out[p.n]={id:p.id,items:[]};
  for(const d of p.dup){
    const idx=l.sentences.findIndex(s=>s.vocab.some(v=>fold(v[0])===fold(d.w)));
    out[p.n].items.push({w:d.w,idx,text:l.sentences[idx].text});
  }
}
require('fs').writeFileSync('/tmp/ru-audit/index-map.json',JSON.stringify(out,null,1));
for(const[n,o]of Object.entries(out))console.log('L'+n,o.items.map(i=>i.idx+':'+i.text).join(' | '));
