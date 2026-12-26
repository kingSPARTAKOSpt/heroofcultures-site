/* Cabeçalho, rodapé, listas e língua das páginas Hero of Cultures.
   O HTML está em inglês; as traduções estão em js/titles-pt.js, com o texto inglês como chave. */
/* NOME DO JOGO 2D: muda só aqui (mudar também hoc.html, titles-pt.js, a capa e tech-tree). As letras desenhadas na capa são uma imagem à parte. */
var NOME_2D = 'HoC\u00a0Mobile';

(function () {
  var C = window.HOC, page = document.body.dataset.page;
  var R = document.body.dataset.raiz || '';   /* '../' nas páginas target/ e stickman/ */
  /* target/ e stickman/ têm mais línguas (i18n/<código>.js, textos com data-i18n); as outras páginas têm EN e PT */
  var LINGUAS = R && !document.body.dataset.linguas ? ['en', 'pt', 'br', 'es', 'fr', 'ru', 'tr', 'pl', 'id', 'vi', 'tl', 'hi', 'zh'] : ['en', 'pt'];
  var lingua = (function () {
    var v = null; try { v = localStorage.getItem('hoc-lang'); } catch (e) {}
    v = (v || navigator.language || 'en').toLowerCase().replace('pt-br', 'br').replace(/^fil/, 'tl').split('-')[0];
    return LINGUAS.indexOf(v) >= 0 ? v : v === 'br' ? 'pt' : 'en';
  })();
  var pacote = function () { return (window.HOC_L || {})[lingua] || {}; };
  var t = function (f) { return f == null ? '' : typeof f === 'string' ? f : f[lingua] || (pacote().content || {})[f.en] || f.en; };
  var $ = function (id) { return document.getElementById(id); };
  var T = window.TITULOS = [
    { id: 'hoc', href: 'hoc.html', curto: NOME_2D, nome: NOME_2D, capa: 'img/titles/capa-hoc-mobile.webp', grupo: 'Strategy', linha: 'Quick battles in 2D.', estado: 'In development' },
    { id: 'hoc2', href: 'hoc2.html', curto: 'HoC II', nome: 'Hero of Cultures\u00a0II', capa: 'img/titles/capa-hoc2.webp', grupo: 'Strategy', linha: 'Real-time strategy on PC.', estado: 'Early Access · 2027' },
    { id: 'spartakos', href: 'spartakos.html', curto: 'Spartakos', nome: 'Spartakos', capa: 'img/titles/capa-spartakos.webp', grupo: 'Adventure', linha: 'From the arena to freedom.', estado: 'In development' },
    { id: 'diu', href: 'diu.html', curto: 'Diu', nome: 'Battle of Diu', capa: 'img/titles/capa-diu-en.webp', grupo: 'Adventure', linha: 'The naval battle of 1509.', estado: 'Coming later' },
    { id: 'descobrimentos', href: 'discoveries.html', curto: 'Discoveries', nome: 'Discoveries', capa: 'img/titles/capa-descobrimentos-en.webp', grupo: 'Adventure', linha: 'Beyond the known world.', estado: 'Coming later' },
    { id: 'target', href: 'target/', curto: '<span class="hoc-target"><b>TARGET</b></span>', nome: '<span class="hoc-target"><i>Hero of Cultures</i> <b>TARGET</b></span>', capa: 'img/titles/capa-target.webp', grupo: 'Competition', linha: 'Battle royale for 100 players.', estado: 'Coming to Early Access' },
    { id: 'targetmobile', menu: '<svg viewBox="0 0 10 16" width="10" height="16" aria-hidden="true"><rect x=".75" y=".75" width="8.5" height="14.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 12.6h2" stroke="currentColor" stroke-width="1.3"/></svg>Mobile', dito: 'TARGET Mobile', href: 'target/#mobile', curto: '<span class="hoc-target"><b>TARGET</b></span>\u00a0Mobile', nome: '<span class="hoc-target"><i>Hero of Cultures</i> <b>TARGET</b></span> Mobile', capa: 'img/titles/capa-target-mobile.webp', grupo: 'Competition', linha: 'Cross-platform: PC against phone.', estado: 'In development' }
  ];
  /* o Stickman não é um título Hero of Cultures: fica só no separador "Other games" */
  var OUTRO = { href: 'stickman/', nome: 'Stickman Ultimate', capa: 'stickman/img/feature.webp', estado: 'Fighting' };
  if (R) T.concat(OUTRO).forEach(function (x) { x.href = R + x.href; x.capa = R + x.capa; });
  /* bolinha entre grupos; só decoração */
  var bola = function (x, i, l) { return i && l[i - 1].grupo !== x.grupo ? '<i class="bolinha" aria-hidden="true"></i>' : ''; };
  var ARTE = { 'Stickman Ultimate': 'stickman/img/feature.webp' };   /* imagens da fila de outros jogos */
  var item = function (h, i, n, s, c) { return '<a class="' + (c || '') + '" href="' + h + '"><img src="' + i + '" alt="" width="96" height="54"><span><strong>' + n + '</strong><small>' + s + '</small></span></a>'; };
  document.querySelectorAll('[data-nome2d]').forEach(function (e) { e.textContent = NOME_2D; });
  $('topo').outerHTML = '<header class="topo"><a class="topo__marca" href="' + R + 'index.html"' + (page === 'home' ? ' aria-current="page"' : '') + '><img src="' + R + 'img/logo.webp" alt="Hero of Cultures: home" width="36" height="37"></a>' +
    '<nav class="topo__titulos" aria-label="Hero of Cultures titles">' + T.map(function (x, i) { return bola(x, i, T) + '<a data-menu="' + x.id + '" href="' + x.href + '"' + (x.dito ? ' class="versao" aria-label="' + x.dito + '"' : '') + (x.id === page ? ' aria-current="page"' : '') + '>' + (x.menu || x.curto) + '</a>'; }).join('') + '</nav>' +
    '<nav class="topo__links" aria-label="More"><a class="topo__nov" href="' + R + 'index.html#news">News</a><details class="outros"><summary><span class="so-pc">Other games</span><span class="so-tel">Games</span></summary><div class="outros__lista">' +
    T.map(function (x, i) { return bola(x, i, T).replace('bolinha', 'bolinha so-tel') + item(x.href, x.capa, x.grupo === 'Competition' ? x.curto : x.nome, x.estado, 'so-tel'); }).join('') + '<i class="bolinha so-tel" aria-hidden="true"></i>' + item(OUTRO.href, OUTRO.capa, OUTRO.nome, OUTRO.estado) + item(R + 'eleven.html', 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3813240/246108f3642e9a0fd8ec41c685baa9fe74858b18/header_alt_assets_1.jpg', 'Eleven', 'By PlayIEC') + '</div></details><a class="topo__discord" data-discord>Discord</a><select class="topo__lingua" id="lingua" aria-label="Language">' + LINGUAS.map(function (l) { return '<option value="' + l + '">' + l.toUpperCase() + '</option>'; }).join('') + '</select></nav></header>' + (page === 'eleven' ? '' : '<p class="gamesnote" data-i18n="games.note">Solo-developed since 2021 — over 5 years of work.</p>')   /* o Eleven não é nosso */;
  /* o menu e as listas entram depois de o browser saltar para a secção: acerta a posição no fim */
  addEventListener('load', function () {
    var a = location.hash.length > 1 && $(location.hash.slice(1));
    if (a) a.scrollIntoView({ behavior: 'instant' });
  });
  /* TARGET Mobile é uma secção de target/: o traço segue o endereço, um só de cada vez */
  if (page === 'target') {
    var traco = function () {
      var m = location.hash === '#mobile';
      [['target', !m], ['targetmobile', m]].forEach(function (p) {
        var a = document.querySelector('.topo__titulos [data-menu="' + p[0] + '"]');
        if (p[1]) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      });
    };
    traco(); addEventListener('hashchange', traco);
  }
  if ($('jogos')) $('jogos').innerHTML = ['Strategy', 'Adventure', 'Competition'].map(function (g) {
    var l = T.filter(function (x) { return x.grupo === g; });
    return '<section class="grupo" style="--n:' + l.length + '"><h2>' + g + '</h2><div class="grupo__lista">' + l.map(function (x) {
      return '<a class="jogo" data-id="' + x.id + '" href="' + x.href + '"><img class="jogo__capa" src="' + x.capa + '" alt="" width="600" height="800"><span class="jogo__txt"><strong>' + x.nome + '</strong><span>' + x.linha + '</span><small>' + x.estado + '</small><b class="btn ' + (x.id === 'hoc2' ? 'btn--gold' : 'btn--outline') + '">See the game</b></span></a>';
    }).join('') + '</div></section>';
  }).join('');
  if ($('irmaos')) $('irmaos').outerHTML = '<section class="bloco irmaos"><h2>' + (page === 'stickman' || page === 'eleven' ? 'Hero of Cultures' : 'More Hero of Cultures') + '</h2><div class="irmaos__lista">' + T.filter(function (x) { return x.id !== page && !(page === 'target' && x.id === 'targetmobile'); }).map(function (x) {
    return '<a class="irmao" href="' + x.href + '"><img src="' + x.capa + '" alt="" width="600" height="800"><span><strong>' + x.nome + '</strong><span>' + x.linha + '</span><small>' + x.estado + '</small></span></a>';
  }).join('') + '</div></section>';
  $('pe').outerHTML = '<footer class="pe"><img src="' + R + 'img/praelialab.png?v=2" alt="PraeliaLab" width="120" height="80"><nav><a href="' + R + ({ target: 'target-', stickman: 'stickman-' }[page] || '') + 'privacy.html">Privacy</a><a href="mailto:praelialab@gmail.com">Contact</a><a data-discord>Discord</a></nav><p>© 2026 PraeliaLab. <span>Hero of Cultures and HoC are trademarks of PraeliaLab. All rights reserved.</span>' + (page === 'stickman' ? ' <span>Stickman Ultimate is a trademark of PraeliaLab.</span>' : page === 'eleven' ? ' <span>Eleven and its images belong to PlayIEC.</span>' : '') + '<br><span>Some covers, logos and illustrations on this page are AI-generated art. Screenshots come from the games.</span></p></footer>';
  if ($('cartazes')) $('cartazes').innerHTML = C.moreGames.map(function (g) {
    return '<a class="cartaz" href="' + g.link + '"><img src="' + (ARTE[g.title] || g.image) + '" alt=""><span><strong>' + g.title + '</strong><span>' + t(g.text) + '</span></span></a>';
  }).join('');
  if ($('noticia')) $('noticia').innerHTML = C.news.slice(0, 3).map(function (n) {
    return '<a class="noticia" href="' + n.link + '"><img src="' + n.image + '" alt=""><div><small>' + t(n.tag) + '</small><h3>' + t(n.title) + '</h3><p>' + t(n.text) + '</p></div></a>';
  }).join('');
  /* textos que dependem da língua */
  var textos = function () {
    if ($('requisitos')) $('requisitos').innerHTML = C.requirements.map(function (r) {
      return '<div><h3>' + t(r.title) + '</h3><dl>' + r.rows.map(function (w) { return '<dt>' + t(w[0]) + '</dt><dd>' + t(w[1]) + '</dd>'; }).join('') + '</dl></div>';
    }).join('');
    if ($('eras')) $('eras').innerHTML = C.eras.map(function (e) { return '<li><strong>' + t(e) + '</strong><span>' + t(e.d) + '</span></li>'; }).join('');
    var D = lingua === 'pt' ? window.HOC_PT || {} : pacote().strings || {};
    document.querySelectorAll('[data-i18n]').forEach(function (e) { var x = D[e.dataset.i18n]; if (x) e.innerHTML = x; });
  };
  if (LINGUAS.length > 2 && lingua !== 'en' && lingua !== 'pt') {
    var s = document.createElement('script'); s.src = 'i18n/' + lingua + '.js?v=20261227r'; s.onload = s.onerror = textos; document.head.appendChild(s);
    document.documentElement.lang = { br: 'pt-BR', tl: 'fil', zh: 'zh-CN' }[lingua] || lingua;
  } else textos();
  var ab = document.querySelector('.abertura');
  document.querySelectorAll('.jogo').forEach(function (g) {
    ['mouseenter', 'focus'].forEach(function (e) { g.addEventListener(e, function () { ab.dataset.fundo = g.dataset.id; }); });
  });
  [['[data-epic]', C.links.epicStore], ['[data-itch]', C.links.itch], ['[data-discord]', C.links.discord]].forEach(function (p) {
    document.querySelectorAll(p[0]).forEach(function (a) { a.href = p[1]; a.target = '_blank'; a.rel = 'noopener'; });
  });
  document.querySelectorAll('.galeria').forEach(function (G) {
    var B = G.querySelectorAll('.galeria__mini button'), f = G.querySelector('figure');
    B.forEach(function (b) { b.onclick = function () {
      B.forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
      f.querySelector('img').src = b.querySelector('img').src; f.querySelector('strong').textContent = b.dataset.t; f.querySelector('span').textContent = b.dataset.d;
    }; });
  });
  /* Trailers que ainda não chegaram. Pôr video/<página>-trailer-en e -pt (.mp4 e .jpg) e mudar pronto para true; até lá não aparece nada. */
  var TRAILERS = {
    spartakos: { pronto: true, titulo: 'Watch the trailer', nota: 'Recorded in the version in development.' },
    target: { pronto: false, titulo: 'Watch the trailer', nota: 'Recorded in the version in development.', em: '#mobile' },
    diu: { pronto: true, titulo: 'Concept preview', nota: 'This video is a concept preview. The game is not playable yet.' },
    descobrimentos: { pronto: true, titulo: 'Concept preview', nota: 'This video is a concept preview. The game is not playable yet.' }
  };
  var tr = TRAILERS[page], abre = document.querySelector(tr && tr.em || 'section.titulo');
  if (tr && tr.pronto && abre) abre.insertAdjacentHTML('afterend', '<section class="bloco" id="trailer"><h2>' + tr.titulo + '</h2><video class="filme" controls playsinline preload="none" width="1280" height="720" poster="' + R + 'video/' + page + '-trailer-en.jpg" src="' + R + 'video/' + page + '-trailer-en.mp4" aria-label="' + tr.titulo + '"></video><p class="nota">' + tr.nota + '</p></section>');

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
