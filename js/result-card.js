/* منصة جمال — بطاقة نتيجة «اختبر نفسك» ورمز التحقق
   تُرسم الصورة على جهاز الطالب نفسه، ولا يُرسل شيء لأي خادم. */
(function(){
  'use strict';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function arn(n){ return String(n).replace(/[0-9]/g, function(d){ return AR.charAt(+d); }); }
  function enDigits(s){ return String(s).replace(/[٠-٩]/g, function(d){ return AR.indexOf(d); }).replace(/[۰-۹]/g, function(d){ return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }); }

  /* ---------- رمز التحقق ---------- */
  var SALT = 'jm·edu·2026·ج';
  var ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; /* بلا 0 و1 و O و I و L */
  function normName(s){
    return String(s || '').replace(/[ً-ٰٟـ]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/\s+/g, ' ').trim().toLowerCase();
  }
  function h53(str){
    var a = 0xdeadbeef, b = 0x41c6ce57;
    for(var i = 0; i < str.length; i++){ var c = str.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
    b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return 4294967296 * (2097151 & b) + (a >>> 0);
  }
  function dayKey(d){ return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
  function code(name, pct, n, day){
    var x = h53(SALT + '|' + normName(name) + '|' + pct + '|' + n + '|' + day), s = '';
    for(var i = 0; i < 5; i++){ s += ABC.charAt(x % ABC.length); x = Math.floor(x / ABC.length); }
    return 'JM-' + s;
  }
  function cleanCode(c){ c = enDigits(c).toUpperCase().replace(/[^0-9A-Z]/g, ''); if(c.indexOf('JM') === 0){ c = c.slice(2); } return 'JM-' + c; }
  /* يبحث عن مطابقة: الاسم والنسبة من الصورة، والتاريخ وعدد الأسئلة يُجرَّبان تلقائيًا */
  function verify(name, pct, c, days){
    c = cleanCode(c); pct = parseInt(enDigits(pct), 10);
    if(isNaN(pct)){ return null; }
    var d = new Date(); d.setHours(12, 0, 0, 0);
    for(var k = 0; k <= (days || 400); k++){
      var dk = dayKey(d);
      for(var n = 1; n <= 150; n++){ if(code(name, pct, n, dk) === c){ return { day:new Date(d.getTime()), n:n }; } }
      d.setDate(d.getDate() - 1);
    }
    return null;
  }
  window.JMCode = { code:code, verify:verify, dayKey:dayKey, arn:arn, enDigits:enDigits };

  /* ---------- التاريخ بالعربي ---------- */
  var DAYS = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  var MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  function dateAr(d){ return DAYS[d.getDay()] + ' ' + arn(d.getDate()) + ' ' + MONTHS[d.getMonth()] + ' ' + arn(d.getFullYear()); }
  function timeAr(d){ var h = d.getHours(), m = d.getMinutes(), p = h < 12 ? 'ص' : 'م'; h = h % 12 || 12; return arn(h) + ':' + arn(m < 10 ? '0' + m : m) + ' ' + p; }
  window.JMCode.dateAr = dateAr;

  /* ---------- الرسم ---------- */
  var W = 1080, H = 1350, F = '"Plex Ar","IBM Plex Sans Arabic",Tahoma,sans-serif';
  var FD = 'Rakkas,' + F, SHIP = new Image(); SHIP.src = 'img/hero/obj/dhow.webp';
  function font(w, s){ return w + ' ' + s + 'px ' + F; }
  function rr(x, y, w, h, r){ var c = this; c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function wrap(c, text, maxW, maxLines){
    var words = String(text).split(/\s+/), lines = [], cur = '';
    words.forEach(function(w){ var t = cur ? cur + ' ' + w : w; if(c.measureText(t).width > maxW && cur){ lines.push(cur); cur = w; } else { cur = t; } });
    if(cur){ lines.push(cur); }
    if(lines.length > maxLines){ lines = lines.slice(0, maxLines); var l = lines[maxLines - 1]; while(c.measureText(l + '…').width > maxW && l.length){ l = l.slice(0, -1); } lines[maxLines - 1] = l + '…'; }
    return lines;
  }
  function fit(c, text, w, size, min, maxW){ var s = size; c.font = font(w, s); while(c.measureText(text).width > maxW && s > min){ s -= 2; c.font = font(w, s); } return s; }

  function draw(d){
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'); c.rr = rr;
    c.direction = 'rtl'; c.textBaseline = 'alphabetic';
    /* الغروب: السماء والشمس والبحر، ألوان مصمتة */
    var SEA = 800, CX = W / 2, L = 76, R = W - 76, INK = '#5A1712', CR = '#FFF3DC';
    c.fillStyle = '#E2622B'; c.fillRect(0, 0, W, H);
    /* الشمس تحمل النسبة، والحلقة حولها بقدر النتيجة */
    var cy = 560, r = 196;
    c.beginPath(); c.arc(CX, cy, r, 0, Math.PI * 2); c.fillStyle = '#FFC24A'; c.fill();
    c.beginPath(); c.arc(CX, cy, r + 30, 0, Math.PI * 2); c.lineWidth = 14; c.strokeStyle = 'rgba(90,23,18,.22)'; c.stroke();
    if(d.pct > 0){ c.beginPath(); c.arc(CX, cy, r + 30, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(d.pct, 100) / 100); c.strokeStyle = CR; c.stroke(); }
    function sea(y, amp, col, sh){ c.beginPath(); c.moveTo(0, y); for(var x = 0; x <= W; x += 12){ c.lineTo(x, y + Math.sin(x / 74 + sh) * amp); } c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fillStyle = col; c.fill(); }
    sea(SEA, 12, '#1C9AA0', 0);
    if(SHIP.complete && SHIP.naturalWidth){ var sw = 230, sh2 = sw * SHIP.naturalHeight / SHIP.naturalWidth; c.drawImage(SHIP, 96, SEA + 26 - sh2, sw, sh2); }
    sea(SEA + 16, 12, '#0F7780', 1.7); sea(SEA + 346, 14, '#09545F', .6);

    /* الرأس: الشعار والاسم والتاريخ */
    c.beginPath(); c.arc(R - 34, 112, 34, 0, Math.PI * 2); c.fillStyle = INK; c.fill();
    c.fillStyle = CR; c.font = '400 40px ' + FD; c.textAlign = 'center'; c.fillText('ج', R - 34, 122);
    c.textAlign = 'right'; c.fillStyle = INK; c.font = '400 42px ' + FD; c.fillText('منصة جمال التعليمية', R - 84, 112);
    c.font = font(600, 23); c.fillText('نتيجة «اختبر نفسك»', R - 84, 148);
    c.textAlign = 'left'; c.font = font(600, 23); c.fillText(dateAr(d.date), L, 112); c.fillText(timeAr(d.date), L, 146);

    /* الطالب */
    c.textAlign = 'center';
    fit(c, d.name, 700, 62, 38, W - 180); c.fillStyle = CR; c.fillText(d.name, CX, 250);
    if(d.cls){ c.font = font(600, 28); c.fillText(d.cls, CX, 298); }

    /* النسبة والحكم */
    c.fillStyle = INK; c.font = '400 170px ' + FD; c.fillText(arn(d.pct) + '٪', CX, cy + 52);
    c.fillStyle = CR; c.font = '400 76px ' + FD; c.fillText(d.verdict, CX, 938);
    c.font = font(600, 30); c.fillText('الإجابات الكاملة: ' + arn(d.full) + ' من ' + arn(d.n), CX, 994);

    /* الدرس أو الوحدة */
    c.font = font(600, 25); c.fillStyle = '#FFC24A'; c.fillText(d.kick, CX, 1062);
    c.font = font(700, 36); c.fillStyle = CR;
    wrap(c, d.title, W - 220, 1).forEach(function(t){ c.fillText(t, CX, 1112); });

    /* التذييل */
    c.font = font(700, 30); c.fillStyle = CR; c.fillText('jamaledu.com', CX, H - 110);
    c.font = font(600, 24); c.direction = 'ltr'; c.fillText(d.code, CX, H - 68); c.direction = 'rtl';
    return cv;
  }

  /* ---------- النافذة ---------- */
  var ST = 'jamalStudent';
  function getMe(){ try{ var o = JSON.parse(localStorage.getItem(ST) || '{}'); return o && typeof o === 'object' ? o : {}; }catch(e){ return {}; } }
  function setMe(o){ try{ localStorage.setItem(ST, JSON.stringify(o)); }catch(e){} }
  var css = '\
.rc-back{position:fixed;inset:0;z-index:200;background:rgba(4,33,42,.78);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .25s;font-family:var(--f)}\
.rc-back.on{opacity:1}\
.rc-sh{width:min(520px,100%);max-height:92vh;overflow:auto;background:var(--bg2);color:var(--tx);border-radius:18px 18px 0 0;padding:22px max(20px,env(safe-area-inset-left,0px)) calc(22px + env(safe-area-inset-bottom,0px));transform:translateY(30px);transition:transform .35s cubic-bezier(.2,.8,.2,1)}\
.rc-back.on .rc-sh{transform:none}\
@media (min-width:700px){.rc-back{align-items:center}.rc-sh{border-radius:18px}}\
.rc-hd{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}\
.rc-hd h3{margin:0;font-size:1.15rem;font-weight:700}\
.rc-x{width:40px;height:40px;border-radius:50%;border:0;background:var(--bg3);color:var(--tx);font-size:1.3rem;cursor:pointer;box-shadow:0 0 0 1px var(--ln)}\
.rc-f{display:grid;gap:12px}\
.rc-f label{display:grid;gap:6px;font-weight:600;font-size:.92rem;min-width:0}\
.rc-f input{width:100%;min-width:0;font:inherit;font-size:16px;color:var(--tx);background:var(--bg);border:1px solid var(--ln);border-radius:14px;padding:12px 14px;outline:none}\
.rc-f input:focus{border-color:var(--tx);box-shadow:0 0 0 3px var(--sun)}\
.rc-err{color:#F43F5E;font-size:.88rem;min-height:1.2em}\
.rc-pv{display:block;width:100%;height:auto;border-radius:18px;margin:4px 0 12px;box-shadow:0 0 0 1px var(--ln)}\
.rc-bt{display:flex;flex-wrap:wrap;gap:10px}\
.rc-b{flex:1 1 160px;min-height:50px;border-radius:10px;border:0;cursor:pointer;font:inherit;font-weight:700;font-size:1rem;background:var(--tx);color:var(--bg);text-align:center;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}\
.rc-b.alt{background:transparent;color:var(--tx);box-shadow:inset 0 0 0 1.5px var(--ln)}\
.rc-hint{font-size:.85rem;color:var(--tx3);line-height:1.8;margin:10px 0 0;text-align:center}\
.rc-open{background:#C2461A !important;color:#fff !important}';
  function addCss(){ if(document.getElementById('rc-css')){ return; } var s = document.createElement('style'); s.id = 'rc-css'; s.textContent = css; document.head.appendChild(s); }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(ch){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[ch]; }); }

  function open(res){
    addCss();
    var me = getMe(), last = document.activeElement;
    var back = document.createElement('div'); back.className = 'rc-back';
    back.innerHTML = '<div class="rc-sh" role="dialog" aria-modal="true" aria-labelledby="rc-t"><div class="rc-hd"><h3 id="rc-t">أرسل نتيجتك لمعلمك</h3><button type="button" class="rc-x" aria-label="إغلاق">×</button></div><div class="rc-body"></div></div>';
    document.body.appendChild(back);
    var body = back.querySelector('.rc-body');
    function close(){ back.classList.remove('on'); document.removeEventListener('keydown', onKey); setTimeout(function(){ back.remove(); if(last && last.focus){ last.focus(); } }, 250); }
    function onKey(e){ if(e.key === 'Escape'){ close(); } }
    document.addEventListener('keydown', onKey);
    back.querySelector('.rc-x').onclick = close;
    back.addEventListener('click', function(e){ if(e.target === back){ close(); } });
    requestAnimationFrame(function(){ back.classList.add('on'); });

    function form(){
      body.innerHTML = '<form class="rc-f" novalidate><label>اسمك الثلاثي<input name="n" maxlength="40" autocomplete="name" value="' + esc(me.name || '') + '" placeholder="مثال: محمد أحمد الكندري"></label>' +
        '<label>الصف والشعبة<input name="c" maxlength="20" value="' + esc(me.cls || '') + '" placeholder="مثال: ١٠/٣"></label>' +
        '<div class="rc-err" aria-live="polite"></div><button class="rc-b" type="submit">أنشئ صورة النتيجة</button>' +
        '<p class="rc-hint">يُحفظ اسمك على جهازك فقط حتى لا تكتبه كل مرة.</p></form>';
      var f = body.querySelector('form');
      if(!me.name){ setTimeout(function(){ f.n.focus(); }, 300); }
      f.onsubmit = function(e){
        e.preventDefault();
        var n = f.n.value.replace(/\s+/g, ' ').trim(), cl = f.c.value.replace(/\s+/g, ' ').trim();
        if(n.split(' ').length < 2){ body.querySelector('.rc-err').textContent = 'اكتب اسمك كاملًا حتى يعرفك معلمك.'; f.n.focus(); return; }
        me = { name:n, cls:cl }; setMe(me); make();
      };
    }
    function make(){
      body.innerHTML = '<p class="rc-hint">جارٍ تجهيز الصورة…</p>';
      var fonts = document.fonts ? Promise.all(['700 40px "Plex Ar"', '600 40px "Plex Ar"', '500 40px "Plex Ar"', '400 40px "Plex Ar"'].map(function(f){ return document.fonts.load(f, 'منصة jm'); })).catch(function(){}) : Promise.resolve();
      fonts.then(function(){
        var now = new Date();
        var d = { name:me.name, cls:me.cls ? 'الصف ' + me.cls : '', pct:res.pct, n:res.n, full:res.full, verdict:res.verdict, kick:res.kick, title:res.title, date:now,
          code:code(me.name, res.pct, res.n, dayKey(now)) };
        var cv = draw(d);
        cv.toBlob(function(blob){
          var url = URL.createObjectURL(blob), fname = 'نتيجة-' + me.name.split(' ')[0] + '.png';
          var file = null; try{ file = new File([blob], fname, { type:'image/png' }); }catch(e){}
          var canShare = !!(file && navigator.canShare && navigator.canShare({ files:[file] }));
          body.innerHTML = '<img class="rc-pv" alt="صورة نتيجتك" src="' + url + '">' +
            '<div class="rc-bt">' + (canShare ? '<button type="button" class="rc-b rc-open" data-a="share">أرسلها (تيمز أو غيره)</button>' : '') +
            '<a class="rc-b' + (canShare ? ' alt' : ' rc-open') + '" href="' + url + '" download="' + esc(fname) + '">حفظ الصورة</a>' +
            '<button type="button" class="rc-b alt" data-a="edit">تعديل الاسم</button></div>' +
            '<p class="rc-hint">' + (canShare ? 'اضغط «أرسلها» واختر تيمز، ثم أرسلها في محادثة معلمك.' : 'احفظ الصورة، ثم أرفقها في محادثة معلمك على تيمز.') + '</p>';
          var sh = body.querySelector('[data-a=share]');
          if(sh){ sh.onclick = function(){ navigator.share({ files:[file], title:'نتيجتي في اختبر نفسك' }).catch(function(){}); }; }
          body.querySelector('[data-a=edit]').onclick = form;
        }, 'image/png');
      });
    }
    if(me.name){ make(); } else { form(); }
  }
  window.JMResult = { open:open, draw:draw };
})();
