/* منصة جمال — لوحة الإحصائيات */
(function(){
  'use strict';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n){ return String(n).replace(/[0-9]/g, function(d){ return AR.charAt(+d); }); }
  function fmt(n){ return ar(Math.round(n).toLocaleString('en-US')); }
  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); }
  var KEY = 'jmStatsKey', DATA = null, RANGE = 7;

  /* أسماء الصفحات */
  var NAMES = { '/':'الرئيسية', '/lessons':'الدروس', '/quiz':'اختبر نفسك', '/skills':'المهارات', '/games':'الألعاب', '/contact':'تواصل معنا', '/ask':'اسأل الكتاب', '/404':'صفحة غير موجودة', '/offline':'بدون إنترنت' };
  try{
    (window.UNITS || []).forEach(function(u){ u.lessons.forEach(function(l){ NAMES['/' + l.url.replace(/\.html$/, '')] = 'درس: ' + l.title; }); });
    (window.GAMES || []).forEach(function(g){ NAMES['/' + String(g.u).replace(/\.html$/, '')] = 'لعبة: ' + g.t; });
    (window.SKILLS || []).forEach(function(s){ NAMES['/' + String(s.u).replace(/\.html$/, '')] = 'مهارة: ' + s.t; });
  }catch(e){}
  function pname(p){ return NAMES[p] || (/^\/solutions\//.test(p) ? 'حلول: ' + p.split('/').pop() : p); }
  var DEV = { phone:'جوال', tablet:'آيباد / تابلت', pc:'كمبيوتر' };
  var REF = { 'direct':'مباشر / واتساب / رابط محفوظ', 'google.com':'جوجل', 'instagram.com':'إنستقرام', 't.co':'إكس (تويتر)', 'x.com':'إكس (تويتر)', 'facebook.com':'فيسبوك', 'teams.microsoft.com':'تيمز', 'tiktok.com':'تيك توك', 'snapchat.com':'سناب شات', 'bing.com':'بينغ', 'youtube.com':'يوتيوب' };
  function rname(r){ if(REF[r]){ return REF[r]; } if(/google\./.test(r)){ return 'جوجل'; } if(/teams|microsoft|office/.test(r)){ return 'تيمز'; } return r; }

  function getKey(){ try{ return localStorage.getItem(KEY) || ''; }catch(e){ return ''; } }
  function setKey(k){ try{ if(k){ localStorage.setItem(KEY, k); } else { localStorage.removeItem(KEY); } }catch(e){} }

  function load(k){
    $('err').textContent = '';
    return fetch('/.netlify/functions/stats?days=60', { headers:{ 'x-key':k }, cache:'no-store' }).then(function(r){
      if(r.status === 401){ throw new Error('auth'); }
      if(!r.ok){ throw new Error('net'); }
      return r.json();
    }).then(function(d){ DATA = d; setKey(k); $('lock').hidden = true; $('dash').hidden = false; render(); })
    .catch(function(e){
      $('dash').hidden = true; $('lock').hidden = false;
      $('err').textContent = e.message === 'auth' ? 'الرمز غير صحيح' : 'تعذّر الاتصال، حاول مرة أخرى';
      if(e.message === 'auth'){ setKey(''); }
    });
  }

  function dayList(n){
    var out = [], t = new Date(DATA.today + 'T12:00:00Z');
    for(var i = n - 1; i >= 0; i--){ var d = new Date(t.getTime() - i * 864e5); out.push(d.toISOString().slice(0, 10)); }
    return out;
  }
  function sum(keys){
    var s = { v:0, u:0, nw:0, p:{}, dv:{}, rf:{}, h:new Array(24).fill(0) };
    keys.forEach(function(k){
      var d = DATA.days[k]; if(!d){ return; }
      s.v += d.v || 0; s.u += d.u || 0; s.nw += d.nw || 0;
      ['p', 'dv', 'rf'].forEach(function(f){ Object.keys(d[f] || {}).forEach(function(x){ s[f][x] = (s[f][x] || 0) + d[f][x]; }); });
      (d.h || []).forEach(function(c, i){ s.h[i] += c || 0; });
    });
    return s;
  }
  function list(el, obj, namer, max){
    var arr = Object.keys(obj).map(function(k){ return [k, obj[k]]; }).filter(function(x){ return x[1] > 0; }).sort(function(a, b){ return b[1] - a[1]; }).slice(0, max || 8);
    var tot = arr.reduce(function(a, x){ return a + x[1]; }, 0), top = arr.length ? arr[0][1] : 1;
    el.innerHTML = arr.length ? arr.map(function(x){
      var pct = tot ? Math.round(x[1] / tot * 100) : 0;
      return '<div class="st-row"><span class="n">' + esc(namer(x[0])) + '</span><span class="c">' + fmt(x[1]) + ' <small style="color:var(--tx3);font-weight:500">(' + ar(pct) + '٪)</small></span><span class="b"><i style="width:' + Math.max(3, x[1] / top * 100) + '%"></i></span></div>';
    }).join('') : '<p class="st-empty">لا توجد بيانات بعد.</p>';
  }
  function bars(el, labels, vals, opt){
    var W = 720, H = 220, pl = 34, pb = 26, pt = 12, n = vals.length, mx = Math.max(1, Math.max.apply(null, vals));
    var step = Math.pow(10, Math.floor(Math.log10(mx))); var top = Math.ceil(mx / step) * step; if(top / step > 6){ step *= 2; top = Math.ceil(mx / step) * step; }
    var bw = (W - pl - 8) / n, g = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opt.title) + '"><defs><linearGradient id="stG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8B5CF6"/><stop offset="1" stop-color="#FF5E7E"/></linearGradient></defs>';
    for(var y = 0; y <= top; y += step){ var yy = pt + (H - pt - pb) * (1 - y / top); g += '<line class="gl" x1="' + pl + '" x2="' + W + '" y1="' + yy + '" y2="' + yy + '"/><text class="ax" x="' + (pl - 6) + '" y="' + (yy + 4) + '" text-anchor="end">' + ar(y) + '</text>'; }
    vals.forEach(function(v, i){
      var x = W - 8 - (i + 1) * bw, h = (H - pt - pb) * v / top; /* من اليمين لليسار */
      g += '<rect class="bar" x="' + (x + bw * .16) + '" y="' + (H - pb - h) + '" width="' + (bw * .68) + '" height="' + Math.max(h, v ? 2 : 0) + '" rx="' + Math.min(5, bw * .3) + '"><title>' + esc(labels[i]) + ': ' + ar(v) + '</title></rect>';
      if(opt.every && i % opt.every === 0){ g += '<text class="ax" x="' + (x + bw / 2) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(opt.short(labels[i], i)) + '</text>'; }
    });
    el.innerHTML = g + '</svg>';
  }

  function render(){
    var days = dayList(RANGE), prev = dayList(RANGE * 2).slice(0, RANGE), s = sum(days), ps = sum(prev);
    $('k-u').textContent = fmt(s.u); $('k-v').textContent = fmt(s.v); $('k-n').textContent = fmt(s.nw);
    $('k-r').textContent = s.u ? ar((s.v / s.u).toFixed(1)) : '٠';
    function cmp(a, b){ if(!b){ return RANGE === 1 ? 'منذ منتصف الليل' : ''; } var d = Math.round((a - b) / b * 100); return (d >= 0 ? '▲ ' : '▼ ') + ar(Math.abs(d)) + '٪ عن الفترة السابقة'; }
    $('k-u2').textContent = cmp(s.u, ps.u); $('k-v2').textContent = cmp(s.v, ps.v);
    var cd = dayList(Math.max(RANGE, 14));
    $('ch-t').textContent = 'آخر ' + ar(cd.length) + ' يومًا';
    bars($('chart'), cd, cd.map(function(k){ return (DATA.days[k] || {}).u || 0; }), { title:'الزوار يوميًا', every: cd.length > 31 ? 7 : (cd.length > 14 ? 3 : 1), short:function(l){ var p = l.split('-'); return ar(+p[2]) + '/' + ar(+p[1]); } });
    list($('pages'), s.p, pname, 10);
    list($('dev'), s.dv, function(k){ return DEV[k] || k; });
    list($('refs'), s.rf, rname, 6);
    bars($('hours'), s.h.map(function(_, i){ return 'الساعة ' + i; }), s.h, { title:'أوقات الزيارة', every:3, short:function(l, i){ var h = i % 12 || 12; return ar(h) + (i < 12 ? 'ص' : 'م'); } });
  }

  $('lock').addEventListener('submit', function(e){ e.preventDefault(); var k = $('pin').value.trim(); if(k){ load(k); } });
  $('rng').addEventListener('click', function(e){ var b = e.target.closest('button'); if(!b){ return; } RANGE = +b.dataset.d; [].forEach.call(this.children, function(x){ x.setAttribute('aria-pressed', String(x === b)); }); render(); });
  $('ref').onclick = function(){ load(getKey()); };
  $('out').onclick = function(){ setKey(''); location.reload(); };
  var me = $('me'); try{ me.checked = localStorage.getItem('jmNoTrack') === '1'; }catch(e){}
  me.onchange = function(){ try{ if(me.checked){ localStorage.setItem('jmNoTrack', '1'); } else { localStorage.removeItem('jmNoTrack'); } }catch(e){} };
  var k = getKey(); if(k){ load(k); } else { $('lock').hidden = false; }
})();
