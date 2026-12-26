/* Demonstração da página Hero of Cultures: grupos que andam em bloco. Só ilustra o movimento; não é o jogo. */
(function () {
  var cv = document.getElementById('mapa'), g = cv.getContext('2d');
  var W = 1600, H = 900, zoom = 1, alvoZoom = 1, sel = 0, ordem = null, forma = 'retangulo', aCorrer = false, ultimo = 0;
  var img = {}, tipos = { espadachim: 36, arqueiro: 36, pesada: 48 }, carregadas = 0;
  Object.keys(tipos).forEach(function (n) { var i = new Image(); i.onload = function () { carregadas++; acorda(); }; i.src = 'img/titles/c-' + n + '.webp'; img[n] = i; });
  function lugares(f, e) {
    var filas = { linha: [10], retangulo: [5, 5], quadrado: [4, 3, 3], triangulo: [1, 2, 3, 4] }[f], r = [];
    filas.forEach(function (n, j) { for (var i = 0; i < n; i++) r.push({ x: (i - (n - 1) / 2) * e, y: (j - (filas.length - 1) / 2) * e * (e > 40 ? 1.5 : 1.15) }); });
    return r;
  }
  function grupo(tipo, x, y) {
    var e = tipos[tipo], l = lugares('retangulo', e);
    return { tipo: tipo, e: e, x: x, y: y, tx: x, ty: y, a: 0, ta: 0, olha: 0, forma: 'retangulo', l: l, h: l.map(function (p) { return { x: x + p.x, y: y + p.y, a: 0 }; }) };
  }
  var G = [grupo('espadachim', 800, 430), grupo('arqueiro', 655, 590), grupo('pesada', 945, 610)];
  var sorte = 7, rnd = function () { sorte = (sorte * 16807) % 2147483647; return sorte / 2147483647; };
  var arv = [], ervas = [];
  var via = new Path2D(); via.moveTo(-40, 610); via.bezierCurveTo(420, 420, 900, 860, 1640, 380);
  g.lineWidth = 120;
  while (arv.length < 90) { var ax = rnd() * W, ay = rnd() * H; if (Math.hypot((ax - 800) / 330, (ay - 520) / 190) > 1 && !g.isPointInStroke(via, ax, ay)) arv.push([ax, ay, 15 + rnd() * 13]); }
  for (var k = 0; k < 170; k++) ervas.push([rnd() * W, rnd() * H]);

  function vista() {
    var esc = Math.max(cv.width / W, cv.height / H) * zoom, c = { x: 800, y: 520 }, mx = cv.width / esc / 2, my = cv.height / esc / 2;
    return { e: esc, x: Math.min(Math.max(c.x, mx), W - mx), y: Math.min(Math.max(c.y, my), H - my) };
  }
  var perto = function () { return cv.clientWidth < 600 ? 1.45 : 1.75; };
  var gira = function (d) { return Math.atan2(Math.sin(d), Math.cos(d)); };

  function passo(dt) {
    var mexe = Math.abs(alvoZoom - zoom) > .002; zoom = mexe ? zoom + (alvoZoom - zoom) * Math.min(1, dt * 6) : alvoZoom;
    G.forEach(function (q) {
      var dx = q.tx - q.x, dy = q.ty - q.y, d = Math.hypot(dx, dy), v = (q.tipo === 'pesada' ? 150 : 105) * dt, r = gira(q.ta - q.a);
      if (Math.abs(r) > .01) { q.a += Math.sign(r) * Math.min(Math.abs(r), dt * 1.6); mexe = true; }
      if (d > 1) { q.x += dx / d * Math.min(v, d); q.y += dy / d * Math.min(v, d); mexe = true; }
      q.h.forEach(function (s, i) {
        var p = q.l[i], c = Math.cos(q.a), n = Math.sin(q.a), sx = q.x + p.x * c - p.y * n - s.x, sy = q.y + p.x * n + p.y * c - s.y, m = Math.hypot(sx, sy);
        if (m > .6) { var z = Math.min(m, v * 1.5); s.x += sx / m * z; s.y += sy / m * z; mexe = true; }
        var o = gira(q.olha - s.a); if (Math.abs(o) > .02) { s.a += o * Math.min(1, dt * 7); mexe = true; }
      });
    });
    if (ordem) { ordem.t -= dt; if (ordem.t <= 0) ordem = null; mexe = true; }
    return mexe;
  }
  function desenha() {
    var v = vista(), longe = Math.min(1, Math.max(0, (1.32 - zoom) / .2));
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#bcbb86'; g.fillRect(0, 0, cv.width, cv.height);
    g.setTransform(v.e, 0, 0, v.e, cv.width / 2 - v.x * v.e, cv.height / 2 - v.y * v.e);
    g.lineCap = 'round'; g.lineJoin = 'round';
    [['#8d8456', 50], ['#d8cc9c', 44]].forEach(function (s) { g.strokeStyle = s[0]; g.lineWidth = s[1]; g.stroke(via); });
    g.strokeStyle = '#83844f'; g.lineWidth = 2;
    ervas.forEach(function (p) { g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[0] - 3, p[1] - 7); g.moveTo(p[0] + 3, p[1]); g.lineTo(p[0] + 6, p[1] - 6); g.stroke(); });
    arv.forEach(function (p) { g.fillStyle = 'rgba(50,45,20,.25)'; g.beginPath(); g.arc(p[0] + 5, p[1] + 6, p[2], 0, 7); g.fill(); g.fillStyle = '#6d8648'; g.strokeStyle = '#33401f'; g.lineWidth = 2.5; g.beginPath(); g.arc(p[0], p[1], p[2], 0, 7); g.fill(); g.stroke(); g.fillStyle = '#87a05a'; g.beginPath(); g.arc(p[0] - p[2] * .25, p[1] - p[2] * .3, p[2] * .45, 0, 7); g.fill(); });
    if (ordem) { g.globalAlpha = Math.min(1, ordem.t); g.strokeStyle = '#2a1a0c'; g.lineWidth = 4; g.beginPath(); g.arc(ordem.x, ordem.y, 12 + (1.4 - ordem.t) * 14, 0, 7); g.stroke(); g.globalAlpha = 1; }
    G.forEach(function (q, i) {
      var bx = 0, by = 0; q.l.forEach(function (p) { bx = Math.max(bx, Math.abs(p.x)); by = Math.max(by, Math.abs(p.y)); }); bx += 22; by += 24;
      g.save(); g.translate(q.x, q.y); g.rotate(q.a);
      var caminho = function (f) { g.beginPath(); if (q.forma === 'triangulo') { g.moveTo(0, -by - 14 - f); g.lineTo(bx + 22 + f, by + f); g.lineTo(-bx - 22 - f, by + f); g.closePath(); } else g.rect(-bx - f, -by - f, 2 * (bx + f), 2 * (by + f)); };
      if (i === sel) { caminho(9); g.strokeStyle = '#fff3cf'; g.lineWidth = 4; g.stroke(); }
      if (longe) { g.globalAlpha = longe; caminho(0); g.fillStyle = '#b03322'; g.fill(); g.strokeStyle = '#2a1a0c'; g.lineWidth = 5; g.stroke(); }
      g.restore();
      if (longe < 1 && carregadas === 3) { g.globalAlpha = 1 - longe; q.h.forEach(function (s) { var t = q.tipo === 'pesada' ? 86 : 78; g.save(); g.translate(s.x, s.y); g.rotate(s.a); g.drawImage(img[q.tipo], -t / 2, -t / 2, t, t); g.restore(); }); }
      g.globalAlpha = 1;
    });
  }
  function ciclo(ts) { var dt = Math.min(.05, (ts - ultimo) / 1000 || .016); ultimo = ts; var m = passo(dt); desenha(); if (m) requestAnimationFrame(ciclo); else aCorrer = false; }
  function acorda() { if (!aCorrer) { aCorrer = true; ultimo = performance.now(); requestAnimationFrame(ciclo); } }

  cv.addEventListener('click', function (e) {
    var b = cv.getBoundingClientRect(), v = vista(), k = cv.width / b.width;
    var x = ((e.clientX - b.left) * k - cv.width / 2) / v.e + v.x, y = ((e.clientY - b.top) * k - cv.height / 2) / v.e + v.y;
    var perto = -1, m = 1e9; G.forEach(function (q, i) { q.h.forEach(function (s) { var d = Math.hypot(s.x - x, s.y - y); if (d < m) { m = d; perto = i; } }); });
    if (m < 30 && perto !== sel) { sel = perto; forma = G[sel].forma; marca(); acorda(); return; }
    x = Math.min(Math.max(x, 130), W - 130); y = Math.min(Math.max(y, 130), H - 130);
    var q = G[sel], dir = Math.atan2(y - q.y, x - q.x) + Math.PI / 2, quarto = Math.PI / 2, dif = gira(dir - q.a);
    q.tx = x; q.ty = y; q.olha = dir;
    q.ta = q.a + (q.forma === 'triangulo' ? dif : dif - Math.round(dif / quarto) * quarto);
    ordem = { x: x, y: y, t: 1.4 }; acorda();
  });
  function marca() {
    document.querySelectorAll('[data-forma]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.forma === forma); });
    document.querySelectorAll('[data-zoom]').forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.zoom === 'perto') === (alvoZoom > 1.1)); });
  }
  document.querySelectorAll('[data-forma]').forEach(function (b) { b.onclick = function () { var q = G[sel]; forma = q.forma = b.dataset.forma; q.l = lugares(forma, q.e); if (forma === 'triangulo') q.ta = q.olha; marca(); acorda(); }; });
  document.querySelectorAll('[data-zoom]').forEach(function (b) { b.onclick = function () { alvoZoom = b.dataset.zoom === 'perto' ? perto() : 1; marca(); acorda(); }; });
  function tamanho() { var r = Math.min(2, devicePixelRatio || 1); cv.width = cv.clientWidth * r; cv.height = cv.clientHeight * r; if (alvoZoom > 1.1) zoom = alvoZoom = perto(); acorda(); }
  alvoZoom = zoom = perto(); addEventListener('resize', tamanho); tamanho(); marca();
  window.DEMO = G;
})();
