const ls=require('/tmp/ru-audit/dump-ru.json');
const norm=t=>String(t).toLowerCase().replace(/\u0301/g,'').replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const sent=new Set(), dlg=new Set();
for(const l of ls){for(const s of l.sentences)sent.add(norm(s.text));for(const d of l.dialogue)dlg.add(norm(d[0]));}
const newSent=['Спаси́бо! Не́ за что.','Спаси́бо, не на́до.','До свида́ния!','До встре́чи!'];
const newDlg=['Благодарю́!','Большо́е спаси́бо!','Спаси́бо, о́чень вку́сно!','Чай и́ли сок?','Ора́нжевый, ро́зовый.','Се́рый, кори́чневый.','Извини́те, повтори́те ещё раз, пожа́луйста.','Чай и молоко́.','Э́то ваш дом?'];
console.log('new SENT collisions:',newSent.filter(t=>sent.has(norm(t))).join(' | ')||'NONE');
console.log('new DLG collisions:',newDlg.filter(t=>dlg.has(norm(t))).join(' | ')||'NONE');
// also ensure new dlg not equal to any sentence and vice versa (cross)
console.log('new DLG hitting sentence set:',newDlg.filter(t=>sent.has(norm(t))).join(' | ')||'NONE');
