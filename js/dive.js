/* منصة جمال — رحلة الغوص: بحر حيّ، سمك، تحدّي النَّفَس، محار الدروس، كشّاف المهارات، نرد الألعاب */
(function(){
  'use strict';
  var $ = function(i){ return document.getElementById(i); }, R = document.documentElement;
  var AR = function(n){ return String(n).replace(/\d/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); };
  var get = function(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }, put = function(k, v){ try{ localStorage.setItem(k, v); }catch(e){} };
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = function(v){ return getComputedStyle(R).getPropertyValue(v).trim(); };
  var BASE = window.JM_BASE || '';
  var seen = {}; try{ seen = JSON.parse(get('jmDive') || '{}') || {}; }catch(e){}
  var U = window.UNITS || [], S = window.SKILLS || [], G = window.GAMES || [];
  function dpr(){ return Math.min(2, window.devicePixelRatio || 1); }

  /* ---------- البحر: سطح ماء حقيقي (نوابض) يتفاعل مع اللمس، والسفينة تطفو فوقه ---------- */
  (function(){
    var top = $('top'), cv = $('sea'), x = cv.getContext('2d'), W, H, D, n, h, v, on = true, t = 0, last = 0, drops = [], stars = [], col = {};
    var ship = new Image(); ship.src = BASE + 'img/hero/obj/dhow.webp'; ship.onload = function(){ if(calm){ frame(0); } };
    var bx = -1, tx = 0, bv = 0, STEP = 10;
    function level(){ return H * (W > H ? .69 : .62); }
    function colors(){ var l = R.getAttribute('data-theme') === 'light'; col = { back: l ? '#1C9AA0' : '#12566A', mid: l ? '#14878F' : '#0F6672', front: css('--s1'), glint: l ? '#FFC24A' : '#8FB4E0', night: !l }; }
    function size(){ W = top.clientWidth; H = top.clientHeight; D = dpr(); cv.width = W * D; cv.height = H * D; n = Math.ceil(W / STEP) + 2; h = new Float32Array(n); v = new Float32Array(n);
      tx = W > H ? W * .24 : W * .5; if(bx < 0){ bx = calm ? tx : W + 160; } else { bx = Math.min(bx, W); }
      stars = []; var s = 11; function r(){ s = s * 16807 % 2147483647; return s / 2147483647; } for(var i = 0; i < 60; i++){ stars.push([r() * W, r() * H * .5, r() * 1.4 + .6, r() * 6]); } }
    function swell(px, k){ return Math.sin(px * .011 + t * .9 + k) * 5 + Math.sin(px * .023 - t * 1.3 + k * 2) * 3; }
    function at(px){ var i = Math.max(0, Math.min(n - 2, px / STEP)), a = i | 0, f = i - a; return h[a] * (1 - f) + h[a + 1] * f; }
    function poke(px, f){ var c = Math.round(px / STEP); for(var i = -5; i <= 5; i++){ if(v[c + i] !== undefined){ v[c + i] += f * Math.cos(i / 5 * Math.PI / 2); } } }
    function splash(px, f){ var y = level() + at(px); for(var i = 0; i < 12; i++){ drops.push({ x:px + (Math.random() - .5) * 26, y:y, vx:(Math.random() - .5) * 4.4, vy:-(2.4 + Math.random() * 5) * f, r:2 + Math.random() * 4 }); } }
    function layer(y, k, amp, c, live){ x.fillStyle = c; x.beginPath(); x.moveTo(0, H); for(var i = 0; i < n; i++){ x.lineTo(i * STEP, y + swell(i * STEP, k) * amp + (live ? h[i] * live : 0)); } x.lineTo(W, H); x.fill(); }
    function frame(ms){
      var dt = Math.min(2.2, (ms - last) / 16.7 || 1), i, k; last = ms; t += .016 * dt;
      for(k = 0; k < 2; k++){ for(i = 1; i < n - 1; i++){ v[i] += (h[i - 1] + h[i + 1] - 2 * h[i]) * .16 - h[i] * .006; v[i] *= .985; } for(i = 1; i < n - 1; i++){ h[i] += v[i] * .5 * dt; if(h[i] > 60){ h[i] = 60; } if(h[i] < -60){ h[i] = -60; } } }
      x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H);
      if(col.night){ x.fillStyle = '#FFF3DC'; stars.forEach(function(s){ x.globalAlpha = .45 + .4 * Math.sin(t * 1.5 + s[3]); x.beginPath(); x.arc(s[0], s[1], s[2], 0, 7); x.fill(); }); x.globalAlpha = 1; }
      var y = level(); layer(y - 16, 2, 1, col.back, .5);
      layer(y, 0, 1, col.mid, 1);
      /* انعكاس الشمس: خطوط مسطّحة */
      x.fillStyle = col.glint; var sx = W > H ? W * .3 : W * .5;
      for(i = 0; i < 3; i++){ var gw = (W > H ? 210 : 120) - i * 44; x.globalAlpha = .85 - i * .12; x.beginPath(); x.roundRect ? x.roundRect(sx - gw / 2 + Math.sin(t * 1.4 + i) * 12, y + 12 + i * 10 + swell(sx, 0) * .7, gw, 3.5, 2) : x.rect(sx - gw / 2, y + 12 + i * 10, gw, 3.5); x.fill(); } x.globalAlpha = 1;
      bv += (tx - bx) * .00022 * dt; bv *= Math.pow(.984, dt); bx += bv * dt;
      var bw = Math.min(330, W * (W > H ? .56 : .47), H * (W > H ? .36 : .24)), a = at(bx - bw * .22) + swell(bx - bw * .22, 0), b = at(bx + bw * .22) + swell(bx + bw * .22, 0);
      if(ship.complete && ship.naturalWidth){ var bh = bw * ship.naturalHeight / ship.naturalWidth; x.save(); x.translate(bx, y + (a + b) / 2); x.rotate(Math.max(-.34, Math.min(.34, Math.atan2(b - a, bw * .44) * .8 + bv * .02))); x.drawImage(ship, -bw / 2, -bh * .875, bw, bh); x.restore(); }
      layer(y + 13, 1.1, .9, col.front, .8);
      x.fillStyle = col.back; drops = drops.filter(function(p){ p.vy += .28 * dt; p.x += p.vx * dt; p.y += p.vy * dt; if(p.y > y + 14 && p.vy > 0){ return false; } x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); return true; });
    }
    function loop(ms){ if(!on){ return; } frame(ms); requestAnimationFrame(loop); }
    colors(); size(); $('top').classList.add('ok');
    window.addEventListener('resize', function(){ if(top.clientWidth !== W || Math.abs(top.clientHeight - H) > 2){ size(); if(calm){ frame(0); } } });
    window.addEventListener('jm-theme', function(){ colors(); if(calm){ frame(0); } });
    if(calm){ frame(0); return; }
    var lx = null;
    top.addEventListener('pointerdown', function(e){ if(e.target.closest('a,button')){ return; } var b = top.getBoundingClientRect(), px = e.clientX - b.left; poke(px, 13); splash(px, 1); tx = Math.max(W * .14, Math.min(W * .86, px)); lx = px; });
    top.addEventListener('pointermove', function(e){ var b = top.getBoundingClientRect(), px = e.clientX - b.left, d = lx === null ? 0 : px - lx; lx = px; if(Math.abs(e.clientY - b.top - level()) < H * .22){ poke(px, Math.min(3.4, Math.abs(d) * .16)); } }, { passive:true });
    var sy = scrollY; window.addEventListener('scroll', function(){ var d = scrollY - sy; sy = scrollY; if(on && Math.abs(d) > 2){ for(var i = 0; i < n; i += 3){ v[i] += (Math.random() - .5) * Math.min(5, Math.abs(d) * .12); } } }, { passive:true });
    new IntersectionObserver(function(es){ var w = es[0].isIntersecting; if(w && !on){ on = true; last = performance.now(); requestAnimationFrame(loop); } on = w; }).observe(top);
    requestAnimationFrame(loop);
  })();

  /* ---------- الدروس: كل درس محارة، والدرس المفتوح لؤلؤة ---------- */
  var SOLS = { 1:'solutions/u1u2.html', 2:'solutions/u1u2.html', 3:'solutions/u3u4.html', 4:'solutions/u3u4.html', 5:'solutions/u5.html' }, DEEP = ['--s2', '--s3', '--s3b', '--s4', '--s5'];
  var SHELL = '<svg viewBox="0 0 70 58" aria-hidden="true"><path fill="#E88F63" d="M35 55C22 55 4 40 3 25 2 12 17 3 35 3s33 9 32 22C66 40 48 55 35 55z"/><path fill="none" stroke="#A9502A" stroke-width="2.6" stroke-linecap="round" d="M35 52V9M30 51C22 40 17 28 17 14M40 51c8-11 13-23 13-37M25 49C14 41 8 32 8 23M45 49c11-8 17-17 17-26"/><path fill="#FFD9B8" d="M24 53c6-4 16-4 22 0-6 5-16 5-22 0z"/></svg>';
  function words(n){ return n === 1 ? 'درس واحد' : n === 2 ? 'درسان' : AR(n) + (n <= 10 ? ' دروس' : ' درسًا'); }
  function units(){
    var html = '';
    U.forEach(function(u, i){
      var p = u.title.split(':'), a = p[0].trim(), b = (p[1] || '').trim(), got = u.lessons.filter(function(l){ return seen[l.url]; }).length;
      html += '<section class="z" id="u' + u.id + '" style="--c:var(' + DEEP[i % 5] + ')"><div class="w in"><div class="un-h"><span class="nm">' + esc(u.name) + '</span><h2 class="big">' + esc(a) + '</h2>' + (b ? '<p>' + esc(b) + '</p>' : '') +
        '<span class="pearls" aria-label="فتحت ' + AR(got) + ' من ' + AR(u.lessons.length) + '">' + u.lessons.map(function(l){ return '<i' + (seen[l.url] ? ' class="on"' : '') + '></i>'; }).join('') + '</span></div><ul class="sh">' +
        u.lessons.map(function(l){ var s = seen[l.url]; return '<li><a href="' + BASE + l.url + '" data-u="' + l.url + '"><span class="i">' + (s ? '<img src="' + BASE + 'img/hero/obj/pearl.webp" alt="" width="78" height="55" loading="lazy">' : SHELL) + '</span><span><span class="tg">' + esc(l.tag) + (s ? ' · فتحته' : '') + '</span><span class="tt">' + esc(l.title) + '</span></span></a></li>'; }).join('') +
        '</ul>' + (SOLS[u.id] ? '<a class="sol" href="' + BASE + SOLS[u.id] + '#unit=' + u.id + '">حلول الوحدة من الكتاب</a>' : '') + '</div></section>';
    });
    $('units').innerHTML = html;
  }
  units();
  $('units').addEventListener('click', function(e){ var a = e.target.closest('a[data-u]'); if(a){ seen[a.dataset.u] = 1; put('jmDive', JSON.stringify(seen)); put('jmLast', a.dataset.u); } });
  /* العودة لآخر درس */
  (function(){ var l = get('jmLast'), t = null; U.forEach(function(u){ u.lessons.forEach(function(x){ if(x.url === l){ t = x; } }); }); if(!t){ return; } var g = $('go1'); g.href = BASE + t.url; g.textContent = 'أكمل: ' + (t.title.length > 26 ? t.title.slice(0, 26).replace(/\s+\S*$/, '') + '…' : t.title); })();

  /* ---------- المهارات: الكشّاف يضيء المهارة القريبة ---------- */
  (function(){
    var ol = $('skl'), fr = $('skf'), ds = $('skd'), cur = -1;
    ol.innerHTML = S.map(function(s){ return '<li><a href="' + BASE + esc(s.u) + '">' + esc(s.t) + '</a></li>'; }).join('');
    fr.innerHTML = S.map(function(s, i){ return '<img ' + (i < 2 ? 'src' : 'data-src') + '="' + BASE + esc(s.i) + '" alt="" decoding="async">'; }).join('');
    var li = [].slice.call(ol.children), im = [].slice.call(fr.children);
    function load(i){ var m = im[i]; if(m && m.dataset.src){ m.src = m.dataset.src; delete m.dataset.src; } }
    function set(i){ if(i === cur){ return; } if(cur >= 0){ li[cur].classList.remove('on'); im[cur].classList.remove('on'); } cur = i; load(i); load(i + 1); load(i + 2); li[i].classList.add('on'); im[i].classList.add('on'); ds.textContent = S[i].d || ''; }
    set(0);
    li.forEach(function(l, i){ l.addEventListener('pointerenter', function(e){ if(e.pointerType === 'mouse'){ set(i); } }); l.addEventListener('focusin', function(){ set(i); }); });
    var hover = matchMedia('(hover:hover) and (min-width:821px)');
    window.addEventListener('scroll', function(){ if(hover.matches){ return; } var b = ol.getBoundingClientRect(); if(b.bottom < 0 || b.top > innerHeight){ return; } var m = innerHeight * .56, best = 0, bd = 1e9; li.forEach(function(l, i){ var r = l.getBoundingClientRect(), d = Math.abs((r.top + r.bottom) / 2 - m); if(d < bd){ bd = d; best = i; } }); set(best); }, { passive:true });
  })();

  /* ---------- الألعاب: النرد يختار ---------- */
  (function(){
    var X = { 'games/explorer.html':['--s3', 'compass', 'تجوال حر، لاعب واحد'], 'games/race.html':['#5A1712', 'car', 'سباق، لاعب واحد'], 'games/bank.html':['--s1', 'dice', 'لوحة ونرد وأراضٍ'], 'games/groups.html':['#C2461A', 'hourglass', 'مجموعات على شاشة الفصل'], 'games/auction.html':['--dk', 'pearl', 'مجموعات تتزايد على الكنوز'], 'games/dama.html':['#7A3A12', 'checkers', 'ضد المعلم أو صديقك'], 'games/xo.html':['--s2', '', 'لاعبان على جهاز واحد'] };
    $('gg').innerHTML = G.map(function(g){ var m = X[g.u] || ['--s2', '', '']; return '<li><a href="' + BASE + esc(g.u) + '" style="--a:' + (m[0][0] === '#' ? m[0] : 'var(' + m[0] + ')') + '"><b>' + esc(g.t) + '</b><small>' + m[2] + '</small>' + (m[1] ? '<img src="' + BASE + 'img/hero/obj/' + m[1] + '.webp" alt="" loading="lazy" decoding="async">' : '<svg viewBox="0 0 120 90" aria-hidden="true" fill="none" stroke-width="13"><path stroke="#FFF3DC" d="M10 34l40 44M50 34L10 78"/><circle cx="88" cy="36" r="22" stroke="#FFC24A"/></svg>') + '</a></li>'; }).join('');
    var dc = $('dc'), nm = $('gn'), ds = $('gd'), go = $('gp'), cur = 0, busy = false;
    function show(i){ cur = i; nm.textContent = G[i].t; ds.textContent = G[i].d; go.href = BASE + G[i].u; }
    function roll(){ if(busy || G.length < 2){ return; } var to; do{ to = Math.random() * G.length | 0; }while(to === cur); if(calm){ show(to); return; } busy = true; dc.classList.remove('go'); dc.offsetWidth; dc.classList.add('go'); var k = 0, tm = setInterval(function(){ nm.textContent = G[(cur + ++k) % G.length].t; }, 85); setTimeout(function(){ clearInterval(tm); show(to); busy = false; }, 880); }
    if(G.length){ show(0); } dc.onclick = roll; $('gr').onclick = roll;
  })();

  /* ---------- نَفَس واحد: الماء يرتفع، وكل إجابة صحيحة تعطيك هواء ---------- */
  (function(){
    var T = $('tank'), Q = window.BQ || [], unit = +(get('jmBU') || 0), AIR = 40, air, sc, q, pool, miss, run = false, last, raf, lock = false;
    var NM = ['كل المنهج', 'الوحدة ١', 'الوحدة ٢', 'الوحدة ٣', 'الوحدة ٤', 'الوحدة ٥'];
    function best(){ return +(get('jmBest') || 0); }
    function y(p){ T.style.setProperty('--y', p + '%'); }
    function home(){
      y(86);
      T.innerHTML = '<div class="water"></div><div class="mid"><div class="big st">من أي وحدة؟</div><div class="chips">' + NM.map(function(t, i){ return '<button type="button" data-n="' + i + '" aria-pressed="' + (i === unit) + '">' + t + '</button>'; }).join('') + '</div><div class="row2" style="margin-top:10px"><button type="button" class="b" id="bgo">خذ نَفَسًا وابدأ</button></div>' + (best() ? '<p class="un">أفضل نتيجة لك: ' + AR(best()) + '</p>' : '') + '</div>';
      T.querySelectorAll('.chips button').forEach(function(b){ b.onclick = function(){ unit = +b.dataset.n; put('jmBU', unit); T.querySelectorAll('.chips button').forEach(function(c){ c.setAttribute('aria-pressed', c === b); }); }; });
      $('bgo').onclick = start;
    }
    function start(){
      pool = Q.filter(function(x){ return !unit || x[0] === unit; }); for(var i = pool.length - 1; i > 0; i--){ var j = Math.random() * (i + 1) | 0, z = pool[i]; pool[i] = pool[j]; pool[j] = z; }
      sc = 0; air = AIR; miss = []; run = true; lock = false;
      T.innerHTML = '<div class="water"></div><div class="hd"><span id="bt"></span><b id="bs">٠</b></div><div class="mid"><p class="qq" id="bq" aria-live="polite"></p><p class="fb" id="bf"></p></div><div class="two"><button type="button" id="by">صح</button><button type="button" class="n" id="bn">خطأ</button></div>';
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
    function tick(ms){ if(!run){ return; } var d = (ms - last) / 1000; last = ms; if(d < 1 && !document.hidden){ air -= d; } y(6 + 84 * Math.max(0, air) / AIR); if(air <= 0){ return end(false); } raf = requestAnimationFrame(tick); }
    function end(all){
      run = false; cancelAnimationFrame(raf); y(0); var nb = sc > best(); if(nb){ put('jmBest', sc); }
      T.innerHTML = '<div class="water"></div><div class="mid"><p class="un">' + (all ? 'أنهيت كل الأسئلة في نَفَس واحد' : 'انتهى الهواء') + (nb && sc ? ' — وهذه أفضل نتيجة لك' : '') + '</p><div class="big res">' + AR(sc) + '</div><p class="un">إجابة صحيحة · ' + NM[unit] + '</p>' + (miss.length ? '<ul class="miss" tabindex="0" aria-label="ما أخطأت فيه">' + miss.map(function(m){ return '<li><b>' + (m[2] ? 'صحيحة: ' : 'خاطئة: ') + '</b>' + esc(m[1]) + '</li>'; }).join('') + '</ul>' : '') + '<div class="row2"><button type="button" class="b" id="ba">مرة ثانية</button><button type="button" class="b ln" id="bh">شارك نتيجتك</button></div></div>';
      $('ba').onclick = home; $('bh').onclick = function(){ var d = { title:'نَفَس واحد — منصة جمال', text:'نتيجتي ' + AR(sc) + ' في نَفَس واحد. كم نتيجتك أنت؟', url:'https://jamaledu.com/#breath' }; if(navigator.share){ navigator.share(d).catch(function(){}); } else if(navigator.clipboard){ navigator.clipboard.writeText(d.text + ' ' + d.url).then(function(){ $('bh').textContent = 'نُسخت النتيجة'; }, function(){}); } };
    }
    document.addEventListener('keydown', function(e){ if(!run || e.target.closest('input,textarea')){ return; } if(e.key === 'ArrowRight'){ ans(1); } if(e.key === 'ArrowLeft'){ ans(0); } });
    home();
  })();

  /* ---------- مقياس العمق ---------- */
  (function(){
    var dv = $('dive'), st = $('stone'), nb = $('fath'), sand = $('games'), tk = false;
    function up(){ tk = false; var b = dv.getBoundingClientRect(), s = sand.getBoundingClientRect(), m = innerHeight * .46 + 40; var k = $('skills').getBoundingClientRect(); st.classList.toggle('on', b.top < m - 60 && s.top > m + 50); st.classList.toggle('off', (k.top < m && k.bottom > m) || $('breath').getBoundingClientRect().bottom > m); nb.textContent = AR(Math.max(1, Math.round((m - b.top) / Math.max(1, s.top - b.top) * 40))); }
    window.addEventListener('scroll', function(){ if(!tk){ tk = true; requestAnimationFrame(up); } }, { passive:true }); up();
    $('up').onclick = function(){ if(calm){ scrollTo(0, 0); return; } var a = scrollY, t0 = performance.now(), T = 2200, stop = false; function halt(){ stop = true; } window.addEventListener('wheel', halt, { once:true, passive:true }); window.addEventListener('touchstart', halt, { once:true, passive:true });
      requestAnimationFrame(function go(ms){ if(stop){ return; } var k = Math.min(1, (ms - t0) / T), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; scrollTo({ top:a * (1 - e), behavior:'instant' }); if(k < 1){ requestAnimationFrame(go); } }); };
  })();

  /* ---------- السمك: سرب يسبح ويهرب من إصبعك ---------- */
  (function(){
    if(calm){ return; }
    var cv = $('fish'), x = cv.getContext('2d'), W, H, D, F = [], on = false, px = -999, py = -999, pt = 0, last = 0, sy = scrollY;
    function size(){ W = cv.clientWidth; H = cv.clientHeight; D = dpr(); cv.width = W * D; cv.height = H * D; var n = W < 700 ? 24 : 46; while(F.length < n){ var a = Math.random() * 6.3; F.push({ x:Math.random() * W, y:Math.random() * H, vx:Math.cos(a), vy:Math.sin(a) * .3, s:.6 + Math.random() * .9, p:Math.random() * 6 }); } F.length = n; }
    function loop(ms){
      if(!on){ return; } var dt = Math.min(2.5, (ms - last) / 16.7 || 1), ds = scrollY - sy; last = ms; sy = scrollY; x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H); x.fillStyle = 'rgba(255,243,220,.2)';
      F.forEach(function(f, i){
        var ax = 0, ay = 0, cx = 0, cy = 0, mx = 0, my = 0, c = 0;
        F.forEach(function(g, k){ if(k === i){ return; } var dx = g.x - f.x, dy = g.y - f.y, d = dx * dx + dy * dy; if(d < 12000){ c++; cx += dx; cy += dy; mx += g.vx; my += g.vy; if(d < 900){ ax -= dx * .004; ay -= dy * .004; } } });
        if(c){ ax += cx / c * .0005 + (mx / c - f.vx) * .03; ay += cy / c * .0005 + (my / c - f.vy) * .03; }
        ay -= f.vy * .02; ax += Math.sign(f.vx || 1) * .008;
        var qx = f.x - px, qy = f.y - py, q = Math.hypot(qx, qy); if(ms - pt < 700 && q < 150){ ax += qx / (q + 1) * .9 * (1 - q / 150); ay += qy / (q + 1) * .9 * (1 - q / 150); }
        f.vx += ax * dt; f.vy += ay * dt; var sp = Math.hypot(f.vx, f.vy), mxs = 1.5 + .4 * f.s; if(sp > mxs){ var k2 = 1 - Math.min(1, .06 * dt) * (1 - mxs / sp); f.vx *= k2; f.vy *= k2; }
        f.x += f.vx * dt; f.y += f.vy * dt - ds * (.2 + .22 * f.s); if(f.x < -40){ f.x = W + 40; } if(f.x > W + 40){ f.x = -40; } if(f.y < -40){ f.y += H + 80; } if(f.y > H + 40){ f.y -= H + 80; }
        f.p += .16 * dt * (1 + sp * .5); var L = 13 * f.s, w = Math.sin(f.p) * 4 * f.s;
        x.save(); x.translate(f.x, f.y); x.rotate(Math.atan2(f.vy, f.vx)); x.beginPath(); x.moveTo(L, 0); x.quadraticCurveTo(L * .2, -L * .62, -L * .9, w * .4); x.lineTo(-L * 1.7, -L * .5 + w); x.lineTo(-L * 1.45, w); x.lineTo(-L * 1.7, L * .5 + w); x.lineTo(-L * .9, w * .4); x.quadraticCurveTo(L * .2, L * .62, L, 0); x.fill(); x.restore();
      });
      requestAnimationFrame(loop);
    }
    function pm(e){ var t = e.touches ? e.touches[0] : e, b = cv.getBoundingClientRect(); if(t){ px = t.clientX - b.left; py = t.clientY - b.top; pt = performance.now(); } }
    size(); window.addEventListener('resize', size); window.addEventListener('pointermove', pm, { passive:true }); window.addEventListener('pointerdown', pm, { passive:true }); window.addEventListener('touchmove', pm, { passive:true });
    new IntersectionObserver(function(es){ var w = es[0].isIntersecting; if(w && !on){ on = true; last = performance.now(); sy = scrollY; requestAnimationFrame(loop); } on = w; }).observe($('dive'));
  })();
})();
