/* منصة جمال — عامل الخدمة: يحفظ الصفحات والعروض لتعمل بدون إنترنت */
var V = 'jm-v6';
var CORE = [
  'index.html', 'lessons.html', 'skills.html', 'games.html', 'quiz.html', 'contact.html', 'offline.html',
  'css/v2.css', 'css/page.css', 'css/fonts.css', 'css/museum-inner.css', 'css/fonts-alias.css', 'css/sea.css', 'css/hub.css', 'css/dive.css', 'css/solutions.css', 'css/lesson-poster.css',
  'js/v2.js', 'js/search.js', 'js/units.js', 'js/extras.js', 'js/lesson-frame.js', 'js/museum-icons.js', 'js/search-index.js', 'js/kmap.js', 'js/result-card.js', 'js/dive.js', 'js/dhow.js', 'js/art.js', 'js/breath-q.js', 'js/flat-icons.js',
  'js/vendor/gsap.min.js', 'js/vendor/ScrollTrigger.min.js',
  'fonts/plex-ar-400.woff2', 'fonts/plex-ar-500.woff2', 'fonts/plex-ar-600.woff2', 'fonts/plex-ar-700.woff2', 'fonts/plex-la-400.woff2', 'fonts/plex-la-600.woff2', 'fonts/rakkas-ar.woff2',
  'img/icon-192.png', 'img/art/book.svg', 'img/art/box.svg', 'img/art/caravan.svg', 'img/art/minaret.svg', 'img/art/amphora.svg', 'img/art/stamp.svg', 'img/art/flag.svg', 'img/art/magnify.svg', 'img/art/scales.svg', 'img/art/sheet.svg', 'img/art/car.svg', 'img/art/checkers.svg', 'img/art/compass.svg', 'img/art/dice.svg', 'img/art/gavel.svg', 'img/art/hourglass.svg', 'img/art/pearl.svg', 'img/art/pin.svg', 'img/art/watch.svg', 'img/art/xo.svg', 'manifest.webmanifest',
  'img/q/r15.webp', 'img/q/r16.webp', 'img/q/r17.webp', 'img/q/r07.webp', 'img/q/r08.webp', 'img/q/r09.webp', 'img/q/r10.webp', 'img/q/r11.webp', 'img/q/r12.webp', 'img/q/r13.webp', 'img/q/r14.webp', 'img/q/un.webp', 'img/q/arab.webp', 'img/q/univ.webp', 'img/q/map.webp', 'img/q/library.webp', 'img/q/flag.webp', 'img/q/jarir.webp'
];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(V).then(function(c){ return Promise.all(CORE.map(function(u){ return c.add(u).catch(function(){}); })); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  if(self.registration.navigationPreload){ self.registration.navigationPreload.enable().catch(function(){}); }
  e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k.indexOf('jm-')===0 && k!==V; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); }));
});
var PRE = {}, UPD = {};
function same(u){ return u.origin === self.location.origin; }
self.addEventListener('fetch', function(e){
  var r = e.request; if(r.method !== 'GET'){ return; }
  var u = new URL(r.url); if(!same(u) || u.pathname.indexOf('/.netlify/') === 0){ return; }
  var key = u.origin + u.pathname;
  /* طلب «تحميل مسبق» عند لمس الرابط: نحفظ نتيجته لحظيًا ليستخدمها الانتقال الفعلي بدل طلب ثانٍ */
  if(r.mode !== 'navigate' && r.headers.get('X-JM-Prefetch') === '1'){
    var pf = fetch(u.href, { credentials:'same-origin' });
    PRE[key] = { t:Date.now(), p:pf.then(function(res){ return res.clone(); }) };
    e.respondWith(pf.then(function(res){ return res.clone(); }));
    return;
  }
  if(r.mode === 'navigate' || /\.html$|\/$/.test(u.pathname)){
    var hit = PRE[key]; delete PRE[key];
    var fresh = function(){ return Promise.resolve(e.preloadResponse).then(function(pre){ return pre || fetch(r); }); };
    /* الصفحات: المحفوظة تظهر فورًا، والنسخة الأحدث تُجلب في الخلفية؛ وإن تغيّرت يظهر للزائر زر «تحديث» */
    e.respondWith(caches.match(key).then(function(m){
      if(m && r.mode === 'navigate'){
        var mc = m.clone();
        e.waitUntil(fresh().then(function(res){
          if(!res || !res.ok){ return; }
          var a = mc.headers.get('etag'), b = res.headers.get('etag'), cp = res.clone();
          var diff = (a && b) ? Promise.resolve(a !== b) : Promise.all([mc.text(), res.clone().text()]).then(function(t){ return t[0] !== t[1]; });
          return diff.then(function(changed){
            return caches.open(V).then(function(c){ return c.put(key, cp); }).then(function(){
              if(changed){ var p = u.pathname; UPD[p] = 1; return self.clients.matchAll({ type:'window' }).then(function(cs){ cs.forEach(function(cl){ cl.postMessage({ type:'jm-updated', path:p }); }); }); }
            });
          });
        }).catch(function(){}));
        return m;
      }
      var netP = (hit && Date.now() - hit.t < 20000) ? hit.p.catch(fresh) : fresh();
      return netP.then(function(res){ if(res.ok){ var cp = res.clone(); caches.open(V).then(function(c){ c.put(key, cp); }); } return res; })
        .catch(function(){ return m || caches.match(u.origin + u.pathname.replace(/\/$/, '/index.html')).then(function(m2){ return m2 || caches.match('offline.html'); }); });
    }));
    return;
  }
  /* ملفات التنسيق والبرمجة المختومة ببصمة (?v=): من الذاكرة فورًا؛ أي تعديل يغيّر البصمة فتُجلب النسخة الجديدة */
  if(/\.(css|js)$/.test(u.pathname) && /[?&]v=/.test(u.search)){
    var vk = u.origin + u.pathname + u.search;
    e.respondWith(caches.match(vk).then(function(m){
      return m || fetch(r).then(function(res){ if(res.ok){ var cp = res.clone(); caches.open(V).then(function(c){
        c.keys().then(function(ks){ ks.forEach(function(k){ var ku = new URL(k.url); if(ku.pathname === u.pathname && ku.search !== u.search){ c.delete(k); } }); });
        c.put(vk, cp); }); } return res; }).catch(function(){ return caches.match(key); });
    }));
    return;
  }
  /* ملفات التنسيق والبرمجة بلا بصمة: الشبكة أولًا حتى لا يظهر تصميم قديم */
  if(/\.(css|js|json|webmanifest)$/.test(u.pathname)){
    e.respondWith(fetch(r).then(function(res){ if(res.ok){ var cp=res.clone(); caches.open(V).then(function(c){ c.put(key,cp); }); } return res; }).catch(function(){ return caches.match(key); }));
    return;
  }
  /* الخطوط: لا تتغير أبدًا، فتُقدَّم من الذاكرة دون أي طلب */
  if(/\.(woff2?|ttf|otf)$/.test(u.pathname)){
    e.respondWith(caches.match(key).then(function(m){ return m || fetch(r).then(function(res){ if(res.ok){ var cp = res.clone(); caches.open(V).then(function(c){ c.put(key, cp); }); } return res; }); }));
    return;
  }
  /* الصور: المحفوظ فورًا، مع تحديثه في الخلفية */
  e.respondWith(caches.match(key).then(function(m){
    var net = fetch(r).then(function(res){ if(res.ok){ var cp = res.clone(); caches.open(V).then(function(c){ c.put(key, cp); }); } return res; }).catch(function(){ return m; });
    return m || net;
  }));
});
/* تحميل قائمة صفحات كاملة (مع ملفاتها المحلية) عند طلب «تشغيل بدون إنترنت» */
self.addEventListener('message', function(e){
  var d = e.data || {};
  if(d.type === 'jm-check'){ if(UPD[d.path] && e.source){ delete UPD[d.path]; e.source.postMessage({ type:'jm-updated', path:d.path }); } return; }
  if(d.type !== 'cache-all' || !d.urls){ return; }
  var src = e.source, done = 0, total = d.urls.length;
  caches.open(V).then(function(c){
    function one(url){
      return fetch(url, { cache:'reload' }).then(function(res){
        if(!res.ok){ return; }
        var cp = res.clone(); c.put(new URL(url, self.location).href.split('#')[0].split('?')[0], cp);
        if(!/\.html$/.test(url)){ return; }
        return res.text().then(function(h){
          var base = new URL(url, self.location), subs = [], re = /(?:src|href)="(?!https?:|data:|#|mailto:)([^"#?]+)"/g, m;
          while((m = re.exec(h))){ var a = new URL(m[1], base); if(same(a) && !/\.html$/.test(a.pathname)){ subs.push(a.href); } }
          return Promise.all(subs.map(function(s){ return c.match(s).then(function(x){ return x || fetch(s).then(function(r2){ if(r2.ok){ return c.put(s, r2); } }).catch(function(){}); }); }));
        });
      }).catch(function(){}).then(function(){ done++; if(src){ src.postMessage({ type:'cache-progress', done:done, total:total }); } });
    }
    var i = 0; function next(){ if(i >= d.urls.length){ return Promise.resolve(); } var u = d.urls[i++]; return one(u).then(next); }
    return Promise.all([next(), next(), next()]);
  }).then(function(){ if(src){ src.postMessage({ type:'cache-done', total:total }); } });
});
