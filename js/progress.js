/* منصة جمال — «تقدمي»: يقرأ ما حفظه الموقع على جهاز الطالب فقط، ولا يرسل شيئًا */
(function(){
  'use strict';
  var root = document.getElementById('pg'); if(!root){ return; }
  var AR = function(n){ return String(n).replace(/\d/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); };
  function load(k, d){ try{ var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; }catch(e){ return d; } }
  var U = window.UNITS || [], seen = load('jmDive', {}) || {}, qz = load('jamalQuizV1', {}) || {}, ql = qz.lessons || {}, wrong = qz.wrong || [];
  var best = +(load('jmBest', 0) || 0), NAMES = ['', 'الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة'];

  var totL = 0, gotL = 0, tests = 0;
  var units = U.map(function(u){
    var n = u.lessons.length, got = u.lessons.filter(function(l){ return seen[l.url]; }).length; totL += n; gotL += got;
    var ks = Object.keys(ql).filter(function(k){ return k.indexOf('u' + u.id + 'l') === 0; }), sum = 0;
    ks.forEach(function(k){ sum += +ql[k].last || 0; tests += +ql[k].n || 0; });
    return { u:u, n:n, got:got, score:ks.length ? Math.round(sum / ks.length) : null, tried:ks.length };
  });

  var h = '<div class="pg-sum">' +
    (gotL ? '<div><b>' + AR(gotL) + '<small> من ' + AR(totL) + '</small></b><span>درس فتحته</span></div>' : '<div class="z0"><b>ما بديت للحين</b><span>عندك ' + AR(totL) + ' درسًا</span></div>') +
    (tests ? '<div><b>' + AR(tests) + '</b><span>مرة اختبرت فيها درسًا</span></div>' : '<div class="z0"><b>ما اختبرت للحين</b><span>اختبر نفسك</span></div>') +
    (best ? '<div><b>' + AR(best) + '</b><span>أفضل نتيجة في تحدي صح وخطأ</span></div>' : '<div class="z0"><b>ما لعبت للحين</b><span>تحدي صح وخطأ</span></div>') + '</div>';

  h += '<h2 class="pg-t">الوحدات</h2><ul class="pg-u">' + units.map(function(x){
    var p = x.n ? Math.round(x.got / x.n * 100) : 0, title = x.u.title.split(':')[0];
    return '<li style="--uc:var(--u' + x.u.id + ');--ut:var(--u' + x.u.id + 't)">' +
      '<span class="pg-b">الوحدة ' + NAMES[x.u.id] + '</span><h3>' + esc(title) + '</h3>' +
      '<div class="pg-bar" role="img" aria-label="فتحت ' + AR(x.got) + ' من ' + AR(x.n) + ' دروس"><i style="width:' + p + '%"></i></div>' +
      '<p>' + (x.got ? 'فتحت ' + AR(x.got) + ' من ' + AR(x.n) : 'ما فتحت دروسها للحين') + ' · ' + (x.score == null ? 'ما اختبرت فيها للحين' : 'آخر نتيجة في اختبر نفسك <b>' + AR(x.score) + '٪</b>') + '</p></li>';
  }).join('') + '</ul>';

  h += '<h2 class="pg-t">أسئلة غلطت فيها</h2>';
  if(wrong.length){
    h += '<p class="pg-n">آخر ' + AR(wrong.length) + ' سؤال غلطت فيه في «اختبر نفسك»، مع الجواب الصحيح.</p><ol class="pg-w">' + wrong.map(function(w){
      var m = /^u(\d)/.exec(w.k || ''), un = m ? 'الوحدة ' + NAMES[+m[1]] : '';
      return '<li><span>' + esc(un) + '</span><p>' + esc(w.q) + '</p>' + (w.a ? '<b>الجواب: ' + esc(w.a) + '</b>' : '') + '</li>';
    }).join('') + '</ol>';
  } else {
    h += '<p class="pg-n">ما فيه أسئلة غلط محفوظة للحين. لما تحل «اختبر نفسك» بتطلع هنا الأسئلة اللي غلطت فيها.</p>';
  }
  h += '<div class="pg-go"><a class="btn w" href="quiz.html">اختبر نفسك</a><a class="btn o" href="lessons.html">كمّل الدروس</a></div>' +
    '<p class="pg-n">هذا السجل محفوظ في هذا المتصفح بس، وما ينرسل لأحد. إذا فتحت الموقع من جهاز ثاني يبدأ السجل من جديد.</p>';
  root.innerHTML = h;
})();
