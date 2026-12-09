/* المتحف الرقمي: يستبدل الإيموجي في أزرار الرأس والتبويبات بأيقونات خطية موحّدة */
document.documentElement.classList.add(/\/skills\//.test(location.pathname)?"mu-s":"mu-g");
(function(){
  var P={
    snd:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    mute:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
    fx:'<path d="M12 3.5l1.8 4.7 4.7 1.8-4.7 1.8L12 16.5l-1.8-4.7L5.5 10l4.7-1.8z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
    cheer:'<path d="M4 10v4h3l7 4V6L7 10z"/><path d="M17.5 9.5a3.5 3.5 0 0 1 0 5"/>',
    rules:'<path d="M12 6.5C9.5 5 6.5 4.8 3.5 5.5v12c3-.7 6-.5 8.5 1 2.5-1.5 5.5-1.7 8.5-1v-12c-3-.7-6-.5-8.5 1z"/><path d="M12 6.5v12"/>',
    help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8M12 17h.01"/>',
    moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',
    explore:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    map:'<path d="M3.5 6.5l5.5-2 6 2 5.5-2v13l-5.5 2-6-2-5.5 2z"/><path d="M9 4.5v13M15 6.5v13"/>',
    lock:'<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>'
  };
  var EMO=/^[\s‍️☀-➿⬀-⯿←-⇿]*(?:[\ud83c-\ud83e][\udc00-\udfff][\s‍️]*)*/;
  function svg(k){ return '<svg class="mu-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+P[k]+'</svg>'; }
  function pick(el,t){
    var id=el.id||'';
    if(el.classList.contains('themeb')||el.classList.contains('tg')||el.classList.contains('jm-tg')||id==='btnTheme'){ return document.documentElement.getAttribute('data-theme')==='dark'?'sun':'moon'; }
    if(/صامت|مغلق|متوقف/.test(t)&&/صوت|صامت/.test(t+id)){ return 'mute'; }
    if(/الصوت|صوت/.test(t)||/snd|Sound/i.test(id)){ return 'snd'; }
    if(/مؤثرات/.test(t)){ return 'fx'; }
    if(/التشجيع/.test(t)||/Voice/.test(id)){ return 'cheer'; }
    if(/القوانين|قوانين/.test(t)){ return 'rules'; }
    if(/كيف نلعب|المساعدة|دليل/.test(t)){ return 'help'; }
    if(/استكشف/.test(t)){ return 'explore'; }
    if(/اختبر|تحدّي|تحدي/.test(t)){ return 'target'; }
    if(/الخريطة/.test(t)){ return 'map'; }
    return null;
  }
  var busy=false;
  function fix(el){
    if(busy){ return; }
    var raw=el.textContent, t=raw.replace(EMO,'').trim(), had=t!==raw.trim(), themeBtn=el.classList.contains('themeb')||el.classList.contains('tg')||el.classList.contains('jm-tg')||el.id==='btnTheme';
    var k=pick(el,t);
    if(!k){ if(had){ busy=true; el.textContent=t; busy=false; } return; }
    var cur=el.getAttribute('data-mu');
    if(cur===k+'|'+t){ return; }
    busy=true; el.innerHTML=svg(k)+(t&&!themeBtn?'<span>'+t.replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c];})+'</span>':''); el.setAttribute('data-mu',k+'|'+t); el.classList.add('mu-ib'); busy=false;
  }
  var SEL='header .help, header button, header .tg, .tabs .tab, #btnSnd2, .bk-bar button, .jm-tg';
  function all(){ [].forEach.call(document.querySelectorAll(SEL),fix); }
  function go(){
    all();
    if(window.MutationObserver){ new MutationObserver(function(ms){ if(busy){ return; } var s=new Set(); ms.forEach(function(m){ var n=m.target.nodeType===3?m.target.parentElement:m.target; var b=n&&n.closest&&n.closest(SEL); if(b){ s.add(b); } }); s.forEach(fix); }).observe(document.body,{subtree:true,childList:true,characterData:true});
      new MutationObserver(all).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']}); }
  }
  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded',go); } else { go(); }
})();
/* نقل زر العودة إلى داخل لوحة الرأس */
(function(){ function mv(){ var r=document.querySelector('.app > .backrow'), h=document.querySelector('.app > header.top'); if(!r||!h||r.classList.contains('hidden')){ return; } var a=r.querySelector('a'); if(!a){ return; } a.classList.add('help','mu-back'); h.appendChild(a); r.style.display='none'; }
  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded',mv); } else { mv(); } })();

(function(){
  var sk=/\/skills\//.test(location.pathname), dest=sk?'../skills.html':'../games.html', lbl=sk?'→ المهارات':'→ الألعاب';
  document.querySelectorAll('header a[href$="index.html"], .backrow a[href$="index.html"]').forEach(function(a){ a.setAttribute('href',dest); a.textContent=lbl; });
  var h=document.querySelector('body > .wrap > header, body > .page > header');
  if(h && !h.querySelector('a[href]')){ var a=document.createElement('a'); a.className='mu-backlink'; a.href=dest; a.textContent=lbl; h.appendChild(a); }
  var bg=document.querySelector('#blank-group'); if(bg){ var svg=bg.ownerSVGElement; if(svg && !svg.querySelector('#muPie')){ var ns='http://www.w3.org/2000/svg', d=svg.querySelector('defs')||svg.insertBefore(document.createElementNS(ns,'defs'),svg.firstChild), g=document.createElementNS(ns,'linearGradient'); g.id='muPie'; g.setAttribute('x1','0'); g.setAttribute('y1','0'); g.setAttribute('x2','1'); g.setAttribute('y2','1'); [['0','#2DD4BF'],['1','#3B82F6']].forEach(function(s){ var st=document.createElementNS(ns,'stop'); st.setAttribute('offset',s[0]); st.setAttribute('stop-color',s[1]); g.appendChild(st); }); d.appendChild(g); } }
})();
if('serviceWorker' in navigator && location.protocol!=='file:'){ window.addEventListener('load',function(){ navigator.serviceWorker.register('/sw.js').catch(function(){}); }); }
