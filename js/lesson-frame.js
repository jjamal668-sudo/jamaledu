/* منصة جمال — إطار موحّد للعروض: مقبض زجاجي صغير على الحافة يفتح قائمة (كل الدروس، السابق، التالي، الرئيسية) */
(function(){
  if(window.__jmFrame){ return; } window.__jmFrame=1;
  var me=document.currentScript, BASE=(me&&me.src)?me.src.replace(/js\/lesson-frame\.js.*$/,''):'../';
  var path=location.pathname.replace(/\/index\.html$/,'.html').replace(/\/$/,'.html');
  var m=path.match(/lessons\/([^\/]+)\.html$/); var KEY=m?'lessons/'+m[1]+'.html':'';
  var css=''+
  '.jmf-h{position:fixed;z-index:2147483000;left:calc(env(safe-area-inset-left,0px) + 6px);top:50%;transform:translateY(-50%);width:34px;height:70px;border-radius:99px;border:0;padding:0;cursor:pointer;display:grid;place-items:center;'+
  'background:rgba(20,22,30,.42);-webkit-backdrop-filter:blur(18px) saturate(180%);backdrop-filter:blur(18px) saturate(180%);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 0 0 1px rgba(255,255,255,.22),0 10px 24px -10px rgba(0,0,0,.5);opacity:.72;transition:opacity .25s,transform .3s}'+
  '.jmf-h:hover,.jmf-h:focus-visible{opacity:1}.jmf-h i{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font:700 13px/1 "IBM Plex Sans Arabic","Plex Ar",system-ui,sans-serif;font-style:normal;color:#fff;background:linear-gradient(135deg,#FFB547,#FF5E7E 45%,#8B5CF6 80%,#3B82F6)}'+
  '.jmf-h::after{content:"";position:absolute;bottom:9px;width:10px;height:2px;border-radius:2px;background:rgba(255,255,255,.7)}'+
  '.jmf{position:fixed;inset:0;z-index:2147483001;font-family:"IBM Plex Sans Arabic","Plex Ar",system-ui,sans-serif;direction:rtl}'+
  '.jmf[hidden]{display:none}.jmf-bg{position:absolute;inset:0;background:rgba(0,0,0,.25);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .25s}.jmf.in .jmf-bg{opacity:1}'+
  '.jmf-p{position:absolute;left:calc(env(safe-area-inset-left,0px) + 12px);top:50%;width:min(340px,calc(100vw - 24px));transform:translate(-14px,-50%) scale(.97);opacity:0;transition:opacity .25s,transform .35s cubic-bezier(.2,.8,.2,1);'+
  'padding:10px;border-radius:26px;color:#F5F5F7;background:rgba(22,24,32,.6);-webkit-backdrop-filter:blur(30px) saturate(190%);backdrop-filter:blur(30px) saturate(190%);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),inset 0 0 0 1px rgba(255,255,255,.16),0 30px 60px -20px rgba(0,0,0,.6)}'+
  '.jmf.in .jmf-p{opacity:1;transform:translate(0,-50%)}'+
  '.jmf-t{padding:10px 12px 12px;border-bottom:1px solid rgba(255,255,255,.12);margin-bottom:6px}.jmf-t small{display:block;font-size:12px;color:rgba(245,245,247,.6);font-weight:500}.jmf-t b{display:block;font-size:17px;line-height:1.5;font-weight:700}'+
  '.jmf a{display:flex;align-items:center;gap:12px;min-height:48px;padding:8px 12px;border-radius:16px;color:inherit;text-decoration:none;font-size:15px;font-weight:600;line-height:1.4}'+
  '.jmf a:hover,.jmf a:focus-visible{background:rgba(255,255,255,.1);outline:0}.jmf a small{display:block;font-size:12px;font-weight:500;color:rgba(245,245,247,.6)}'+
  '.jmf a svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;opacity:.85}'+
  '.jmf a[aria-disabled]{opacity:.35;pointer-events:none}'+
  '@media (max-width:600px){.jmf-h{left:env(safe-area-inset-left,0px);width:20px;height:54px;border-radius:0 14px 14px 0;opacity:.6}.jmf-h i{width:15px;height:15px;font-size:9px}.jmf-h::after{display:none}}'+
  '@media print{.jmf-h,.jmf{display:none!important}}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
  var I={ all:'<path d="M12 6.5C9.5 5 6.5 4.8 3.5 5.5v12c3-.7 6-.5 8.5 1 2.5-1.5 5.5-1.7 8.5-1v-12c-3-.7-6-.5-8.5 1z"/><path d="M12 6.5v12"/>', prev:'<path d="M9 6l6 6-6 6"/>', next:'<path d="M15 6l-6 6 6 6"/>', home:'<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/>', sol:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>' };
  var h=document.createElement('button'); h.type='button'; h.className='jmf-h'; h.setAttribute('aria-label','قائمة المنصة: كل الدروس والدرس السابق والتالي'); h.innerHTML='<i>ج</i>';
  var ov=document.createElement('div'); ov.className='jmf'; ov.hidden=true; ov.innerHTML='<div class="jmf-bg"></div><nav class="jmf-p" aria-label="التنقل بين الدروس"></nav>';
  function add(){ document.body.appendChild(h); document.body.appendChild(ov); }
  if(document.body){ add(); } else { document.addEventListener('DOMContentLoaded',add); }
  var SOLS={1:'solutions/u1u2.html',2:'solutions/u1u2.html',3:'solutions/u3u4.html',4:'solutions/u3u4.html',5:'solutions/u5.html'};
  function esc(s){ return String(s||'').replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function link(href,ic,t,sub){ return '<a href="'+(href?BASE+href:'#')+'"'+(href?'':' aria-disabled="true"')+'><svg viewBox="0 0 24 24">'+I[ic]+'</svg><span>'+esc(t)+(sub?'<small>'+esc(sub)+'</small>':'')+'</span></a>'; }
  function fill(){
    var all=[], cur=-1, unit=null; (window.UNITS||[]).forEach(function(u){ u.lessons.forEach(function(l){ if(l.url===KEY){ cur=all.length; unit=u; } all.push({l:l,u:u}); }); });
    var me=all[cur], pv=all[cur-1], nx=all[cur+1];
    if(unit){ try{ localStorage.setItem('v2unit', String(window.UNITS.indexOf(unit))); }catch(e){} }
    ov.querySelector('.jmf-p').innerHTML=
      '<div class="jmf-t"><small>'+(me?esc(me.u.name+' · '+me.l.tag):'منصة جمال التعليمية')+'</small><b>'+(me?esc(me.l.title):esc(document.title))+'</b></div>'+
      link('lessons.html','all','كل الدروس','')+
      link(pv?pv.l.url:'','prev','الدرس السابق',pv?pv.l.title:'')+
      link(nx?nx.l.url:'','next','الدرس التالي',nx?nx.l.title:'')+
      (unit&&SOLS[unit.id]?link(SOLS[unit.id]+'#unit='+unit.id,'sol','حلول الوحدة',unit.name):'')+
      link('index.html','home','الصفحة الرئيسية','');
  }
  var ready=false;
  function open(){ if(!ready){ ready=true; if(window.UNITS){ fill(); } else { var s=document.createElement('script'); s.src=BASE+'js/units.js'; s.onload=fill; s.onerror=fill; document.head.appendChild(s); } }
    ov.hidden=false; requestAnimationFrame(function(){ ov.classList.add('in'); }); setTimeout(function(){ var a=ov.querySelector('a:not([aria-disabled])'); if(a){ a.focus({preventScroll:true}); } },80); }
  function close(){ ov.classList.remove('in'); setTimeout(function(){ ov.hidden=true; },250); }
  h.addEventListener('click',function(e){ e.stopPropagation(); open(); });
  ov.addEventListener('click',function(e){ e.stopPropagation(); if(e.target.classList.contains('jmf-bg')){ close(); } });
  ['keydown','keyup'].forEach(function(ev){ ov.addEventListener(ev,function(e){ e.stopPropagation(); if(ev==='keydown'&&e.key==='Escape'){ close(); h.focus(); } }); });
  h.addEventListener('keydown',function(e){ e.stopPropagation(); });
})();
if('serviceWorker' in navigator && location.protocol!=='file:'){ window.addEventListener('load',function(){ navigator.serviceWorker.register('/sw.js').catch(function(){}); }); }
