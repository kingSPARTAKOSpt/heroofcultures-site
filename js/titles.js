/* Cabeçalho, rodapé, listas e língua das páginas Hero of Cultures.
   O HTML está em inglês; as traduções estão em js/titles-pt.js, com o texto inglês como chave. */
/* NOME DO JOGO 2D: muda só aqui (mudar também hoc.html, titles-pt.js, a capa e tech-tree). As letras desenhadas na capa são uma imagem à parte. */
var NOME_2D = 'HoC\u00a0Mobile';

(function () {
  var C = window.HOC, page = document.body.dataset.page;
  var lingua = (function () {   /* a escolha é partilhada com as páginas do Stickman e do Target */
    var v = null; try { v = localStorage.getItem('hoc-lang'); } catch (e) {}
    return /^(pt|br)/i.test(v || navigator.language || '') ? 'pt' : 'en';
  })();
  var t = function (f) { return f == null ? '' : typeof f === 'string' ? f : f[lingua] || f.en; };
  var $ = function (id) { return document.getElementById(id); };
  var T = window.TITULOS = [
    { id: 'hoc', href: 'hoc.html', curto: NOME_2D, nome: NOME_2D, capa: 'img/titles/capa-hoc-mobile.webp', grupo: 'Strategy', linha: 'Quick battles in 2D.', estado: 'In development' },
    { id: 'hoc2', href: 'hoc2.html', curto: 'HoC II', nome: 'Hero of Cultures\u00a0II', capa: 'img/cover.webp', grupo: 'Strategy', linha: 'Real-time strategy on PC.', estado: 'Early Access · 2027' },
    { id: 'spartakos', href: 'spartakos.html', curto: 'Spartakos', nome: 'Spartakos', capa: 'img/titles/capa-spartakos.webp', grupo: 'Adventure', linha: 'From the arena to freedom.', estado: 'In development' },
    { id: 'diu', href: 'diu.html', curto: 'Battle of Diu', nome: 'Battle of Diu', capa: 'img/titles/capa-diu-en.webp', grupo: 'Adventure', linha: 'The naval battle of 1509.', estado: 'Coming later' },
    { id: 'descobrimentos', href: 'discoveries.html', curto: 'Discoveries', nome: 'Discoveries', capa: 'img/titles/capa-descobrimentos-en.webp', grupo: 'Adventure', linha: 'Beyond the known world.', estado: 'Coming later' },
    { id: 'target', href: 'target/', curto: '<span class="hoc-target"><b>TARGET</b></span>', nome: '<span class="hoc-target"><i>Hero of Cultures</i> <b>TARGET</b></span>', capa: 'img/titles/capa-target.webp', grupo: 'Competition', linha: 'Battle royale for 100 players.', estado: 'Early Access' }
  ];
  /* menu de cima: os títulos HoC e, no fim, o Stickman, que é outro jogo. As páginas stickman/ e target/ têm o mesmo menu escrito no HTML. */
  var MENU = T.concat({ id: 'stickman', href: 'stickman/', curto: 'Stickman', nome: 'Stickman Ultimate', capa: 'stickman/img/feature.webp', grupo: 'Other', estado: 'Fighting' });
  /* bolinha entre grupos; só decoração */
  var bola = function (x, i, l) { return i && l[i - 1].grupo !== x.grupo ? '<i class="bolinha" aria-hidden="true"></i>' : ''; };
  var ARTE = { 'Stickman Ultimate': 'stickman/img/feature.webp' };   /* imagens da fila de outros jogos */
  var item = function (h, i, n, s, c) { return '<a class="' + (c || '') + '" href="' + h + '"><img src="' + i + '" alt="" width="96" height="54"><span><strong>' + n + '</strong><small>' + s + '</small></span></a>'; };
  document.querySelectorAll('[data-nome2d]').forEach(function (e) { e.textContent = NOME_2D; });
  $('topo').outerHTML = '<header class="topo"><a class="topo__marca" href="index.html"' + (page === 'home' ? ' aria-current="page"' : '') + '><img src="img/logo.webp" alt="Hero of Cultures: home" width="36" height="37"></a>' +
    '<nav class="topo__titulos" aria-label="Games">' + MENU.map(function (x, i) { return bola(x, i, MENU) + '<a href="' + x.href + '"' + (x.id === page ? ' aria-current="page"' : '') + '>' + x.curto + '</a>'; }).join('') + '</nav>' +
    '<nav class="topo__links" aria-label="More"><a class="topo__nov" href="index.html#news">News</a><details class="outros"><summary>Games</summary><div class="outros__lista">' +
    MENU.map(function (x, i) { return bola(x, i, MENU) + item(x.href, x.capa, x.nome, x.estado); }).join('') + '</div></details><a class="topo__discord" data-discord>Discord</a><select class="topo__lingua" id="lingua" aria-label="Language"><option value="en">EN</option><option value="pt">PT</option></select></nav></header>';
  if ($('jogos')) $('jogos').innerHTML = ['Strategy', 'Adventure', 'Competition'].map(function (g) {
    var l = T.filter(function (x) { return x.grupo === g; });
    return '<section class="grupo" style="--n:' + l.length + '"><h2>' + g + '</h2><div class="grupo__lista">' + l.map(function (x) {
      return '<a class="jogo" data-id="' + x.id + '" href="' + x.href + '"><img class="jogo__capa" src="' + x.capa + '" alt="" width="600" height="800"><span class="jogo__txt"><strong>' + x.nome + '</strong><span>' + x.linha + '</span><small>' + x.estado + '</small><b class="btn ' + (x.id === 'hoc2' ? 'btn--gold' : 'btn--outline') + '">See the game</b></span></a>';
    }).join('') + '</div></section>';
  }).join('');
  if ($('irmaos')) $('irmaos').outerHTML = '<section class="bloco irmaos"><h2>More Hero of Cultures</h2><div class="irmaos__lista">' + T.filter(function (x) { return x.id !== page; }).map(function (x) {
    return '<a class="irmao" href="' + x.href + '"><img src="' + x.capa + '" alt="" width="600" height="800"><span><strong>' + x.nome + '</strong><span>' + x.linha + '</span><small>' + x.estado + '</small></span></a>';
  }).join('') + '</div></section>';
  $('pe').outerHTML = '<footer class="pe"><img src="img/praelialab.png?v=2" alt="PraeliaLab" width="120" height="80"><nav><a href="privacy.html">Privacy</a><a href="mailto:praelialab@gmail.com">Contact</a><a data-discord>Discord</a></nav><p>© 2026 PraeliaLab. <span>Hero of Cultures and HoC are trademarks of PraeliaLab. All rights reserved.</span></p></footer>';
  if ($('cartazes')) $('cartazes').innerHTML = C.moreGames.map(function (g) {
    return '<a class="cartaz" href="' + g.link + '"><img src="' + (ARTE[g.title] || g.image) + '" alt=""><span><strong>' + g.title + '</strong><span>' + t(g.text) + '</span></span></a>';
  }).join('');
  if ($('noticia')) $('noticia').innerHTML = C.news.slice(0, 3).map(function (n) {
    return '<a class="noticia" href="' + n.link + '"><img src="' + n.image + '" alt=""><div><small>' + t(n.tag) + '</small><h3>' + t(n.title) + '</h3><p>' + t(n.text) + '</p></div></a>';
  }).join('');
  if ($('requisitos')) $('requisitos').innerHTML = C.requirements.map(function (r) {
    return '<div><h3>' + t(r.title) + '</h3><dl>' + r.rows.map(function (w) { return '<dt>' + t(w[0]) + '</dt><dd>' + t(w[1]) + '</dd>'; }).join('') + '</dl></div>';
  }).join('');
  var ab = document.querySelector('.abertura');
  document.querySelectorAll('.jogo').forEach(function (g) {
    ['mouseenter', 'focus'].forEach(function (e) { g.addEventListener(e, function () { ab.dataset.fundo = g.dataset.id; }); });
  });
  [['[data-epic]', C.links.epicStore], ['[data-discord]', C.links.discord]].forEach(function (p) {
    document.querySelectorAll(p[0]).forEach(function (a) { a.href = p[1]; a.target = '_blank'; a.rel = 'noopener'; });
  });
  document.querySelectorAll('.galeria').forEach(function (G) {
    var B = G.querySelectorAll('.galeria__mini button'), f = G.querySelector('figure');
    B.forEach(function (b) { b.onclick = function () {
      B.forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
      f.querySelector('img').src = b.querySelector('img').src; f.querySelector('strong').textContent = b.dataset.t; f.querySelector('span').textContent = b.dataset.d;
    }; });
  });
  /* traduz todos os textos da página que estejam no dicionário */
  if (lingua === 'pt') {
    var P = window.TEXTOS_PT || {}, w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    var traduz = function (s) { return P[s.replace(/\s+/g, ' ').trim()]; };
    while ((n = w.nextNode())) { var x = traduz(n.nodeValue); if (x) n.nodeValue = n.nodeValue.replace(/\S[\s\S]*\S|\S/, function () { return x; }); }
    document.querySelectorAll('[alt], [aria-label], [data-t], [data-d]').forEach(function (e) {
      ['alt', 'aria-label', 'data-t', 'data-d'].forEach(function (a) { var x = e.hasAttribute(a) && traduz(e.getAttribute(a)); if (x) e.setAttribute(a, x); });
    });
    document.querySelectorAll('img[src*="-en.webp"]').forEach(function (i) { i.src = i.getAttribute('src').replace('-en.webp', '.webp'); });   /* capas com letras em português */
    document.querySelectorAll('video[src*="-en.mp4"]').forEach(function (v) { v.poster = v.getAttribute('poster').replace('-en.', '-pt.'); v.src = v.getAttribute('src').replace('-en.', '-pt.'); });
    document.documentElement.lang = 'pt-PT';
  }
  $('lingua').value = lingua;
  $('lingua').onchange = function () { try { localStorage.setItem('hoc-lang', this.value); } catch (e) {} location.reload(); };
  var d = document.querySelector('.outros');
  document.addEventListener('click', function (e) { if (!d.contains(e.target)) d.open = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') d.open = false; });
  if (location.hash && document.querySelector(location.hash)) document.querySelector(location.hash).scrollIntoView();
})();
