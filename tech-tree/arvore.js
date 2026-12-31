(function () {
  var A = window.ARVORE, $ = function (id) { return document.getElementById(id); };
  var guardar = function (k, v) { try { if (v) localStorage.setItem(k, v); return localStorage.getItem(k); } catch (e) { return v; } };
  var lang = /^(pt|br)/i.test(guardar('hoc-lang') || navigator.language) ? 'pt' : 'en';   /* a língua escolhe-se no cabeçalho do site */
  /* o mesmo conteúdo serve os dois jogos: ?jogo=hoc2 ou os botões do topo mudam as imagens e o aspecto */
  var JOGO = document.body.dataset.page, TEMAS = A.temas.hoc, F = window.TEMAS_IMG;
  /* HoC II: imagens do próprio jogo (temas.js) e aspecto próprio */
  var D3 = window.IMG_HOC2, h2 = function () { return JOGO === 'hoc2'; };
  var SINAL = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32 12l17 6v13c0 11-7 18-17 23-10-5-17-12-17-23V18z" fill="none" stroke="#8b7a58" stroke-width="2.5" stroke-dasharray="5 4"/></svg>');
  var img3D = function (f, fim) { return mod(f) ? 'img/hoc2/' + fich(f) + (fim || '') + '.webp' + (D3[f].v ? '?v=' + D3[f].v : '') : SINAL; };
  /* culturas à vista que têm a unidade e imagem própria dela */
  var comImg = function (f) { return vivas().filter(function (c) { return c.unidades.indexOf(f) >= 0 && D3[f].de.indexOf(c.regiao) >= 0; }); };
  /* a imagem 3D da unidade; com so: true (navios) não se mostra a de outra cultura */
  /* Novo Mundo: nunca se mostra um guerreiro da Antiguidade no lugar de um capitão ou de um cavaleiro (utilizador, 2026-12-28: as imagens têm de bater certo) */
  var foraDoTempo = function (f) { var v = livre() ? [] : vivas().filter(function (c) { return c.unidades.indexOf(f) >= 0; }); return v.length > 0 && v.every(function (c) { return c.epoca === 'novo_mundo'; }) && !comImg(f).length; };
  var mod = function (f) { if (D3[f] && foraDoTempo(f)) return null; return D3[f] && D3[f].so && !livre() && vivas().some(function (c) { return c.unidades.indexOf(f) >= 0; }) && !comImg(f).length ? null : D3[f]; };
  var fich = function (f) { var p = D3[f].por, c = p && !livre() && comImg(f)[0]; return c && p[c.regiao] || f; };
  var tema = TEMAS[0].id;   /* um só aspecto à vista: os outros temas são internos (utilizador, 2026-12-28) */
  /* escolha actual: unidade, forma do grupo e o que a ficha explica (unidade, forma, especial ou habilidade) */
  var zoom = 'perto', olhar = 'lado';   /* vista do jogo: 'cima' ou 'lado' (isométrica) */
  var vista = 'unidades', ed = A.edificios[0], edCult = 'grecia_antiga';
  var ano = null;       /* data escolhida na linha do tempo; null = todas */
  var epoca = null;     /* era da História escolhida; null = todas. Só uma de cultura, ano e epoca está escolhida de cada vez */
  var cultura = null, forma = 'falange', ver = 'especial', hab = null;
  var U = {}; A.ramos.forEach(function (r) { r.unidades.forEach(function (u) { U[u.id] = u; }); });
  var un = U.hoplita;
  var t = function (o) { return o[lang] || o.pt; }, ui = function (k) { return t(A.ui[k]); };
  var icone = function (f) { return '<img src="img/T_HoC_HUDIcon_' + f.icone + '.png" alt="">'; };
  var formaDe = function (id) { return A.especiais[id] || A.formas.filter(function (f) { return f.id === id; })[0]; };
  /* culturas à vista: a escolhida, as que existem na data escolhida, ou todas */
  var vivas = function () { return A.culturas.filter(function (c) { return cultura ? c.id === cultura : epoca ? naEra(c, epoca) : ano == null || (c.anos[0] <= ano && ano <= c.anos[1]); }); };
  var livre = function () { return cultura == null && ano == null && epoca == null; };
  var aCultura = function () { var v = vivas(); return v.length === 1 ? v[0] : null; };
  var tem = function (id) { return livre() || vivas().some(function (c) { return !c.unidades || c.unidades.indexOf(id) >= 0; }); };

  /* imagem e nome da unidade na cultura escolhida */
  function sufixo(u) {
    var d = u.desenhos || ['vermelho'];
    var s = livre() ? [] : vivas().filter(function (c) { return c.unidades.indexOf(u.id) >= 0; }).map(function (c) { return c.desenhos.filter(function (x) { return d.indexOf(x) >= 0; })[0]; }).filter(Boolean);
    return s[0] || d[0];
  }
  /* há culturas que só usam algumas das formações de uma unidade */
  function temEsp(u, e) {
    return livre() || vivas().some(function (c) { return c.unidades.indexOf(u) >= 0 && (!c.especiais || !c.especiais[u] || c.especiais[u].indexOf(e) >= 0); });
  }
  /* desenho no tema escolhido; onde o tema ainda não tem, fica o desenho normal */
  function temDesenho(u) { return h2() ? !!mod(u.id) : tema === 'desenhado' || tema === 'mapa' || !!F[tema][u.id]; }
  function base(f) { return tema === 'mapa' ? 'img/tema/mapa/' + f + '.webp' : 'img/' + f + '.png'; }
  function imgUn(u, o) { return h2() ? img3D(u.id, '_m') : F[tema] && F[tema][u.id] ? 'img/tema/' + tema + '/' + u.id + '_' + o + '.' + F[tema][u.id] : base(u.id + '_' + o + '_' + sufixo(u)); }
  function nome(u) { var c = aCultura(); return t(c && c.nomes && c.nomes[u.id] || u.nome); }
  var imgEd = function (e, c, o) { return h2() ? img3D('ed_' + e.id) : base(((o || olhar) === 'cima' ? 'edc_' : 'ed_') + e.id + '_' + c.casas); };

  /* linha do tempo: uma barra por cultura e um cursor para escolher a data */
  var T = A.tempo, E = T.escala;
  /* lugar de um ano na linha (0 a 1), por troços, e o contrário para o cursor */
  function lugar(v, de, para) { for (var k = 1; k < E.length - 1 && v > E[k][de]; k++); var p = E[k - 1], q = E[k]; return p[para] + (v - p[de]) / (q[de] - p[de]) * (q[para] - p[para]); }
  function x(a) { return lugar(a, 0, 1); }
  function anoDe(v) { return Math.round(lugar(v / 1000, 1, 0) / 25) * 25; }
  var pos = function (a) { return (x(a) * 100).toFixed(2) + '%'; };
  function data(a) { return a < 0 ? -a + (lang === 'pt' ? ' a.C.' : ' BC') : Math.max(a, 1) + (a < 1000 ? (lang === 'pt' ? ' d.C.' : ' AD') : ''); }
  /* eras da História: por baixo da linha do tempo, cada uma cobre os anos das suas culturas */
  var qual = function (id) { return A.epocas.concat(A.idades, A.artes).filter(function (x) { return x.id === id; })[0]; };
  var naEra = function (c, id) { var e = qual(id); return e.culturas ? e.culturas.indexOf(c.id) >= 0 : e.anos && A.epocas.indexOf(e) < 0 ? c.anos[0] < e.anos[1] && c.anos[1] > e.anos[0] : c.epoca === id; };
  var epocaDe = function (c) { return A.epocas.filter(function (e) { return e.id === c.epoca; })[0]; };
  /* HoC Mobile: só diz "Incluída" nas duas eras que o jogo traz; nas outras não diz nada, nem grátis nem DLC (utilizador, 2026-12-31). */
  function temAcesso(e) { var a = e.acesso_hoc2 || e.acesso; return a === 'base' || h2() ? a : 'sem'; }
  function acesso(e, longo) { var a = temAcesso(e); return a === 'sem' ? '' : ui(a === 'base' ? (longo ? 'baseTxt_hoc2' : 'base_hoc2') : 'dlc'); }
  /* três maneiras de ler a linha: eras do jogo, idades da História, e artes e ideias (utilizador, 2026-12-30) */
  var modo = 'eras';
  function lista() { return modo === 'idades' ? A.idades : modo === 'artes' ? A.artes : A.epocas; }
  function anosDe(e, curto) {
    if (curto && e.depois) return e.anos[0] + ' –';
    if (curto && e.anos[1] < 0 && !e.antes) return -e.anos[0] + ' – ' + -e.anos[1];
    if (e.antes) return ui('ate') + ' ' + data(e.anos[1]);
    if (e.depois) return ui('desde') + ' ' + e.anos[0];
    var a = data(e.anos[0]), b = data(e.anos[1]);
    return (e.anos[1] < 0 || e.anos[0] >= 0 ? Math.abs(e.anos[0]) : a) + ' – ' + (e.anos[0] < 0 && e.anos[1] > 0 ? e.anos[1] : b);
  }
  function lerPor(m) { modo = m; cultura = ano = epoca = null; desenharCulturas(); }
  function faixaEras() {
    var l = lista(), filas = Math.max.apply(null, l.map(function (e) { return e.linha || 0; })) + 1;
    return '<div class="modos2"><span class="modos2__g" role="group" aria-label="' + ui('ler') + '">' + [['eras', 'modoEras'], ['idades', 'modoIdades'], ['artes', 'modoArtes']].map(function (m) { return '<button type="button" data-m="' + m[0] + '" aria-pressed="' + (m[0] === modo) + '">' + ui(m[1]) + '</button>'; }).join('') + '</span>' +
      '</div>' +
      '<div class="epcs' + (modo === 'artes' ? ' epcs--filas' : '') + '" style="--filas:' + filas + '" role="group" aria-label="' + ui(modo === 'eras' ? 'epocas' : modo === 'idades' ? 'modoIdades' : 'modoArtes') + '">' + l.map(function (e) {
      var cs = A.culturas.filter(function (c) { return naEra(c, e.id); });
      var a = e.anos ? e.anos[0] : Math.min.apply(null, cs.map(function (c) { return c.anos[0]; })), b = e.anos ? e.anos[1] : Math.max.apply(null, cs.map(function (c) { return c.anos[1]; }));
      var estreita = modo !== 'eras' && !e.lado && x(b) - x(a) < .085;
      return '<button type="button" class="epc ' + (modo === 'eras' ? 'epc--' + temAcesso(e) : 'epc--data') + (e.lado ? ' epc--lado' : estreita ? ' epc--estreita' : '') + '" data-p="' + e.id + '" style="--a:' + x(a).toFixed(4) + ';--l:' + (x(b) - x(a)).toFixed(4) + ';--r:' + (e.linha || 0) + '"><i></i><span class="epc__t"><b>' + t(e.nome) + '</b>' + (modo === 'eras' && !acesso(e) ? '' : '<small>' + (modo === 'eras' ? acesso(e) : anosDe(e, estreita)) + '</small>') + '</span></button>';
    }).join('') + '</div>';
  }
  function desenharCulturas() {
    var mostra = A.culturas.filter(function (c) { return c.anos[0] < T.ate && c.anos[1] > T.de; });
    $('culturas').innerHTML = mostra.map(function (c, i) {
      return '<button type="button" class="lt' + (i && mostra[i - 1].regiao !== c.regiao ? ' lt--regiao' : '') + '" data-c="' + c.id + '"><b>' + t(c.nome) + (epocaDe(c) && acesso(epocaDe(c)) ? '<small class="' + temAcesso(epocaDe(c)) + '">' + acesso(epocaDe(c)) + '</small>' : '') + '</b><span class="via"><i style="left:' + pos(c.anos[0]) + ';right:calc(100% - ' + pos(c.anos[1]) + ')"></i></span><span class="so-leitor">' + data(c.anos[0]) + ' – ' + data(c.anos[1]) + '</span></button>';
    }).join('') + '<div class="lt lt--eixo"><button type="button" class="todas" data-c="">' + ui('todas') + '</button><div class="via"><input type="range" id="ano" min="0" max="1000" step="5" value="' + (x(ano == null ? 100 : ano) * 1000) + '" aria-label="' + ui('linha') + '">' +
      T.marcas.map(function (m) { return '<em style="left:' + pos(m) + '">' + data(m) + '</em>'; }).join('') + '</div></div>' + faixaEras() + '<div class="fio"><u id="fio"></u></div><p class="quando" id="quando"></p>';
  }
  function marcarTempo() {
    var v = vivas();
    document.querySelectorAll('#culturas [data-c]:not([data-c=""]), #culturas [data-i]').forEach(function (b) { b.classList.toggle('apagada', !v.some(function (c) { return c.id === (b.dataset.c || b.dataset.i); })); });
    /* escolhida uma era, idade ou arte, só ela fica acesa, mesmo que outra tenha culturas em comum (utilizador, 2026-12-30); com um ano, as idades e artes desse ano */
    document.querySelectorAll('.epc').forEach(function (b) {
      var id = b.dataset.p, e = qual(id);
      b.classList.toggle('apagada', epoca ? id !== epoca : ano != null && modo !== 'eras' ? ano < e.anos[0] || ano >= e.anos[1] : !v.some(function (c) { return naEra(c, id); }));
    });
    $('fio').style.left = pos(ano || 0); $('fio').hidden = ano == null; $('fio').parentNode.style.height = document.querySelector('.lt--eixo').offsetTop + 14 + 'px';
    var c = cultura && aCultura(), e = c ? epocaDe(c) : epoca && qual(epoca);
    if (ano == null) $('ano').value = 1000 * x(c ? (c.anos[0] + c.anos[1]) / 2 : e && e.anos ? (e.anos[0] + e.anos[1]) / 2 : 100);   /* cursor a meio da cultura escolhida */
    $('ano').setAttribute('aria-valuetext', data(anoDe(+$('ano').value)));
    $('quando').innerHTML = c ? '<b>' + t(c.nome) + '</b>: ' + data(c.anos[0]) + ' – ' + data(c.anos[1]) + (e ? ' · ' + t(e.nome) + (acesso(e, 1) ? ' · ' + acesso(e, 1) : '') : '') + (c.provisoria ? '<br>' + ui('provisoria') : '')
      : e && e.txt ? '<b>' + t(e.nome) + '</b> · ' + anosDe(e) + '. ' + t(e.txt) + '<br>' + v.map(function (c) { return t(c.nome); }).join(', ')
      : e ? '<b>' + t(e.nome) + '</b>' + (acesso(e, 1) ? ' · ' + acesso(e, 1) : '') + ': ' + v.map(function (c) { return t(c.nome); }).join(', ')
      : ano == null ? ui(modo === 'idades' ? 'escIdade' : modo === 'artes' ? 'escArte' : 'arrasta') : '<b>' + data(ano) + '</b>: ' + (v.map(function (c) { return t(c.nome); }).join(', ') || ui('ninguem'));
  }

  /* proposta de economia */
  var DES = {
    c: '<path d="M10 18V8" stroke="#2f1c10" stroke-width="2"/><path d="M10 9Q4 9 4 3Q10 3 10 9Q10 3 16 3Q16 9 10 9ZM10 15Q4 15 4 9Q10 9 10 15Q10 9 16 9Q16 15 10 15Z" fill="#e3b13f" stroke="#2f1c10" stroke-width="1.4"/>',
    m: '<path d="M6 5H17V15H6Z" fill="#8a5a32" stroke="#2f1c10" stroke-width="1.5"/><ellipse cx="6" cy="10" rx="3.6" ry="5" fill="#dcb27a" stroke="#2f1c10" stroke-width="1.5"/><ellipse cx="6" cy="10" rx="1.3" ry="2" fill="none" stroke="#2f1c10"/>',
    o: '<circle cx="10" cy="10" r="7.5" fill="#f0c040" stroke="#2f1c10" stroke-width="1.6"/><circle cx="10" cy="10" r="4.4" fill="none" stroke="#a8781c" stroke-width="1.4"/>'
  };
  var ROM = ['', 'I', 'II', 'III'];
  function rec(id) { return '<svg class="rec" viewBox="0 0 20 20" aria-hidden="true">' + DES[id] + '</svg>'; }
  function preco(c) { return '<span class="preco">' + A.recursos.filter(function (r) { return c[r.id]; }).map(function (r) { return '<span>' + c[r.id] + rec(r.id) + '<span class="so-leitor">' + t(r.nome) + '</span></span>'; }).join('') + '</span>'; }
  function edDe(id) { return A.edificios.filter(function (e) { return e.id === id; })[0]; }
  function linhaPreco(u) {
    var p = A.precos[u.id]; if (!p) return '';
    var q = p.quantos || 10;
    return '<p class="prop"><strong>' + ui('proposta') + '</strong> ' + (p.custo ? preco(p.custo) + ' · ' + (q > 1 ? ui('grupoDe') + ' ' + q : ui(u.navio ? 'umNavio' : 'umaPeca')) : ui('gratisUm')) + (p.onde ? ' · ' + t(edDe(p.onde).nome) + ' · ' + ui('era') + ' ' + ROM[p.era] : '') + '</p>';
  }
  function desenharEconomia() {
    var todas = Object.keys(U).map(function (k) { return U[k]; });
    $('arvore').innerHTML = '<div class="eco"><section><h2>' + ui('recursos') + '</h2><p class="prop"><strong>' + ui('proposta') + '</strong> ' + ui('apanham') + '</p><ul class="recs">' + A.recursos.map(function (r) { return '<li>' + rec(r.id) + '<b>' + t(r.nome) + '</b> ' + t(r.de) + '</li>'; }).join('') + '</ul></section>' +
      '<section><h2>' + ui('melhorias') + '</h2><p>' + ui('niveis') + '</p><ul class="recs">' + A.melhorias.map(function (m) { return '<li><b>' + t(m.nome) + '</b> ' + t(m.efeito) + ' ' + preco(m.custo) + '</li>'; }).join('') + '</ul></section>' +
      '<section class="eco__eras"><h2>' + ui('eras') + '</h2><p>' + ui('erasTxt') + '</p><ol>' + A.eras.map(function (e, i) {
        return '<li><h3>' + ROM[i + 1] + '. ' + t(e.nome) + ' ' + (e.custo ? preco(e.custo) : '<small>' + ui('inicio') + '</small>') + '</h3><div class="minis">' +
          A.edificios.filter(function (x) { return x.era === i + 1; }).map(function (x) { return '<span><img src="' + imgEd(x, { casas: 'romanos' }, 'lado') + '" alt="">' + t(x.nome) + '</span>'; }).join('') + '</div><div class="minis minis--un">' +
          todas.filter(function (u) { return A.precos[u.id] && A.precos[u.id].era === i + 1; }).map(function (u) { return '<span><img src="' + imgUn(u, olhar) + '" alt="">' + t(u.nome) + '</span>'; }).join('') + '</div></li>';
      }).join('') + '</ol></section></div>';
  }

  function desenharArvore() {
    if (vista === 'economia') return desenharEconomia();
    if (vista === 'edificios') return desenharEdificios();
    if (h2()) return desenharCartoes();
    var x = $('arvore').scrollLeft, larg = [], col = 0, h = '', nSold = 0;
    A.ramos.filter(function (r) { return !r.navios; }).forEach(function (r, ri) {
      if (ri) larg.push('6px'); r.unidades.forEach(function () { larg.push('var(--c)'); });
      var ini = col + 1 + ri;                                   /* +ri: coluna estreita entre ramos */
      h += '<h2 style="grid-area:1/' + ini + '/2/span ' + r.unidades.length + '">' + t(r.nome) + '</h2>';
      r.unidades.forEach(function (u) {
        var c = col + 1 + ri; col++;
        if (u.soldado) nSold = c;
        h += '<button type="button" class="un' + (u.soldado ? '' : ' un--so') + '" data-u="' + u.id + '" style="grid-area:2/' + c + '"><span class="q"><img alt=""></span>' + (A.precos[u.id] ? '<span class="num-era">' + ROM[A.precos[u.id].era] + '</span>' : '') + '<span class="nome"></span></button>';
        if (u.especiais.length) h += '<div class="esps" data-de="' + u.id + '" style="grid-area:4/' + c + '">' + u.especiais.map(function (e) {
          return '<button type="button" class="esp" data-u="' + u.id + '" data-e="' + e + '" title="' + t(A.especiais[e].nome) + '" aria-label="' + t(u.nome) + ': ' + t(A.especiais[e].nome) + '">' + icone(A.especiais[e]) + '</button>';
        }).join('') + '</div>';
      });
    });
    h += '<div class="todos" style="grid-area:3/1/4/' + (nSold + 1) + '"><span class="rot">' + ui('formas') + '</span>' + A.formas.map(function (f) {
      return '<button type="button" class="fm" data-f="' + f.id + '">' + icone(f) + '<span>' + t(f.nome) + '</span></button>';
    }).join('') + '<span class="rot rot--hab">' + ui('habilidades') + '</span>' + A.habilidades.map(function (s) {
      return '<button type="button" class="fm fm--hab" data-h="' + s.id + '">' + t(s.nome) + '</button>';
    }).join('') + '</div>';
    $('arvore').innerHTML = '<div class="grelha" style="grid-template-columns:' + larg.join(' ') + '">' + h + '</div>' +
      A.ramos.filter(function (r) { return r.navios; }).map(function (r) {   /* os navios têm uma linha só para eles, por baixo */
        return '<div class="grelha grelha--navios" style="grid-template-columns:repeat(' + r.unidades.length + ',var(--c))"><h2 style="grid-area:1/1/2/-1">' + t(r.nome) + '</h2>' + r.unidades.map(function (u) {
          return '<button type="button" class="un un--so" data-u="' + u.id + '"><span class="q"><img alt=""></span>' + (A.precos[u.id] ? '<span class="num-era">' + ROM[A.precos[u.id].era] + '</span>' : '') + '<span class="nome"></span></button>';
        }).join('') + '</div>';
      }).join('');
    $('arvore').scrollLeft = x;
  }

  /* HoC II: as unidades em cartões */
  function desenharCartoes() {
    var c = $('arvore').querySelector('.cartoes'), x = c ? c.scrollLeft : 0;
    $('arvore').innerHTML = '<div class="cartoes">' + A.ramos.map(function (r) {
      return '<section' + (r.navios ? ' class="navios2"' : '') + '><h2>' + t(r.nome) + '</h2><div>' + r.unidades.map(function (u) {
        return '<button type="button" class="un" data-u="' + u.id + '"><span class="q' + (mod(u.id) ? '' : ' q--sem') + '"><img alt=""></span>' + (A.precos[u.id] ? '<span class="num-era">' + ROM[A.precos[u.id].era] + '</span>' : '') + '<span class="nome"></span></button>';
      }).join('') + '</div></section>';
    }).join('') + '</div>';
    $('arvore').firstChild.scrollLeft = x;
  }
  /* HoC II: lugares em metros, para o soldado em 3D */
  function metros(f, cav) {
    var a = cav ? 1.7 / .4 : 1.15 / .46, b = cav ? 3 / .88 : 1.45 / .62;
    return lugares(f, cav).map(function (p) { return [p[0] * a, p[1] * b, p[2]]; });
  }
  var FORMAS_U = function () { return A.formas.map(function (f) { return f.id; }).concat(un.especiais); };
  function palco2() {
    var m3 = mod(un.id), P = $('palco2'), W = P.clientWidth, H = P.clientHeight, L = un.soldado ? metros(forma, un.cavalo) : [[0, 0, 0]], h = '';
    var z = !m3 ? 'sem' : un.navio || zoom === 'grupo' && !un.soldado ? 'perto' : zoom;
    document.querySelectorAll('.vistas2 [data-z]').forEach(function (b) { b.hidden = b.dataset.z === 'grupo' && !un.soldado || b.dataset.z === 'longe' && !!un.navio; b.disabled = !m3; b.setAttribute('aria-pressed', b.dataset.z === z); });
    P.className = 'palco2 palco2--' + z;
    P.setAttribute('aria-label', nome(un).replace(/\u00ad/g, '') + (z === 'grupo' || z === 'longe' ? ': ' + t(formaDe(forma).nome) : ''));
    if (z === 'sem') h = '<img class="sinal2" src="' + SINAL + '" alt=""><p>' + ui('navioEst') + '</p>';
    else if (z === 'perto') h = '<img class="retrato' + (m3.cena ? ' retrato--cena' : un.navio ? ' retrato--navio' : '') + '" src="' + img3D(un.id) + '" alt="">';
    if (z === 'sem' || z === 'perto') { if (P.dataset.h !== h) { P.innerHTML = h; P.dataset.h = h; } return; }
    /* os mesmos homens ficam no ecrã e mudam de lugar */
    var quem = z + un.id;
    if (P.dataset.h !== quem) { P.innerHTML = L.map(function () { return '<img class="homem parado" alt="">'; }).join(''); P.dataset.h = quem; }
    var E = P.children, mx = 0, my = 0, K, i;
    if (z === 'grupo') {   /* câmara do jogo a 35 graus, grupo virado para a direita e para baixo; os de trás primeiro */
      var tecto = (A.especiais[forma] || {}).tecto, iso = L.map(function (p, i) { return [-p[1] * .82 - p[0] * .57, (p[0] * .82 - p[1] * .57) * .57, p[2], i]; }).sort(function (a, b) { return a[1] - b[1]; });
      iso.forEach(function (p) { mx = Math.max(mx, Math.abs(p[0])); my = Math.max(my, Math.abs(p[1])); });
      var g = m3.metros; K = Math.min(W / (mx * 2 + g * .68), H * .92 / (my * 2 + g * .68), H / (g * 1.05));
      iso.forEach(function (p, i) { var e = E[i]; e.src = tecto && p[3] > 3 ? 'img/hoc2/legionario_tecto.webp' : img3D(un.id, '_g' + (m3.vira && p[2] ? p[2] : '')); e.style.width = g * K + 'px'; e.style.left = W / 2 + p[0] * K + 'px'; e.style.top = H * .5 + p[1] * K + 'px'; });
    } else {
      L.forEach(function (p) { mx = Math.max(mx, Math.abs(p[1])); my = Math.max(my, Math.abs(p[0])); });
      var f = un.cavalo ? 1.5 : 1; K = Math.min(W / (mx * 1.64 + 2.6 * f), H / (my * 1.84 + 2.6 * f), W / (10 * f), H / (8 * f));
      for (i = 0; i < L.length; i++) { E[i].src = 'img/tema/geo/' + un.id + '_cima.' + F.geo[un.id]; E[i].style.width = 2 * f * K + 'px'; E[i].style.left = W / 2 - L[i][1] * K * .82 + 'px'; E[i].style.top = H / 2 + L[i][0] * K * .92 + 'px'; E[i].style.rotate = 90 + L[i][2] + 'deg'; }
    }
    setTimeout(function () { [].forEach.call(E, function (e) { e.classList.remove('parado'); }); }, 60);
  }
  function ficha2() {
    var e = A.especiais[forma], m3 = mod(un.id), c = aCultura(), h = '<h2>' + nome(un).replace(/\u00ad/g, '') + '</h2>' + linhaPreco(un);
    if (!m3 || un.navio) h += '<p class="prop"><strong>' + ui('navioEst') + '</strong>' + (m3 ? '' : ' ' + ui('semImg3D')) + '</p>';
    if (!tem(un.id)) h += '<p class="nao-tem">' + ui(ano == null ? 'naoTem' : 'naoTemAno') + '</p>';
    else if (m3 && m3.de && c && m3.de.indexOf(c.regiao) < 0) h += '<p class="prop">' + ui('outroModelo') + '</p>';
    if (un.soldado) h += '<div class="formas2" role="group" aria-label="' + ui('formacao') + '">' + FORMAS_U().map(function (f) {
      var fora = tem(un.id) && A.especiais[f] && !temEsp(un.id, f);
      return '<button type="button" data-ff="' + f + '" aria-pressed="' + (f === forma && ver !== 'habilidade') + '"' + (fora ? ' class="fora"' : '') + '>' + icone(formaDe(f)) + t(formaDe(f).nome) + '</button>';
    }).join('') + A.habilidades.map(function (a) { return '<button type="button" class="hab2" data-h="' + a.id + '" aria-pressed="' + (ver === 'habilidade') + '">' + t(a.nome) + '</button>'; }).join('') + '</div>';
    if (ver === 'habilidade') h += '<h3>' + t(hab.nome) + '</h3><p>' + t(hab.texto) + '</p>';
    else if (un.soldado && e) {
      var ef = function (l, k, s) { return l.map(function (x) { return '<li class="' + k + '">' + s + ' ' + t(x) + '</li>'; }).join(''); };
      h += '<h3>' + t(e.nome) + (un.proposta ? ' <small>(' + ui('proposta').toLowerCase() + ')</small>' : '') + '</h3>' + (tem(un.id) && !temEsp(un.id, forma) ? '<p class="nao-tem">' + ui('naoTemEsp') + '</p>' : '') + '<ul>' + ef(e.bom, 'mais', '+') + ef(e.mau, 'menos', '−') + '</ul><p class="tempo"><span style="flex:' + e.dura + '">' + ui('dura') + ' ' + e.dura + ' s</span><span style="flex:' + e.recarga + '">' + ui('recarga') + ' ' + e.recarga + ' s</span></p>';
    } else if (un.soldado) h += '<h3>' + t(formaDe(forma).nome) + '</h3><p>' + ui('semRecarga') + '</p>';
    else if (un.navio) h += '<p>' + t(un.texto) + ' ' + ui('navioUm2') + '</p>';
    if (m3) h += '<p class="nota2">' + ui(un.navio ? 'notaNavio' : zoom === 'longe' ? 'notaLonge' : zoom === 'grupo' && un.soldado ? 'notaGrupo' : 'notaPerto') + '</p>';
    $('fichaTxt').innerHTML = h;
    palco2();
  }

  function desenharEdificios() {
    if (h2()) {
      $('arvore').innerHTML = '<div class="eds2">' + A.edificios.map(function (e) {
        return '<article><img src="' + img3D('ed_' + e.id) + '" alt=""><div><h2>' + t(e.nome) + ' <small>' + ui('era') + ' ' + ROM[e.era] + '</small></h2><p>' + (e.custo ? preco(e.custo) : ui('inicio')) + '</p><p>' + t(e.faz) + '</p>' + (D3['ed_' + e.id] ? '' : '<p class="prop"><strong>' + ui('navioEst') + '</strong></p>') + '</div></article>';
      }).join('') + '</div>';
      return;
    }
    var cs = vivas(), uma = cs.length === 1;
    $('arvore').innerHTML = '<div class="eds' + (uma ? ' eds--uma' : '') + '"><div class="eds__l eds__l--topo">' + A.edificios.map(function (e) { return '<h2><span>' + t(e.nome) + '</span><small>' + ROM[e.era] + ' · ' + (e.custo ? preco(e.custo) : ui('inicio')) + '</small></h2>'; }).join('') + '</div>' +
      cs.map(function (c) {
        return '<div class="eds__l">' + (uma ? '' : '<p class="eds__c">' + t(c.nome) + '</p>') + A.edificios.map(function (e) {
          var fora = c.edificios && c.edificios.indexOf(e.id) < 0;
          return '<button type="button" class="ed' + (fora ? ' fora' : '') + '" data-b="' + e.id + '" data-bc="' + c.id + '" aria-label="' + t(e.nome) + ': ' + t(c.nome) + '"><img src="' + imgEd(e, c) + '" alt=""></button>';
        }).join('') + '</div>';
      }).join('') + '</div>';
  }

  /* lugares dos 10 homens; unidades relativas ao tamanho do desenho */
  function filas(l, gx, gy) {
    var p = []; l.forEach(function (n, r) { for (var i = 0; i < n; i++) p.push([(i - (n - 1) / 2) * gx, (r - (l.length - 1) / 2) * gy, 0]); }); return p;
  }
  function lugares(f, cav) {
    var x = cav ? .4 : .46, y = cav ? .88 : .62;
    switch (f) {
      case 'linha': return filas([10], x, 0);
      case 'retangulo': return filas([5, 5], x, y);
      case 'triangulo': return filas([1, 2, 3, 4], x, cav ? .84 : y);
      /* especiais: filas e distâncias do código do jogo (distância em relação à normal) */
      case 'falange': return filas([3, 3, 3, 1], x * .85, y * .85);
      case 'tartaruga': return filas([4, 4, 2], x * .8, y * .8);
      case 'escudos': return filas([5, 5], x * .85, y * .85);
      case 'cunha': return filas([1, 2, 3, 4], x, y);
      case 'aberta': return filas([3, 3, 3, 1], x * 1.7, y * 1.7).map(function (p, i) { return [p[0] + (Math.floor(i / 3) % 2 ? .25 : -.25) * x * 1.7, p[1], 0]; });
      case 'oco': return [[-1, -1.5, 0], [0, -1.5, 0], [1, -1.5, 0], [1.6, -.5, 90], [1.6, .5, 90], [1, 1.5, 180], [0, 1.5, 180], [-1, 1.5, 180], [-1.6, .5, -90], [-1.6, -.5, -90]].map(function (p) { return [p[0] * x * .9, p[1] * y * .9, p[2]]; });
      default: return filas([4, 3, 3], x, y);
    }
  }
  /* os mesmos lugares na vista isométrica: câmara a 35 graus (a profundidade encolhe para .57), grupo virado para a direita
     e para baixo, os de trás primeiro. No jogo cada homem só tem dois desenhos: virado para a direita ou para a esquerda. */
  function isometrica(L) {
    return L.map(function (p, i) { return [-p[1] * .82 - p[0] * .57, (p[0] * .82 - p[1] * .57) * .57, 0, p[2] > 0 ? -1 : 1, i]; }).sort(function (a, b) { return a[1] - b[1]; });
  }
  var desenhado = null;
  function desenharCampo() {
    var longe = zoom === 'longe', iso = olhar === 'lado' && !longe, gl = F[tema === 'guerra' ? 'guerra' : 'geo'];
    var img = longe ? 'img/tema/' + (tema === 'guerra' ? 'guerra' : 'geo') + '/' + un.id + '_cima.' + gl[un.id] : imgUn(un, olhar), quem = img + longe;
    var S = (un.soldado ? 112 : 270) * (tema === 'soldados' && F.soldados[un.id] ? 1.2 : 1), svg = $('campo');
    if (desenhado !== quem) {
      var h = '<ellipse cx="300" cy="210" rx="288" ry="198" fill="' + (tema === 'guerra' ? '#22303a' : un.navio ? '#8fb7bd' : '#c3bd79') + '"/><g class="tudo">';
      for (var i = 0; i < (un.soldado ? 10 : 1); i++) h += '<g><image href="' + img + '" x="' + -S / 2 + '" y="' + -S / 2 + '" width="' + S + '" height="' + S + '"/></g>';
      h += '<g class="tectos" style="opacity:0">';
      if (!longe && un.especiais.indexOf('tartaruga') >= 0 && tema !== 'geo' && tema !== 'guerra') lugares('tartaruga').forEach(function (p) {
        h += '<g transform="translate(' + p[0] * S + ' ' + p[1] * S + ')"><rect x="-18" y="-20" width="36" height="40" rx="5" fill="#b8301f" stroke="#2f1c10" stroke-width="3"/><path d="M0-17V17M-15 0H15" stroke="#dba63a" stroke-width="2.5"/><circle r="5.5" fill="#dba63a" stroke="#2f1c10" stroke-width="2"/></g>';
      });
      svg.innerHTML = h + '</g></g>'; desenhado = quem;
    }
    var g = svg.querySelectorAll('.tudo > g:not(.tectos)'), L = un.soldado ? lugares(forma, un.cavalo) : [[0, 0, 0]];
    if (iso) L = isometrica(L);
    /* aproxima os grupos pequenos para encherem o campo */
    var mx = 0, my = 0; L.forEach(function (p) { mx = Math.max(mx, Math.abs(p[0])); my = Math.max(my, Math.abs(p[1])); });
    var k = un.soldado ? Math.min(1.7, 530 / ((mx * 2 + (iso ? .95 : .6)) * S), 380 / ((my * 2 + (un.cavalo ? 1 : .85)) * S)) : 1;
    svg.querySelector('.tudo').style.transform = 'translate(300px,210px) scale(' + k + ')';
    /* tartaruga isométrica: a primeira fila com o escudo à frente, as outras com ele por cima da cabeça */
    var tecto = iso && un.soldado && (A.especiais[forma] || {}).tecto;
    L.forEach(function (p, i) { g[i].firstChild.setAttribute('href', tecto && !longe && p[4] > 3 ? (F[tema] ? 'img/tema/' + tema + '/legionario_tecto.webp' : base(tecto)) : img); });
    L.forEach(function (p, i) { g[i].style.transform = 'translate(' + p[0] * S + 'px,' + p[1] * S + 'px) rotate(' + p[2] + 'deg) scale(' + (p[3] || 1) + ',1)'; });
    svg.querySelector('.tectos').style.opacity = forma === 'tartaruga' && !iso ? 1 : 0;
    svg.setAttribute('aria-label', nome(un) + (un.soldado ? ': ' + t(formaDe(forma).nome) : ''));
  }

  function duas(img) {
    $('duas').innerHTML = ['cima', 'lado'].map(function (o) { return '<button type="button" data-o="' + o + '"><img src="' + img(o) + '" alt=""><span>' + ui(o) + '</span></button>'; }).join('');
  }
  function feitas(c) {
    var l = c.unidades.filter(function (id) { return A.precos[id] && A.precos[id].onde === ed.id; });
    return l.length ? '<p>' + ui('fazAqui') + ': ' + l.map(function (id) { return t(c.nomes && c.nomes[id] || U[id].nome).replace(/\u00ad/g, ''); }).join(', ') + '.</p>' : '';
  }
  function fichaEdificio() {
    var c = A.culturas.filter(function (x) { return x.id === edCult; })[0];
    $('edGrande').src = imgEd(ed, c); $('edGrande').className = olhar; duas(function (o) { return imgEd(ed, c, o); });
    $('fichaTxt').innerHTML = '<h2>' + t(ed.nome) + '</h2><h3>' + t(c.nome) + '</h3><p>' + t(ed.faz) + '</p><p class="prop"><strong>' + ui('proposta') + '</strong> ' + (ed.custo ? preco(ed.custo) : ui('jaTens')) + ' · ' + ui('era') + ' ' + ROM[ed.era] + '</p>' + (tema === 'desenhado' || tema === 'mapa' ? '' : '<p class="prop">' + ui('semTemaEd') + '</p>') + feitas(c) + '<p class="outras__t">' + ui('edOutras') + '</p><div class="outras">' +
      A.culturas.filter(function (x) { return x !== c; }).map(function (x) { return '<button type="button" data-b="' + ed.id + '" data-bc="' + x.id + '"><img src="' + imgEd(ed, x) + '" alt=""><span>' + t(x.nome) + '</span></button>'; }).join('') + '</div>';
  }
  function desenharFicha() {
    var h = '<h2>' + nome(un).replace(/\u00ad/g, '') + '</h2>' + linhaPreco(un), e = A.especiais[forma];
    if (!temDesenho(un)) h += '<p class="prop"><strong>' + ui('proposta') + '</strong> ' + ui('semTema') + '</p>';
    if (un.navio) h += '<p class="prop"><strong>' + ui('navioEst') + '</strong></p>';
    if (!tem(un.id) && un.navio && aCultura() && !A.culturas.some(function (c) { return c === aCultura() && c.unidades.some(function (i) { return U[i].navio; }); })) h += '<p class="nao-tem">' + ui('semNavio') + '</p>';
    else if (!tem(un.id)) h += '<p class="nao-tem">' + ui(ano == null ? 'naoTem' : 'naoTemAno') + '</p>';
    else if (ver === 'especial' && !temEsp(un.id, forma)) h += '<p class="nao-tem">' + ui('naoTemEsp') + '</p>';
    if (ver === 'habilidade') h += '<h3>' + t(hab.nome) + '</h3><p>' + t(hab.texto) + '</p>';
    else if (ver === 'especial') {
      var ef = function (l, s) { return l.map(function (x) { return '<li>' + s + ' ' + t(x) + '</li>'; }).join(''); };
      h += '<h3>' + t(e.nome) + (un.proposta ? ' <small>(' + ui('proposta').toLowerCase() + ')</small>' : '') + '</h3><ul>' + ef(e.bom, '+') + ef(e.mau, '−') + '</ul><p class="tempo"><span style="flex:' + e.dura + '">' + ui('dura') + ' ' + e.dura + ' s</span><span style="flex:' + e.recarga + '">' + ui('recarga') + ' ' + e.recarga + ' s</span></p>';
    } else if (ver === 'forma') h += '<h3>' + t(formaDe(forma).nome) + '</h3><p>' + ui('semRecarga') + '</p>';
    else if (un.especiais.length) h += '<p>' + ui('especiais') + ': ' + un.especiais.filter(function (x) { return !tem(un.id) || temEsp(un.id, x); }).map(function (x) { return t(A.especiais[x].nome); }).join(', ') + '.</p>';
    else h += un.navio ? '<p>' + t(un.texto) + ' ' + ui('navioUm') + '</p>' : '<p>' + ui('semGrupo') + '</p>';
    $('fichaTxt').innerHTML = h;
    duas(function (o) { return imgUn(un, o); });
  }

  function marcar() {
    var on = function (b, v) { b.setAttribute('aria-pressed', !!v); };
    document.querySelectorAll('.un').forEach(function (b) { on(b, b.dataset.u === un.id); b.classList.toggle('fora', !tem(b.dataset.u));
      var u = U[b.dataset.u], src = imgUn(u, olhar), im = b.querySelector('img');
      if (im.getAttribute('src') !== src) im.src = src;
      if (h2()) im.parentNode.classList.toggle('q--sem', !mod(u.id));
      b.querySelector('.nome').textContent = nome(u); });
    $('arvore').classList.toggle('de-cima', olhar === 'cima');
    document.querySelectorAll('[data-t]').forEach(function (b) { on(b, b.dataset.t === tema); });
    document.querySelectorAll('[data-o]').forEach(function (b) { on(b, b.dataset.o === olhar); });
    document.querySelectorAll('.ed').forEach(function (b) { on(b, b.dataset.b === ed.id && b.dataset.bc === edCult); });
    document.querySelectorAll('.zoom [data-z]').forEach(function (b) { on(b, (b.dataset.z === 'longe') === (zoom === 'longe')); });
    document.querySelectorAll('[data-g]').forEach(function (b) { on(b, b.dataset.g === JOGO); });
    document.querySelectorAll('[data-v]').forEach(function (b) { on(b, b.dataset.v === vista); });
    document.querySelectorAll('.esps').forEach(function (d) { d.classList.toggle('fora', !tem(d.dataset.de)); });
    document.querySelectorAll('.esp').forEach(function (b) { on(b, b.dataset.u === un.id && b.dataset.e === forma); b.classList.toggle('fora', tem(b.dataset.u) && !temEsp(b.dataset.u, b.dataset.e)); });
    document.querySelectorAll('.fm').forEach(function (b) { b.disabled = !un.soldado; on(b, b.dataset.h ? ver === 'habilidade' : un.soldado && b.dataset.f === forma); });
    document.querySelectorAll('[data-p]').forEach(function (b) { on(b, b.dataset.p === epoca); });
    document.querySelectorAll('[data-c]').forEach(function (b) { on(b, b.dataset.c ? b.dataset.c === cultura : livre()); });
  }

  /* Contra quem cada unidade é forte e fraca, e a que papel pertence (utilizador, 2026-12-31): verde = bom alvo, vermelho = perigo, dourado = escolhida. Intenção de desenho, por confirmar em batalha. */
  var PAPEL = { hoplita: 'lancas', lanceiro: 'lancas', piqueiro: 'lancas', legionario: 'espadas', rodeleiro: 'espadas', arqueiro: 'tiro', besteiro: 'tiro', espingardeiro: 'tiro', peltasta: 'dardos', cavalaria_ligeira: 'ligeira', cavalaria_pesada: 'pesada', carro: 'ligeira' };
  var PAPEIS = {
    lancas:  { nome: { pt: 'Lanças', en: 'Spears' },               forte: ['ligeira', 'pesada'],            fraco: ['espadas', 'tiro'] },
    espadas: { nome: { pt: 'Espadas', en: 'Swords' },              forte: ['lancas', 'dardos'],             fraco: ['pesada'] },
    tiro:    { nome: { pt: 'Tiro', en: 'Shooters' },               forte: ['lancas'],                       fraco: ['ligeira', 'pesada', 'dardos'] },
    dardos:  { nome: { pt: 'Dardos', en: 'Javelins' },             forte: ['tiro'],                         fraco: ['espadas', 'ligeira', 'pesada'] },
    ligeira: { nome: { pt: 'Cavalaria ligeira', en: 'Light cavalry' }, forte: ['tiro', 'dardos'],           fraco: ['lancas', 'pesada'] },
    pesada:  { nome: { pt: 'Cavalaria pesada', en: 'Heavy cavalry' },  forte: ['espadas', 'tiro', 'dardos', 'ligeira'], fraco: ['lancas'] } };
  function contra() {
    var pp = PAPEIS[PAPEL[un.id]];
    document.querySelectorAll('.un').forEach(function (b) {
      var q = PAPEL[b.dataset.u], v = !pp || vista !== 'unidades' || b.dataset.u === un.id || !tem(b.dataset.u) ? '' : pp.forte.indexOf(q) >= 0 ? 'ganha' : pp.fraco.indexOf(q) >= 0 ? 'perde' : '';
      b.classList.toggle('v-ganha', v === 'ganha'); b.classList.toggle('v-perde', v === 'perde');
      var e = b.querySelector('.selo-v');
      if (!v) { if (e) e.remove(); return; }
      if (!e) { e = document.createElement('span'); e.className = 'selo-v'; b.appendChild(e); }
      e.textContent = t(v === 'ganha' ? { pt: 'bom alvo', en: 'good target' } : { pt: 'perigo', en: 'danger' });
    });
    if (!pp || vista !== 'unidades') return;
    var nomes = function (l) { return l.map(function (x) { return t(PAPEIS[x].nome).toLowerCase(); }).join(', '); };
    var iguais = Object.keys(PAPEL).filter(function (k) { return PAPEL[k] === PAPEL[un.id] && k !== un.id; }).map(function (k) { return t(U[k].nome).replace(/\u00ad/g, ''); });
    $('fichaTxt').insertAdjacentHTML('beforeend', '<div class="contra"><p><b>' + t({ pt: 'Papel', en: 'Role' }) + ':</b> ' + t(pp.nome) + (iguais.length ? '. ' + t({ pt: 'O mesmo que: ', en: 'Same as: ' }) + iguais.join(', ') : '') + '.</p><p class="c-ganha"><b>' + t({ pt: 'Forte contra', en: 'Strong against' }) + ':</b> ' + nomes(pp.forte) + '</p><p class="c-perde"><b>' + t({ pt: 'Fraco contra', en: 'Weak against' }) + ':</b> ' + nomes(pp.fraco) + '</p></div>');
  }
  function ficha() { fichaBase(); contra(); }
  function fichaBase() {
    var e = vista === 'edificios';
    document.querySelector('.quadro').classList.toggle('so-eco', vista === 'economia' || h2() && e);
    if (vista === 'economia') { $('aviso').textContent = ui('avisoEd'); return marcar(); }
    if (h2() && e) { $('aviso').textContent = ui('avisoEd'); return marcar(); }
    $('caixa').style.display = e || h2() ? 'none' : ''; $('caixa2').hidden = !h2(); $('edGrande').hidden = !e || h2(); $('aviso').textContent = ui(e ? 'avisoEd' : 'aviso');
    marcarTempo();
    if (h2()) { $('duas').innerHTML = ''; ficha2(); } else if (e) fichaEdificio(); else { desenharFicha(); desenharCampo(); }
    marcar();
  }
  function tudo() {
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
    document.querySelectorAll('[data-ui]').forEach(function (e) { e.textContent = ui(e.dataset.ui); });
    $('arvore').setAttribute('aria-label', ui('titulo')); $('culturas').setAttribute('aria-label', ui('cultura'));
    $('temas').hidden = true;
    $('temas').innerHTML = '<span>' + ui('tema') + '</span>' + TEMAS.map(function (x) { return '<button type="button" data-t="' + x.id + '">' + (x.img ? '<img src="' + x.img + '" alt="">' : '') + t(x.nome) + '</button>'; }).join('');
    vestir(); desenharCulturas(); desenharArvore(); ficha();
  }
  /* muda de jogo sem recarregar: a cultura, a data, a unidade, a formação e a distância ficam */
  function trocar(j) {
    JOGO = j; document.body.dataset.page = j; desenhado = null; $('palco2').dataset.h = '';
    if (h2() && ver === 'unidade') ver = A.especiais[forma] ? 'especial' : 'forma';
    history.replaceState(null, '', j === 'hoc2' ? '?jogo=hoc2' : location.pathname);
    porVolta(); tudo();
  }
  function porVolta() {
    var x = TITULOS.filter(function (o) { return o.id === JOGO; })[0], a = $('volta'); a.href = x.href; a.textContent = x.nome;
    document.querySelectorAll('.topo__titulos [data-menu]').forEach(function (m) { if (m.dataset.menu === JOGO) m.setAttribute('aria-current', 'page'); else m.removeAttribute('aria-current'); });
  }
  addEventListener('resize', function () { if (vista !== 'economia') marcarTempo(); if (h2() && vista === 'unidades') palco2(); });
  function vestir() { document.body.classList.toggle('arvore2', h2()); document.querySelector('.mapa').className = 'mapa' + (h2() ? '' : ' tema-' + tema) + (h2() ? ' mapa2' : ''); }

  /* depois de mudar de cultura ou de data: o edifício escolhido tem de ser de uma cultura à vista */
  function acertar() {
    var v = vivas(); if (v.length && !v.some(function (c) { return c.id === edCult; })) edCult = v[0].id;
    desenharArvore();
  }
  document.addEventListener('input', function (ev) {
    if (ev.target.id !== 'ano') return;
    ano = anoDe(+ev.target.value); cultura = epoca = null; if (vista === 'edificios') acertar(); ficha();
  });
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'), d = b && b.dataset; if (!b) return;
    if (!b.closest('.mapa, #jogos2')) return;
    if (d.t) { tema = d.t; guardar('hoc-tema-hoc', tema); desenhado = null; vestir(); desenharArvore(); }
    else if (d.o) { olhar = d.o; if (vista === 'edificios') desenharArvore(); }
    else if (d.v) { vista = d.v; acertar(); }
    else if (d.g) return trocar(d.g);
    else if (d.z) zoom = d.z;
    else if (d.ff) { forma = d.ff; ver = A.especiais[forma] ? 'especial' : 'forma'; if (zoom === 'perto') zoom = 'grupo'; }
    else if (d.b) {
      ed = A.edificios.filter(function (x) { return x.id === d.b; })[0]; edCult = d.bc;
      if (cultura && cultura !== edCult) { cultura = edCult; desenharArvore(); }
    }
    else if (d.c != null) { cultura = d.c || null; ano = epoca = null; acertar(); }
    else if (d.m) { if (d.m !== modo) { lerPor(d.m); acertar(); } $('culturas').querySelector('[data-m=' + d.m + ']').focus({ preventScroll: true }); }
    else if (d.p) { epoca = epoca === d.p ? null : d.p; cultura = ano = null; acertar(); }
    else if (d.e) { un = U[d.u]; forma = d.e; ver = 'especial'; }
    else if (d.u) { un = U[d.u]; if (h2()) { if (un.especiais.indexOf(forma) < 0 && A.especiais[forma]) forma = un.especiais[0] || 'quadrado'; ver = A.especiais[forma] ? 'especial' : 'forma'; } else { forma = 'quadrado'; ver = 'unidade'; } }
    else if (d.f) { forma = d.f; ver = 'forma'; }
    else if (d.h) { hab = A.habilidades.filter(function (s) { return s.id === d.h; })[0]; ver = 'habilidade'; }
    ficha();
  });
  document.querySelectorAll('.vistas2, .zoom, #jogos2').forEach(function (e) { e.setAttribute('aria-label', ui(e.id ? 'jogo' : 'zoom')); });
  porVolta(); tudo();
})();
