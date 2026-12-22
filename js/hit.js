/* منصة جمال — عدّاد زيارات خفيف: بلا كوكيز ولا بيانات شخصية */
/* الدرس المفتوح يصبح لؤلؤة في الصفحة الرئيسية (يُحفظ على جهاز الطالب فقط) */
(function(){ try{ var m = /^\/lessons\/(lesson\d+(?:_s\d)?)/.exec(location.pathname); if(!m){ return; } var u = 'lessons/' + m[1] + '.html', s = JSON.parse(localStorage.getItem('jmDive') || '{}') || {}; s[u] = 1; localStorage.setItem('jmDive', JSON.stringify(s)); localStorage.setItem('jmLast', u); }catch(e){} })();
(function(){
  try{
    if(navigator.webdriver || location.protocol === 'file:' || /^(localhost|127\.)/.test(location.hostname)){ return; }
    if(localStorage.getItem('jmNoTrack') === '1'){ return; }
    var t = new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);
    var u = localStorage.getItem('jmDay') !== t, n = !localStorage.getItem('jmSeen');
    if(u){ localStorage.setItem('jmDay', t); }
    if(n){ localStorage.setItem('jmSeen', '1'); }
    var ua = navigator.userAgent, d = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) || (/Android/.test(ua) && !/Mobile/.test(ua)) ? 'tablet' : (/Mobi|iPhone|Android/.test(ua) ? 'phone' : 'pc');
    var r = 'direct'; try{ var rh = document.referrer ? new URL(document.referrer).hostname : ''; if(rh && rh !== location.hostname && !/jamaledu/.test(rh)){ r = rh.replace(/^www\.|^m\.|^l\./, ''); } }catch(e){}
    var body = JSON.stringify({ p:location.pathname, d:d, r:r, u:u ? 1 : 0, n:n ? 1 : 0 });
    if(navigator.sendBeacon){ navigator.sendBeacon('/.netlify/functions/hit', new Blob([body], { type:'text/plain' })); }
    else { fetch('/.netlify/functions/hit', { method:'POST', body:body, keepalive:true }).catch(function(){}); }
  }catch(e){}
})();
