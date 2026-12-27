/* A árvore da história, na página do Spartakos: quem se joga em cada capítulo, quando entra cada herói e onde estão as escolhas.
   Só vai até à fuga (capítulo 12): o resto não se mostra, para não contar o fim (PraeliaLabAI/Spartakos_Historia.md, pergunta 5).
   Cada texto é ['inglês', 'português']. Para mudar um capítulo, muda-se só a lista CAP. Carrega antes de titles.js, que faz a tradução. */
(function () {
  var P = window.TEXTOS_PT = window.TEXTOS_PT || {};
  var t = function (x) { if (typeof x === 'string') return x; P[x[0]] = x[1]; return x[0]; };
  var $ = function (id) { return document.getElementById(id); };
  var IMG = 'img/spartakos/';

  var HEROI = {
    g: { nome: 'Gannicus', papel: ['The champion, once a ferryman on the river Po. He fights for his freedom.', 'O campeão, antigo barqueiro do rio Pó. Luta pela liberdade.'] },
    c: { nome: 'Crixus', papel: ['The Gaul, a blacksmith’s son sold in chains, who becomes champion of Capua.', 'O Gaulês, filho de um ferreiro, vendido acorrentado, que chega a campeão de Cápua.'] },
    s: { nome: 'Spartakos', papel: ['The Thracian who opens the gate for everyone.', 'O trácio que abre o portão a todos.'] }
  };
  var ORDEM = ['g', 'c', 's'];

  var LUTA = ['The fight is already in the game', 'A luta já está no jogo'], FALTA = ['Planned', 'Planeado'];
  var ACTO = { 1: ['Act I: the house of Batiatus', 'Acto I: a casa de Batiatus', '75 BC', '75 a.C.'], 2: ['Act II: Spartakos', 'Acto II: Spartakos', '73 BC', '73 a.C.'] };
  var Z = { ludus: 'Ludus', capua: ['Old Capua', 'Velha Cápua'] };

  /* n número, a acto, h heróis que se jogam, x heróis que também aparecem, e 1 = o jogador escolhe o herói,
     z zona, t título, m missão, in/out cenas, d decisão, v capítulo seguinte, r o que diz a História, i imagem, ok 1 = a luta já existe */
  var CAP = [
    { n: '1', a: 1, h: 'g', x: 'c', ok: 1, i: 'jogo-ludus.webp', z: ['Ludus and forest', 'Ludus e floresta'], t: ['Champion of the ludus', 'Campeão do ludus'],
      in: ['The whole yard shouts his name.', 'O pátio inteiro grita por ele.'], m: ['Defend the title. Then ride out to find a stolen cart, with a Gaul in chains inside.', 'Defender o título. Depois, sair à procura de uma carroça roubada, com um gaulês acorrentado.'],
      d: ['Give the Gaul water, or treat him harshly.', 'Dar água ao gaulês ou tratá-lo com dureza.'], out: ['Crixus walks through the gate and looks back.', 'Crixus passa o portão e olha para trás.'], v: ['2'] },
    { n: '2', a: 1, h: 'c', ok: 1, i: 'treino-poste.webp', z: Z.ludus, t: ['The recruit', 'O recruta'],
      in: ['The gate closes, seen by Crixus.', 'O portão fecha-se, visto por Crixus.'], m: ['Train and win the first duels.', 'Treinar e vencer os primeiros duelos.'],
      d: ['Obey Doctore or defy him.', 'Obedecer a Doctore ou desafiá-lo.'], out: ['At night he stares at the champion’s seat.', 'De noite, olha para o lugar do campeão.'], v: ['3'] },
    { n: '3', a: 1, h: 'gc', e: 1, ok: 1, i: 'jogo-duelo.webp', z: Z.ludus, t: ['Champion against recruit', 'Campeão contra recruta'],
      in: ['The two circle each other.', 'Os dois rondam-se.'], m: ['The same fight, seen from either side.', 'O mesmo combate, visto de um lado ou do outro.'],
      d: ['Choose your hero: Gannicus or Crixus.', 'Escolher o herói: Gannicus ou Crixus.'], out: ['A handshake or not, depending on chapters 1 and 2.', 'Um aperto de mão ou não, conforme os capítulos 1 e 2.'], v: ['4'] },
    { n: '4', a: 1, h: 'c', ok: 1, i: 'arena_normal_west.webp', z: Z.capua, t: ['Champion of Capua', 'Campeão de Cápua'],
      in: ['The city, seen from the cart.', 'A cidade, vista da carroça.'], m: ['Win in the city arena, in front of the crowd.', 'Vencer na arena da cidade, com público.'],
      d: ['Spare the loser or listen to the crowd.', 'Poupar o vencido ou ouvir o público.'], out: ['The city shouts his name.', 'A cidade grita o nome dele.'], v: ['5'] },
    { n: '5', a: 1, h: 'g', z: ['The new arena of Capua', 'Nova arena de Cápua'], t: ['The games of the new arena', 'Os jogos da nova arena'],
      in: ['The new arena opens its doors.', 'A nova arena abre as portas.'], m: ['Win three fights in a row to earn freedom.', 'Vencer três combates seguidos para ganhar a liberdade.'],
      d: ['Leave alone or promise to come back.', 'Sair sozinho ou prometer voltar.'], out: ['He walks away, a free man. Two years go by.', 'Vai-se embora, livre. Passam dois anos.'], v: ['6'] },
    { n: '6', a: 2, h: 's', x: 'c', ok: 1, i: 'jogo-salao.webp', z: Z.ludus, t: ['Tiro', 'Tiro'],
      in: ['The same gate, now for Spartakos.', 'O mesmo portão, agora para Spartakos.'], m: ['Arrive in chains, train, and win the first duel.', 'Chegar acorrentado, treinar e vencer o primeiro duelo.'],
      d: ['Answer with pride or with caution.', 'Responder com orgulho ou com cautela.'], out: ['Crixus, now champion, looks him over.', 'Crixus, agora campeão, mede-o de alto.'], v: ['7'], r: ['Spartakos was a Thracian, held in the gladiator school of Batiatus in Capua.', 'Spartakos era trácio e estava preso na escola de gladiadores de Batiatus, em Cápua.'] },
    { n: '7', a: 2, h: 's', ok: 1, i: 'jogo-treino.webp', z: Z.ludus, t: ['Novicius and Veteranus', 'Novicius e Veteranus'],
      in: ['Weeks of training in a few shots.', 'Semanas de treino em poucos planos.'], m: ['Climb the ranks and fight two at once.', 'Subir de grau e lutar contra dois.'],
      d: ['Who gets your share of the food.', 'A quem dá a sua comida.'], out: ['His name is on the list against Crixus.', 'O nome dele está na lista contra Crixus.'], v: ['8'] },
    { n: '8', a: 2, h: 's', x: 'c', ok: 1, i: 'jogo-fim-duelo.webp', z: Z.ludus, t: ['The Thracian and the Gaul', 'O Trácio e o Gaulês'],
      in: ['Crixus puts on his helmet.', 'Crixus põe o capacete.'], m: ['The duel with Crixus.', 'O duelo com Crixus.'],
      d: ['Offer him your hand or turn away.', 'Estender-lhe a mão ou virar costas.'], out: ['Respect, or a score to settle.', 'Respeito, ou contas por ajustar.'], v: ['9'] },
    { n: '9', a: 2, h: 's', ok: 1, i: 'arena_normal_east.webp', z: Z.capua, t: ['The old arena of Capua', 'A velha arena de Cápua'],
      in: ['The city at night, under the torches.', 'A cidade à noite, à luz das tochas.'], m: ['Fight in the city, with its crowd and its horses.', 'Lutar na cidade, com público e cavalos.'],
      d: ['Fight to win or fight for the crowd.', 'Lutar para vencer ou para o público.'], out: ['His companion sees a sign of great power in him.', 'A companheira vê nele um sinal de grande poder.'], v: ['10'], r: ['Plutarch mentions a prophetess of his people who lived with him. He does not give her name.', 'Plutarco fala de uma profetisa do seu povo que vivia com ele. Não diz o nome dela.'] },
    { n: '10', a: 2, h: 's', ok: 1, i: 'ludus_normal_balcony.webp', z: Z.ludus, t: ['Primus Palus', 'Primus Palus'],
      in: ['The yard is full.', 'O pátio está cheio.'], m: ['Win the highest rank of the ludus.', 'Conquistar o grau mais alto do ludus.'],
      d: ['Ask for his companion or for his freedom.', 'Pedir a companheira ou a liberdade.'], out: ['Batiatus says no.', 'Batiatus diz que não.'], v: ['11a', '11b'] },
    { par: 1, a: 2, l: [
      { n: '11a', a: 2, h: 's', z: Z.capua, t: ['The errand for Batiatus', 'O recado de Batiatus'],
        in: ['Batiatus hands him a letter.', 'Batiatus dá-lhe uma carta.'], m: ['Cross the city by the streets and the rooftops.', 'Atravessar a cidade pelas ruas e pelos telhados.'],
        d: ['Read the letter or not.', 'Ler a carta ou não.'], out: ['A slave of the house shows him the key to the gate.', 'Uma escrava da casa mostra-lhe a chave do portão.'], v: ['12'] },
      { n: '11b', a: 2, h: 's', z: Z.capua, t: ['The blind fight in the market', 'O mercado às cegas'],
        in: ['The blindfold covers the camera.', 'A venda tapa a câmara.'], m: ['Fight blindfolded in the market square.', 'Lutar de olhos vendados na praça.'],
        d: ['Trust Doctore or trust your ears.', 'Confiar em Doctore ou no ouvido.'], out: ['A blacksmith promises to leave a gate unlocked.', 'Um ferreiro promete deixar um portão mal fechado.'], v: ['12'] } ] },
    { n: '12', a: 2, h: 's', x: 'gc', i: 'ludus_cine_night_lightson.webp', z: ['Ludus at night, then the road', 'Ludus de noite, depois a estrada'], t: ['Escape from the ludus', 'A fuga do ludus'],
      in: ['Everyone pretends to sleep.', 'Todos fingem dormir.'], m: ['Break out with Crixus and Oenomaus, and take the weapon carts. Gannicus is waiting on the road.', 'Fugir com Crixus e Enomau, e tomar os carros de armas. Gannicus aparece na estrada.'],
      d: ['Leave by the gate, fighting, or over the roofs, in silence.', 'Sair pelo portão, a lutar, ou pelos telhados, em silêncio.'], out: ['The three stand together for the first time.', 'Os três juntos pela primeira vez.'], v: [], r: ['More than seventy gladiators escaped, and on the road they took carts full of gladiator weapons. Oenomaus, a Gaul, was one of their chiefs.', 'Mais de setenta gladiadores fugiram, e na estrada tomaram carros cheios de armas de gladiador. Enomau, um gaulês, foi um dos chefes.'] }
  ];

  var span = function (x, c) { return '<span' + (c ? ' class="' + c + '"' : '') + '>' + t(x) + '</span>'; };
  var etiqueta = function (h) { return '<span class="hs-h hs-h--' + h + '">' + HEROI[h].nome + '</span>'; };
  var quem = function (c) { return c.h.split('').map(function (h) { return etiqueta(h); }).join(' <i>' + t(c.e ? ['or', 'ou'] : ['and', 'e']) + '</i> '); };
  var passo = function (nome, texto, c) { return '<div class="' + (c || '') + '"><dt>' + t(nome) + '</dt><dd>' + t(texto) + '</dd></div>'; };

  /* ---- árvore na horizontal ----
     Uma linha do tempo com um herói por linha e a fotografia no capítulo em que ele entra na história.
     Carregar na fotografia abre as raízes: os capítulos desse herói. Carregar num capítulo mostra a missão por baixo. */
  var linhas = CAP.map(function (c) { return c.par ? { a: c.a, par: 1, l: c.l } : { a: c.a, l: [c] }; });
  var todos = [].concat.apply([], linhas.map(function (l) { return l.l; }));
  var usa = function (c, h) { return (c.h + (c.x || '')).indexOf(h) >= 0; };
  var foto = function (h) { return IMG + 'rosto-' + HEROI[h].nome.toLowerCase() + '.webp'; };

  var ficha = function (c) {
    var segue = c.v.length ? '<span>' + t(c.v.length > 1 ? ['Two ways on:', 'Dois caminhos:'] : ['Next:', 'A seguir:']) + '</span> ' + c.v.map(function (n) { return '<a href="#cap-' + n + '">' + n + '</a>'; }).join(' ') : '<span>' + t(['After the escape, the revolt begins.', 'Depois da fuga, começa a revolta.']) + '</span>';
    return '<article class="hs-cap" id="ficha-' + c.n + '" hidden><h3><b class="hs-n">' + c.n + '</b> <span>' + t(c.t) + '</span></h3><p class="hs-linha">' + span(c.z, 'hs-zona') + '<span class="hs-quem">' + quem(c) + '</span></p>' +
      '<div class="hs-corpo' + (c.i ? ' hs-corpo--img' : '') + '">' + (c.i ? '<img src="' + IMG + c.i + '" alt="" width="1600" height="900" loading="lazy">' : '') +
      '<dl class="hs-passos">' + passo(['Opening scene', 'Cena de entrada'], c.in) + passo(['Mission', 'Missão'], c.m) + passo(['You decide', 'Tu decides'], c.d, 'hs-decide') + passo(['Closing scene', 'Cena de saída'], c.out) + '</dl>' +
      (c.r ? '<p class="hs-facto"><b>' + t(['What history says:', 'O que diz a História:']) + '</b> <span>' + t(c.r) + '</span></p>' : '') +
      '<p class="hs-segue">' + segue + '<em class="' + (c.ok ? 'sim' : '') + '">' + t(c.ok ? LUTA : FALTA) + '</em></p></div></article>';
  };
  var raiz = function (c, h) {
    var outros = ORDEM.filter(function (o) { return o !== h && usa(c, o); });
    return '<button class="hs-raiz hs-heroi--' + h + '" data-h="' + h + '" data-n="' + c.n + '"><span class="hs-raiz__cab"><b>' + c.n + '</b>' + outros.map(function (o) { return '<img class="hs-heroi--' + o + '" src="' + foto(o) + '" alt="' + HEROI[o].nome + '" width="320" height="320">'; }).join('') + '</span><strong>' + t(c.t) + '</strong><span>' + t(c.m) + '</span>' +
      (c.h.indexOf(h) < 0 ? '<small>' + t(['He appears here', 'Aparece aqui']) + '</small>' : c.e ? '<small>' + t(['You choose the hero', 'Escolhes o herói']) + '</small>' : '') + '</button>';
  };
  var arv = $('hs-arvore');
  arv.innerHTML = '<svg class="hs-fio" aria-hidden="true"></svg>' +
    [1, 2].map(function (a) { return '<h3 class="hs-acto" data-a="' + a + '"><span>' + t(ACTO[a].slice(0, 2)) + '</span><small>' + t(ACTO[a].slice(2)) + '</small></h3>'; }).join('') +
    ORDEM.map(function (h) {
      return '<button class="hs-heroi hs-heroi--' + h + '" data-heroi="' + h + '" aria-expanded="false"><img src="' + foto(h) + '" alt="" width="320" height="320"><strong>' + HEROI[h].nome + '</strong></button>' +
        linhas.map(function (l, i) {
          var m = l.l.filter(function (c) { return usa(c, h); }); if (!m.length) return '';
          var joga = m.some(function (c) { return c.h.indexOf(h) >= 0; }), nome = m.map(function (c) { return c.n; }).join('/');
          return '<button class="hs-ponto hs-heroi--' + h + (joga ? '' : ' hs-ponto--x') + (joga && (m[0].e || l.par) ? ' hs-ponto--escolha' : '') + '" data-h="' + h + '" data-i="' + i + '" data-n="' + m[0].n + '" aria-label="' + HEROI[h].nome + ' ' + nome + '">' + (m.length > 1 ? parseInt(m[0].n, 10) : m[0].n) + '</button>';
        }).join('') + todos.filter(function (c) { return usa(c, h); }).map(function (c) { return raiz(c, h); }).join('');
    }).join('');
  $('hs-fichas').innerHTML = todos.map(ficha).join('');
  $('hs-papel').innerHTML = '<p data-h="">' + t(['Tap a portrait to open his chapters, or a number to see the mission and the decision you make.', 'Toca num retrato para abrires os capítulos dele, ou num número para veres a missão e a decisão que tomas.']) + '</p>' + ORDEM.map(function (h) { return '<p data-h="' + h + '" hidden><b class="hs-h hs-h--' + h + '">' + HEROI[h].nome + '</b> <span>' + t(HEROI[h].papel) + '</span></p>'; }).join('');

  var svg = arv.querySelector('svg'), caixa = arv.parentNode, aberto = '', escolhido = '';
  var tudo = function (s) { return Array.prototype.slice.call(arv.querySelectorAll(s)); };
  var poe = function (e, x, y) { e.style.left = x + 'px'; e.style.top = y + 'px'; };
  var LARG = 204, FOTO = 84;

  var desenha = function () {
    var margem = FOTO + 42, cabe = caixa.clientWidth, X = [], x = margem;
    var estreita = Math.max(44, (cabe - margem - 14) / linhas.length);
    linhas.forEach(function (l) { var w = aberto ? (l.l.some(function (c) { return usa(c, aberto); }) ? LARG + 14 : 44) : estreita; X.push(x + w / 2); x += w; });
    var total = Math.max(cabe, x + 10), y = 78, Y = {}, o = '';
    arv.style.width = total + 'px';
    [1, 2].forEach(function (a) {
      var d = linhas.map(function (l, i) { return l.a === a ? i : -1; }).filter(function (i) { return i >= 0; }), e = arv.querySelector('.hs-acto[data-a="' + a + '"]');
      var ini = a === 1 ? 0 : (X[d[0] - 1] + X[d[0]]) / 2, fim = d[d.length - 1] === linhas.length - 1 ? total : (X[d[d.length - 1]] + X[d[d.length - 1] + 1]) / 2;
      poe(e, ini, 0); e.style.width = fim - ini - 6 + 'px';
    });
    var raizes = '';
    /* o herói aberto desce para a última linha: os cartões dele ficam logo por cima da ficha, sem espaço vazio */
    ORDEM.filter(function (h) { return h !== aberto; }).concat(aberto || []).forEach(function (h) {
      var onde = linhas.map(function (l, i) { return l.l.some(function (c) { return usa(c, h); }) ? i : -1; }).filter(function (i) { return i >= 0; });
      var f = arv.querySelector('.hs-heroi[data-heroi="' + h + '"]'), fx = X[onde[0]] - (aberto === h ? LARG / 2 - 18 : 0) - FOTO / 2 - 32;
      if (fx < FOTO / 2 + 4) fx = FOTO / 2 + 4;
      Y[h] = y + FOTO / 2; poe(f, fx - 60, y);
      var g = '<path d="M' + fx + ' ' + Y[h] + 'H' + X[onde[0]] + '"/>';
      for (var k = 1; k < onde.length; k++) g += '<path d="M' + X[onde[k - 1]] + ' ' + Y[h] + 'H' + X[onde[k]] + '"' + (h === 'g' && onde[k - 1] < 10 && onde[k] > 10 ? ' stroke-dasharray="2 9"' : '') + '/>';
      linhas.forEach(function (l, i) { if (l.l.some(function (c) { return c.fim === h; })) g += '<path d="M' + (X[i] + 26) + ' ' + (Y[h] - 11) + 'v22"/><path d="M' + X[i] + ' ' + Y[h] + 'h26"/>'; });
      onde.forEach(function (i) { poe(arv.querySelector('.hs-ponto[data-h="' + h + '"][data-i="' + i + '"]'), X[i], Y[h]); });
      o += '<g class="fio--' + h + (aberto && aberto !== h ? ' apagado' : '') + '">' + g + '</g>';
      y += FOTO + 44;
      if (aberto === h) {
        /* uma só linha, da fotografia até ao último capítulo, com uma descida por cartão */
        var sai = y - 8, nivel = sai + 18, topo = nivel + 26, alto = 0, fio = function (d) { raizes += '<path d="' + d + '"/>'; };
        fio('M' + fx + ' ' + sai + 'V' + nivel + 'H' + X[onde[onde.length - 1]]);
        onde.forEach(function (i) {
          var cy = topo;
          linhas[i].l.filter(function (c) { return usa(c, h); }).forEach(function (c) {
            var e = arv.querySelector('.hs-raiz[data-h="' + h + '"][data-n="' + c.n + '"]');
            poe(e, X[i] - LARG / 2, cy); cy += e.offsetHeight + 12;
          });
          alto = Math.max(alto, cy);
          fio('M' + X[i] + ' ' + nivel + 'V' + topo);
        });
        raizes = '<g class="raizes fio--' + h + '">' + raizes + '</g>';
        y = alto + 4;
      }
    });
    var cruz = linhas.map(function (l, i) {
      if (l.par) return '';
      var q = ORDEM.filter(function (h) { return usa(l.l[0], h); });
      var ys = q.map(function (h) { return Y[h]; });
      return q.length > 1 ? '<path class="cruza" d="M' + X[i] + ' ' + Math.min.apply(0, ys) + 'V' + Math.max.apply(0, ys) + '"/>' : '';
    }).join('');
    arv.style.height = y + 'px'; svg.setAttribute('width', total); svg.setAttribute('height', y);
    svg.innerHTML = cruz + o + raizes;
    return X;
  };
  var mostra = function () {
    arv.classList.toggle('hs-aberta', !!aberto);
    tudo('.hs-heroi').forEach(function (b) { b.setAttribute('aria-expanded', b.dataset.heroi === aberto); });
    tudo('.hs-raiz').forEach(function (b) { b.hidden = b.dataset.h !== aberto; b.setAttribute('aria-pressed', b.dataset.n === escolhido); });
    tudo('.hs-ponto').forEach(function (b) { b.classList.toggle('apagado', !!aberto && b.dataset.h !== aberto); });
    $('hs-papel').querySelectorAll('p').forEach(function (p) { p.hidden = p.dataset.h !== aberto; });
    $('hs-fichas').querySelectorAll('.hs-cap').forEach(function (f) { f.hidden = f.id !== 'ficha-' + escolhido; });
    return desenha();
  };
  var centra = function (X, i) { caixa.scrollTo({ left: Math.max(0, X[i] - Math.min(caixa.clientWidth / 2, 240)), behavior: 'auto' }); };
  var indice = function (n) { for (var i = 0; i < linhas.length; i++) if (linhas[i].l.some(function (c) { return c.n === n; })) return i; return 0; };
  /* abre um capítulo; se o herói aberto não entra nele, abre o herói com quem se joga */
  var abreCap = function (n, h) {
    var c = todos.filter(function (k) { return k.n === n; })[0]; if (!c) return;
    aberto = h || (aberto && usa(c, aberto) ? aberto : c.h[0]); escolhido = n;
    centra(mostra(), indice(n));
  };
  /* a ficha fica por baixo da árvore: se não couber no ecrã, a página desce até ela */
  var mostraFicha = function (modo) {
    var f = $('ficha-' + escolhido); if (!f) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) modo = 'auto';
    var r = f.getBoundingClientRect();
    if (modo === 'auto' || r.top > innerHeight - 220) f.scrollIntoView({ behavior: modo, block: 'start' });
  };
  arv.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.heroi) {
      var h = b.dataset.heroi; aberto = aberto === h ? '' : h; escolhido = '';
      var X = mostra(); if (aberto) centra(X, linhas.findIndex(function (l) { return l.l.some(function (c) { return usa(c, h); }); }));
    } else {
      if (b.classList.contains('hs-raiz') && escolhido === b.dataset.n) { escolhido = ''; mostra(); return; }
      abreCap(b.dataset.n, b.dataset.h);
      mostraFicha('smooth');
    }
  });
  var abre = function () {
    var m = /^#cap-(\w+)$/.exec(location.hash); if (!m) return;
    abreCap(m[1]); mostraFicha('auto');
  };
  addEventListener('hashchange', abre);
  new ResizeObserver(function () { desenha(); }).observe(caixa);

  addEventListener('load', function () { mostra(); abre(); });
  Object.assign(P, {
    'Three gladiators, one story': 'Três gladiadores, uma só história',
    'You start as Gannicus, then you are Crixus, then Spartakos. Each hero enters at his portrait.': 'Começas com Gannicus, depois és Crixus, depois Spartakos. Cada herói entra onde está o retrato dele.',
    'You play this hero': 'Jogas com este herói', 'He appears in the chapter': 'Aparece no capítulo', 'The stories cross': 'As histórias cruzam-se',
    'You choose the hero or the path': 'Escolhes o herói ou o caminho',
    'Story plan, up to the escape. It can still change while the game is in development.': 'Plano da história, até à fuga. Ainda pode mudar enquanto o jogo está em desenvolvimento.',
    'Chapters 1 to 11': 'Capítulos 1 a 11', 'Chapter 12': 'Capítulo 12', 'See the story': 'Ver a história'
  });
})();
