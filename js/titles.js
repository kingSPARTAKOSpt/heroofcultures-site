/* Cabeçalho, rodapé, listas e língua das páginas Hero of Cultures.
   O HTML está em inglês; as traduções estão em js/titles-pt.js, com o texto inglês como chave. */
/* NOME DO JOGO 2D: muda só aqui (mudar também hoc.html, titles-pt.js, a capa e tech-tree). As letras desenhadas na capa são uma imagem à parte. */
var NOME_2D = 'HoC\u00a0Mobile';

(function () {
  var C = window.HOC, page = document.body.dataset.page;
  var PASTA = document.body.dataset.textos || '';   /* target-mobile/ usa os textos e as imagens de target/ */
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
  /* jogos de outros estúdios: sem a nota do estúdio, com o nome do dono no rodapé */
  var DONO = { eleven: 'Eleven and its images belong to PlayIEC.', mythrealm: 'Mythrealm and its images belong to Delta Video Games and indie.io.' }[page];
  var $ = function (id) { return document.getElementById(id); };
  var T = window.TITULOS = [
    { id: 'hoc', href: 'hoc.html', curto: NOME_2D, nome: NOME_2D, capa: 'img/titles/capa-hoc-mobile-2.webp', grupo: 'Strategy', linha: 'Quick battles in 2D.', estado: 'Coming soon' },
    { id: 'hoc2', href: 'hoc2.html', curto: 'HoC II', nome: 'Hero of Cultures\u00a0II', capa: 'img/titles/capa-hoc2.webp?v=2', grupo: 'Strategy', linha: 'Real-time strategy in 3D.', estado: 'Coming soon' },
    /* Experience: pela data em que cada história se passa (pedido do utilizador, 2026-12-29); anos = parênteses à frente do nome */
    { id: 'troia', href: 'troy.html', curto: 'Troy', nome: 'Troy', anos: 'c. 1200 BC', capa: 'img/titles/capa-troia-en.webp', grupo: 'Experience', linha: 'Hector, Achilles and the Trojan.', estado: 'In development' },
    { id: 'alexandre', href: 'alexander.html', curto: 'Alexander', nome: 'Alexander', anos: '334–323 BC', capa: 'img/titles/capa-alexandre-en.webp', grupo: 'Experience', linha: 'From Macedon to India.', estado: 'In development' },
    { id: 'spartakos', href: 'spartakos.html', curto: 'Spartakos', nome: 'Spartakos', anos: '75–71 BC', capa: 'img/titles/capa-spartakos-2.webp', grupo: 'Experience', linha: 'From the sand to the freedom.', estado: 'Coming soon' },
    { id: 'descobrimentos', href: 'discoveries.html', curto: 'Discoveries', nome: 'Discoveries', anos: '1487–1500', capa: 'img/titles/capa-descobrimentos-2-en.webp', grupo: 'Experience', linha: 'Beyond the known world.', estado: 'In development' },
    { id: 'diu', href: 'diu.html', curto: 'Diu', nome: 'Battle of Diu', anos: '1509', capa: 'img/titles/capa-diu-2-en.webp', grupo: 'Experience', linha: 'The naval battle of 1509.', estado: 'In development' },
    { id: 'target', href: 'target/', curto: '<span class="hoc-target"><b>TARGET</b></span>', nome: '<span class="hoc-target"><i>Hero of Cultures</i> <b>TARGET</b></span>', capa: 'img/titles/capa-target.webp', grupo: 'Competition', linha: 'Battle royale for 100 players.', estado: 'Coming soon' },
    { id: 'targetmobile', menu: '<svg viewBox="0 0 10 16" width="10" height="16" aria-hidden="true"><rect x=".75" y=".75" width="8.5" height="14.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4 12.6h2" stroke="currentColor" stroke-width="1.3"/></svg>Mobile', dito: 'TARGET Mobile', href: 'target-mobile/', curto: '<span class="hoc-target"><b>TARGET</b></span>\u00a0Mobile', nome: '<span class="hoc-target"><i>Hero of Cultures</i> <b>TARGET</b></span> Mobile', capa: 'img/titles/capa-target-mobile.webp', grupo: 'Competition', linha: 'Cross-platform: PC against phone.', estado: 'Coming soon' }
  ];
  /* sexto título Experience, ainda por revelar: só aparece na página inicial, sem ligação */
  var SEGREDO = { id: 'segredo', nome: 'To be revealed', capa: 'img/titles/capa-segredo.webp', grupo: 'Experience', linha: 'Another story is on its way.', estado: 'In development' };
  /* o Stickman não é um título Hero of Cultures: fica só no separador "Other games" */
  var OUTRO = { href: 'stickman/', nome: 'Stickman Ultimate', capa: 'stickman/img/feature.webp', estado: 'Fighting' };
  /* também nosso, ainda sem imagens do jogo: a capa é um desenho */
  var WARS = { href: 'ghettowars.html', nome: 'Ghetto Wars', capa: 'img/ghettowars/capa.webp', estado: 'Prototype' };
  /* estrela = jogo da PraeliaLab, na lista onde também há jogos de outros estúdios */
  var NOSSO = '<i class="nosso" title="PraeliaLab" aria-label="PraeliaLab">\u2605</i>';
  if (R) T.concat(OUTRO, WARS).forEach(function (x) { x.href = R + x.href; x.capa = R + x.capa; });
  /* bolinha entre grupos; só decoração */
  var bola = function (x, i, l) { return i && l[i - 1].grupo !== x.grupo ? '<i class="bolinha" aria-hidden="true"></i>' : ''; };
  var ARTE = { 'Stickman Ultimate': 'stickman/img/feature.webp' };   /* imagens da fila de outros jogos */
  var item = function (h, i, n, s, c) { return '<a class="' + (c || '') + '" href="' + h + '"><img src="' + i + '" alt="" width="96" height="54"><span><strong>' + n + '</strong><small>' + s + '</small></span></a>'; };
  document.querySelectorAll('[data-nome2d]').forEach(function (e) { e.textContent = NOME_2D; });
  var GW = { ghettowars: 1 };
  var anos = function (x) { return x.anos ? ' <span class="anos">(' + x.anos + ')</span>' : ''; };
  var EXP = T.filter(function (x) { return x.grupo === 'Experience'; });
  $('topo').outerHTML = '<header class="topo"><a class="topo__marca" href="' + R + 'index.html"' + (page === 'home' ? ' aria-current="page"' : '') + '><img src="' + R + 'img/logo.webp" alt="Hero of Cultures: home" width="36" height="37"></a>' +
    '<nav class="topo__titulos" aria-label="Hero of Cultures titles">' + T.map(function (x, i) {
      if (x.grupo === 'Experience') return i && T[i - 1].grupo === x.grupo ? '' : bola(x, i, T) + '<details class="outros exp"><summary' + (EXP.some(function (e) { return e.id === page; }) ? ' class="aqui"' : '') + '>Experience</summary><div class="outros__lista">' + EXP.map(function (e) { return item(e.href, e.capa, e.nome + anos(e), e.linha, e.id === page ? 'aqui' : '').replace('</a>', /^(Coming soon|In development)$/.test(e.estado) ? '<em class="breve' + (e.estado === 'Coming soon' ? ' breve--ja' : '') + '">' + e.estado + '</em></a>' : '</a>'); }).join('') + '</div></details>';
      return bola(x, i, T) + '<a data-menu="' + x.id + '" href="' + x.href + '"' + (x.dito ? ' class="versao" aria-label="' + x.dito + '"' : '') + (x.id === page ? ' aria-current="page"' : '') + '>' + (x.menu || x.curto) + '</a>'; }).join('') + '</nav>' +
    '<nav class="topo__links" aria-label="More"><a class="topo__nov" href="' + R + 'index.html#news">News</a><details class="outros"><summary><span class="so-pc">Other games</span><span class="so-tel">Games</span></summary><div class="outros__lista">' +
    T.map(function (x, i) { return bola(x, i, T).replace('bolinha', 'bolinha so-tel') + item(x.href, x.capa, x.grupo === 'Competition' ? x.curto : x.nome + anos(x), x.estado, 'so-tel'); }).join('') + '<i class="bolinha so-tel" aria-hidden="true"></i>' + item(OUTRO.href, OUTRO.capa, OUTRO.nome + NOSSO, OUTRO.estado) + item(WARS.href, WARS.capa, WARS.nome + NOSSO, WARS.estado) + item(R + 'eleven.html', 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3813240/246108f3642e9a0fd8ec41c685baa9fe74858b18/header_alt_assets_1.jpg', 'Eleven', 'By PlayIEC') + item(R + 'mythrealm.html', 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1689390/657cce19a013888e9e62a4025144c1975385c593/header.jpg', 'Mythrealm', 'By Delta Video Games') + '</div></details><a class="topo__discord" data-discord>Discord</a><select class="topo__lingua" id="lingua" aria-label="Language">' + LINGUAS.map(function (l) { return '<option value="' + l + '">' + l.toUpperCase() + '</option>'; }).join('') + '</select></nav></header>' + (DONO || GW[page] ? '' : '<p class="gamesnote" data-i18n="games.note">Solo-developed since 2021 — over 5 years of work.</p>')   /* o Eleven não é nosso */;
  /* o menu e as listas entram depois de o browser saltar para a secção: acerta a posição no fim */
  addEventListener('load', function () {
    var a = location.hash.length > 1 && $(location.hash.slice(1));
    if (a) a.scrollIntoView({ behavior: 'instant' });
  });
  /* IDADE PREVISTA: só aqui. Selo nosso por cima da capa, sempre no canto superior esquerdo (em baixo tapava os nomes). É uma previsão nossa: o logótipo, a palavra e as cores do PEGI
     só se podem usar depois de cada jogo ter a sua classificação; nessa altura troca-se aqui pelo ícone oficial. Sem valor = sem selo (Eleven, Mythrealm e Stickman: não há dados).
     Valores revistos pelo utilizador em 2026-12-27. O questionário IARC do HoC II de 2026-10-12 deu 18, mas foi feito com o Spartakos lá dentro; refazer só para este jogo. */
  var IDADE = { hoc: 12, hoc2: 16, spartakos: 18, diu: 18, descobrimentos: 18, troia: 18, alexandre: 18, target: 16, targetmobile: 16 };
  /* ONDE SE JOGA: faixa no topo da capa, como nas caixas de jogos, com ícone e nome (pedido do utilizador, 2026-12-30). Só o TARGET original não tem telemóvel. */
  var SO_PC = { target: 1 };
  var ONDE = { pc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4.5h18v11.5H3zM9 20h6M12 16v4"/></svg>', tel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.2 2.5h7.6a1.4 1.4 0 0 1 1.4 1.4v16.2a1.4 1.4 0 0 1-1.4 1.4H8.2a1.4 1.4 0 0 1-1.4-1.4V3.900a1.4 1.4 0 0 1 1.400-1.400zM10.800 18.400h2.400"/></svg>' };
  var capa = function (img, id) {
    var n = IDADE[id]; if (!n) return img;
    return '<span class="capa-selo">' + img + '<span class="selo-idade"><b aria-hidden="true">' + n + '<i>+</i></b><span class="so-leitor"><span>Expected age rating</span>: ' + n + '+.</span></span>' +
      '<span class="selo-onde"><span>' + ONDE.pc + 'PC</span>' + (SO_PC[id] ? '' : '<span>' + ONDE.tel + 'Mobile</span>') + '</span></span>';
  };
  /* cartão de um jogo na página inicial; sem href = ainda por revelar */
  var cartao = function (x) {
    var e = x.href ? 'a' : 'div';
    return '<' + e + ' class="jogo" data-id="' + x.id + '"' + (x.href ? ' href="' + x.href + '"' : '') + '>' + capa('<img class="jogo__capa" src="' + x.capa + '" alt="" width="600" height="800">', x.id) + '<span class="jogo__txt"><strong>' + x.nome + anos(x) + '</strong><span>' + x.linha + '</span><small>' + x.estado + '</small><i class="preco-vaga" data-preco="' + x.id + '"></i>' + (x.href ? '<b class="btn ' + (x.id === 'hoc2' ? 'btn--gold' : 'btn--outline') + '">See the game</b>' : '') + '</span></' + e + '>';
  };
  if ($('jogos')) $('jogos').innerHTML = ['Strategy', 'Experience', 'Competition'].map(function (g) {
    var l = T.filter(function (x) { return x.grupo === g; });
    if (g !== 'Experience') return '<section class="grupo" style="--n:' + l.length + '"><h2>' + g + '</h2><div class="grupo__lista">' + l.map(cartao).join('') + '</div></section>';
    /* Experience: uma capa grande de cada vez, com setas e miniaturas (pedido do utilizador, 2026-12-28) */
    l.push(SEGREDO);
    return '<section class="grupo grupo--exp" aria-label="Experience"><h2>' + g + '</h2><div class="exp__palco"><button class="exp__seta" data-passo="-1" aria-label="Previous game">\u2039</button>' + l.map(cartao).join('') + '<button class="exp__seta exp__seta--d" data-passo="1" aria-label="Next game">\u203a</button></div><div class="exp__minis">' + l.map(function (x) { return '<button data-ver="' + x.id + '" aria-label="' + x.nome + '"><img src="' + x.capa + '" alt="" width="600" height="800"></button>'; }).join('') + '</div></section>';
  }).join('');
  if ($('jogos')) $('jogos').insertAdjacentHTML('afterend', '<p class="idade-nota"><span>Expected age ratings.</span> <span>The final rating will be set before release.</span></p>');
  /* anos no início da frase de apresentação, iguais aos da caixa Experience (pedido do utilizador, 2026-12-30) */
  EXP.forEach(function (x) { var e = x.id === page && document.querySelector('.titulo__texto'); if (e) e.insertAdjacentHTML('afterbegin', '<span class="anos">(' + x.anos + ')</span> '); });
  /* capas escritas no HTML das páginas */
  [['.titulo__capa', page], ['.ponte img', 'targetmobile']].forEach(function (c) { var e = document.querySelector(c[0]); if (e) e.outerHTML = capa(e.outerHTML, c[1]); });
  if ($('irmaos')) $('irmaos').outerHTML = '<section class="bloco irmaos"><h2>' + (page === 'stickman' || page === 'ghettowars' || DONO ? 'Hero of Cultures' : 'More Hero of Cultures') + '</h2><div class="irmaos__lista">' + T.filter(function (x) { return x.id !== page && !(page === 'target' && x.id === 'targetmobile'); }).map(function (x) {
    return '<a class="irmao" href="' + x.href + '">' + capa('<img src="' + x.capa + '" alt="" width="600" height="800">', x.id) + '<span><strong>' + x.nome + anos(x) + '</strong><span>' + x.linha + '</span><small>' + x.estado + '</small><i data-preco="' + x.id + '"></i></span></a>';
  }).join('') + '</div>' + (IDADE[page] ? '' : '<p class="idade-nota"><span>Expected age ratings.</span> <span>The final rating will be set before release.</span></p>') + '</section>';
  $('pe').outerHTML = '<footer class="pe"><img src="' + R + 'img/praelialab.png?v=2" alt="PraeliaLab" width="120" height="80"><nav><a href="' + R + ({ target: 'target-', targetmobile: 'target-', stickman: 'stickman-' }[page] || '') + 'privacy.html">Privacy</a><a href="mailto:praelialab@gmail.com">Contact</a><a data-discord>Discord</a></nav><p>© 2026 PraeliaLab. <span>Hero of Cultures and HoC are trademarks of PraeliaLab. All rights reserved.</span>' + (page === 'stickman' ? ' <span>Stickman Ultimate is a trademark of PraeliaLab.</span>' : DONO ? ' <span>' + DONO + '</span>' : '') + '<br><span>Some covers, logos and illustrations on this page are AI-generated art. Screenshots come from the games.</span>' + ('<br><span>Steam, Google Play and Epic Games Store are trademarks of their owners.</span>') + '</p></footer>';
  if ($('cartazes')) {
  var cartaz = function (g) {
    return '<a class="cartaz" href="' + g.link + '"><img src="' + (ARTE[g.title] || g.image) + '" alt=""><span><strong>' + g.title + (g.nosso ? NOSSO : '') + '</strong><span>' + t(g.text) + '</span><i data-preco="' + ({ Eleven: 'eleven', Mythrealm: 'mythrealm', 'Ghetto Wars': 'ghettowars' }[g.title] || 'stickman') + '"></i></span></a>';
  };
  $('cartazes').innerHTML = C.moreGames.map(cartaz).join('');
  }
  if ($('noticia')) $('noticia').innerHTML = C.news.slice(0, 3).map(function (n) {
    return '<a class="noticia" href="' + n.link + '"><img src="' + n.image + '" alt=""><div><small>' + t(n.tag) + '</small><h3>' + t(n.title) + '</h3><p>' + t(n.text) + '</p></div></a>';
  }).join('');
  /* lojas previstas de cada jogo (símbolos Simple Icons, CC0). Sem ligação até haver página de loja; os emblemas oficiais só se usam com o jogo publicado. */
  var SELO = {
    steam: ['Steam', 'M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z'],
    itch: ['itch.io', 'M3.13 1.338C2.08 1.96.02 4.328 0 4.95v1.03c0 1.303 1.22 2.45 2.325 2.45 1.33 0 2.436-1.102 2.436-2.41 0 1.308 1.07 2.41 2.4 2.41 1.328 0 2.362-1.102 2.362-2.41 0 1.308 1.137 2.41 2.466 2.41h.024c1.33 0 2.466-1.102 2.466-2.41 0 1.308 1.034 2.41 2.363 2.41 1.33 0 2.4-1.102 2.4-2.41 0 1.308 1.106 2.41 2.435 2.41C22.78 8.43 24 7.282 24 5.98V4.95c-.02-.62-2.082-2.99-3.13-3.612-3.253-.114-5.508-.134-8.87-.133-3.362 0-7.945.053-8.87.133zm6.376 6.477a2.74 2.74 0 0 1-.468.602c-.5.49-1.19.795-1.947.795a2.786 2.786 0 0 1-1.95-.795c-.182-.178-.32-.37-.446-.59-.127.222-.303.412-.486.59a2.788 2.788 0 0 1-1.95.795c-.092 0-.187-.025-.264-.052-.107 1.113-.152 2.176-.168 2.95v.005l-.006 1.167c.02 2.334-.23 7.564 1.03 8.85 1.952.454 5.545.662 9.15.663 3.605 0 7.198-.21 9.15-.664 1.26-1.284 1.01-6.514 1.03-8.848l-.006-1.167v-.004c-.016-.775-.06-1.838-.168-2.95-.077.026-.172.052-.263.052a2.788 2.788 0 0 1-1.95-.795c-.184-.178-.36-.368-.486-.59-.127.22-.265.412-.447.59a2.786 2.786 0 0 1-1.95.794c-.76 0-1.446-.303-1.948-.793a2.74 2.74 0 0 1-.468-.602 2.738 2.738 0 0 1-.463.602 2.787 2.787 0 0 1-1.95.794h-.16a2.787 2.787 0 0 1-1.95-.793 2.738 2.738 0 0 1-.464-.602zm-2.004 2.59v.002c.795.002 1.5 0 2.373.953.687-.072 1.406-.108 2.125-.107.72 0 1.438.035 2.125.107.873-.953 1.578-.95 2.372-.953.376 0 1.876 0 2.92 2.934l1.123 4.028c.832 2.995-.266 3.068-1.636 3.07-2.03-.075-3.156-1.55-3.156-3.025-1.124.184-2.436.276-3.748.277-1.312 0-2.624-.093-3.748-.277 0 1.475-1.125 2.95-3.156 3.026-1.37-.004-2.468-.077-1.636-3.072l1.122-4.027c1.045-2.934 2.545-2.934 2.92-2.934zM12 12.714c-.002.002-2.14 1.964-2.523 2.662l1.4-.056v1.22c0 .056.56.033 1.123.007.562.026 1.124.05 1.124-.008v-1.22l1.4.055C14.138 14.677 12 12.713 12 12.713z'],
    play: ['Google Play', 'M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z'],
    epic: ['Epic Games Store', 'M3.537 0C2.165 0 1.66.506 1.66 1.879V18.44a4.262 4.262 0 00.02.433c.031.3.037.59.316.92.027.033.311.245.311.245.153.075.258.13.43.2l8.335 3.491c.433.199.614.276.928.27h.002c.314.006.495-.071.928-.27l8.335-3.492c.172-.07.277-.124.43-.2 0 0 .284-.211.311-.243.28-.33.285-.621.316-.92a4.261 4.261 0 00.02-.434V1.879c0-1.373-.506-1.88-1.878-1.88zm13.366 3.11h.68c1.138 0 1.688.553 1.688 1.696v1.88h-1.374v-1.8c0-.369-.17-.54-.523-.54h-.235c-.367 0-.537.17-.537.539v5.81c0 .369.17.54.537.54h.262c.353 0 .523-.171.523-.54V8.619h1.373v2.143c0 1.144-.562 1.71-1.7 1.71h-.694c-1.138 0-1.7-.566-1.7-1.71V4.82c0-1.144.562-1.709 1.7-1.709zm-12.186.08h3.114v1.274H6.117v2.603h1.648v1.275H6.117v2.774h1.74v1.275h-3.14zm3.816 0h2.198c1.138 0 1.7.564 1.7 1.708v2.445c0 1.144-.562 1.71-1.7 1.71h-.799v3.338h-1.4zm4.53 0h1.4v9.201h-1.4zm-3.13 1.235v3.392h.575c.354 0 .523-.171.523-.54V4.965c0-.368-.17-.54-.523-.54zm-3.74 10.147a1.708 1.708 0 01.591.108 1.745 1.745 0 01.49.299l-.452.546a1.247 1.247 0 00-.308-.195.91.91 0 00-.363-.068.658.658 0 00-.28.06.703.703 0 00-.224.163.783.783 0 00-.151.243.799.799 0 00-.056.299v.008a.852.852 0 00.056.31.7.7 0 00.157.245.736.736 0 00.238.16.774.774 0 00.303.058.79.79 0 00.445-.116v-.339h-.548v-.565H7.37v1.255a2.019 2.019 0 01-.524.307 1.789 1.789 0 01-.683.123 1.642 1.642 0 01-.602-.107 1.46 1.46 0 01-.478-.3 1.371 1.371 0 01-.318-.455 1.438 1.438 0 01-.115-.58v-.008a1.426 1.426 0 01.113-.57 1.449 1.449 0 01.312-.46 1.418 1.418 0 01.474-.309 1.58 1.58 0 01.598-.111 1.708 1.708 0 01.045 0zm11.963.008a2.006 2.006 0 01.612.094 1.61 1.61 0 01.507.277l-.386.546a1.562 1.562 0 00-.39-.205 1.178 1.178 0 00-.388-.07.347.347 0 00-.208.052.154.154 0 00-.07.127v.008a.158.158 0 00.022.084.198.198 0 00.076.066.831.831 0 00.147.06c.062.02.14.04.236.061a3.389 3.389 0 01.43.122 1.292 1.292 0 01.328.17.678.678 0 01.207.24.739.739 0 01.071.337v.008a.865.865 0 01-.081.382.82.82 0 01-.229.285 1.032 1.032 0 01-.353.18 1.606 1.606 0 01-.46.061 2.16 2.16 0 01-.71-.116 1.718 1.718 0 01-.593-.346l.43-.514c.277.223.578.335.9.335a.457.457 0 00.236-.05.157.157 0 00.082-.142v-.008a.15.15 0 00-.02-.077.204.204 0 00-.073-.066.753.753 0 00-.143-.062 2.45 2.45 0 00-.233-.062 5.036 5.036 0 01-.413-.113 1.26 1.26 0 01-.331-.16.72.72 0 01-.222-.243.73.73 0 01-.082-.36v-.008a.863.863 0 01.074-.359.794.794 0 01.214-.283 1.007 1.007 0 01.34-.185 1.423 1.423 0 01.448-.066 2.006 2.006 0 01.025 0zm-9.358.025h.742l1.183 2.81h-.825l-.203-.499H8.623l-.198.498h-.81zm2.197.02h.814l.663 1.08.663-1.08h.814v2.79h-.766v-1.602l-.711 1.091h-.016l-.707-1.083v1.593h-.754zm3.469 0h2.235v.658h-1.473v.422h1.334v.61h-1.334v.442h1.493v.658h-2.255zm-5.3.897l-.315.793h.624zm-1.145 5.19h8.014l-4.09 1.348z']
  };
  var EPICS = [['epic', 'PC'], ['epic', 'Android']], TODAS = [['steam', 'PC'], ['epic', 'PC'], ['play', 'Android'], ['epic', 'Android']];
  var LOJAS = { hoc: TODAS, hoc2: EPICS, spartakos: EPICS, diu: EPICS, descobrimentos: EPICS, troia: EPICS, alexandre: EPICS, target: [['epic', 'PC']], targetmobile: TODAS, stickman: [['itch', 'PC', 1], ['play', 'Android']], eleven: [['steam', 'Windows', 1]], mythrealm: [['steam', 'Windows', 'Early Access']] };   /* 1 = já disponível */
  /* preço previsto: [grátis?, valor, linha pequena]. PREÇOS SÓ AQUI (decisão do utilizador, 2026-12-28: cada jogo base deixa pelo menos €10 limpos depois de IVA, loja e imposto; contas para a Epic, na Steam seria cerca de €30; DLC ficam como estão; Experience mudado pelo utilizador em 2026-12-29: Discoveries 25, Diu e Troy 30, Spartakos 40; Alexander 25 em 2026-12-30). ' | ' separa duas notas. */
  var PRECO = { hoc: [1, '', 'All cultures included | Ranked mode sold separately'], hoc2: [0, '€25', 'Planned price in Europe | Three eras included, two as DLC'], spartakos: [0, '€40', 'Planned price in Europe'], diu: [0, '€30', 'Planned price in Europe'], descobrimentos: [0, '€25', 'Planned price in Europe'], troia: [0, '€30', 'Planned price in Europe'], alexandre: [0, '€25', 'Planned price in Europe'], target: [0, '€25', 'Planned price in Europe'], targetmobile: [1, '', 'Clothes included | Competitive mode sold separately'],
    /* itch.io, 2026-12-27: o que lá está é a demo grátis; a versão completa vem depois, ainda sem preço */
    stickman: [1, '', 'The full version is coming soon.', 'p.demo', 'Free demo'], eleven: [0], mythrealm: [0] };
  /* COMO SE JOGA COM OUTROS (pedido do utilizador, 2026-12-30): entre plataformas, 100 jogadores ou co-op. O co-op ainda não está feito, por isso diz sempre "Planned". */
  var GENTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.500 11.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2 20c0-3.600 2.900-6 6.500-6s6.500 2.400 6.500 6M16 11.300a3 3 0 1 0-.8-5.900M17.500 14.300c2.600.4 4.500 2.500 4.500 5.700"/></svg>';
  var LIGA = '<svg class="joga__liga" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.500h15M15.500 5l3.500 3.500M20 15.500H5M8.500 19 5 15.500"/></svg>';
  var CRUZA = [ONDE.pc + LIGA + ONDE.tel, 'Cross-platform multiplayer', 'PC against phone'], COOP = [GENTE, 'Co-op', 'Planned'];
  var JOGA = { hoc: CRUZA, hoc2: CRUZA, targetmobile: CRUZA, target: [ONDE.pc + GENTE, '100 players', 'Multiplayer on PC'], spartakos: COOP, diu: COOP, descobrimentos: COOP, troia: COOP, alexandre: COOP };
  var joga = function (id, curto) {
    var j = JOGA[id]; if (!j) return '';
    return curto ? '<span class="joga-linha"><span class="joga__ic">' + j[0] + '</span><span>' + (j === CRUZA ? 'Cross-platform' : j[1]) + '</span>' + (j === COOP ? '<em>' + j[2] + '</em>' : '') + '</span>'
      : '<p class="joga"><span class="joga__ic">' + j[0] + '</span><span class="joga__txt"><strong>' + j[1] + '</strong><span>' + j[2] + '</span></span></p>';
  };
  var preco = function (id, curto) {
    var p = PRECO[id]; if (!p) return '';
    var e = '<b class="etiqueta' + (p[0] ? ' etiqueta--gratis' : '') + '"><span data-i18n="' + (p[3] || (p[0] ? 'p.free' : 'p.paid')) + '">' + (p[4] || (p[0] ? 'Free' : 'Paid')) + '</span>' + (p[1] ? ' · <span>' + p[1] + '</span>' : '') + '</b>';
    return curto ? '<span class="preco-linha">' + e + '</span>' : '<p class="preco-jogo">' + e + (p[2] ? '<small' + (p[3] ? ' data-i18n="' + p[3] + '2"' : '') + '>' + p[2].split(' | ').map(function (n) { return '<span>' + n + '</span>'; }).join(' · ') + '</small>' : '') + '</p>';
  };
  /* lojas em duas secções, PC e Mobile (pedido do utilizador, 2026-12-30), com os ícones da faixa das capas */
  var selos = function (l) {
    return '<div class="plataformas">' + [['pc', 'PC'], ['tel', 'Mobile']].map(function (g) {
      var d = l.filter(function (x) { return (x[1] === 'Android') === (g[0] === 'tel'); });
      return d.length ? '<section class="plataformas__grupo"><h3>' + ONDE[g[0]] + '<span>' + g[1] + '</span></h3><ul class="selos">' + d.map(function (x) {
        return '<li><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="' + SELO[x[0]][1] + '"/></svg><span><strong>' + SELO[x[0]][0] + '</strong><small>' + (x[2] > '1' ? '<span>' + x[2] + '</span>' : x[2] ? '<span data-i18n="avail">Available</span>' : '<span data-i18n="soon">Coming soon</span>') + '</small></span></li>';
      }).join('') + '</ul></section>' : '';
    }).join('') + '</div>';
  };
  var botoes = document.querySelector('.titulo__botoes');
  if (LOJAS[page] && botoes) botoes.insertAdjacentHTML('afterend', joga(page) + preco(page) + selos(LOJAS[page]) + (IDADE[page] ? '<p class="idade-nota"><span>Expected age ratings.</span> <span>The final rating will be set before release.</span></p>' : ''));
  document.querySelectorAll('[data-preco]').forEach(function (e) { e.outerHTML = joga(e.dataset.preco, true) + preco(e.dataset.preco, true); });
  document.querySelectorAll('[data-lojas]').forEach(function (e) { e.innerHTML = joga(e.dataset.lojas) + preco(e.dataset.lojas) + selos(LOJAS[e.dataset.lojas]); });
  /* TARGET Mobile: vídeo e imagens na página target-mobile/; ligam-se em separado (trailer, fotos).
     Ficheiros: video/target-trailer-en e -pt (.mp4 e .jpg); target/img/movel-1.webp, -2, ... uma por legenda (1600x900). Ao trocar um ficheiro, aumentar v.
     soEn: true = o vídeo inglês serve para todas as línguas.
     Um só vídeo por página (utilizador, 2026-12-29); o target-trailer antigo saiu da página e fica guardado. Trailer: video/target-mobile-trailer-en (.mp4 e .jpg), só em inglês, e NOVO.movel a true.
     NOVO.pc: futuro trailer do TARGET de PC, no cimo da página: video/target-pc-trailer-en (.mp4 e .jpg). Cada vídeo diz de que versão é. */
  var NOVO = { movel: true, movelV: 9, foneV: 1, pc: true, pcV: 9 };
  var filme = function (f, v, so, nome) { return '<video class="filme"' + (so ? ' data-so-en' : '') + ' controls playsinline preload="none" width="1280" height="720" poster="' + R + 'video/' + f + '-en.jpg?v=' + v + '" src="' + R + 'video/' + f + '-en.mp4?v=' + v + '" aria-label="' + nome + '"></video><p class="nota" data-i18n="m.rec">Recorded in the version in development.</p>'; };
  /* dois trailers da mesma página, um de cada vez (pedido do utilizador, 2026-12-30): setas ou nome; ao mudar, o que tocava pára. */
  var videos = function (l) { return '<div class="videos"><div class="videos__nomes">' + l.map(function (x, i) { return '<button type="button" class="videos__nome' + (i ? '' : ' s') + '" aria-pressed="' + !i + '">' + x[2] + '</button>'; }).join('') + '</div><div class="videos__caixa">' + l.map(function (x, i) { return '<div class="videos__um"' + (i ? ' hidden' : '') + '>' + filme(x[0], x[1], true, 'TARGET Mobile trailer, ' + x[2]).replace(/<p class="nota".*$/, '<p class="nota">' + x[3] + '</p>') + '</div>'; }).join('') + '<button type="button" class="videos__seta videos__seta--a" aria-label="Previous trailer">\u2039</button><button type="button" class="videos__seta videos__seta--d" aria-label="Next trailer">\u203a</button></div></div>'; };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.videos button'); if (!b) return;
    var c = b.closest('.videos'), nomes = [].slice.call(c.querySelectorAll('.videos__nome')), um = [].slice.call(c.querySelectorAll('.videos__um'));
    var de = um.findIndex(function (u) { return !u.hidden; }), i = nomes.indexOf(b);
    if (i < 0) i = (de + (b.classList.contains('videos__seta--a') ? -1 : 1) + um.length) % um.length;
    um.forEach(function (u, k) { if (k !== i) u.querySelector('video').pause(); u.hidden = k !== i; nomes[k].classList.toggle('s', k === i); nomes[k].setAttribute('aria-pressed', k === i); });
  });
  /* fotosV só para as imagens. Planos montados (avião, barco, comboio) dizem sempre "Cinematic scene, in development."; os outros são do jogo a correr. */
  var CINE = 'Cinematic scene, in development.';
  var MOVEL = { trailer: true, fotos: true, v: 3, fotosV: 6, soEn: false, imagens: [
    ['Jump out over the city', CINE],
    ['Pick where you land', 'The whole city is below you.'],
    ['Peeking gives you away', 'The other players see your outline, even behind a wall.'],
    ['Cross the river', CINE],
    ['Clear the street', 'Rivals in first person do not show on your radar.'],
    ['Arena', 'Same rule, shorter match.']
  ] };
 /* Os dois modos, também em target-mobile/. Para ligar: target/img/modo-br.webp e modo-arena.webp (1600x900) e pronto a true.
     Um mapa por modo: a cidade (Battle Royale) e a zona industrial (Arena). Avião, pára-quedas, barco e comboio só se escrevem depois de vistos a funcionar.
     Arena: 5 contra 5 (controlo, 2026-12-27). Nunca dizer que os veículos funcionam em rede: só provados com um jogador. */
  var MODOS = { pronto: false, v: 1 };
  if ($('modos') && MODOS.pronto) $('modos').innerHTML = '<h3 data-i18n="md.t">Two modes, two maps</h3><div class="modos">' +
    [['br', 'Battle Royale', 'A whole city to fight over. Gear up and be the last one standing.'], ['arena', 'Arena', 'Five against five, round after round, in an industrial zone.']].map(function (m) {
      return '<figure><img src="' + PASTA + 'img/modo-' + m[0] + '.webp?v=' + MODOS.v + '" alt="' + m[1] + '" width="1600" height="900" loading="lazy"><figcaption><small data-i18n="map.kicker">In development</small><strong>' + m[1] + '</strong><span data-i18n="md.' + m[0] + '">' + m[2] + '</span></figcaption></figure>';
    }).join('') + '</div>';
  if ($('mapas')) (function () {
    var f = $('mapas').querySelectorAll('figure'), i = 0;
    $('mapas').querySelectorAll('.roda__s').forEach(function (b) { b.onclick = function () { f[i].hidden = true; i = (i + 1) % f.length; f[i].hidden = false; }; });
  })();
  if (page === 'targetmobile' || page === 'target') {
    var foto = function (i, x) { return '<img src="' + PASTA + 'img/movel-' + (i + 1) + '.webp?v=' + MOVEL.fotosV + '" alt="" width="1600" height="900" loading="lazy"' + (x || '') + '>'; };
    if (page === 'target') document.querySelector('section.titulo').insertAdjacentHTML('afterend', '<section class="bloco" id="trailer-pc"></section>');
    var caixa = $('trailer-pc') || $('trailer');
    caixa.innerHTML = page === 'target' ? '<small class="versao-video">TARGET · PC</small><h2 data-i18n="m.trailer">Watch the trailer</h2>' + filme('target-pc-trailer', NOVO.pcV, true, 'TARGET PC trailer') : '<h2 data-i18n="m.trailer">Watch the trailer</h2>' + videos([['target-mobile-phone-trailer', NOVO.foneV, 'On the phone', 'Filmed on a low-end device. In development.'], ['target-mobile-trailer', NOVO.movelV, 'On PC', 'Recorded on PC, in the version in development.']]);
    if (MOVEL.fotos && $('fotos')) $('fotos').innerHTML = '<div class="galeria galeria--' + MOVEL.imagens.length + '"><figure>' + foto(0) + '<figcaption aria-live="polite"><strong>' + MOVEL.imagens[0][0] + '</strong><span>' + MOVEL.imagens[0][1] + '</span></figcaption></figure><div class="galeria__mini">' +
      MOVEL.imagens.map(function (x, i) { return '<button aria-label="' + x[0] + '" aria-pressed="' + !i + '" data-t="' + x[0] + '" data-d="' + x[1] + '">' + foto(i) + '</button>'; }).join('') + '</div></div><p class="nota" data-i18n="m.img">Pictures from the version in development.</p>';
  }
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
    var carrega = function (src, depois) { var s = document.createElement('script'); s.src = src; s.onload = s.onerror = depois; document.head.appendChild(s); };
    carrega(R + 'js/titles-mais.js?v=11', function () { carrega(PASTA + 'i18n/' + lingua + '.js?v=20261229c', function () { textos(); traduzPagina((window.TEXTOS_L || {})[lingua]); }); });
    document.documentElement.lang = { br: 'pt-BR', tl: 'fil', zh: 'zh-CN' }[lingua] || lingua;
  } else textos();
  var ab = document.querySelector('.abertura');
  var palco = document.querySelector('.grupo--exp');
  if (palco) {
    var cs = [].slice.call(palco.querySelectorAll('.jogo')), ms = palco.querySelectorAll('[data-ver]'), qual = 0;
    var mostra = function (i, fundo) {
      qual = (i + cs.length) % cs.length;
      cs.forEach(function (c, k) { c.hidden = k !== qual; ms[k].setAttribute('aria-pressed', k === qual); });
      if (fundo) ab.dataset.fundo = cs[qual].dataset.id;
    };
    palco.querySelectorAll('.exp__seta').forEach(function (b) { b.onclick = function () { mostra(qual + +b.dataset.passo, 1); }; });
    ms.forEach(function (m, k) { m.onclick = function () { mostra(k, 1); }; });
    var x0 = null;
    palco.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    palco.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 60) mostra(qual + (d < 0 ? 1 : -1), 1); }, { passive: true });
    mostra(Math.max(0, cs.findIndex(function (c) { return c.dataset.id === 'spartakos'; })));   /* abre no Spartakos, embora a ordem seja por data */
  }
  document.querySelectorAll('.jogo').forEach(function (g) {
    ['mouseenter', 'focus'].forEach(function (e) { g.addEventListener(e, function () { ab.dataset.fundo = g.dataset.id; }); });
  });
  [['[data-epic]', C.links.epicStore], ['[data-itch]', C.links.itch], ['[data-discord]', C.links.discord]].forEach(function (p) {
    document.querySelectorAll(p[0]).forEach(function (a) { if (!p[1]) { a.remove(); return; } a.href = p[1]; a.target = '_blank'; a.rel = 'noopener'; });
  });
  document.querySelectorAll('.galeria').forEach(function (G) {
    var B = G.querySelectorAll('.galeria__mini button'), f = G.querySelector('figure');
    B.forEach(function (b) { b.onclick = function () {
      B.forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
      f.querySelector('img').src = b.querySelector('img').src; f.querySelector('strong').textContent = b.dataset.t; f.querySelector('span').textContent = b.dataset.d;
    }; });
  });
  /* Trailers que ainda não chegaram. Pôr video/<página>-trailer-en e -pt (.mp4 e .jpg) e mudar pronto para true; até lá não aparece nada.
     soEn: true = só há vídeo em inglês e serve para todas as línguas (decisão do utilizador, 2026-12-27: os próximos trailers são só em inglês). */
  var TRAILERS = {
    spartakos: { pronto: true, v: 14, soEn: true, titulo: 'Watch the trailer', nota: 'Game footage and cinematic scenes. In development.' },
    diu: { pronto: true, v: 4, soEn: true, titulo: 'Concept preview', nota: 'This video is a concept preview. The game is not playable yet.' },
    descobrimentos: { pronto: true, v: 6, soEn: true, titulo: 'Concept preview', nota: 'This video is a concept preview. The game is not playable yet.' }
  };
  var tr = TRAILERS[page], abre = document.querySelector(tr && tr.em || 'section.titulo');
  if (tr && tr.pronto && abre) abre.insertAdjacentHTML('afterend', '<section class="bloco" id="trailer"><h2>' + tr.titulo + '</h2><video class="filme"' + (tr.soEn ? ' data-so-en' : '') + ' controls playsinline preload="none" width="1280" height="720" poster="' + R + 'video/' + page + '-trailer-en.jpg?v=' + (tr.v || 2) + '" src="' + R + 'video/' + page + '-trailer-en.mp4?v=' + (tr.v || 2) + '" aria-label="' + tr.titulo + '"></video><p class="nota">' + tr.nota + '</p></section>');

  /* Música dos trailers: toda dos pacotes do estúdio, sem crédito obrigatório (2026-12-29). */

  /* De que trata cada título Experience: texto curto e o peso previsto de cada parte, de 0 a 5. */
  var PARTES = ['Sword combat', 'Great battles', 'Ships and sea', 'Exploration', 'Cinematic scenes'];
  var FOCO = {
    spartakos: [[5, 2, 0, 3, 3], 'You are Gannicus, Crixus and Spartakos. Train in the ludus, win duels in the arena, ride through the forest and lead the escape.', 'The one with the most sword fighting.'],
    diu: [[3, 4, 5, 1, 3], 'You are Francisco de Almeida. Lead the fleet, fire the cannons, board the enemy ships and fight on deck.', 'The one for ships and cannons: a shorter adventure around one great battle.'],
    descobrimentos: [[2, 1, 5, 5, 4], 'You sail with Bartolomeu Dias and Nicolau Coelho. Steer the caravel, get through storms and explore coasts that were not on the maps.', 'The one for travel and exploration, with more story than war.'],
    troia: [[5, 4, 1, 2, 4], 'The war of Troy, with Hector on the walls and Achilles on the beach. Duels between heroes, assaults on the city and the wooden horse.', 'The one for duels between heroes and a great siege.'],
    alexandre: [[4, 5, 1, 4, 3], 'You are Alexander. Ride at the head of the cavalry, open the way for the phalanx and cross the Persian Empire to India.', 'The one for great battles and a long campaign.']
  };
  if (FOCO[page] && document.querySelector('section.titulo')) document.querySelector('section.titulo').insertAdjacentHTML('afterend', '<section class="bloco foco" id="foco"><h2>What this game is about</h2><div class="foco__dentro"><div><p>' + FOCO[page][1] + '</p><p class="foco__forte">' + FOCO[page][2] + '</p></div><ul>' + PARTES.map(function (n, i) { var v = FOCO[page][0][i]; return '<li><span>' + n + '</span><i class="foco__pontos" aria-hidden="true">' + [1, 2, 3, 4, 5].map(function (k) { return '<b' + (k <= v ? ' class="s"' : '') + '></b>'; }).join('') + '</i><span class="so-leitor">' + v + '/5</span></li>'; }).join('') + '</ul></div><p class="nota">Planned. It can still change while the games are in development.</p></section>');

  /* traduz todos os textos da página que estejam no dicionário */
  function traduzPagina(P) {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n; P = P || {};
    var traduz = function (s) { return P[s.replace(/\s+/g, ' ').trim()]; };
    while ((n = w.nextNode())) { var x = traduz(n.nodeValue); if (x) n.nodeValue = n.nodeValue.replace(/\S[\s\S]*\S|\S/, function () { return x; }); }
    document.querySelectorAll('[alt], [aria-label], [data-t], [data-d]').forEach(function (e) {
      ['alt', 'aria-label', 'data-t', 'data-d'].forEach(function (a) { var x = e.hasAttribute(a) && traduz(e.getAttribute(a)); if (x) e.setAttribute(a, x); });
    });
  }
  if (lingua === 'pt') {
    traduzPagina(window.TEXTOS_PT);
    document.title = (window.TEXTOS_PT || {})[document.title.trim()] || document.title;
    document.querySelectorAll('img[src*="-en.webp"]').forEach(function (i) { i.src = i.getAttribute('src').replace('-en.webp', '.webp'); });   /* capas com letras em português */
    document.querySelectorAll('video[src*="-en.mp4"]:not([data-so-en])').forEach(function (v) { v.poster = v.getAttribute('poster').replace('-en.', '-pt.'); v.src = v.getAttribute('src').replace('-en.', '-pt.'); });
    document.documentElement.lang = 'pt-PT';
  }
  $('lingua').value = lingua;
  $('lingua').onchange = function () { try { localStorage.setItem('hoc-lang', this.value); } catch (e) {} location.reload(); };
  var ds = document.querySelectorAll('.outros');
  document.addEventListener('click', function (e) { ds.forEach(function (d) { if (!d.contains(e.target)) d.open = false; }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') ds.forEach(function (d) { d.open = false; }); });
  if (location.hash && document.querySelector(location.hash)) document.querySelector(location.hash).scrollIntoView();
})();
