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
  if(document.readyState!=='loading'){ sync(); } else { document.addEventListener('DOMContentLoaded',sync); }
})();
