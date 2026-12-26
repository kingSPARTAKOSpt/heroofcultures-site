/*
 * Stickman Ultimate page content (same model as the HoC site: edit THIS file to update the page).
 * Text fields take { en, pt }. Leave a link as '' to hide its button/icon.
 */
window.HOC = {
  links: {
    googlePlay: '',   // https://play.google.com/store/apps/details?id=com.praelialab.stickman once published
    itch: 'https://praelialab.itch.io/stickman-ultimate',
    discord: 'https://discord.gg/bTrbX2kBKn'
  },
  social: {
    discord: 'https://discord.gg/bTrbX2kBKn'
  },

  /* "Eras" row reused as the Early Access road map. */
  eras: [
    { en: 'Modes', pt: 'Modos',
      d: { en: 'Solo side runner (Rage: beat the clock / Chill: explore and smash), VS AI, watch AI vs AI, online Quick Match and LAN.', pt: 'Corrida lateral a solo (Rage: contra o relógio / Chill: explora e destrói), VS IA, ver IA contra IA, partida rápida online e LAN.' } },
    { en: 'Your powers', pt: 'Os teus poderes',
      d: { en: 'Unlock ki powers and put them in your Q/R slots. 10 stickman colours, touch controls on mobile, keyboard and mouse on PC.', pt: 'Desbloqueia poderes de ki e põe-nos nos slots Q/R. 10 cores de stickman, controlos táteis no telemóvel, teclado e rato no PC.' } },
    { en: 'More to come', pt: 'E mais',
      d: { en: 'Sliders to shape your fighter, more powers, fighters and maps during Early Access.', pt: 'Sliders para moldar o teu lutador, mais poderes, lutadores e mapas durante o Early Access.' } }
  ],

  /* Other PraeliaLab games at the bottom. */
  moreGames: [
    {
      title: 'Hero of Cultures',
      genre: { en: 'Strategy and adventure', pt: 'Estratégia e aventura' },
      platforms: 'PC · Android soon',
      status: { en: 'Early Access', pt: 'Early Access' },
      text: { en: 'Quick 2D battles, great armies in real time and the adventure of Spartakos.', pt: 'Batalhas rápidas em 2D, grandes exércitos em tempo real e a aventura de Spartakos.' },
      link: '../',
      image: '../img/hero-keyart.webp'
    },
    {
      title: 'Hero of Cultures TARGET',
      genre: { en: 'Battle royale', pt: 'Battle royale' },
      platforms: 'PC',
      status: { en: 'Early Access', pt: 'Early Access' },
      text: { en: '100-player battle royale with shields and swords. Peek in third person and you become the target.', pt: 'Battle royale para 100 jogadores com escudos e espadas. Espreita na terceira pessoa e passas a ser o alvo.' },
      link: '../target/',
      image: '../target/img/keyart.webp'
    }
  ],

  requirements: [
    { title: { en: 'PC - minimum', pt: 'PC - mínimos' }, tag: { en: 'Windows', pt: 'Windows' }, rows: [
      [{ en: 'OS', pt: 'Sistema' }, 'Windows 10/11 64-bit'],
      [{ en: 'Processor', pt: 'Processador' }, { en: '2 cores, 2.0 GHz', pt: '2 núcleos, 2,0 GHz' }],
      [{ en: 'Memory', pt: 'Memória' }, '4 GB RAM'],
      [{ en: 'Graphics', pt: 'Gráfica' }, { en: 'DirectX 11, integrated graphics', pt: 'DirectX 11, gráfica integrada' }],
      [{ en: 'Storage', pt: 'Disco' }, { en: '2 GB available', pt: '2 GB livres' }]
    ] },
    { title: { en: 'PC - recommended', pt: 'PC - recomendados' }, tag: { en: 'Windows', pt: 'Windows' }, rows: [
      [{ en: 'Processor', pt: 'Processador' }, { en: '4 cores', pt: '4 núcleos' }],
      [{ en: 'Memory', pt: 'Memória' }, '8 GB RAM'],
      [{ en: 'Graphics', pt: 'Gráfica' }, 'GTX 1050 / RX 560 or better']
    ] },
    { title: { en: 'Android', pt: 'Android' }, tag: { en: 'Phones and tablets', pt: 'Telemóveis e tablets' }, rows: [
      [{ en: 'OS', pt: 'Sistema' }, 'Android 9+ (arm64)'],
      [{ en: 'Memory', pt: 'Memória' }, '3 GB RAM'],
      [{ en: 'Tested on', pt: 'Testado em' }, 'Samsung Galaxy A55']
    ] }
  ]
};
