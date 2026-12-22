/* منصة جمال — تحدي صح وخطأ: عبارات من بنك الأسئلة، ٤٠ ثانية، الصح يزيد الوقت والخطأ ينقصه */
(function(){
  'use strict';
  var $ = function(i){ return document.getElementById(i); };
  var AR = function(n){ return String(n).replace(/\d/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); };
  var get = function(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }, put = function(k, v){ try{ localStorage.setItem(k, v); }catch(e){} };
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ---------- اللعبة ---------- */
  (function(){
    var T = $('tank'), Q = window.BQ || [], unit = +(get('jmBU') || 0), AIR = 40, air, sc, q, pool, miss, run = false, last, raf, lock = false;
    var NM = ['كل المنهج', 'الوحدة ١', 'الوحدة ٢', 'الوحدة ٣', 'الوحدة ٤', 'الوحدة ٥'];
    function best(){ return +(get('jmBest') || 0); }
    var shown = -1;
    function clock(){ var n = Math.max(0, Math.ceil(air)), e = $('tm'); if(!e){ return; } $('tb').style.transform = 'scaleX(' + Math.max(0, air) / AIR + ')'; if(n !== shown){ shown = n; e.textContent = AR(n); T.classList.toggle('low', n <= 10); } }
    function home(){
      T.classList.remove('low');
      T.innerHTML = '<div class="mid"><div class="big st">من أي وحدة؟</div><div class="chips">' + NM.map(function(t, i){ return '<button type="button" data-n="' + i + '" aria-pressed="' + (i === unit) + '">' + t + '</button>'; }).join('') + '</div><div class="row2" style="margin-top:10px"><button type="button" class="b" id="bgo">ابدأ</button></div>' + (best() ? '<p class="un">أفضل نتيجة لك: ' + AR(best()) + '</p>' : '') + '</div>';
      T.querySelectorAll('.chips button').forEach(function(b){ b.onclick = function(){ unit = +b.dataset.n; put('jmBU', unit); T.querySelectorAll('.chips button').forEach(function(c){ c.setAttribute('aria-pressed', c === b); }); }; });
      $('bgo').onclick = start;
    }
    function start(){
      pool = Q.filter(function(x){ return !unit || x[0] === unit; }); for(var i = pool.length - 1; i > 0; i--){ var j = Math.random() * (i + 1) | 0, z = pool[i]; pool[i] = pool[j]; pool[j] = z; }
      sc = 0; air = AIR; shown = -1; miss = []; run = true; lock = false;
      T.innerHTML = '<div class="hd"><span><b id="tm"></b> ثانية</span><span>إجابات صحيحة <b id="bs">٠</b></span></div><div class="tbar"><i id="tb"></i></div><div class="mid"><p class="un" id="bt"></p><p class="qq" id="bq" aria-live="polite"></p><p class="fb" id="bf"></p></div><div class="two"><button type="button" id="by">صح</button><button type="button" class="n" id="bn">خطأ</button></div>';
      $('by').onclick = function(){ ans(1); }; $('bn').onclick = function(){ ans(0); };
      next(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
      if(innerWidth < 900){ T.scrollIntoView({ block:'center', behavior:calm ? 'auto' : 'smooth' }); }
    }
    function next(){ if(!pool.length){ return end(true); } q = pool.pop(); $('bq').textContent = q[1]; $('bt').textContent = NM[q[0]]; lock = false; }
    function ans(a){
      if(lock || !run){ return; } lock = true; var ok = a === q[2], f = $('bf');
      if(ok){ sc++; air = Math.min(AIR, air + 2.5); $('bs').textContent = AR(sc); f.className = 'fb g'; f.textContent = 'صحيح'; } else { air -= 4; miss.push(q); f.className = 'fb r'; f.textContent = q[2] ? 'العبارة صحيحة' : 'العبارة خاطئة'; if(navigator.vibrate){ navigator.vibrate(60); } }
      setTimeout(function(){ if(!run){ return; } f.textContent = ''; next(); }, ok ? 280 : 1100);
    }
    function tick(ms){ if(!run){ return; } var d = (ms - last) / 1000; last = ms; if(d < 1 && !document.hidden){ air -= d; } clock(); if(air <= 0){ return end(false); } raf = requestAnimationFrame(tick); }
    function end(all){
      run = false; cancelAnimationFrame(raf); T.classList.remove('low'); var nb = sc > best(); if(nb){ put('jmBest', sc); }
      T.innerHTML = '<div class="mid"><p class="un">' + (all ? 'أجبت عن كل الأسئلة' : 'انتهى الوقت') + (nb && sc ? ' — وهذه أفضل نتيجة لك' : '') + '</p><div class="big res">' + AR(sc) + '</div><p class="un">إجابة صحيحة · ' + NM[unit] + '</p>' + (miss.length ? '<ul class="miss" tabindex="0" aria-label="ما أخطأت فيه">' + miss.map(function(m){ return '<li><b>' + (m[2] ? 'صحيحة: ' : 'خاطئة: ') + '</b>' + esc(m[1]) + '</li>'; }).join('') + '</ul>' : '') + '<div class="row2"><button type="button" class="b" id="ba">مرة ثانية</button><button type="button" class="b ln" id="bh">شارك نتيجتك</button></div></div>';
      $('ba').onclick = home; $('bh').onclick = function(){ var d = { title:'تحدي صح وخطأ — منصة جمال', text:'نتيجتي ' + AR(sc) + ' إجابة صحيحة في «تحدي صح وخطأ». كم نتيجتك أنت؟', url:'https://jamaledu.com/games/tf.html' }; if(navigator.share){ navigator.share(d).catch(function(){}); } else if(navigator.clipboard){ navigator.clipboard.writeText(d.text + ' ' + d.url).then(function(){ $('bh').textContent = 'نُسخت النتيجة'; }, function(){}); } };
    }
    document.addEventListener('keydown', function(e){ if(!run || e.target.closest('input,textarea')){ return; } if(e.key === 'ArrowRight'){ ans(1); } if(e.key === 'ArrowLeft'){ ans(0); } });
    home();
  })();

})();
