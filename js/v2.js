/* منصة جمال — زر الوضع الليلي/العادي (يحفظ الاختيار نفسه المستخدم في كل المنصة) */
(function(){
  var R=document.documentElement;
  function meta(){ var m=document.querySelector('meta[name="theme-color"]'); if(m){ m.setAttribute('content', R.getAttribute('data-theme')==='light' ? '#FFFFFF' : '#07080C'); } }
  function sync(){ var b=document.getElementById('tbtn'); if(b){ var l=R.getAttribute('data-theme')==='light'; b.setAttribute('aria-label', l?'تفعيل الوضع الليلي':'تفعيل الوضع العادي'); b.setAttribute('title', l?'الوضع الليلي':'الوضع العادي'); } meta(); }
  document.addEventListener('click',function(e){
    var b=e.target.closest && e.target.closest('#tbtn'); if(!b){ return; }
    var t=R.getAttribute('data-theme')==='light'?'dark':'light';
    R.classList.add('theming'); R.setAttribute('data-theme',t);
    try{ localStorage.setItem('jamalTheme',t); }catch(er){}
    sync(); setTimeout(function(){ R.classList.remove('theming'); },450);
    try{ window.dispatchEvent(new CustomEvent('jm-theme',{detail:t})); }catch(er){}
  });
  function toast(m){ var t=document.createElement('div'); t.className='toast'; t.setAttribute('role','status'); t.textContent=m; document.body.appendChild(t); requestAnimationFrame(function(){ t.classList.add('in'); }); setTimeout(function(){ t.classList.remove('in'); setTimeout(function(){ t.remove(); },300); },2200); }
  document.addEventListener('click',function(e){
    var s=e.target.closest && e.target.closest('#shr'); if(!s){ return; }
    var url='https://jamaledu.netlify.app/', d={ title:'منصة جمال التعليمية', text:'عروض تفاعلية واختبارات ومهارات وألعاب في مكان واحد', url:url };
    if(navigator.share){ navigator.share(d).catch(function(){}); return; }
    if(navigator.clipboard){ navigator.clipboard.writeText(url).then(function(){ toast('تم نسخ رابط المنصة'); },function(){ toast(url); }); } else { toast(url); }
  });
  /* الشريط العلوي في الجوال: خلفية عند التمرير، ويختفي عند النزول ويظهر عند الصعود */
  (function(){ var y=window.scrollY, tk=false, mq=window.matchMedia('(max-width:820px)');
    function nav(){ return document.getElementById('nav'); }
    function upd(){ tk=false; var n=nav(); if(!n){ return; } var s=window.scrollY, d=s-y; n.classList.toggle('scrolled',s>8);
      if(mq.matches){ if(s>120&&d>6){ n.classList.add('hide'); } else if(d<-6||s<120){ n.classList.remove('hide'); } } else { n.classList.remove('hide'); }
      if(Math.abs(d)>6){ y=s; } }
    window.addEventListener('scroll',function(){ if(!tk){ tk=true; requestAnimationFrame(upd); } },{passive:true}); upd(); })();
  if(document.readyState!=='loading'){ sync(); } else { document.addEventListener('DOMContentLoaded',sync); }
})();
if('serviceWorker' in navigator && location.protocol!=='file:'){ window.addEventListener('load',function(){ navigator.serviceWorker.register('/sw.js').catch(function(){}); }); }
/* تحميل مسبق: تبدأ الصفحة الجاية بالتحميل لحظة لمس الرابط أو المرور عليه */
(function jmPrefetch(){
  var done={}, conn=navigator.connection;
  if(conn && (conn.saveData || /2g/.test(conn.effectiveType||''))){ return; }
  function go(a){ if(!a||!a.href){ return; } var u; try{ u=new URL(a.href,location.href); }catch(e){ return; }
    if(u.origin!==location.origin || u.pathname===location.pathname || done[u.pathname] || /\.(pdf|zip|png|jpe?g|webp)$/i.test(u.pathname) || a.hasAttribute('download')){ return; }
    done[u.pathname]=1;
    if(navigator.serviceWorker && navigator.serviceWorker.controller){ fetch(u.pathname,{ headers:{ 'X-JM-Prefetch':'1' }, credentials:'same-origin' }).catch(function(){}); }
    else { var l=document.createElement('link'); l.rel='prefetch'; l.href=u.pathname; document.head.appendChild(l); } }
  var tm; document.addEventListener('mouseover',function(e){ var a=e.target.closest&&e.target.closest('a[href]'); if(!a){ return; } clearTimeout(tm); tm=setTimeout(function(){ go(a); },70); },{passive:true});
  document.addEventListener('touchstart',function(e){ go(e.target.closest&&e.target.closest('a[href]')); },{passive:true});
  document.addEventListener('focusin',function(e){ if(e.target.matches&&e.target.matches('a[href]')){ go(e.target); } });
})();

/* تحديث الصفحة: تظهر الصفحة المحفوظة فورًا، وإن نزل تحديث جديد يظهر زر لعرضه */
(function(){
  if(!('serviceWorker' in navigator)){ return; }
  var shown = false;
  function show(){
    if(shown){ return; } shown = true;
    var t = document.createElement('div'); t.className = 'toast upd'; t.setAttribute('role','status');
    t.innerHTML = '<span>يتوفر تحديث لهذه الصفحة</span><button type="button">تحديث</button>';
    t.querySelector('button').onclick = function(){ location.reload(); };
    document.body.appendChild(t); requestAnimationFrame(function(){ t.classList.add('in'); });
  }
  navigator.serviceWorker.addEventListener('message', function(e){ var d = e.data || {}; if(d.type === 'jm-updated' && d.path === location.pathname){ show(); } });
  function ask(){ if(navigator.serviceWorker.controller){ navigator.serviceWorker.controller.postMessage({ type:'jm-check', path:location.pathname }); } }
  ask(); window.addEventListener('load', function(){ setTimeout(ask, 600); setTimeout(ask, 2500); });
})();
/* استجابة فورية للمس في الشريط السفلي والقائمة */
document.addEventListener('pointerdown', function(e){
  var a = e.target.closest && e.target.closest('.tabbar a, .nav-links a'); if(!a || a.getAttribute('aria-current')){ return; }
  var box = a.parentNode; box.querySelectorAll('a[aria-current]').forEach(function(x){ x.removeAttribute('aria-current'); }); a.setAttribute('aria-current','page');
}, { passive:true });
