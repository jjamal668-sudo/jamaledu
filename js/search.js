/* منصة جمال — البحث الزجاجي: زر في الشريط العلوي يفتح لوحة بحث فوق الصفحة المغبشة */
(function(){
  var me=document.currentScript, BASE=(me&&me.src)?me.src.replace(/js\/search\.js.*$/,''):'';
  var nav=document.querySelector('.nav-in'); if(!nav){ return; }
  var ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>';
  var btn=document.createElement('button'); btn.type='button'; btn.className='sbtn'; btn.setAttribute('aria-label','البحث في المنصة'); btn.title='بحث'; btn.innerHTML=ICON+'<span>ابحث</span><kbd>/</kbd>';
  var tb=document.getElementById('tbtn'); nav.insertBefore(btn,tb);

  var ov=document.createElement('div'); ov.className='srch'; ov.hidden=true; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','البحث');
  ov.innerHTML='<div class="srch-bg" data-x></div><div class="srch-pn"><div class="srch-in">'+ICON+'<input type="search" id="srchQ" placeholder="ابحث عن درس، مهارة، لعبة، أو أي معلومة…" autocomplete="off" enterkeyhint="search" aria-controls="srchR"><button type="button" class="srch-x" data-x aria-label="إغلاق">إلغاء</button></div><div class="srch-r" id="srchR" role="listbox"></div></div>';
  document.body.appendChild(ov);
  var q=ov.querySelector('#srchQ'), box=ov.querySelector('#srchR');

  var loaded=false, E=[], QUICK=[];
  function load(cb){
    if(loaded){ return cb(); }
    var need=['js/search-index.js']; if(!window.UNITS){ need.push('js/units.js'); } if(!window.GAMES){ need.push('js/extras.js'); }
    var n=need.length; need.forEach(function(s){ var x=document.createElement('script'); x.src=BASE+s; x.onload=x.onerror=function(){ if(--n===0){ build(); loaded=true; cb(); } }; document.head.appendChild(x); });
  }
  function norm(s){ return String(s||'').replace(/[ً-ٰٟـ]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[٠-٩]/g,function(d){ return String(d.charCodeAt(0)-0x0660); }).toLowerCase(); }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function build(){
    var L={};
    (window.UNITS||[]).forEach(function(u){ u.lessons.forEach(function(l){ L[l.url]={k:'درس',sub:u.name+' · '+l.tag,t:l.title}; E.push({u:l.url,k:'درس',c:'#E8436D',t:l.title,sub:u.name+' · '+l.tag,body:l.desc,boost:6}); }); });
    (window.SKILLS||[]).forEach(function(s){ E.push({u:s.u,k:'مهارة',c:'#0E9F8A',t:s.t,sub:'المهارات',body:s.d,boost:6}); });
    (window.GAMES||[]).forEach(function(g){ E.push({u:g.u,k:'لعبة',c:'#F97316',t:g.t,sub:'الألعاب',body:g.d,boost:6}); });
    [['الأول'],['الثاني']].forEach(function(m){ E.push({u:'quiz.html#print',k:'اختبار تجريبي',c:'#8B5CF6',t:'اختبار تجريبي – النموذج '+m[0],sub:'الاجتماعيات · الفصل الدراسي الأول',body:'اختبار تجريبي للطباعة PDF تحميل مشاركة نموذج امتحان',boost:6}); });
    (window.JM_INDEX||[]).forEach(function(d){ var l=L[d.u]||{}; E.push({u:d.u,k:d.k||'داخل درس',c:d.k?'#0E9F8A':'#7C5CF0',t:d.k?'':d.s,sub:d.k?d.s:(l.t||''),body:d.t,boost:0,sk:!!d.k}); });
    E.forEach(function(e){ e.nt=norm(e.t); e.nb=norm(e.body); e.ns=norm(e.sub); });
    QUICK=[{u:'lessons.html',t:'الدروس',k:'قسم',c:'#E8436D'},{u:'quiz.html',t:'اختبر نفسك',k:'قسم',c:'#3B82F6'},{u:'skills.html',t:'المهارات',k:'قسم',c:'#0E9F8A'},{u:'games.html',t:'الألعاب',k:'قسم',c:'#F97316'}];
  }
  function search(raw){
    var toks=norm(raw).replace(/\s+/g,' ').trim().split(' ').filter(Boolean); if(!toks.length){ return null; }
    var out=[]; E.forEach(function(e){ var sc=e.boost, ok=true; for(var i=0;i<toks.length;i++){ var t=toks[i], s=0; if(e.nt.indexOf(t)>-1){ s+=5; } if(e.ns.indexOf(t)>-1){ s+=2; } if(e.nb.indexOf(t)>-1){ s+=1; } if(!s){ ok=false; break; } sc+=s; } if(ok){ out.push({e:e,sc:sc,toks:toks}); } });
    out.sort(function(a,b){ return b.sc-a.sc; });
    var cnt={}, res=[]; out.forEach(function(o){ var k=o.e.u; cnt[k]=(cnt[k]||0)+1; if(cnt[k]<=2&&res.length<9){ res.push(o); } }); return res;
  }
  function nmap(s){ var n='', m=[]; for(var i=0;i<s.length;i++){ var c=norm(s[i]); for(var j=0;j<c.length;j++){ n+=c[j]; m.push(i); } } m.push(s.length); return {n:n,m:m}; }
  function snip(o){
    var t=o.e.body||'', M=nmap(t), nt=M.n, at=-1, tk='';
    for(var i=0;i<o.toks.length;i++){ var p=nt.indexOf(o.toks[i]); if(p>-1&&(at<0||p<at)){ at=p; tk=o.toks[i]; } }
    if(at<0){ return esc(t.slice(0,100))+(t.length>100?'…':''); }
    var s0=M.m[at], s1=M.m[at+tk.length], a=Math.max(0,s0-34), b=Math.min(t.length,s1+60);
    return (a>0?'…':'')+esc(t.slice(a,s0))+'<mark>'+esc(t.slice(s0,s1))+'</mark>'+esc(t.slice(s1,b))+(b<t.length?'…':'');
  }
  var act=-1;
  function item(e,html){ return '<a class="srch-i" role="option" href="'+BASE+e.u+'" style="--c:'+e.c+'"><span class="k">'+esc(e.k)+'</span><span class="t">'+esc(e.t)+(e.sub?'<small>'+esc(e.sub)+'</small>':'')+'</span>'+(html?'<span class="s">'+html+'</span>':'')+'</a>'; }
  function render(){
    var raw=q.value, res=search(raw); act=-1;
    var ASK='<a class="srch-i srch-ask" role="option" href="'+BASE+'ask.html'+(raw.trim()?'#q='+encodeURIComponent(raw.trim()):'')+'"><span class="k">مساعد</span><span class="t">'+(raw.trim()?'اسأل الكتاب: «'+esc(raw.trim())+'»':'اسأل الكتاب')+'<small>جواب من كتابك مع رقم الصفحة والدرس</small></span></a>';
    if(res===null){ box.innerHTML='<div class="srch-h">انتقل إلى</div>'+QUICK.map(function(e){ return item(e,''); }).join('')+ASK; return; }
    if(!res.length){ box.innerHTML='<div class="srch-e">ما وجدنا «'+esc(raw.trim())+'» في العناوين. اسأل الكتاب مباشرة:</div>'+ASK; return; }
    box.innerHTML=res.map(function(o){ var e=o.e; if(e.sk){ e=Object.assign({},e,{t:e.sub,sub:'المهارات'}); } return item(e,(o.e.k==='داخل درس'||o.e.sk)?snip(o):''); }).join('')+ASK;
  }
  function mark(){ var a=box.querySelectorAll('.srch-i'); [].forEach.call(a,function(x,i){ x.classList.toggle('on',i===act); }); if(a[act]){ a[act].scrollIntoView({block:'nearest'}); } }
  function open(){ ov.hidden=false; document.documentElement.classList.add('srch-open'); requestAnimationFrame(function(){ ov.classList.add('in'); }); q.value=''; load(render); setTimeout(function(){ q.focus(); },60); }
  function close(){ ov.classList.remove('in'); document.documentElement.classList.remove('srch-open'); setTimeout(function(){ ov.hidden=true; },260); btn.focus({preventScroll:true}); }
  btn.addEventListener('click',open);
  ov.addEventListener('click',function(e){ if(e.target.hasAttribute('data-x')){ close(); } });
  q.addEventListener('input',function(){ if(loaded){ render(); } });
  q.addEventListener('keydown',function(e){ var a=box.querySelectorAll('.srch-i');
    if(e.key==='ArrowDown'){ e.preventDefault(); act=Math.min(a.length-1,act+1); mark(); }
    else if(e.key==='ArrowUp'){ e.preventDefault(); act=Math.max(0,act-1); mark(); }
    else if(e.key==='Enter'){ var t=a[act>=0?act:0]; if(t){ e.preventDefault(); location.href=t.href; } } });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&!ov.hidden){ close(); return; }
    var tg=e.target, typing=tg&&(tg.tagName==='INPUT'||tg.tagName==='TEXTAREA'||tg.isContentEditable);
    if(!typing&&ov.hidden&&(e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'))){ e.preventDefault(); open(); }
  });
})();
