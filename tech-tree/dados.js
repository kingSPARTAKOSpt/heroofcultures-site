/*
 * ÁRVORE DE TECNOLOGIAS: todo o conteúdo está neste ficheiro.
 * Textos em { pt, en }.
 * Tempos em segundos. São os da versão de teste, não os finais.
 */
window.ARVORE = {

  /* linha do tempo: primeiro e último ano, e os anos escritos por baixo. Antes de Cristo = negativo. EXEMPLO. */
  /* escala: [ano, lugar de 0 a 1]. Antes de 1600 a.C. o tempo está mais apertado, para caber o Neolítico (utilizador, 2026-12-30). */
  tempo: { de: -5500, ate: 1700, escala: [[-5500, 0], [-3100, .09], [-1600, .21], [1700, 1]], marcas: [-5500, -3100, -1600, -1200, -800, -400, 1, 400, 800, 1200, 1600] },

  /* ERAS DA HISTÓRIA, decididas pelo utilizador (2026-12-27). acesso_hoc2 vale só no HoC II (decisão nova do mesmo dia: Novo Mundo incluído no jogo pago). Os preços dos DLC estão em hoc2.html.
     Não confundir com as três eras de uma partida (eras, mais abaixo). acesso: 'base' (HoC II: incluída no jogo, nunca "grátis"; HoC Mobile: grátis) ou 'dlc'. No HoC Mobile todas as eras são grátis (utilizador, 2026-12-27); acesso só conta para o HoC II.
     A barra vai do primeiro ao último ano das culturas da era; não se escrevem datas para a era. */
  epocas: [
    { id: 'neolitico',  acesso: 'dlc', anos: [-5500, -3100], nome: { pt: 'Neolítico', en: 'Neolithic' } },
    { id: 'primeiros',  acesso: 'dlc', anos: [-3100, -1070], nome: { pt: 'Primeiros Reinos', en: 'The First Kingdoms' } },
    /* Impérios Antigos dividido onde começa a Grécia Clássica (utilizador, 2026-12-30). anos: onde a era se desenha. A era só acende as culturas que se compram com ela (epoca). */
    { id: 'antigos',    acesso: 'base', anos: [-814, -480], nome: { pt: 'Impérios Antigos', en: 'Ancient Empires' } },
    /* Impérios Clássicos: DLC no HoC II (utilizador, 2026-12-30). O jogo traz só os Impérios Antigos e o Novo Mundo. */
    { id: 'classicos',  acesso: 'dlc', anos: [-480, -27], nome: { pt: 'Impérios Clássicos', en: 'Classic Empires' } },
    { id: 'romano',     acesso: 'dlc',  anos: [-27, 476], nome: { pt: 'Império Romano', en: 'Roman Empire' } },
    { id: 'novo_mundo', acesso: 'dlc', acesso_hoc2: 'base',  nome: { pt: 'Novo Mundo', en: 'New World' } }
  ],
  /* IDADES e ARTES E IDEIAS: outras duas maneiras de ler a mesma linha do tempo (utilizador, 2026-12-30). Datas aproximadas, as mais usadas para a Europa e o Mediterrâneo.
     Uma idade apanha todas as culturas que viveram nesses anos; antes/depois: não se escreve o ano em que começa ou acaba.
     Nas artes a lista culturas é escrita à mão. linha: fila onde se desenha. lado: nome fora da caixa, quando ela é estreita.
     Barroco, Iluminismo e Romantismo ficam de fora até haver culturas depois de 1600. */
  idades: [
    { id: 'pedra',   anos: [-5500, -3300], antes: 1, nome: { pt: 'Neolítico', en: 'Neolithic' }, txt: { pt: 'As primeiras aldeias, a agricultura e os machados de pedra polida.', en: 'The first villages, farming and polished stone axes.' } },
    { id: 'bronze',  anos: [-3300, -1200], nome: { pt: 'Idade do Bronze', en: 'Bronze Age' }, txt: { pt: 'Armas de bronze e carros de guerra.', en: 'Bronze weapons and war chariots.' } },
    { id: 'ferro',   anos: [-1200, -800], nome: { pt: 'Idade do Ferro', en: 'Iron Age' }, txt: { pt: 'O ferro espalha-se e nascem cidades novas.', en: 'Iron spreads and new cities are founded.' } },
    { id: 'antiguidade', anos: [-800, 476], nome: { pt: 'Antiguidade Clássica', en: 'Classical Antiquity' }, txt: { pt: 'O tempo dos gregos, de Cartago e de Roma.', en: 'The time of the Greeks, Carthage and Rome.' } },
    { id: 'media',   anos: [476, 1453], nome: { pt: 'Idade Média', en: 'Middle Ages' }, txt: { pt: 'Da queda de Roma à queda de Constantinopla.', en: 'From the fall of Rome to the fall of Constantinople.' } },
    { id: 'moderna', anos: [1453, 1700], depois: 1, nome: { pt: 'Idade Moderna', en: 'Early Modern' }, txt: { pt: 'Pólvora, imprensa e viagens por todos os oceanos.', en: 'Gunpowder, printing and voyages across every ocean.' } }
  ],
  artes: [
    { id: 'megalitica', linha: 1, anos: [-4800, -2500], culturas: ['megalitos'], nome: { pt: 'Arte megalítica', en: 'Megalithic art' }, txt: { pt: 'Antas, menires e círculos de pedra, como os Almendres, perto de Évora.', en: 'Dolmens, menhirs and stone circles, such as Almendres, near Évora.' } },
    { id: 'arte_egipto', linha: 0, anos: [-3100, -1070], culturas: ['imperio_antigo_egipto', 'imperio_medio', 'imperio_novo'], nome: { pt: 'Arte egípcia', en: 'Egyptian art' }, txt: { pt: 'Templos gigantes e túmulos pintados.', en: 'Giant temples and painted tombs.' } },
    { id: 'arcaico', linha: 0, anos: [-800, -480], culturas: ['grecia_antiga'], nome: { pt: 'Arcaico', en: 'Archaic' }, txt: { pt: 'Os poemas de Homero e as primeiras estátuas gregas em pedra.', en: "Homer's poems and the first Greek stone statues." } },
    { id: 'classico', linha: 1, lado: 1, anos: [-480, -323], culturas: ['grecia_classica', 'macedonios'], nome: { pt: 'Clássico', en: 'Classical' }, txt: { pt: 'O Parténon, o teatro e a filosofia.', en: 'The Parthenon, theatre and philosophy.' } },
    { id: 'helenistico', linha: 0, anos: [-323, -30], culturas: ['macedonios', 'egipto_ptolemaico'], nome: { pt: 'Helenístico', en: 'Hellenistic' }, txt: { pt: 'A cultura grega espalha-se depois de Alexandre.', en: 'Greek culture spreads after Alexander.' } },
    { id: 'punico', linha: 2, anos: [-814, -146], culturas: ['cartago', 'cartago_punica'], nome: { pt: 'Arte fenícia e púnica', en: 'Phoenician and Punic art' }, txt: { pt: 'Marfim, vidro e jóias de um povo de navegadores.', en: 'Ivory, glass and jewellery from a seafaring people.' } },
    { id: 'romana', linha: 3, anos: [-509, 476], culturas: ['republica_romana', 'imperio_romano'], nome: { pt: 'Arte romana', en: 'Roman art' }, txt: { pt: 'Arcos, aquedutos, mosaicos e retratos.', en: 'Arches, aqueducts, mosaics and portraits.' } },
    { id: 'romanico', linha: 0, lado: 1, anos: [1000, 1200], culturas: ['reino_portugal', 'reino_castela'], nome: { pt: 'Românico', en: 'Romanesque' }, txt: { pt: 'Igrejas de paredes grossas e arcos redondos.', en: 'Churches with thick walls and round arches.' } },
    { id: 'gotico', linha: 1, anos: [1150, 1500], culturas: ['reino_portugal', 'imperio_portugues', 'reino_castela', 'espanha'], nome: { pt: 'Gótico', en: 'Gothic' }, txt: { pt: 'Catedrais altas, arcos em bico e vitrais.', en: 'Tall cathedrals, pointed arches and stained glass.' } },
    { id: 'renascimento', linha: 2, lado: 1, anos: [1400, 1600], culturas: ['imperio_portugues', 'espanha'], nome: { pt: 'Renascimento', en: 'Renaissance' }, txt: { pt: 'O regresso às ideias da Antiguidade, com a ciência e a imprensa.', en: 'A return to the ideas of Antiquity, with science and printing.' } },
    { id: 'manuelino', linha: 3, lado: 1, anos: [1490, 1540], culturas: ['imperio_portugues'], nome: { pt: 'Manuelino', en: 'Manueline' }, txt: { pt: 'O estilo português dos Descobrimentos: cordas, esferas armilares e a Torre de Belém.', en: 'The Portuguese style of the Discoveries: ropes, armillary spheres and the Belém Tower.' } },
    { id: 'plateresco', linha: 4, lado: 1, anos: [1490, 1560], culturas: ['espanha'], nome: { pt: 'Plateresco', en: 'Plateresque' }, txt: { pt: 'Fachadas espanholas trabalhadas como prata.', en: 'Spanish façades worked like silver.' } }
  ],

  /* EXEMPLO: a lista de culturas foi pedida pelo utilizador; as datas, as unidades e os nomes delas são PROPOSTA, por aprovar.
     regiao: culturas da mesma região ficam seguidas.
     epoca: era da História a que pertence (lista epocas); null = por decidir, e não aparece nada.
     anos: primeiro e último ano da cultura na linha do tempo.
     unidades: as que tem; as outras ficam a cinzento.
     desenhos: finais das imagens próprias (img/..._mk.png), por ordem de preferência. nomes: nomes próprios de unidades comuns.
     casas: de que cultura são as imagens dos edifícios (img/ed_<id>_<casas>.png). edificios: null = todos.
     especiais: formações de uma unidade nesta cultura, quando não são todas as que a unidade tem. */
  culturas: [
    /* Era neolítica e mais culturas para encher a linha do tempo (utilizador, 2026-12-30). Todas provisórias, como as outras seis: peças emprestadas, datas aproximadas. */
    { id: 'danubio', regiao: 'neolitico', epoca: 'neolitico', provisoria: 1, nome: { pt: 'Agricultores do Danúbio', en: 'Danube Farmers' }, anos: [-5500, -4500], desenhos: ['eg', 'gr', 'vermelho'], casas: 'egipcios', edificios: ['centro', 'casa', 'quinta', 'armazem', 'quartel', 'muralha', 'portao', 'tiro'],
      unidades: ['lanceiro', 'arqueiro', 'heroi', 'aldeao'],
      nomes: { lanceiro: { pt: 'Caçador com lança', en: 'Spear hunter' }, heroi: { pt: 'Chefe', en: 'Chieftain' } } },
    { id: 'megalitos', regiao: 'neolitico', epoca: 'neolitico', provisoria: 1, nome: { pt: 'Construtores de Megálitos', en: 'Megalith Builders' }, anos: [-4800, -2500], desenhos: ['eg', 'gr', 'vermelho'], casas: 'egipcios', edificios: ['centro', 'casa', 'quinta', 'armazem', 'quartel', 'muralha', 'portao', 'tiro'],
      unidades: ['lanceiro', 'arqueiro', 'heroi', 'aldeao'],
      nomes: { lanceiro: { pt: 'Caçador com lança', en: 'Spear hunter' }, heroi: { pt: 'Chefe', en: 'Chieftain' } } },
    { id: 'sumeria', regiao: 'mesopotamia', epoca: 'primeiros', provisoria: 1, nome: { pt: 'Suméria', en: 'Sumer' }, anos: [-2900, -2334], desenhos: ['eg', 'gr', 'vermelho'], casas: 'egipcios', edificios: null,
      unidades: ['lanceiro', 'arqueiro', 'carro', 'heroi', 'aldeao'],
      nomes: { heroi: { pt: 'Rei', en: 'King' } } },
    { id: 'assiria', regiao: 'mesopotamia', epoca: 'primeiros', provisoria: 1, nome: { pt: 'Assíria', en: 'Assyria' }, anos: [-1365, -609], desenhos: ['eg', 'gr', 'vermelho'], casas: 'egipcios', edificios: null,
      unidades: ['lanceiro', 'arqueiro', 'carro', 'cavalaria_ligeira', 'heroi', 'aldeao'],
      nomes: { heroi: { pt: 'Rei', en: 'King' } } },
    { id: 'hititas', regiao: 'anatolia', epoca: 'primeiros', provisoria: 1, nome: { pt: 'Hititas', en: 'Hittites' }, anos: [-1650, -1180], desenhos: ['eg', 'gr', 'vermelho'], casas: 'egipcios', edificios: null,
      unidades: ['lanceiro', 'arqueiro', 'carro', 'heroi', 'aldeao'],
      nomes: { heroi: { pt: 'Rei', en: 'King' } } },
    { id: 'egipto_predinastico', regiao: 'egipto', epoca: 'neolitico', provisoria: 1, nome: { pt: 'Egito Pré-Dinástico', en: 'Predynastic Egypt' }, anos: [-4000, -3100], desenhos: ['eg'], casas: 'egipcios', edificios: ['centro', 'casa', 'quinta', 'armazem', 'quartel', 'muralha', 'portao', 'tiro', 'porto'],
      unidades: ['lanceiro', 'arqueiro', 'heroi', 'aldeao', 'barca_nilo'],
      nomes: { heroi: { pt: 'Chefe', en: 'Chieftain' } } },
    { id: 'imperio_antigo_egipto', regiao: 'egipto', epoca: 'primeiros', provisoria: 1, nome: { pt: 'Império Antigo (Egito)', en: 'Old Kingdom (Egypt)' }, anos: [-2686, -2181], desenhos: ['eg'], casas: 'egipcios', edificios: null,
      unidades: ['lanceiro', 'arqueiro', 'heroi', 'aldeao', 'barca_nilo'],
      nomes: { heroi: { pt: 'Faraó', en: 'Pharaoh' } } },
    { id: 'imperio_medio', regiao: 'egipto', epoca: 'primeiros', provisoria: 1, nome: { pt: 'Império Médio (Egito)', en: 'Middle Kingdom (Egypt)' }, anos: [-2055, -1650], desenhos: ['eg'], casas: 'egipcios', edificios: null,
      unidades: ['lanceiro', 'arqueiro', 'heroi', 'aldeao', 'barca_nilo'],
      nomes: { heroi: { pt: 'Faraó', en: 'Pharaoh' } } },
    { id: 'imperio_novo', regiao: 'egipto', epoca: 'primeiros', nome: { pt: 'Império Novo (Egito)', en: 'New Kingdom (Egypt)' }, anos: [-1550, -1070], desenhos: ['eg'], casas: 'egipcios', edificios: null,
      unidades: ['lanceiro', 'arqueiro', 'carro', 'heroi', 'aldeao', 'gale_egipcia', 'barca_nilo'],
      nomes: { heroi: { pt: 'Faraó', en: 'Pharaoh' } } },
    { id: 'epoca_baixa', regiao: 'egipto', epoca: 'classicos', provisoria: 1, nome: { pt: 'Época Baixa (Egito)', en: 'Late Period (Egypt)' }, anos: [-664, -332], desenhos: ['eg', 'gr', 'vermelho'], casas: 'egipcios', edificios: null,
      unidades: ['lanceiro', 'arqueiro', 'hoplita', 'cavalaria_ligeira', 'heroi', 'aldeao', 'trirreme'], especiais: { hoplita: [] },
      nomes: { hoplita: { pt: 'Mercenário grego', en: 'Greek mercenary' }, heroi: { pt: 'Faraó', en: 'Pharaoh' } } },
    { id: 'egipto_ptolemaico', regiao: 'egipto', epoca: 'classicos', nome: { pt: 'Egito Ptolemaico', en: 'Ptolemaic Egypt' }, anos: [-305, -30], desenhos: ['eg', 'mk', 'gr'], casas: 'egipcios', edificios: null,
      unidades: ['piqueiro', 'arqueiro', 'peltasta', 'cavalaria_ligeira', 'heroi', 'aldeao', 'trirreme', 'quinquerreme'], especiais: { piqueiro: ['falange'] },
      nomes: { piqueiro: { pt: 'Falangita', en: 'Phalangite' }, heroi: { pt: 'Faraó', en: 'Pharaoh' } } },
    { id: 'cuche', regiao: 'cuche', epoca: 'classicos', provisoria: 1, nome: { pt: 'Reino de Cuche', en: 'Kingdom of Kush' }, anos: [-785, 350], desenhos: ['eg', 'gr', 'vermelho'], casas: 'egipcios', edificios: null,
      unidades: ['lanceiro', 'arqueiro', 'cavalaria_ligeira', 'heroi', 'aldeao', 'barca_nilo'],
      nomes: { heroi: { pt: 'Rei', en: 'King' } } },
    { id: 'persas', regiao: 'persia', epoca: 'classicos', provisoria: 1, nome: { pt: 'Persas Aqueménidas', en: 'Achaemenid Persians' }, anos: [-550, -330], desenhos: ['eg', 'gr', 'vermelho'], casas: 'egipcios', edificios: null,
      unidades: ['lanceiro', 'arqueiro', 'cavalaria_ligeira', 'cavalaria_pesada', 'heroi', 'aldeao', 'trirreme'],
      nomes: { lanceiro: { pt: 'Imortal', en: 'Immortal' }, heroi: { pt: 'Rei dos reis', en: 'King of kings' } } },
    { id: 'micenicos', regiao: 'grecia', epoca: 'primeiros', provisoria: 1, nome: { pt: 'Micénicos', en: 'Mycenaeans' }, anos: [-1600, -1100], desenhos: ['eg', 'gr', 'vermelho'], casas: 'gregos', edificios: null,
      unidades: ['lanceiro', 'arqueiro', 'carro', 'heroi', 'aldeao', 'pentecontera'],
      nomes: { pentecontera: { pt: 'Galé micénica', en: 'Mycenaean galley' }, heroi: { pt: 'Rei', en: 'King' } } },
    { id: 'grecia_antiga', regiao: 'grecia', epoca: 'antigos', nome: { pt: 'Grécia Antiga', en: 'Ancient Greece' }, anos: [-800, -480], desenhos: ['gr'], casas: 'gregos', edificios: null,
      unidades: ['hoplita', 'arqueiro', 'cavalaria_ligeira', 'heroi', 'aldeao', 'pentecontera', 'trirreme'] },
    { id: 'grecia_classica', regiao: 'grecia', epoca: 'classicos', nome: { pt: 'Grécia Clássica', en: 'Classical Greece' }, anos: [-480, -323], desenhos: ['gr'], casas: 'gregos', edificios: null,
      unidades: ['hoplita', 'arqueiro', 'peltasta', 'cavalaria_ligeira', 'heroi', 'aldeao', 'pentecontera', 'trirreme'] },
    { id: 'macedonios', regiao: 'grecia', epoca: 'classicos', nome: { pt: 'Macedónios', en: 'Macedonians' }, anos: [-359, -168], desenhos: ['mk', 'gr'], casas: 'gregos', edificios: null,
      unidades: ['piqueiro', 'arqueiro', 'peltasta', 'cavalaria_ligeira', 'cavalaria_pesada', 'heroi', 'aldeao', 'trirreme', 'quinquerreme'], especiais: { piqueiro: ['falange'] },
      nomes: { piqueiro: { pt: 'Falangita', en: 'Phalangite' }, cavalaria_pesada: { pt: 'Compa\u00adnheiro', en: 'Companion' }, heroi: { pt: 'Rei', en: 'King' } } },
    { id: 'ponto', regiao: 'ponto', epoca: 'classicos', provisoria: 1, nome: { pt: 'Reino do Ponto', en: 'Kingdom of Pontus' }, anos: [-281, -63], desenhos: ['mk', 'gr'], casas: 'gregos', edificios: null,
      unidades: ['piqueiro', 'arqueiro', 'peltasta', 'cavalaria_ligeira', 'cavalaria_pesada', 'heroi', 'aldeao', 'trirreme'],
      nomes: { piqueiro: { pt: 'Falangita', en: 'Phalangite' }, heroi: { pt: 'Rei', en: 'King' } } },
    /* Cartago: decidida em 2026-12-27. Datas tradicionais: fundação e fim da Terceira Guerra Púnica. No HoC II só o quinquerreme já existe em 3D.
       Ainda não há desenhos cartagineses: soldados, trirreme e edifícios vêm dos gregos; quinquerreme dos macedónios. */
    /* Cartago dividida em 480 a.C., batalha de Hímera (utilizador, 2026-12-30). A quinquerreme só aparece por volta de 400 a.C., por isso fica só na segunda. */
    { id: 'cartago', regiao: 'cartago', epoca: 'antigos', nome: { pt: 'Cartago Antiga', en: 'Early Carthage' }, anos: [-814, -480], desenhos: ['gr', 'mk', 'vermelho'], casas: 'gregos', edificios: null,
      unidades: ['hoplita', 'peltasta', 'cavalaria_ligeira', 'cavalaria_pesada', 'heroi', 'aldeao', 'trirreme'], especiais: { hoplita: ['falange'] },
      nomes: { hoplita: { pt: 'Lanceiro líbio', en: 'Libyan spearman' }, peltasta: { pt: 'Lançador de dardos', en: 'Javelin thrower' }, cavalaria_ligeira: { pt: 'Cavalaria númida', en: 'Numidian cavalry' }, heroi: { pt: 'General', en: 'General' } } },
    { id: 'cartago_punica', regiao: 'cartago', epoca: 'classicos', nome: { pt: 'Cartago Púnica', en: 'Punic Carthage' }, anos: [-480, -146], desenhos: ['gr', 'mk', 'vermelho'], casas: 'gregos', edificios: null,
      unidades: ['hoplita', 'peltasta', 'cavalaria_ligeira', 'cavalaria_pesada', 'heroi', 'aldeao', 'trirreme', 'quinquerreme'], especiais: { hoplita: ['falange'] },
      nomes: { hoplita: { pt: 'Lanceiro líbio', en: 'Libyan spearman' }, peltasta: { pt: 'Lançador de dardos', en: 'Javelin thrower' }, cavalaria_ligeira: { pt: 'Cavalaria númida', en: 'Numidian cavalry' }, heroi: { pt: 'General', en: 'General' } } },
    { id: 'numidia', regiao: 'cartago', epoca: 'classicos', provisoria: 1, nome: { pt: 'Numídia', en: 'Numidia' }, anos: [-202, -46], desenhos: ['gr', 'vermelho'], casas: 'gregos', edificios: null,
      unidades: ['hoplita', 'peltasta', 'cavalaria_ligeira', 'heroi', 'aldeao'], especiais: { hoplita: [] },
      nomes: { hoplita: { pt: 'Lanceiro númida', en: 'Numidian spearman' }, peltasta: { pt: 'Lançador de dardos', en: 'Javelin thrower' }, cavalaria_ligeira: { pt: 'Cavalaria númida', en: 'Numidian cavalry' }, heroi: { pt: 'Rei', en: 'King' } } },
    /* República Romana nos Impérios Antigos, incluída no HoC II (utilizador, 2026-12-30) */
    { id: 'republica_romana', regiao: 'roma', epoca: 'antigos', nome: { pt: 'República Romana', en: 'Roman Republic' }, anos: [-509, -27], desenhos: ['ro'], casas: 'romanos', edificios: null,
      unidades: ['legionario', 'peltasta', 'cavalaria_ligeira', 'heroi', 'aldeao', 'trirreme', 'quinquerreme'],
      nomes: { peltasta: { pt: 'Vélite', en: 'Velite' }, heroi: { pt: 'Cônsul', en: 'Consul' } } },
    { id: 'imperio_romano', regiao: 'roma', epoca: 'romano', nome: { pt: 'Império Romano', en: 'Roman Empire' }, anos: [-27, 476], desenhos: ['ro'], casas: 'romanos', edificios: null,
      unidades: ['legionario', 'arqueiro', 'cavalaria_ligeira', 'cavalaria_pesada', 'heroi', 'aldeao', 'trirreme', 'liburna'],
      nomes: { heroi: { pt: 'Imperador', en: 'Emperor' } } },
    /* Seis culturas novas (utilizador, 2026-12-30). provisoria: soldados e edifícios emprestados de outras culturas até haver peças próprias.
       O que falta fazer a cada uma está em PraeliaLabAI/HoC_II/Culturas_pecas_em_falta.xlsx. Datas aproximadas. */
    { id: 'iberos', regiao: 'iberia', epoca: 'classicos', provisoria: 1, nome: { pt: 'Iberos', en: 'Iberians' }, anos: [-500, -72], desenhos: ['gr', 'vermelho'], casas: 'gregos', edificios: null,
      unidades: ['hoplita', 'peltasta', 'cavalaria_ligeira', 'heroi', 'aldeao'], especiais: { hoplita: [] },
      nomes: { hoplita: { pt: 'Guerreiro ibero', en: 'Iberian warrior' }, peltasta: { pt: 'Lançador de dardos', en: 'Javelin thrower' }, heroi: { pt: 'Chefe', en: 'Chieftain' } } },
    { id: 'lusitanos', regiao: 'iberia', epoca: 'classicos', provisoria: 1, nome: { pt: 'Lusitanos', en: 'Lusitanians' }, anos: [-200, -27], desenhos: ['gr', 'vermelho'], casas: 'gregos', edificios: null,
      unidades: ['hoplita', 'peltasta', 'cavalaria_ligeira', 'heroi', 'aldeao'], especiais: { hoplita: [] },
      nomes: { hoplita: { pt: 'Guerreiro lusitano', en: 'Lusitanian warrior' }, peltasta: { pt: 'Lançador de dardos', en: 'Javelin thrower' }, heroi: { pt: 'Chefe', en: 'Chieftain' } } },
    { id: 'gauleses', regiao: 'galia', epoca: 'classicos', provisoria: 1, nome: { pt: 'Gauleses', en: 'Gauls' }, anos: [-450, -50], desenhos: ['gr', 'vermelho'], casas: 'gregos', edificios: null,
      unidades: ['hoplita', 'peltasta', 'cavalaria_ligeira', 'cavalaria_pesada', 'heroi', 'aldeao'], especiais: { hoplita: [] },
      nomes: { hoplita: { pt: 'Guerreiro gaulês', en: 'Gallic warrior' }, peltasta: { pt: 'Lançador de dardos', en: 'Javelin thrower' }, cavalaria_pesada: { pt: 'Cavaleiro nobre', en: 'Noble horseman' }, heroi: { pt: 'Chefe', en: 'Chieftain' } } },
    { id: 'britanos', regiao: 'galia', epoca: 'romano', provisoria: 1, nome: { pt: 'Britanos', en: 'Britons' }, anos: [-100, 84], desenhos: ['gr', 'vermelho'], casas: 'gregos', edificios: null,
      unidades: ['hoplita', 'peltasta', 'cavalaria_ligeira', 'heroi', 'aldeao'], especiais: { hoplita: [] },
      nomes: { hoplita: { pt: 'Guerreiro britano', en: 'British warrior' }, peltasta: { pt: 'Lançador de dardos', en: 'Javelin thrower' }, heroi: { pt: 'Chefe', en: 'Chieftain' } } },
    { id: 'germanicos', regiao: 'germania', epoca: 'romano', provisoria: 1, nome: { pt: 'Povos Germânicos', en: 'Germanic Peoples' }, anos: [-113, 300], desenhos: ['gr', 'vermelho'], casas: 'gregos', edificios: null,
      unidades: ['hoplita', 'peltasta', 'cavalaria_ligeira', 'heroi', 'aldeao'], especiais: { hoplita: [] },
      nomes: { hoplita: { pt: 'Lanceiro germânico', en: 'Germanic spearman' }, peltasta: { pt: 'Lançador de dardos', en: 'Javelin thrower' }, heroi: { pt: 'Chefe', en: 'Chieftain' } } },
    { id: 'godos', regiao: 'germania', epoca: 'romano', provisoria: 1, nome: { pt: 'Godos', en: 'Goths' }, anos: [238, 553], desenhos: ['gr', 'vermelho'], casas: 'gregos', edificios: null,
      unidades: ['hoplita', 'arqueiro', 'cavalaria_ligeira', 'cavalaria_pesada', 'heroi', 'aldeao'], especiais: { hoplita: [] },
      nomes: { hoplita: { pt: 'Lanceiro godo', en: 'Gothic spearman' }, heroi: { pt: 'Rei', en: 'King' } } },
    { id: 'dacios', regiao: 'dacia', epoca: 'romano', provisoria: 1, nome: { pt: 'Dácios', en: 'Dacians' }, anos: [-82, 106], desenhos: ['gr', 'vermelho'], casas: 'gregos', edificios: null,
      unidades: ['hoplita', 'arqueiro', 'peltasta', 'cavalaria_ligeira', 'heroi', 'aldeao'], especiais: { hoplita: [] },
      nomes: { hoplita: { pt: 'Guerreiro dácio', en: 'Dacian warrior' }, peltasta: { pt: 'Lançador de dardos', en: 'Javelin thrower' }, heroi: { pt: 'Rei', en: 'King' } } },
    { id: 'partos', regiao: 'partia', epoca: 'romano', provisoria: 1, nome: { pt: 'Partos', en: 'Parthians' }, anos: [-247, 224], desenhos: ['gr', 'vermelho'], casas: 'gregos', edificios: null,
      unidades: ['hoplita', 'arqueiro', 'cavalaria_ligeira', 'cavalaria_pesada', 'heroi', 'aldeao'], especiais: { hoplita: [] },
      nomes: { hoplita: { pt: 'Lanceiro', en: 'Spearman' }, cavalaria_pesada: { pt: 'Catafrac\u00adtário', en: 'Cataphract' }, heroi: { pt: 'Rei', en: 'King' } } },
    { id: 'sassanidas', regiao: 'partia', epoca: 'romano', provisoria: 1, nome: { pt: 'Persas Sassânidas', en: 'Sasanian Persians' }, anos: [224, 651], desenhos: ['gr', 'vermelho'], casas: 'gregos', edificios: null,
      unidades: ['hoplita', 'arqueiro', 'cavalaria_ligeira', 'cavalaria_pesada', 'heroi', 'aldeao'], especiais: { hoplita: [] },
      nomes: { hoplita: { pt: 'Lanceiro', en: 'Spearman' }, cavalaria_pesada: { pt: 'Catafrac\u00adtário', en: 'Cataphract' }, heroi: { pt: 'Rei dos reis', en: 'King of kings' } } },
    { id: 'hunos', regiao: 'hunos', epoca: 'romano', provisoria: 1, nome: { pt: 'Hunos', en: 'Huns' }, anos: [370, 469], desenhos: ['gr', 'vermelho'], casas: 'gregos', edificios: null,
      unidades: ['arqueiro', 'cavalaria_ligeira', 'cavalaria_pesada', 'heroi', 'aldeao'],
      nomes: { cavalaria_ligeira: { pt: 'Cavaleiro huno', en: 'Hunnic horseman' }, heroi: { pt: 'Rei', en: 'King' } } },
    { id: 'reino_portugal', regiao: 'portugal', epoca: 'novo_mundo', nome: { pt: 'Reino de Portugal', en: 'Kingdom of Portugal' }, anos: [1143, 1415], desenhos: ['pt'], casas: 'portugueses', especiais: { piqueiro: ['oco'] }, edificios: null,
      unidades: ['piqueiro', 'besteiro', 'cavalaria_ligeira', 'cavalaria_pesada', 'heroi', 'aldeao', 'coca', 'caravela'],
      nomes: { cavalaria_ligeira: { pt: 'Ginete', en: 'Jinete' }, cavalaria_pesada: { pt: 'Cavaleiro', en: 'Knight' }, heroi: { pt: 'Rei', en: 'King' }, coca: { pt: 'Barca', en: 'Barca' } } },
    { id: 'imperio_portugues', regiao: 'portugal', epoca: 'novo_mundo', nome: { pt: 'Império Português', en: 'Portuguese Empire' }, anos: [1415, 1600], desenhos: ['pt'], casas: 'portugueses', especiais: { piqueiro: ['oco'] }, edificios: null,
      unidades: ['piqueiro', 'rodeleiro', 'besteiro', 'espingardeiro', 'cavalaria_ligeira', 'cavalaria_pesada', 'canhao', 'heroi', 'aldeao', 'nau', 'caravela', 'fusta'],
      nomes: { cavalaria_ligeira: { pt: 'Ginete', en: 'Jinete' }, cavalaria_pesada: { pt: 'Cavaleiro', en: 'Knight' }, canhao: { pt: 'Falcão', en: 'Falconet' }, heroi: { pt: 'Capitão', en: 'Captain' } } },
    { id: 'reino_castela', regiao: 'espanha', epoca: 'novo_mundo', nome: { pt: 'Reino de Castela', en: 'Kingdom of Castile' }, anos: [1065, 1479], desenhos: ['es'], casas: 'espanhois', especiais: { piqueiro: ['oco'] }, edificios: null,
      unidades: ['piqueiro', 'besteiro', 'cavalaria_ligeira', 'cavalaria_pesada', 'heroi', 'aldeao', 'coca', 'caravela'],
      nomes: { cavalaria_ligeira: { pt: 'Ginete', en: 'Jinete' }, cavalaria_pesada: { pt: 'Cavaleiro', en: 'Knight' }, heroi: { pt: 'Rei', en: 'King' } } },
    { id: 'espanha', regiao: 'espanha', epoca: 'novo_mundo', nome: { pt: 'Espanha', en: 'Spain' }, anos: [1479, 1600], desenhos: ['es'], casas: 'espanhois', especiais: { piqueiro: ['oco'] }, edificios: null,
      unidades: ['piqueiro', 'rodeleiro', 'besteiro', 'espingardeiro', 'cavalaria_ligeira', 'cavalaria_pesada', 'canhao', 'heroi', 'aldeao', 'nau', 'caravela', 'galeao'],
      nomes: { espingardeiro: { pt: 'Arca\u00adbuceiro', en: 'Arque\u00adbusier' }, cavalaria_ligeira: { pt: 'Ginete', en: 'Jinete' }, cavalaria_pesada: { pt: 'Homem de armas', en: 'Man-at-arms' }, canhao: { pt: 'Lombarda', en: 'Lombard' }, heroi: { pt: 'Capitão', en: 'Captain' } } }
  ],

  /* PROPOSTA de economia, por aprovar. O jogo ainda não a tem. c = comida, m = madeira, o = ouro. */
  recursos: [
    { id: 'c', nome: { pt: 'Comida', en: 'Food' },   de: { pt: 'Vem das quintas.', en: 'Comes from farms.' } },
    { id: 'm', nome: { pt: 'Madeira', en: 'Wood' },  de: { pt: 'Corta-se nas árvores do mapa.', en: 'Cut from the trees on the map.' } },
    { id: 'o', nome: { pt: 'Ouro', en: 'Gold' },     de: { pt: 'Tira-se das minas de ouro do mapa.', en: 'Dug from the gold mines on the map.' } }
  ],
  eras: [
    { nome: { pt: 'Aldeia', en: 'Village' }, custo: null },
    { nome: { pt: 'Cidade', en: 'City' },    custo: { c: 500 } },
    { nome: { pt: 'Império', en: 'Empire' }, custo: { c: 800, o: 400 } }
  ],
  /* cada melhoria tem dois níveis: um na era II e outro na era III; o custo é por nível */
  melhorias: [
    { nome: { pt: 'Armas', en: 'Weapons' },            efeito: { pt: '+10% de dano por nível', en: '+10% damage per level' }, custo: { c: 300, o: 200 } },
    { nome: { pt: 'Escudos', en: 'Shields' },          efeito: { pt: '−10% de dano sofrido por nível', en: '−10% damage taken per level' }, custo: { c: 300, o: 200 } },
    { nome: { pt: 'Arcos e pólvora', en: 'Bows and gunpowder' }, efeito: { pt: '+10% de dano à distância por nível', en: '+10% ranged damage per level' }, custo: { m: 200, o: 200 } }
  ],
  /* unidades: era, edifício onde se fazem, custo do grupo inteiro e quantos vêm (10 se não disser) */
  precos: {
    hoplita:    { era: 1, onde: 'quartel', custo: { c: 400, o: 100 } },
    lanceiro:   { era: 1, onde: 'quartel', custo: { c: 300, m: 100 } },
    legionario: { era: 1, onde: 'quartel', custo: { c: 400, o: 200 } },
    piqueiro:   { era: 1, onde: 'quartel', custo: { c: 350, m: 100 } },
    rodeleiro:  { era: 1, onde: 'quartel', custo: { c: 400, o: 200 } },
    arqueiro:   { era: 2, onde: 'tiro', custo: { m: 250, o: 200 } },
    peltasta:   { era: 2, onde: 'tiro', custo: { c: 200, m: 250 } },
    besteiro:   { era: 2, onde: 'tiro', custo: { m: 250, o: 300 } },
    espingardeiro: { era: 3, onde: 'tiro', custo: { c: 300, o: 450 } },
    cavalaria_ligeira: { era: 2, onde: 'estabulo', custo: { c: 600 } },
    cavalaria_pesada:  { era: 3, onde: 'estabulo', custo: { c: 500, o: 500 } },
    carro:      { era: 2, onde: 'estabulo', custo: { m: 200, o: 150 }, quantos: 1 },
    canhao:     { era: 3, onde: 'tiro', custo: { m: 300, o: 400 }, quantos: 1 },
    barca_nilo:   { era: 1, onde: 'porto', custo: { m: 150 }, quantos: 1 },
    coca:         { era: 1, onde: 'porto', custo: { m: 300 }, quantos: 1 },
    pentecontera: { era: 1, onde: 'porto', custo: { m: 300 }, quantos: 1 },
    fusta:        { era: 2, onde: 'porto', custo: { m: 300 }, quantos: 1 },
    gale_egipcia: { era: 2, onde: 'porto', custo: { m: 350, o: 100 }, quantos: 1 },
    trirreme:     { era: 2, onde: 'porto', custo: { m: 400, o: 100 }, quantos: 1 },
    caravela:     { era: 2, onde: 'porto', custo: { m: 400, o: 100 }, quantos: 1 },
    liburna:      { era: 3, onde: 'porto', custo: { m: 350, o: 200 }, quantos: 1 },
    quinquerreme: { era: 3, onde: 'porto', custo: { m: 600, o: 250 }, quantos: 1 },
    nau:          { era: 3, onde: 'porto', custo: { m: 600, o: 300 }, quantos: 1 },
    galeao:       { era: 3, onde: 'porto', custo: { m: 700, o: 400 }, quantos: 1 },
    heroi:      { era: 1, onde: null, custo: null, quantos: 1 },
    aldeao:     { era: 1, onde: 'centro', custo: { c: 200 }, quantos: 5 }
  },

  /* PROPOSTA de edifícios. Imagens: img/ed_<id>_<casas da cultura>.png de lado e img/edc_... de cima (feitas por ferramentas/gerar.py) */
  edificios: [
    { id: 'centro', era: 1, custo: null, nome: { pt: 'Centro da cidade', en: 'Town center' },
      faz: { pt: 'Faz aldeões e passa à era seguinte. Já lá está no início.', en: 'Makes villagers and moves to the next age. You start with it.' } },
    { id: 'casa', era: 1, custo: { m: 100 }, nome: { pt: 'Casa', en: 'House' },
      faz: { pt: 'Dá lugar a mais 20 pessoas.', en: 'Room for 20 more people.' } },
    { id: 'quinta', era: 1, custo: { m: 100 }, nome: { pt: 'Quinta', en: 'Farm' },
      faz: { pt: 'Dá comida.', en: 'Gives food.' } },
    { id: 'armazem', era: 1, custo: { m: 100 }, nome: { pt: 'Armazém', en: 'Storehouse' },
      faz: { pt: 'É aqui que se entrega a madeira e o ouro.', en: 'Wood and gold are delivered here.' } },
    { id: 'quartel', era: 1, custo: { m: 200 }, nome: { pt: 'Quartel', en: 'Barracks' },
      faz: { pt: 'Faz infantaria.', en: 'Makes infantry.' } },
    { id: 'porto', era: 1, custo: { m: 200 }, nome: { pt: 'Porto', en: 'Harbor' },
      faz: { pt: 'Faz navios. Só se constrói junto à água.', en: 'Makes ships. Can only be built by the water.' } },
    { id: 'muralha', era: 1, custo: { m: 10 }, nome: { pt: 'Muralha', en: 'Wall' },
      faz: { pt: 'Fecha o caminho ao inimigo. Preço por peça.', en: 'Blocks the enemy. Price per piece.' } },
    { id: 'portao', era: 1, custo: { m: 50 }, nome: { pt: 'Portão', en: 'Gate' },
      faz: { pt: 'Deixa passar os teus homens pela muralha.', en: 'Lets your men through the wall.' } },
    { id: 'tiro', era: 2, custo: { m: 200 }, nome: { pt: 'Campo de tiro', en: 'Shooting range' },
      faz: { pt: 'Faz atiradores e canhões.', en: 'Makes ranged units and cannons.' } },
    { id: 'estabulo', era: 2, custo: { m: 250 }, nome: { pt: 'Estábulo', en: 'Stable' },
      faz: { pt: 'Faz cavalaria.', en: 'Makes cavalry.' } },
    { id: 'ferreiro', era: 2, custo: { m: 200 }, nome: { pt: 'Ferreiro', en: 'Blacksmith' },
      faz: { pt: 'Faz as melhorias do exército.', en: 'Makes the army upgrades.' } },
    { id: 'torre', era: 2, custo: { m: 200, o: 100 }, nome: { pt: 'Torre', en: 'Tower' },
      faz: { pt: 'Dispara e vê ao longe.', en: 'Shoots and sees far.' } }
  ],

  /* formas normais: todos os grupos de soldados, sem recarga */
  formas: [
    { id: 'quadrado',   icone: 'ShapeSquare',    nome: { pt: 'Quadrado',   en: 'Square' } },
    { id: 'linha',      icone: 'ShapeLine',      nome: { pt: 'Linha',      en: 'Line' } },
    { id: 'retangulo',  icone: 'ShapeRectangle', nome: { pt: 'Retângulo',  en: 'Rectangle' } },
    { id: 'triangulo',  icone: 'ShapeTriangle',  nome: { pt: 'Triângulo',  en: 'Triangle' } }
  ],

  /* formações especiais: bom = pontos fortes, mau = pontos fracos */
  especiais: {
    falange:  { icone: 'FormPhalanx', dura: 15, recarga: 30, nome: { pt: 'Falange', en: 'Phalanx' },
      bom: [{ pt: 'Muito forte de frente', en: 'Very strong in front' }, { pt: 'Muito forte contra cavalaria', en: 'Very strong against cavalry' }],
      mau: [{ pt: 'Fraca de lado e por trás', en: 'Weak at the side and back' }, { pt: 'Lenta', en: 'Slow' }] },
    oco:      { icone: 'FormHollowSquare', dura: 20, recarga: 30, nome: { pt: 'Quadrado oco', en: 'Hollow square' },
      bom: [{ pt: 'Não tem lado fraco', en: 'No weak side' }, { pt: 'Forte contra cavalaria', en: 'Strong against cavalry' }],
      mau: [{ pt: 'Muito lento', en: 'Very slow' }, { pt: 'As flechas fazem um pouco mais de dano', en: 'Arrows hurt slightly more' }] },
    tartaruga: { icone: 'FormTestudo', tecto: 'legionario_tecto_vermelho', dura: 15, recarga: 30, nome: { pt: 'Tartaruga', en: 'Testudo' },
      bom: [{ pt: 'As flechas quase não fazem dano', en: 'Arrows hardly hurt' }],
      mau: [{ pt: 'Causa menos dano', en: 'Hits less hard' }, { pt: 'Lenta', en: 'Slow' }] },
    escudos:  { icone: 'FormShieldWall', dura: 15, recarga: 30, nome: { pt: 'Parede de escudos', en: 'Shield wall' },
      bom: [{ pt: 'Aguenta a posição', en: 'Holds its ground' }, { pt: 'Forte de frente', en: 'Strong in front' }, { pt: 'As flechas fazem menos dano', en: 'Arrows hurt less' }],
      mau: [{ pt: 'Muito lenta', en: 'Very slow' }] },
    cunha:    { icone: 'FormWedge', dura: 12, recarga: 30, nome: { pt: 'Cunha', en: 'Wedge' },
      bom: [{ pt: 'Mais rápida', en: 'Faster' }, { pt: 'Causa mais dano', en: 'Hits harder' }],
      mau: [{ pt: 'Não protege os lados nem as costas', en: 'Does not protect the sides or back' }] },
    aberta:   { icone: 'FormLoose', dura: 15, recarga: 25, nome: { pt: 'Ordem aberta', en: 'Loose order' },
      bom: [{ pt: 'As flechas fazem metade do dano', en: 'Arrows hurt half as much' }, { pt: 'Um pouco mais rápida', en: 'Slightly faster' }],
      mau: [{ pt: 'Um pouco mais fraca corpo a corpo', en: 'A little weaker in close combat' }] }
  },

  /* habilidades de todos os grupos de soldados */
  habilidades: [
    { id: 'acelerar', nome: { pt: 'Acelerar', en: 'Speed boost' }, texto: { pt: 'O grupo anda mais depressa durante algum tempo. Também funciona numa formação especial.', en: 'The group moves faster for a while. Also works during a special formation.' } }
  ],

  /* PROPOSTA POR CONFIRMAR: que formações especiais tem cada unidade.
     soldado: true = tem grupo, formas normais e habilidades. proposta: true = a formação ainda não está no jogo.
     desenhos: imagens que existem (vermelho, eg, gr, mk, ro, pt, es); sem isto, só a vermelha. */
  ramos: [
    { nome: { pt: 'Infantaria', en: 'Infantry' }, unidades: [
      { id: 'hoplita',    nome: { pt: 'Hoplita', en: 'Hoplite' },        soldado: true, especiais: ['falange', 'oco'] },
      { id: 'lanceiro',   nome: { pt: 'Lanceiro', en: 'Spearman' },     soldado: true, especiais: ['escudos'], proposta: true, desenhos: ['eg'] },
      { id: 'legionario', nome: { pt: 'Legionário', en: 'Legionary' },   soldado: true, especiais: ['tartaruga', 'escudos'] },
      { id: 'piqueiro',   nome: { pt: 'Piqueiro', en: 'Pikeman' },       soldado: true, especiais: ['falange', 'oco'], proposta: true, desenhos: ['pt', 'es', 'mk'] },
      { id: 'rodeleiro',  nome: { pt: 'Rodeleiro', en: 'Rodelero' },     soldado: true, especiais: ['escudos'], proposta: true, desenhos: ['pt', 'es'] } ] },
    { nome: { pt: 'Atiradores', en: 'Ranged' }, unidades: [
      { id: 'arqueiro',   nome: { pt: 'Arqueiro', en: 'Archer' },        soldado: true, especiais: ['aberta'], desenhos: ['vermelho', 'gr', 'ro', 'eg'] },
      { id: 'peltasta',   nome: { pt: 'Peltasta', en: 'Peltast' },       soldado: true, especiais: ['aberta'] },
      { id: 'besteiro',   nome: { pt: 'Besteiro', en: 'Crossbow\u00adman' }, soldado: true, especiais: ['aberta'], proposta: true, desenhos: ['pt', 'es'] },
      { id: 'espingardeiro', nome: { pt: 'Espin\u00adgardeiro', en: 'Hand\u00adgunner' }, soldado: true, especiais: ['aberta'], proposta: true, desenhos: ['pt', 'es'] } ] },
    { nome: { pt: 'Cavalaria', en: 'Cavalry' }, unidades: [
      { id: 'cavalaria_ligeira', nome: { pt: 'Cavalaria ligeira', en: 'Light cavalry' }, soldado: true, cavalo: true, especiais: ['aberta'], desenhos: ['vermelho', 'gr', 'ro', 'pt', 'es'] },
      { id: 'cavalaria_pesada',  nome: { pt: 'Cavalaria pesada', en: 'Heavy cavalry' },  soldado: true, cavalo: true, especiais: ['cunha'], desenhos: ['vermelho', 'ro', 'pt', 'es'] },
      { id: 'carro',      nome: { pt: 'Carro de guerra', en: 'War chariot' }, soldado: false, especiais: [], desenhos: ['eg'] } ] },
    { nome: { pt: 'Artilharia', en: 'Artillery' }, unidades: [
      { id: 'canhao',     nome: { pt: 'Canhão', en: 'Cannon' },          soldado: false, especiais: [], desenhos: ['pt', 'es'] } ] },
    { nome: { pt: 'Outros', en: 'Others' }, unidades: [
      { id: 'heroi',      nome: { pt: 'Herói', en: 'Hero' },             soldado: false, especiais: [], desenhos: ['vermelho', 'ro', 'eg', 'pt', 'es'] },
      { id: 'aldeao',     nome: { pt: 'Aldeão', en: 'Villager' },        soldado: false, especiais: [], desenhos: ['vermelho', 'ro', 'eg', 'pt', 'es'] } ] },
    /* navios: comandam-se um a um. O combate naval ainda é uma versão de teste. Que navios tem cada cultura, os preços e as eras são PROPOSTA.
       Desenhos: os de 1509 vêm do HoC2D, os outros de ferramentas/navios.py */
    { nome: { pt: 'Navios', en: 'Ships' }, navios: true, unidades: [
      { id: 'barca_nilo', nome: { pt: 'Barca do Nilo', en: 'Nile barque' }, navio: true, soldado: false, especiais: [], desenhos: ['eg'], texto: { pt: 'Leve e barata, feita de papiro.', en: 'Light and cheap, made of papyrus.' } },
      { id: 'gale_egipcia', nome: { pt: 'Galé egípcia', en: 'Egyptian galley' }, navio: true, soldado: false, especiais: [], desenhos: ['eg'], texto: { pt: 'Leva arqueiros nas plataformas da proa e da popa.', en: 'Carries archers on the platforms at the bow and stern.' } },
      { id: 'pentecontera', nome: { pt: 'Pente\u00adcontera', en: 'Pente\u00adconter' }, navio: true, soldado: false, especiais: [], desenhos: ['gr'], texto: { pt: 'Leve e rápida, com cinquenta remos e esporão.', en: 'Light and fast, with fifty oars and a ram.' } },
      { id: 'trirreme', nome: { pt: 'Trirreme', en: 'Trireme' }, navio: true, soldado: false, especiais: [], desenhos: ['gr', 'mk', 'ro', 'eg'], texto: { pt: 'Rápida, com três filas de remos. Abalroa com o esporão.', en: 'Fast, with three rows of oars. Attacks with its ram.' } },
      { id: 'quinquerreme', nome: { pt: 'Quin\u00adquerreme', en: 'Quin\u00adquereme' }, navio: true, soldado: false, especiais: [], desenhos: ['ro', 'mk', 'eg'], texto: { pt: 'Grande e pesada, com torre ou ponte de abordagem.', en: 'Large and heavy, with a tower or a boarding bridge.' } },
      { id: 'liburna', nome: { pt: 'Liburna', en: 'Liburnian' }, navio: true, soldado: false, especiais: [], desenhos: ['ro'], texto: { pt: 'Pequena e ágil, com duas filas de remos.', en: 'Small and agile, with two rows of oars.' } },
      { id: 'coca', nome: { pt: 'Coca', en: 'Cog' }, navio: true, soldado: false, especiais: [], desenhos: ['pt', 'es'], texto: { pt: 'Alta e resistente, com uma só vela.', en: 'Tall and sturdy, with a single sail.' } },
      { id: 'caravela', nome: { pt: 'Caravela', en: 'Caravel' }, navio: true, soldado: false, especiais: [], desenhos: ['pt', 'es'], texto: { pt: 'Rápida.', en: 'Fast.' } },
      { id: 'fusta', nome: { pt: 'Fusta', en: 'Fusta' }, navio: true, soldado: false, especiais: [], desenhos: ['pt'], texto: { pt: 'Anda a remos e abalroa os outros navios.', en: 'Rowed. Rams other ships.' } },
      { id: 'nau', nome: { pt: 'Nau', en: 'Carrack' }, navio: true, soldado: false, especiais: [], desenhos: ['pt', 'es'], texto: { pt: 'Forte e lenta.', en: 'Strong and slow.' } },
      { id: 'galeao', nome: { pt: 'Galeão', en: 'Galleon' }, navio: true, soldado: false, especiais: [], desenhos: ['es'], texto: { pt: 'Forte e lento.', en: 'Strong and slow.' } } ] }
  ],

  /* temas de cada jogo; o primeiro é o normal */
  temas: {
    hoc: [
      { id: 'desenhado', nome: { pt: 'Desenhado', en: 'Drawn' }, img: 'img/hoplita_lado_vermelho.png' },
      { id: 'mapa', nome: { pt: 'Mapa antigo', en: 'Old map' }, img: 'img/tema/mapa/hoplita_lado_vermelho.webp' },
      { id: 'blocos', nome: { pt: 'Blocos', en: 'Blocks' }, img: 'img/tema/blocos/hoplita_lado.webp' },
      { id: 'geo', nome: { pt: 'Geométrico', en: 'Geometric' }, img: 'img/tema/geo/hoplita_cima.webp' },
      { id: 'guerra', nome: { pt: 'Mapa militar', en: 'Military map' }, img: 'img/tema/guerra/hoplita_cima.webp' }
    ],
    hoc2: []   /* o HoC II só tem as imagens dele: IMG_HOC2 em temas.js */
  },

  /* textos fixos da página */
  ui: {
    titulo:    { pt: 'Árvore de tecnologias', en: 'Technology tree' },
    tema:      { pt: 'Tema', en: 'Theme' },
    semTema:   { pt: 'Ainda não tem desenho neste tema. Vês o desenho normal.', en: 'No picture in this theme yet. You see the normal drawing.' },
    perto:     { pt: 'Perto', en: 'Close' },
    grupo:     { pt: 'Grupo', en: 'Group' },
    longe:     { pt: 'Longe', en: 'Far' },
    zoom:      { pt: 'Distância da câmara', en: 'Camera distance' },
    formacao:  { pt: 'Formação', en: 'Formation' },
    jogo:      { pt: 'Jogo', en: 'Game' },
    notaPerto: { pt: 'Imagem 3D feita com o soldado do jogo.', en: '3D picture made with the soldier from the game.' },
    notaNavio: { pt: 'Imagem 3D feita com o modelo do jogo.', en: '3D picture made with the model from the game.' },
    notaGrupo: { pt: 'Escolhe uma formação e os homens mudam de lugar.', en: 'Choose a formation and the men change places.' },
    notaLonge: { pt: 'Ao afastar a câmara, cada soldado passa a uma forma que aponta para a frente.', en: 'When the camera moves away, each soldier becomes a shape that points forward.' },
    provisoria: { pt: 'Imagens provisórias, de outras culturas.', en: 'Placeholder images, from other cultures.' },
    outroModelo:{ pt: 'O modelo desta cultura está em desenvolvimento. Vês o de outra cultura.', en: 'This culture’s model is in development. You see one from another culture.' },
    semImg3D:  { pt: 'Ainda sem imagem do jogo.', en: 'No picture from the game yet.' },
    semTemaEd: { pt: 'Os edifícios ainda não têm desenho neste tema.', en: 'Buildings have no picture in this theme yet.' },
    rascunho:  { pt: 'Em desenvolvimento', en: 'In development' },
    aviso:     { pt: 'As culturas, as datas, as unidades, os edifícios e a economia são propostas. Podem mudar e ainda não estão todos no jogo.', en: 'Cultures, dates, units, buildings and the economy are proposals. They may change and are not all in the game yet.' },
    avisoEd:   { pt: 'Os edifícios, os preços e as funções são uma proposta. O jogo ainda não tem economia.', en: 'Buildings, prices and purposes are a proposal. The game has no economy yet.' },
    unidades:  { pt: 'Unidades', en: 'Units' },
    edificios: { pt: 'Edifícios', en: 'Buildings' },
    vista:     { pt: 'Vista', en: 'View' },
    cima:      { pt: 'De cima', en: 'From above' },
    lado:      { pt: 'Isométrica', en: 'Isometric' },
    economia:  { pt: 'Economia', en: 'Economy' },
    proposta:  { pt: 'Proposta', en: 'Proposal' },
    recursos:  { pt: 'Recursos', en: 'Resources' },
    apanham:   { pt: 'Os aldeões apanham-nos em grupos de 5 e levam a madeira e o ouro para o armazém ou para o centro da cidade.', en: 'Villagers gather them in groups of 5 and carry wood and gold to the storehouse or the town center.' },
    eras:      { pt: 'Eras de uma partida', en: 'Ages of a match' },
    erasTxt:   { pt: 'Todas as culturas passam pelas três.', en: 'Every culture plays all three.' },
    era:       { pt: 'Era', en: 'Age' },
    inicio:    { pt: 'no início', en: 'at the start' },
    gratisUm:  { pt: 'grátis, um por jogador', en: 'free, one per player' },
    jaTens:    { pt: 'já o tens', en: 'you start with it' },
    grupoDe:   { pt: 'grupo de', en: 'group of' },
    umNavio:   { pt: 'um navio', en: 'one ship' },
    umaPeca:   { pt: 'uma peça', en: 'one piece' },
    fazAqui:   { pt: 'Unidades', en: 'Units' },
    melhorias: { pt: 'Melhorias do ferreiro', en: 'Blacksmith upgrades' },
    niveis:    { pt: 'Dois níveis cada: um na era II, outro na era III. Preço por nível.', en: 'Two levels each: one in age II, one in age III. Price per level.' },
    edOutras:  { pt: 'O mesmo edifício noutras culturas', en: 'The same building in other cultures' },
    cultura:   { pt: 'Cultura', en: 'Culture' },
    epocas:    { pt: 'Eras da História', en: 'Eras of history' },
    modoEras:  { pt: 'Eras', en: 'Eras' },
    modoIdades:{ pt: 'Idades', en: 'Ages' },
    modoArtes: { pt: 'Artes e ideias', en: 'Art & ideas' },
    ler:       { pt: 'Ler a linha do tempo por', en: 'Read the timeline by' },
    ate:       { pt: 'até', en: 'to' },
    desde:     { pt: 'a partir de', en: 'from' },
    escIdade:  { pt: 'Escolhe uma idade para veres as culturas desse tempo. Datas aproximadas.', en: 'Choose an age to see the cultures of that time. Approximate dates.' },
    escArte:   { pt: 'Escolhe um movimento para veres as culturas ligadas a ele. Datas aproximadas.', en: 'Choose a movement to see the cultures linked to it. Approximate dates.' },
    dlc:       { pt: 'DLC', en: 'DLC' },
    base_hoc:  { pt: 'Grátis', en: 'Free' },
    base_hoc2: { pt: 'Incluída', en: 'Included' },
    baseTxt_hoc:  { pt: 'Grátis', en: 'Free' },
    baseTxt_hoc2: { pt: 'Incluída no jogo', en: 'Included in the game' },
    linha:     { pt: 'Linha do tempo', en: 'Timeline' },
    arrasta:   { pt: 'Arrasta para escolher uma data, ou escolhe uma cultura ou uma era.', en: 'Drag to pick a date, or choose a culture or an era.' },
    ninguem:   { pt: 'ainda sem culturas nesta altura', en: 'no cultures at this time yet' },
    naoTemAno: { pt: 'Nenhuma cultura desta altura tem esta unidade.', en: 'No culture of this time has this unit.' },
    todas:     { pt: 'Todas', en: 'All' },
    naoTem:    { pt: 'Esta cultura não tem esta unidade.', en: 'This culture does not have this unit.' },
    naoTemEsp: { pt: 'As culturas que estás a ver não usam esta formação.', en: 'The cultures in view do not use this formation.' },
    formas:    { pt: 'Formas de grupo', en: 'Group shapes' },
    especiais: { pt: 'Formações especiais', en: 'Special formations' },
    habilidades:{ pt: 'Habilidade', en: 'Skill' },
    semRecarga:{ pt: 'Forma normal, para todos os grupos de soldados. Sem recarga.', en: 'Normal shape, for all soldier groups. No recharge.' },
    navioUm:   { pt: 'Cada navio comanda-se sozinho, sem grupo. Pode disparar enquanto navega.', en: 'Each ship is commanded on its own, not in a group. It can fire while sailing.' },
    navioUm2:  { pt: 'Comandas um navio, os do mesmo tipo ou a frota inteira. Pode disparar enquanto navega.', en: 'Command one ship, all of the same type or the whole fleet. It can fire while sailing.' },   /* HoC II: folha NavalRules */
    navioEst:  { pt: 'Em desenvolvimento', en: 'In development' },
    semNavio:  { pt: 'Os navios desta cultura ficam para mais tarde.', en: 'Ships for this culture will come later.' },
    semGrupo:  { pt: 'Sem formações especiais.', en: 'No special formations.' },
    dura:      { pt: 'dura', en: 'lasts' },
    recarga:   { pt: 'recarga', en: 'recharge' }
  }
};
