/*
 * HoC site content — edit THIS file to update the site.
 * Everything that changes often lives here: links, downloads, news, games.
 * Text fields take { en, pt }. Leave a link as '' to hide its button/icon.
 */
window.HOC = {

  /* ---- Links ---------------------------------------------------------- */
  links: {
    // discord: o convite EJ8BTv39P expirou (visto em 2026-12-27). Pôr aqui um convite permanente e todos os botões voltam.
    // Epic Games Store page (works once the product is live on the store).
    epicStore: 'https://store.epicgames.com/p/hero-of-cultures-be3b3d',
    discord: '',
    googlePlay: '',   // Android: coming soon
    itch: ''
  },

  // Social icons in the footer; only the ones with a URL are shown.
  social: {
    discord: '',
    youtube: '',
    twitch: '',
    x: '',
    instagram: '',
    facebook: '',
    tiktok: ''
  },

  /* ---- News (newest first; the home page shows the first 3) ------------ */
  news: [
    {
      date: '2026-12', link: 'troy.html',
      tag: { en: 'Experience', pt: 'Experience' },
      title: { en: 'Troy and Alexander are on the way', pt: 'Troia e Alexandre estão a caminho' },
      text: { en: 'Two new adventures join Spartakos, Battle of Diu and Discoveries, and one more is still to be revealed.', pt: 'Duas aventuras novas juntam-se ao Spartakos, à Batalha de Diu e aos Descobrimentos, e há mais uma por revelar.' },
      image: 'img/titles/fundo-troia.webp'
    },
    {
      date: '2026-12', link: 'spartakos.html#trailer',
      tag: { en: 'Spartakos', pt: 'Spartakos' },
      title: { en: 'See Spartakos in action', pt: 'Vê o Spartakos em ação' },
      text: { en: 'The new trailer: Gannicus against Crixus, the training of Spartakos, the escape from the ludus and a ride through the forest.', pt: 'O trailer novo: Gannicus contra Crixus, o treino do Spartakos, a fuga do ludus e uma cavalgada pela floresta.' },
      image: 'img/spartakos/duelo-gannicus-crixus.webp'
    },
    {
      date: '2026-12', link: 'diu.html#trailer',
      tag: { en: 'Battle of Diu · Discoveries', pt: 'Batalha de Diu · Descobrimentos' },
      title: { en: 'Two adventures at sea', pt: 'Duas aventuras no mar' },
      text: { en: 'Concept previews of Battle of Diu and Discoveries. There is no gameplay yet.', pt: 'Antevisões de conceito da Batalha de Diu e dos Descobrimentos. Ainda não há jogo para mostrar.' },
      image: 'img/titles/previa-diu-cena.webp'
    },
    {
      date: '2026-12', link: 'hoc2.html#trailer',
      tag: { en: 'Hero of Cultures II', pt: 'Hero of Cultures II' },
      title: { en: 'Battles on land and at sea', pt: 'Batalhas em terra e no mar' },
      text: { en: 'The new trailer shows armies, whole fleets and a beach landing, still in development.', pt: 'O trailer novo mostra exércitos, frotas inteiras e um desembarque na praia, ainda em desenvolvimento.' },
      image: 'img/titles/hoc2-real-frotas-ao-longe.webp'
    },
    {
      date: '2026-10', link: 'hoc2.html',
      tag: { en: 'Hero of Cultures II', pt: 'Hero of Cultures II' },
      title: { en: 'Coming to the Epic Games Store in 2027', pt: 'Na Epic Games Store em 2027' },
      text: {
        en: 'Hero of Cultures II arrives on the Epic Games Store in Early Access. Add it to your wishlist to follow it. Coming soon to Android. When it arrives, it will be cross-platform: PC against phone.',
        pt: 'O Hero of Cultures II chega à Epic Games Store em Early Access. Põe-no na lista de desejos para o seguires. Em breve no Android. Quando chegar, será multiplataforma: PC contra telemóvel.'
      },
      image: 'img/shots/shot_03.webp'
    },
    {
      date: '2026-12', link: 'hoc.html#trailer',
      tag: { en: 'HoC Mobile', pt: 'HoC Mobile' },
      title: { en: 'Watch the new trailer', pt: 'Vê o trailer novo' },
      text: { en: 'One minute of 2D battles: whole groups of soldiers, five looks, ships and a map of countries.', pt: 'Um minuto de batalhas em 2D: grupos inteiros de soldados, cinco aspetos, navios e um mapa de países.' },
      image: 'img/titles/jogo-batalha-de-perto.webp'
    }
  ],

  /* ---- More games from PraeliaLab (the "More games" row; link '' = Coming soon) ---- */
  moreGames: [
    {
      title: 'Stickman Ultimate', nosso: true,
      genre: { en: 'Fighting', pt: 'Luta' },
      platforms: 'Android · PC',
      status: { en: 'Early Access', pt: 'Early Access' },
      text: {
        en: 'Fast stickman fighting - online & LAN 1v1 battles.',
        pt: 'Luta de stickman rápida - batalhas 1v1 online e em LAN.'
      },
      link: 'stickman/',
      image: 'stickman/img/feature.webp'
    },
    {
      title: 'GhettoJam', nosso: true, grupo: 'GhettoWorks',
      genre: { en: 'Fighting', pt: 'Luta' },
      platforms: 'PC',
      status: { en: 'Prototype', pt: 'Protótipo' },
      text: { en: 'Prototype: street fighting. Choose your fighter and your clothes.', pt: 'Protótipo: luta de rua. Escolhe o teu lutador e a tua roupa.' },
      link: 'ghettojam.html',
      image: 'img/ghettojam/capa.webp'
    },
    {
      title: 'Ghetto Wars', nosso: true, grupo: 'GhettoWorks',
      genre: { en: 'Shooter', pt: 'Tiro' },
      platforms: 'PC',
      status: { en: 'Prototype', pt: 'Protótipo' },
      text: { en: 'Prototype: a shooter for PC, on the same streets as GhettoJam.', pt: 'Protótipo: um jogo de tiro para PC, nas mesmas ruas do GhettoJam.' },
      link: 'ghettowars.html',
      image: 'img/ghettowars/capa.webp'
    },
    {   /* não é nosso: do PlayIEC. Tirar este bloco, eleven.html e o item em titles.js se o autor não quiser */
      title: 'Eleven',
      genre: { en: 'Space combat', pt: 'Combate espacial' },
      platforms: 'PC',
      status: { en: 'Available', pt: 'Disponível' },
      text: { en: 'Fast space battles. A game by PlayIEC.', pt: 'Batalhas rápidas no espaço. Um jogo do PlayIEC.' },
      link: 'eleven.html',
      image: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3813240/246108f3642e9a0fd8ec41c685baa9fe74858b18/header_alt_assets_1.jpg'
    },
    {   /* não é nosso: da Delta Video Games. Tirar este bloco, mythrealm.html e o item em titles.js se o autor não quiser */
      title: 'Mythrealm',
      genre: { en: 'Action RPG', pt: 'RPG de ação' },
      platforms: 'PC',
      status: { en: 'Early Access', pt: 'Early Access' },
      text: { en: 'A fantasy action RPG. A game by Delta Video Games.', pt: 'Um RPG de ação e fantasia. Um jogo da Delta Video Games.' },
      link: 'mythrealm.html',
      image: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1689390/657cce19a013888e9e62a4025144c1975385c593/header.jpg'
    }
  ],

  /* ---- System requirements (bottom of the page) ---------------------- */
  requirements: [
    { title: { en: 'PC - minimum', pt: 'PC - mínimos' }, tag: { en: 'Windows', pt: 'Windows' }, rows: [
      [{ en: 'OS', pt: 'Sistema' }, 'Windows 10/11 64-bit'],
      [{ en: 'Processor', pt: 'Processador' }, { en: '4 cores, 2.5 GHz', pt: '4 núcleos, 2,5 GHz' }],
      [{ en: 'Memory', pt: 'Memória' }, '8 GB RAM'],
      [{ en: 'Graphics', pt: 'Gráfica' }, 'DirectX 12, GTX 1050 Ti / RX 570 (4 GB)'],
      [{ en: 'Storage', pt: 'Disco' }, { en: '10 GB available', pt: '10 GB livres' }]
    ] },
    { title: { en: 'PC - recommended', pt: 'PC - recomendados' }, tag: { en: 'Windows', pt: 'Windows' }, rows: [
      [{ en: 'OS', pt: 'Sistema' }, 'Windows 11 64-bit'],
      [{ en: 'Processor', pt: 'Processador' }, { en: '6 cores, 3.5 GHz', pt: '6 núcleos, 3,5 GHz' }],
      [{ en: 'Memory', pt: 'Memória' }, '16 GB RAM'],
      [{ en: 'Graphics', pt: 'Gráfica' }, 'GTX 1660 / RX 5600 XT (6 GB) or better'],
      [{ en: 'Storage', pt: 'Disco' }, { en: '10 GB on SSD', pt: '10 GB em SSD' }]
    ] },
    { title: { en: 'Android - coming soon', pt: 'Android - em breve' }, tag: { en: 'Phones and tablets', pt: 'Telemóveis e tablets' }, rows: [
      [{ en: 'OS', pt: 'Sistema' }, 'Android 10+ (arm64)'],
      [{ en: 'Memory', pt: 'Memória' }, '6 GB RAM'],
      [{ en: 'Tested on', pt: 'Testado em' }, 'Samsung Galaxy A55'],
      [{ en: 'Storage', pt: 'Disco' }, { en: '3 GB available', pt: '3 GB livres' }]
    ] }
  ]
};
