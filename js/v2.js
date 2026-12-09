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
