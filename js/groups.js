/* تحدّي المجموعات — سباق بين مجموعات الفصل: لوحة مواضيع ونقاط، وسائل مساعدة، وسؤال أخير بالرهان */
(function(){
'use strict';
var D=window.GQ, app=document.getElementById('app'), $=function(id){ return document.getElementById(id); };
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function esc(s){ return String(s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function ar(n){ return String(n).replace(/\d/g,function(d){ return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); }); }
function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)), t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function get(k,d){ try{ var v=JSON.parse(localStorage.getItem(k)); return v==null?d:v; }catch(e){ return d; } }
function put(k,v){ try{ if(v===null){ localStorage.removeItem(k); } else { localStorage.setItem(k,JSON.stringify(v)); } }catch(e){} }
var COL=[{c:'#D9481C',t:'#FFFFFF'},{c:'#FFC24A',t:'#06222B'},{c:'#8E2142',t:'#FFFFFF'},{c:'#1F4E8C',t:'#FFFFFF'}];
var DEF=['المجموعة الأولى','المجموعة الثانية','المجموعة الثالثة','المجموعة الرابعة'], LET=['أ','ب','ج','د'];
var UN=['','الأولى','الثانية','الثالثة','الرابعة','الخامسة'], UT=['','التاريخ','الكويت من الجذور إلى الدولة الحديثة','الجغرافيا','جغرافيا الكويت','النزاهة والجرائم المالية'];
var SHORT={u1l4:'التاريخ والهوية الوطنية',u2l1:'الجذور الحضارية للكويت',u2l2:'هجرة العتوب ونظام الحكم',u2l3:'حكام الكويت: الإنجازات',u2l4:'قادة الدولة الحديثة',u2l5:'الكويت المعاصرة',u3l1:'علم الجغرافيا',u3l2:'الموقع الجغرافي وأثره',u3l3:'مظاهر السطح والمناخ',u3l4:'الحدود السياسية',u3l5:'السكان في العالم',u4l1:'موقع دولة الكويت',u4l2:'سطح الأرض في الكويت',u4l3:'مناخ الكويت',u4l4:'حدود دولة الكويت',u4l5:'سكان الكويت',u5l1:'النزاهة',u5l2:'مواجهة الجريمة',u5l3:'جريمة السرقة',u5l4:'النصب والاحتيال',u5l5:'خيانة الأمانة'};
var LES={}; D.L.forEach(function(l){ l.s=SHORT[l.k]||l.t; l.n=0; LES[l.k]=l; }); D.Q.forEach(function(q){ if(LES[q.l]){ LES[q.l].n++; } });
/* عدد الأسئلة لكل مجموعة ← شكل اللوحة [أعمدة، صفوف] */
var SHAPE={2:{3:[3,2],4:[4,2],6:[4,3]},3:{3:[3,3],4:[4,3],6:[6,3]},4:{3:[4,3],4:[4,4],6:[6,4]}};
var old=get('jamalGroupsV1',null);
var cfg=Object.assign({n:3,names:(old&&old.names)||DEF.slice(),r:4,timer:0,final:1,scope:'all',units:[1],les:[]},get('jamalGroupsV2',{}));
while(cfg.names.length<4){ cfg.names.push(DEF[cfg.names.length]); }
var S=null, H=[], tick=null, last=null;

/* ---------- الصوت ---------- */
var SND={on:get('groupsSoundV1',1)!==0,ctx:null};
function tone(f,at,d,type,g,f2){ var c=SND.ctx,o=c.createOscillator(),a=c.createGain(),t=c.currentTime+at; o.type=type; o.frequency.setValueAtTime(f,t); if(f2){ o.frequency.exponentialRampToValueAtTime(f2,t+d); } a.gain.setValueAtTime(.0001,t); a.gain.exponentialRampToValueAtTime(g,t+.02); a.gain.exponentialRampToValueAtTime(.0001,t+d); o.connect(a); a.connect(c.destination); o.start(t); o.stop(t+d+.03); }
var SF={sel:[[520,0,.07,'triangle',.09]],good:[[523,0,.22,'triangle',.13],[659,.09,.22,'triangle',.13],[784,.18,.3,'triangle',.13]],bad:[[230,0,.28,'sawtooth',.06,120],[170,.12,.3,'sawtooth',.05,90]],turn:[[660,0,.12,'triangle',.1],[880,.1,.17,'triangle',.1]],tick:[[740,0,.05,'triangle',.07]],steal:[[420,0,.12,'square',.05,840],[840,.13,.16,'square',.05,420]],win:[[523,0,.3,'triangle',.14],[659,.12,.3,'triangle',.14],[784,.24,.3,'triangle',.14],[1047,.36,.5,'triangle',.14]]};
function snd(n){ if(!SND.on){ return; } try{ if(!SND.ctx){ var C=window.AudioContext||window.webkitAudioContext; if(!C){ return; } SND.ctx=new C(); } if(SND.ctx.state==='suspended'){ SND.ctx.resume(); } SF[n].forEach(function(a){ tone.apply(null,a); }); }catch(e){} }

/* ---------- الرسوم ---------- */
function boat(i){ return '<svg class="bt" viewBox="0 0 132 100" aria-hidden="true"><path d="M70 66V8" stroke="#3B1A0C" stroke-width="5" stroke-linecap="round"/><path d="M98 6 22 58Q60 66 96 58 108 34 98 6z" fill="'+COL[i].c+'" stroke="#FFF3DC" stroke-width="4" stroke-linejoin="round"/><path d="M104 2 14 62" stroke="#3B1A0C" stroke-width="4" stroke-linecap="round"/><path d="M4 56Q20 68 34 68H102Q118 66 128 54L122 74Q114 92 92 92H44Q20 90 4 56z" fill="#7A3A12"/><path d="M16 70Q26 76 38 76H100Q114 75 123 68L121 76Q116 82 102 82H42Q26 81 16 70z" fill="#FFF3DC"/></svg>'; }
function posOf(sc,i){ var ref=Math.max(S.goal,Math.max.apply(null,sc)); return S.mode==='end'?(i===S.win?100:Math.min(88,100*sc[i]/Math.max(1,Math.max.apply(null,sc))*.88)):Math.min(94,94*sc[i]/ref); }
function race(cls){ var from=last||S.scores, h='<section class="race '+(cls||'')+'" aria-label="السباق" style="--n:'+S.n+'">';
  for(var i=0;i<S.n;i++){ h+='<div class="ln'+(S.mode==='board'&&i===S.turn?' on':'')+'"><div class="nm" style="--g:'+COL[i].c+';--gt:'+COL[i].t+'"><b>'+esc(S.names[i])+'</b><strong>'+ar(S.scores[i])+'</strong></div><div class="tr"><div class="bw" data-i="'+i+'" style="--p:'+posOf(from,i)+'">'+boat(i)+(S.scores[i]>from[i]?'<em>+'+ar(S.scores[i]-from[i])+'</em>':'')+'</div></div></div>'; }
  return h+'<div class="fin" aria-hidden="true"></div></section>'; }
function sail(){ var a=app.querySelectorAll('.bw'); requestAnimationFrame(function(){ requestAnimationFrame(function(){ [].forEach.call(a,function(b){ b.style.setProperty('--p',posOf(S.scores,+b.dataset.i)); }); }); }); last=S.scores.slice(); }

/* ---------- الإعداد ---------- */
function chosen(){ return D.L.filter(function(l){ return cfg.scope==='all'||(cfg.scope==='unit'?cfg.units.indexOf(l.u)>=0:cfg.les.indexOf(l.k)>=0); }); }
function avail(){ return chosen().reduce(function(a,l){ return a+l.n; },0); }
function seg(key,list){ return '<div class="seg" role="group">'+list.map(function(x){ return '<button type="button" data-k="'+key+'" data-v="'+x[0]+'" aria-pressed="'+(String(cfg[key])===String(x[0]))+'">'+x[1]+(x[2]?'<small>'+x[2]+'</small>':'')+'</button>'; }).join('')+'</div>'; }
function setup(){
  S=null; stop(); tools(); document.body.className='g-set'; var sv=get('jamalGroupsSave',null), need=cfg.n*cfg.r+(cfg.final?1:0), have=avail(), ok=have>=need;
  var mins=Math.round(cfg.n*cfg.r*1.4+(cfg.final?3:0)), h='';
  if(sv&&sv.v===2){ h+='<div class="res"><p>عندكم لعبة ما اكتملت: <b>'+sv.names.slice(0,sv.n).map(esc).join('، ')+'</b></p><button type="button" class="bg" id="rs">كمّل اللعبة</button><button type="button" class="ln2" id="rsx">ابدأ من جديد</button></div>'; }
  h+='<div class="st"><section class="cd"><h2>المجموعات</h2>'+seg('n',[[2,'مجموعتان'],[3,'٣ مجموعات'],[4,'٤ مجموعات']])+'<div class="nms">';
  for(var i=0;i<cfg.n;i++){ h+='<label style="--g:'+COL[i].c+'"><span class="nb">'+boat(i)+'</span><input data-i="'+i+'" maxlength="22" value="'+(cfg.names[i]===DEF[i]?'':esc(cfg.names[i]))+'" placeholder="'+DEF[i]+'" aria-label="اسم '+DEF[i]+'"></label>'; }
  h+='</div><h2>كم سؤال لكل مجموعة؟</h2>'+seg('r',[[3,'٣ أسئلة'],[4,'٤ أسئلة'],[6,'٦ أسئلة']])+'<h2>وقت الإجابة</h2>'+seg('timer',[[0,'بدون وقت'],[20,'٢٠ ثانية'],[30,'٣٠ ثانية'],[45,'٤٥ ثانية']])+'<h2>السؤال الأخير</h2>'+seg('final',[[1,'مع رهان بالنقاط'],[0,'بدون']])+'</section>';
  h+='<section class="cd"><h2>الأسئلة من</h2>'+seg('scope',[['all','الفصل كامل'],['unit','وحدات'],['les','دروس']]);
  if(cfg.scope==='all'){ h+='<p class="sm">كل دروس الفصل الدراسي الأول: ٢٥ درسًا. اللعبة تختار مواضيع مختلفة من كل الوحدات كل مرة.</p>'; }
  else if(cfg.scope==='unit'){ h+='<div class="us">'+[1,2,3,4,5].map(function(u){ return '<button type="button" data-u="'+u+'" aria-pressed="'+(cfg.units.indexOf(u)>=0)+'" style="--c:var(--u'+u+');--t:var(--u'+u+'t)"><small>الوحدة '+UN[u]+'</small>'+UT[u]+'</button>'; }).join('')+'</div>'; }
  else { h+='<div class="ls">'+[1,2,3,4,5].map(function(u){ return '<div><h3>الوحدة '+UN[u]+'</h3>'+D.L.filter(function(l){ return l.u===u; }).map(function(l){ return '<button type="button" data-l="'+l.k+'" aria-pressed="'+(cfg.les.indexOf(l.k)>=0)+'">'+esc(l.s)+'</button>'; }).join('')+'</div>'; }).join('')+'</div>'; }
  h+='</section></div><div class="go"><p>'+(ok?'<b>'+ar(cfg.n*cfg.r)+' سؤالًا</b>'+(cfg.final?' + السؤال الأخير':'')+' · تقريبًا '+ar(mins)+' دقيقة':(have?'الأسئلة المختارة ما تكفي. اختر دروسًا أكثر أو قلّل عدد الأسئلة.':'اختر درسًا واحدًا على الأقل.'))+'</p><button type="button" class="bg" id="go"'+(ok?'':' disabled')+'>ابدأ السباق</button></div>';
  app.innerHTML=h;
}
function save(){ put('jamalGroupsV2',cfg); }
function tools(){ $('bUndo').hidden=!S||!H.length||S.mode==='end'; $('bQuit').hidden=!S||S.mode==='end'; $('bHelp').hidden=!!S; $('bSnd').textContent=SND.on?'الصوت: مفتوح':'الصوت: مغلق'; $('bSnd').setAttribute('aria-pressed',SND.on); }

/* ---------- بناء اللوحة ---------- */
function prep(q){ var ix=shuffle(q.opts.map(function(_,i){ return i; })); return {id:q.id,l:q.l,q:q.q,h:q.hints||null,w:q.w||0,o:ix.map(function(i){ return q.opts[i]; }),a:ix.indexOf(q.a)}; }
function start(){
  var sh=SHAPE[cfg.n][cfg.r], C=sh[0], R=sh[1], names=[], seen={}, i;
  for(i=0;i<cfg.n;i++){ var nm=(cfg.names[i]||'').trim()||DEF[i], k=nm, c=1; while(seen[k]){ k=nm+' '+ar(++c); } seen[k]=1; names.push(k); }
  /* الأسئلة التي ظهرت في آخر الألعاب تتأخر، فتجي أسئلة جديدة كل مرة */
  var rec=get('jamalGroupsUsed',[]), pool={}, ls=chosen();
  ls.forEach(function(l){ pool[l.k]=shuffle(D.Q.filter(function(q){ return q.l===l.k; })).sort(function(a,b){ return (rec.indexOf(a.id)>=0)-(rec.indexOf(b.id)>=0); }); });
  var byU={}, ord=[]; shuffle(ls).forEach(function(l){ (byU[l.u]=byU[l.u]||[]).push(l); }); var us=shuffle(Object.keys(byU)); while(ord.length<ls.length){ us.forEach(function(u){ if(byU[u].length){ ord.push(byU[u].pop()); } }); }
  var cols=[], cnt={}, p=0, miss=0; while(cols.length<C&&miss<ord.length){ var l=ord[p++%ord.length]; if(pool[l.k].length>=R){ cnt[l.k]=(cnt[l.k]||0)+1; cols.push({t:l.s,u:l.u,q:pool[l.k].splice(0,R)}); miss=0; } else { miss++; } }
  while(cols.length<C){ var rest=[]; ls.forEach(function(x){ rest=rest.concat(pool[x.k]); }); rest=shuffle(rest).slice(0,R); rest.forEach(function(q){ pool[q.l]=pool[q.l].filter(function(z){ return z!==q; }); }); cols.push({t:'أسئلة منوّعة',u:0,q:rest}); }
  var used=[], tot=0; cols.forEach(function(c){ c.cells=c.q.sort(function(a,b){ return a.d-b.d; }).map(function(q,r){ used.push(q.id); tot+=(r+1)*100; return {p:(r+1)*100,q:prep(q),by:-1,done:0}; }); delete c.q; });
  put('jamalGroupsUsed',used.concat(rec).slice(0,260));
  S={v:2,n:cfg.n,names:names,cols:cols,R:R,turn:0,scores:names.map(function(){ return 0; }),life:names.map(function(){ return {half:1,dbl:1,steal:1}; }),mode:'board',cur:null,used:used,miss:[],goal:Math.round(tot/cfg.n*1.25),timer:cfg.timer,final:cfg.final,ls:ls.map(function(l){ return l.k; }),left:0,win:-1};
  H=[]; last=null; snd('turn'); draw();
}
function snap(){ H.push(JSON.stringify(S)); if(H.length>40){ H.shift(); } }
function persist(){ put('jamalGroupsSave',S&&S.mode!=='end'?S:null); }

/* ---------- المؤقت ---------- */
function stop(){ if(tick){ clearInterval(tick); tick=null; } }
function time(sec,done){ stop(); if(!sec){ return; } S.left=sec; paintT(sec); tick=setInterval(function(){ if(!S){ return stop(); } if(!$('dlg').hidden){ return; } S.left--; paintT(sec); if(S.left<=5&&S.left>0){ snd('tick'); } if(S.left<=0){ stop(); done(); } },1000); }
function paintT(sec){ var t=$('tm'); if(!t){ return; } t.classList.toggle('low',S.left<=5); t.querySelector('b').textContent=ar(Math.max(0,S.left)); t.querySelector('i').style.width=Math.max(0,100*S.left/sec)+'%'; }

/* ---------- الشاشات ---------- */
function draw(){ stop(); if(!S){ return setup(); } document.body.className='g-'+S.mode; ({board:board,ask:ask,bet:bet,fin:fin,tie:fin,end:end})[S.mode](); tools(); persist(); window.scrollTo(0,0); }
function who(i,t){ return '<div class="who" style="--g:'+COL[i].c+';--gt:'+COL[i].t+'">'+t+'</div>'; }
function board(){
  var t=S.turn, h=race()+who(t,'<b>'+esc(S.names[t])+'</b><span>اختاروا الموضوع والنقاط</span>');
  h+='<section class="bd" style="--c:'+S.cols.length+';--r:'+S.R+'">'+S.cols.map(function(c,i){ return '<div class="cl"><h2'+(c.u?' style="--c:var(--u'+c.u+');--t:var(--u'+c.u+'t)"':'')+'>'+esc(c.t)+'</h2>'+c.cells.map(function(x,r){ return x.done?'<span class="ce x"'+(x.by>=0?' style="--g:'+COL[x.by].c+';--gt:'+COL[x.by].t+'"':'')+'>'+(x.by>=0?esc(S.names[x.by]):'ما انحل')+'</span>':'<button type="button" class="ce" data-c="'+i+'" data-r="'+r+'" aria-label="'+esc(c.t)+' بـ '+ar(x.p)+' نقطة">'+ar(x.p)+'</button>'; }).join('')+'</div>'; }).join('')+'</section>';
  app.innerHTML=h; sail();
}
function qBody(q,o){ return '<div class="q"><p class="qt'+(q.q.length>70?' lg':'')+'">'+esc(q.w?'من أنا؟':q.q)+'</p>'+(q.h?'<ul class="hn">'+q.h.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('')+'</ul>':'')+'</div><div class="os'+(Math.max.apply(null,q.o.map(function(x){ return x.length; }))>34?' lo':'')+'">'+q.o.map(o).join('')+'</div>'; }
function ask(){
  var c=S.cur, q=c.q, w=c.who, A=c.ph==='ask', L=S.life[w], fresh=A&&!c.tried.length, h='<div class="ak">';
  h+=who(w,'<b>'+esc(S.names[w])+'</b><span>'+esc(c.t)+' · '+ar(val())+' نقطة'+(c.dbl&&w===c.own?' (مضاعفة)':'')+'</span>'+(S.timer&&A?'<div class="tm" id="tm"><b></b><u><i></i></u></div>':''));
  if(c.note){ h+='<p class="nt">'+esc(c.note)+'</p>'; }
  h+=qBody(q,function(x,i){ var out=c.el.indexOf(i)>=0, right=!A&&i===q.a; return '<button type="button" class="op'+(right?' ok':'')+(out?' out':'')+(c.bad.indexOf(i)>=0?' no':'')+'" data-o="'+i+'"'+(A&&!out?'':' disabled')+'><i>'+LET[i]+'</i><span>'+esc(x)+'</span></button>'; });
  if(A){ h+='<div class="lf">'+(fresh?'<div class="me"><button type="button" data-life="half"'+(L.half&&q.o.length>3&&!c.half?'':' disabled')+'>حذف خيارين</button><button type="button" data-life="dbl"'+(L.dbl&&!c.dbl?'':' disabled')+'>مضاعفة النقاط</button><button type="button" data-life="swap">تغيير السؤال</button></div>':'')+
      (fresh&&c.from<0?'<div class="sl"><span>سرقة السؤال:</span>'+S.names.map(function(n,i){ return i===w?'':'<button type="button" data-steal="'+i+'" style="--g:'+COL[i].c+';--gt:'+COL[i].t+'"'+(S.life[i].steal?'':' disabled')+'>'+esc(n)+'</button>'; }).join('')+'</div>':'')+'</div>'; }
  else { h+='<div class="fb '+(c.ph==='right'?'g':'r')+'"><p>'+(c.ph==='right'?'<b>إجابة صحيحة!</b> +'+ar(c.gain)+' لـ '+esc(S.names[w]):'<b>ما أحد جاوبها.</b> الإجابة الصحيحة: '+esc(q.o[q.a]))+'</p><button type="button" class="bg" id="nx">التالي</button></div>'; }
  app.innerHTML=h+'</div>'; if(A&&S.timer){ time(S.timer,function(){ snap(); wrong(-1); }); }
}
function val(){ var c=S.cur; return c.who===c.own||c.who===c.from?c.p*(c.dbl&&c.who===c.own?2:1):c.p/2; }
function pick(c,r){ snap(); var x=S.cols[c].cells[r]; S.mode='ask'; S.cur={c:c,r:r,t:S.cols[c].t,q:x.q,p:x.p,own:S.turn,who:S.turn,from:-1,tried:[],el:[],bad:[],half:0,dbl:0,ph:'ask',note:'',gain:0}; snd('sel'); draw(); }
function answer(i){ snap(); stop(); var c=S.cur; if(i===c.q.a){ c.gain=val(); S.scores[c.who]+=c.gain; c.ph='right'; close(c.who); snd('good'); draw(); if(!calm){ burst(); } } else { wrong(i); } }
function close(by){ var x=S.cols[S.cur.c].cells[S.cur.r]; x.done=1; x.by=by; }
function wrong(i){ var c=S.cur; if(i>=0){ c.el.push(i); c.bad.push(i); } c.tried.push(c.who); snd('bad'); var left=c.q.o.length-c.el.length, nx=-1;
  if(left>=3||(i<0&&left>=2)){ if(c.from>=0&&c.tried.indexOf(c.from)<0){ nx=c.from; } else { for(var k=1;k<S.n;k++){ var g=(c.who+k)%S.n; if(c.tried.indexOf(g)<0){ nx=g; break; } } } }
  if(nx<0){ c.ph='rev'; close(-1); S.miss.push({q:c.q.w?c.q.h.join(' · '):c.q.q,a:c.q.o[c.q.a]}); return draw(); }
  var f=S.names[c.who]; c.who=nx; c.note=(i<0?'انتهى وقت ':'إجابة خاطئة من ')+f+'. الدور على '+S.names[nx]+' بـ '+ar(val())+' نقطة.'; draw(); }
function life(k){ var c=S.cur, L=S.life[c.who]; snap(); snd('sel'); if(k==='half'){ L.half=0; c.half=1; c.el=shuffle(c.q.o.map(function(_,i){ return i; }).filter(function(i){ return i!==c.q.a; })).slice(0,2); } else if(k==='dbl'){ L.dbl=0; c.dbl=1; c.own=c.who; } else { swap(); } draw(); }
function fromPool(hard){ var p=D.Q.filter(function(q){ return S.used.indexOf(q.id)<0&&S.ls.indexOf(q.l)>=0; }); if(!p.length){ p=D.Q.filter(function(q){ return S.used.indexOf(q.id)<0; }); } if(hard){ p=p.filter(function(q){ return q.opts.length>3&&!q.w; }).sort(function(a,b){ return b.d-a.d; }).slice(0,30); } return shuffle(p); }
function swap(){ var c=S.cur, p=fromPool(), s=p.filter(function(q){ return q.l===c.q.l; })[0]||p[0]; if(!s){ return; } S.used.push(s.id); c.q=prep(s); S.cols[c.c].cells[c.r].q=c.q; if(c.half){ c.el=shuffle([0,1,2,3].filter(function(i){ return i<c.q.o.length&&i!==c.q.a; })).slice(0,2); } }
function steal(i){ var c=S.cur; snap(); S.life[i].steal=0; c.from=c.who; c.who=i; c.own=c.dbl?c.own:i; if(c.dbl){ S.life[c.from].dbl=1; c.dbl=0; c.own=i; } c.note=S.names[i]+' سرقت السؤال من '+S.names[c.from]+'. إذا أخطأت يرجع لها.'; snd('steal'); draw(); }
function next(){ snap(); S.cur=null; S.turn=(S.turn+1)%S.n; var open=S.cols.some(function(c){ return c.cells.some(function(x){ return !x.done; }); }); if(open){ S.mode='board'; snd('turn'); return draw(); } if(S.final){ return toBet(); } finish(); }

/* ---------- السؤال الأخير بالرهان ---------- */
function toBet(){ var q=fromPool(1)[0]; if(!q){ return finish(); } S.used.push(q.id); S.fq=prep(q); S.ft=LES[q.l]?LES[q.l].s:''; S.bet=S.names.map(function(){ return -1; }); S.pick=S.names.map(function(){ return -1; }); S.in=S.names.map(function(_,i){ return i; }); S.shown=0; S.mode='bet'; snd('turn'); draw(); }
function opts(sc){ if(sc<200){ return [['بدون رهان',0],['١٠٠ نقطة',100]]; } var r=function(x){ return Math.max(50,Math.round(x/50)*50); }; return [['بدون رهان',0],['ربع النقاط',r(sc/4)],['نصف النقاط',r(sc/2)],['كل النقاط',sc]]; }
function bet(){ var all=S.bet.every(function(b){ return b>=0; }), h=race('sm')+'<section class="fn"><h2>السؤال الأخير</h2><p>موضوع السؤال: <b>'+esc(S.ft)+'</b>. كل مجموعة تراهن بنقاطها: الإجابة الصحيحة تزيدها، والخاطئة تنقصها.</p><div class="bs">';
  S.names.forEach(function(n,i){ h+='<div class="br" style="--g:'+COL[i].c+';--gt:'+COL[i].t+'"><div class="bn"><b>'+esc(n)+'</b><span>معها '+ar(S.scores[i])+'</span></div><div class="bo">'+opts(S.scores[i]).map(function(o){ return '<button type="button" data-g="'+i+'" data-b="'+o[1]+'" aria-pressed="'+(S.bet[i]===o[1])+'">'+o[0]+(o[1]&&S.scores[i]>=200?'<small>'+ar(o[1])+'</small>':'')+'</button>'; }).join('')+'</div></div>'; });
  app.innerHTML=h+'</div><div class="go"><p>'+(all?'كل المجموعات اختارت.':'اختاروا رهان كل مجموعة.')+'</p><button type="button" class="bg" id="bgo"'+(all?'':' disabled')+'>اعرض السؤال</button></div></section>'; sail(); }
function fin(){ var q=S.fq, tie=S.mode==='tie', all=S.in.every(function(i){ return S.pick[i]>=0; }), h='<div class="ak fnq"><div class="who f"><b>'+(tie?'سؤال فاصل':'السؤال الأخير')+'</b><span>'+(tie?'تعادل على المركز الأول: '+S.in.map(function(i){ return esc(S.names[i]); }).join(' و '):'كل مجموعة تكتب جوابها على ورقة، وبعدها تسجّلونه هنا')+'</span>'+(S.timer&&!S.shown?'<div class="tm" id="tm"><b></b><u><i></i></u></div>':'')+'</div>';
  h+=qBody(q,function(x,i){ return '<div class="op'+(S.shown&&i===q.a?' ok':'')+'"><i>'+LET[i]+'</i><span>'+esc(x)+'</span></div>'; })+'<div class="ps">';
  S.in.forEach(function(i){ var r=S.shown?(S.pick[i]===q.a?' y':' z'):''; h+='<div class="pr'+r+'" style="--g:'+COL[i].c+';--gt:'+COL[i].t+'"><b>'+esc(S.names[i])+'</b><div>'+LET.slice(0,q.o.length).map(function(l,k){ return '<button type="button" data-pg="'+i+'" data-pk="'+k+'" aria-label="'+esc(S.names[i])+' اختارت '+l+'" aria-pressed="'+(S.pick[i]===k)+'"'+(S.shown?' disabled':'')+'>'+l+'</button>'; }).join('')+'</div>'+(S.shown&&!tie?'<em>'+(S.bet[i]?(S.pick[i]===q.a?'+':'−')+ar(S.bet[i]):'بدون رهان')+'</em>':'')+'</div>'; });
  h+='</div><div class="go"><p>'+(S.shown?'الإجابة الصحيحة: <b>'+esc(q.o[q.a])+'</b>':(all?'':'سجّلوا جواب كل مجموعة.'))+'</p><button type="button" class="bg" id="'+(S.shown?'fnx':'frv')+'"'+(all?'':' disabled')+'>'+(S.shown?'النتيجة':'اكشف الإجابة')+'</button></div></div>';
  app.innerHTML=h; if(S.timer&&!S.shown&&!S.tdone){ time(60,function(){ S.tdone=1; snd('bad'); var t=$('tm'); if(t){ t.outerHTML='<div class="tm low"><b>انتهى الوقت</b></div>'; } }); } }
function reveal(){ snap(); stop(); S.shown=1; var q=S.fq, any=0; S.in.forEach(function(i){ var ok=S.pick[i]===q.a; any+=ok; if(S.mode==='fin'){ S.scores[i]=Math.max(0,S.scores[i]+(ok?1:-1)*S.bet[i]); } }); if(!any){ S.miss.push({q:q.q,a:q.o[q.a]}); } snd(any?'good':'bad'); draw(); }
function finish(){ var mx=Math.max.apply(null,S.scores), t=[]; S.scores.forEach(function(s,i){ if(s===mx){ t.push(i); } });
  if(t.length===1){ S.win=t[0]; S.mode='end'; return draw(); }
  var q=fromPool(1)[0]; if(!q){ S.win=t[0]; S.mode='end'; return draw(); } S.used.push(q.id); S.fq=prep(q); S.in=t; S.pick=S.names.map(function(){ return -1; }); S.shown=0; S.tdone=0; S.mode='tie'; snd('turn'); draw(); }
function afterFin(){ snap(); if(S.mode==='fin'){ S.mode='x'; return finish(); } var w=S.in.filter(function(i){ return S.pick[i]===S.fq.a; }); if(w.length===1){ S.win=w[0]; S.mode='end'; return draw(); } if(w.length){ S.in=w; } var q=fromPool(1)[0]; if(!q){ S.win=S.in[0]; S.mode='end'; return draw(); } S.used.push(q.id); S.fq=prep(q); S.pick=S.names.map(function(){ return -1; }); S.shown=0; S.tdone=0; draw(); }

/* ---------- النهاية ---------- */
function end(){ var o=S.scores.map(function(s,i){ return i; }).filter(function(i){ return i!==S.win; }).sort(function(a,b){ return S.scores[b]-S.scores[a]; }), s2=S.scores[o[0]], sec=o.filter(function(i){ return S.scores[i]===s2; });
  var h='<section class="en"><div class="w1" style="--g:'+COL[S.win].c+';--gt:'+COL[S.win].t+'"><div>'+boat(S.win)+'</div><p>المركز الأول</p><h2>'+esc(S.names[S.win])+'</h2><strong>'+ar(S.scores[S.win])+' نقطة</strong></div><div class="w2"><p>المركز الثاني</p><h3>'+sec.map(function(i){ return esc(S.names[i]); }).join('، ')+'</h3><strong>'+ar(s2)+' نقطة</strong></div></section>'+race();
  if(S.miss.length){ h+='<details class="ms"><summary>أسئلة ما انحلت: '+ar(S.miss.length)+' — راجعوها مع بعض</summary><ol>'+S.miss.map(function(m){ return '<li>'+esc(m.q)+'<b>'+esc(m.a)+'</b></li>'; }).join('')+'</ol></details>'; }
  app.innerHTML=h+'<div class="go"><p>شكرًا لكل المجموعات</p><button type="button" class="ln2" id="set">تغيير الإعدادات</button><button type="button" class="bg" id="again">لعبة جديدة</button></div>'; sail(); snd('win'); H=[]; if(!calm){ burst(90); } }
function burst(n){ n=n||26; var b=document.createElement('div'), c=['#FFC24A','#D9481C','#0F7780','#FFF3DC','#1F4E8C'], h=''; b.className='bst'; for(var i=0;i<n;i++){ h+='<i style="left:'+Math.random()*100+'%;background:'+c[i%5]+';--d:'+(Math.random()*.5).toFixed(2)+'s;--x:'+Math.round(Math.random()*160-80)+'px;--r:'+Math.round(Math.random()*720)+'deg"></i>'; } b.innerHTML=h; document.body.appendChild(b); setTimeout(function(){ b.remove(); },2600); }

/* ---------- النوافذ ---------- */
function dlg(h){ $('dlgB').innerHTML=h; $('dlg').hidden=false; var b=$('dlgB').querySelector('button'); if(b){ b.focus(); } }
function shut(){ $('dlg').hidden=true; }
var HELP='<h2>كيف نلعب؟</h2><ol><li>المجموعة صاحبة الدور تختار <b>موضوعًا ونقاطًا</b> من اللوحة. كل ما زادت النقاط صار السؤال أصعب.</li><li>الإجابة الصحيحة تقدّم قارب المجموعة في السباق.</li><li>إذا أخطأت، ينتقل السؤال للمجموعة التالية <b>بنصف النقاط</b>.</li><li>كل مجموعة عندها ثلاث وسائل، وكل وسيلة مرة واحدة: <b>حذف خيارين</b>، و<b>مضاعفة النقاط</b>، و<b>سرقة سؤال</b> من مجموعة ثانية قبل ما تجاوب.</li><li>في <b>السؤال الأخير</b> كل مجموعة تراهن بنقاطها، فالمتأخر يقدر يفوز.</li></ol><div class="dg"><button type="button" class="bg" data-x>فهمت</button></div>';

/* ---------- الأحداث ---------- */
document.addEventListener('click',function(e){
  var b=e.target.closest('button'); if(e.target.id==='dlg'){ return shut(); } if(!b){ return; } var d=b.dataset;
  if('x' in d){ return shut(); }
  if(b.id==='bHelp'){ return dlg(HELP); }
  if(b.id==='bSnd'){ SND.on=!SND.on; put('groupsSoundV1',SND.on?1:0); tools(); return snd('sel'); }
  if(b.id==='bFull'){ var el=document.documentElement; if(document.fullscreenElement){ document.exitFullscreen(); } else if(el.requestFullscreen){ el.requestFullscreen().catch(function(){}); } return; }
  if(b.id==='bUndo'){ if(H.length){ S=JSON.parse(H.pop()); last=S.scores.slice(); draw(); } return; }
  if(b.id==='bQuit'){ return dlg('<h2>إنهاء اللعبة؟</h2><p>تنمسح نقاط هذه اللعبة وترجعون للإعدادات.</p><div class="dg"><button type="button" class="ln2" data-x>لا، نكمّل</button><button type="button" class="bg" id="qy">نعم، إنهاء</button></div>'); }
  if(b.id==='qy'){ shut(); put('jamalGroupsSave',null); H=[]; return setup(); }
  if(b.id==='go'||b.id==='again'){ return start(); } if(b.id==='set'){ return setup(); }
  if(b.id==='rs'){ S=get('jamalGroupsSave',null); H=[]; last=S.scores.slice(); return draw(); } if(b.id==='rsx'){ put('jamalGroupsSave',null); return setup(); }
  if(!S){
    if(d.k){ cfg[d.k]=/^\d+$/.test(d.v)?+d.v:d.v; save(); snd('sel'); return setup(); }
    if(d.u){ var u=+d.u, i=cfg.units.indexOf(u); if(i<0){ cfg.units.push(u); } else { cfg.units.splice(i,1); } save(); snd('sel'); return setup(); }
    if(d.l){ var j=cfg.les.indexOf(d.l); if(j<0){ cfg.les.push(d.l); } else { cfg.les.splice(j,1); } save(); snd('sel'); return setup(); }
    return; }
  if(d.c&&d.r&&S.mode==='board'){ return pick(+d.c,+d.r); }
  if(d.o&&S.mode==='ask'&&S.cur.ph==='ask'){ return answer(+d.o); }
  if(d.life){ return life(d.life); } if(d.steal){ return steal(+d.steal); } if(b.id==='nx'){ return next(); }
  if(d.b&&S.mode==='bet'){ S.bet[+d.g]=+d.b; snd('sel'); return bet(),persist(); }
  if(b.id==='bgo'){ snap(); S.mode='fin'; S.shown=0; S.tdone=0; snd('turn'); return draw(); }
  if(d.pg){ S.pick[+d.pg]=+d.pk; snd('sel'); [].forEach.call(app.querySelectorAll('[data-pg="'+d.pg+'"]'),function(x){ x.setAttribute('aria-pressed',x===b); }); var ok=S.in.every(function(i){ return S.pick[i]>=0; }); $('frv').disabled=!ok; if(ok){ app.querySelector('.go p').textContent=''; } return persist(); }
  if(b.id==='frv'){ return reveal(); } if(b.id==='fnx'){ return afterFin(); }
});
document.addEventListener('input',function(e){ if(e.target.dataset&&e.target.dataset.i!=null&&!S){ cfg.names[+e.target.dataset.i]=e.target.value; save(); } });
document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ return shut(); } if(!S||!$('dlg').hidden){ return; } if(S.mode==='ask'&&S.cur.ph==='ask'&&/^[1-4]$/.test(e.key)){ var b=app.querySelector('.op[data-o="'+(e.key-1)+'"]'); if(b&&!b.disabled){ b.click(); } } });
if(document.documentElement.requestFullscreen){ $('bFull').hidden=false; }
window.GG={s:function(){ return S; },cfg:cfg};
setup();
})();
