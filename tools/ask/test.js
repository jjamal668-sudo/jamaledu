// node tools/ask/test.js — أسئلة مستقلة عن صيغ البنك: [السؤال، كلمة لازم تكون في الجواب] أو [السؤال، null] إذا ليس في الكتاب
globalThis.window=globalThis; const p=__dirname+'/../../js/'; require(p+'ask-data.js'); require(p+'ask-core.js');
const A=AskCore.create(window.ASK);
const T=require('./'+(process.argv[2]||'cases')+'.json'); let ok=0,bad=[],maybe=[];
for(const [q,w] of T){const r=A.find(q,'');let a='';if(r.st==='ok')a=A.K[r.top[0].i].a;if(r.st==='bank')a=A.Q[r.q].q+' '+A.Q[r.q].a;
 const N=AskCore.norm; const good=w===null?(r.st!=='ok'&&r.st!=='bank'):((r.st==='ok'||r.st==='bank')&&w.split('|').some(x=>N(a).includes(N(x))));
 if(good)ok++; else if(w!==null&&r.st==='maybe'||r.st==='none'||r.st==='empty') maybe.push([q,r.st,(r.top[0]?r.top[0].s.toFixed(2)+' cq'+r.top[0].cq.toFixed(2)+' '+A.K[r.top[0].i].q[0]:'')]); else bad.push([q,r.st,r.top[0]&&r.top[0].s.toFixed(2)+' cq'+r.top[0].cq.toFixed(2),r.st==='bank'?A.Q[r.q].q:A.K[r.top[0].i].q[0]]);}
console.log('صحيح',ok,'/',T.length,' | غلط',bad.length,' | لم يجب',maybe.length); bad.forEach(x=>console.log('✗',x.join(' | '))); maybe.forEach(x=>console.log('؟',x.join(' | ')));
