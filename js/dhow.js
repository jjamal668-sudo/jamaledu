/* منصة جمال — البوم الكويتي: رسم حي بالكود، الشراع ينتفخ والعلم يرفرف.
   JMDhow(ctx, عرض البدن, الزمن, السرعة) — نقطة الأصل عند خط الماء، والمقدمة لليسار */
window.JMDhow = function(c, w, t, v){
  var k = w / 400, sp = Math.max(-1, Math.min(1, v || 0)), wind = 13 + 9 * Math.sin(t * 1.1) + 5 * Math.sin(t * 2.3) + 22 * Math.abs(sp);
  c.save(); c.scale(k, k); c.lineCap = 'round'; c.lineJoin = 'round';
  function P(d, f){ c.fillStyle = f; c.fill(new Path2D(d)); }
  function L(d, s, lw){ c.strokeStyle = s; c.lineWidth = lw; c.stroke(new Path2D(d)); }
  /* العلم على المؤخرة */
  L('M176 -66V-152', '#5A1712', 5);
  var i, FW = 60, FH = 34; function fy0(d){ return -150 + Math.sin(t * 5 - d * .13) * 5 * d / FW; }
  function band(d0, d1, top, bot, col){ c.fillStyle = col; c.beginPath(); for(i = d0; i <= d1; i += 3){ c.lineTo(174 - i, fy0(i) + top(i)); } for(i = d1; i >= d0; i -= 3){ c.lineTo(174 - i, fy0(i) + bot(i)); } c.closePath(); c.fill(); }
  function K(n){ return function(){ return n; }; }
  band(0, FW, K(0), K(FH), '#FFFFFF'); band(0, FW, K(0), K(FH / 3), '#0B7A3E'); band(0, FW, K(FH * 2 / 3), K(FH), '#CE1126');
  band(0, 15, function(d){ return d / 15 * FH / 3; }, function(d){ return FH - d / 15 * FH / 3; }, '#111111');
  /* الحبال والدقل */
  L('M-14 -34L-42 -250', '#5A1712', 11); L('M-41 -240L150 -68M-41 -240L-176 -74', 'rgba(90,23,18,.7)', 2.5);
  /* الشراع: حافته الخلفية وبطنه يتحركان مع الهواء */
  var a = [-158, -98], b = [102, -292], s = [104, -66], e = [-146, -68], bx = 128 - wind * 2.1, fy = -44 - wind * .7;
  function sail(){ c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(-40, -208, b[0], b[1]); c.quadraticCurveTo(bx, -170, s[0], s[1]); c.quadraticCurveTo(-20, fy, e[0], e[1]); c.closePath(); }
  c.fillStyle = '#FFF3DC'; sail(); c.fill(); c.save(); sail(); c.clip();
  c.strokeStyle = '#E7C79A'; c.lineWidth = 4; for(i = 0; i < 6; i++){ var z = i / 6; c.beginPath(); c.moveTo(-150 + z * 290, -90 - z * 220); c.quadraticCurveTo(-140 + z * 300 - wind * 1.4, -100 - z * 60, -128 + z * 262, -30); c.stroke(); }
  c.fillStyle = 'rgba(226,98,43,.9)'; c.beginPath(); c.moveTo(-170, -64); c.quadraticCurveTo(-20, fy - 30, 124, -98); c.lineTo(124, -40); c.lineTo(-170, -20); c.closePath(); c.fill(); c.restore();
  L('M-176 -86Q-44 -204 112 -302', '#7A3A12', 10);
  /* البدن */
  P('M-206 -98L-194 -104L-88 14H132L170 -80C96 -42 10 -30 -60 -38C-104 -43 -144 -56 -176 -76z', '#7A3A12');
  P('M-176 -76C-144 -56 -104 -43 -60 -38C10 -30 96 -42 170 -80L165 -67C96 -30 10 -18 -62 -26C-102 -31 -136 -42 -162 -60z', '#FFF3DC');
  L('M-134 -36C-96 -12 60 2 152 -46M-108 -10C-70 6 60 14 142 -20', '#5A1712', 3.5);
  L('M-88 12L-204 -112', '#5A1712', 13); L('M-190 -97L-204 -112', '#FFF3DC', 13);
  L('M168 -78L132 16', '#5A1712', 10); L('M176 -72L148 20', '#A9602A', 9);
  L('M104 -58V-78M126 -66V-88M148 -76V-98M102 -78L150 -100', '#5A1712', 5);
  c.restore();
};
