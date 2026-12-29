export type TipoTercoId =
  | 'mariano'
  | 'misericordia'
  | 'batalha'
  | 'providencia'
  | 'santas-chagas';

export interface PassoTerco {
  id: number;
  secao: string;
  subtitulo?: string;
  nomeConta: string;
  textoOracao: string;
}

export type MisterioTercoId = 'gozosos' | 'dolorosos' | 'gloriosos' | 'luminosos';

// Mapeamento tradicional do dia da semana para os mistérios do Terço Mariano
// 0=Domingo, 1=Segunda, 2=Terça, 3=Quarta, 4=Quinta, 5=Sexta, 6=Sábado
export const misteriosPorDia: readonly MisterioTercoId[] = [
  'gloriosos', // Domingo
  'gozosos',   // Segunda-feira
  'dolorosos', // Terça-feira
  'gloriosos', // Quarta-feira
  'luminosos', // Quinta-feira
  'dolorosos', // Sexta-feira
  'gozosos'    // Sábado
];

export function getMisterioDoDia(): MisterioTercoId {
  return misteriosPorDia[new Date().getDay()] ?? 'gozosos';
}

export const MISTERIOS_MARIANOS: Record<
  MisterioTercoId,
  { singular: string; titulos: string[] }
> = {
  gozosos: {
    singular: 'Gozoso',
    titulos: [
      'A Anunciação do Anjo a Nossa Senhora',
      'A Visitação de Nossa Senhora a Santa Isabel',
      'O Nascimento do Menino Jesus em Belém',
      'A Apresentação do Menino Jesus no Templo',
      'O Encontro do Menino Jesus no Templo'
    ]
  },
  dolorosos: {
    singular: 'Doloroso',
    titulos: [
      'A Oração de Jesus no Horto das Oliveiras',
      'A Flagelação de Jesus',
      'A Coroação de Espinhos',
      'Jesus Carrega a Cruz',
      'A Crucifixão e Morte de Jesus'
    ]
  },
  gloriosos: {
    singular: 'Glorioso',
    titulos: [
      'A Ressurreição de Jesus',
      'A Ascensão de Jesus aos Céus',
      'A Descida do Espírito Santo (Pentecostes)',
      'A Assunção de Nossa Senhora ao Céu',
      'A Coroação de Nossa Senhora Rainha do Céu e da Terra'
    ]
  },
  luminosos: {
    singular: 'Luminoso',
    titulos: [
      'O Batismo de Jesus no Rio Jordão',
      'As Bodas de Caná',
      'O Anúncio do Reino de Deus',
      'A Transfiguração de Jesus',
      'A Instituição da Eucaristia'
    ]
  }
};

// Helper to create array from a range
const arrayDe = (de: number, ate: number, fn: (i: number) => PassoTerco): PassoTerco[] => {
  const result: PassoTerco[] = [];
  for (let i = de; i <= ate; i++) {
    result.push(fn(i));
  }
  return result;
};

// Helper to add multiple items
const adicionar = (dest: PassoTerco[], src: PassoTerco[]): void => {
  for (let i = 0; i < src.length; i++) {
    dest.push(src[i]);
  }
};

// ===== TERÇO MARIANO (Santo Terço / Rosário) =====
const TEXTO_SINAL_CRUZ = 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.';
const TEXTO_PAI_NOSSO = 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.';
const TEXTO_AVE_MARIA = 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.';
const TEXTO_GLORIA = 'Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.';
const TEXTO_OH_MEU_JESUS = 'Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno, levai as almas todas para o céu e socorrei principalmente as que mais precisarem.';
const TEXTO_SALVE_RAINHA = 'Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva; a vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei; e depois deste desterro mostrai-nos Jesus, bendito fruto do vosso ventre, ó clemente, ó piedosa, ó doce sempre Virgem Maria. Rogai por nós, Santa Mãe de Deus, para que sejamos dignos das promessas de Cristo. Amém.';

export const constroiPassosMarianos = (misterio: MisterioTercoId = getMisterioDoDia()): PassoTerco[] => {
  const passos: PassoTerco[] = [
    { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: TEXTO_SINAL_CRUZ },
    { id: 1, secao: 'Orações Iniciais', nomeConta: 'Pai Nosso', textoOracao: TEXTO_PAI_NOSSO },
    ...arrayDe(1, 3, (j) => ({
      id: 1 + j,
      secao: 'Orações Iniciais',
      nomeConta: `Ave-Maria (${j} de 3)`,
      textoOracao: TEXTO_AVE_MARIA
    })),
    { id: 5, secao: 'Orações Iniciais', nomeConta: 'Glória ao Pai', textoOracao: TEXTO_GLORIA },
  ];

  const dados = MISTERIOS_MARIANOS[misterio] || MISTERIOS_MARIANOS.gozosos;

  for (let idx = 0; idx < 5; idx++) {
    const numero = idx + 1;
    const secao = `${numero}º Mistério ${dados.singular}`;
    const subtitulo = dados.titulos[idx];

    passos.push({
      id: passos.length,
      secao,
      subtitulo,
      nomeConta: 'Pai Nosso',
      textoOracao: TEXTO_PAI_NOSSO
    });

    adicionar(passos, arrayDe(1, 10, (j) => ({
      id: passos.length + j - 1,
      secao,
      subtitulo,
      nomeConta: `Ave-Maria (${j} de 10)`,
      textoOracao: TEXTO_AVE_MARIA
    })));

    passos.push(
      {
        id: passos.length,
        secao,
        subtitulo,
        nomeConta: 'Glória ao Pai',
        textoOracao: TEXTO_GLORIA
      },
      {
        id: passos.length + 1,
        secao,
        subtitulo,
        nomeConta: 'Ó Meu Jesus',
        textoOracao: TEXTO_OH_MEU_JESUS
      }
    );
  }

  passos.push({
    id: passos.length,
    secao: 'Orações Finais',
      nomeConta: 'Salve Rainha',
    textoOracao: TEXTO_SALVE_RAINHA
  });

  return passos.map((p, idx) => ({ ...p, id: idx }));
}

// ===== TERÇO DIVINA MISERICÓRDIA (62 contas) =====
const constroiPassosMisericordia = (): PassoTerco[] => {
  const passos: PassoTerco[] = [
    // Sinal da Cruz
    { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' },
    // Pai Nosso inicial
    { id: 1, secao: 'Orações Iniciais', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nous as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mais livrai-nos do Mal. Amém.' },
    // Ave-Maria
    { id: 2, secao: 'Orações Iniciais', nomeConta: 'Ave-Maria', textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.' },
    // Creio
    { id: 3, secao: 'Orações Iniciais', nomeConta: 'Creio', textoOracao: 'Creio em Deus Pai Todo-Poderoso, Criador do céu e da terra. E em Jesus Cristo, seu único Filho, Nosso Senhor, que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado. Desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus; está sentado à direita de Deus Pai Todo-Poderoso, de onde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo; na Santa Igreja Católica; na comunhão dos santos; na remissão dei pecados; na ressurreição da carne; na vida eterna. Amém.' },
  ];

  // 5 Dezenas (11 contas por dezena = 55 contas totais nas dezenas)
  const mistériosMisericordia = [
    'Eterno Pai, eu Vos ofereço o Corpo e o Sangue, a Alma e a Divindade de Vosso diletíssimo Filho, Nosso Senhor Jesus Cristo, em expiação dos nossos pecados e do mundo inteiro.',
    'Pela Sua dolorosa Paixão, tende misericórdia de nós e do mundo inteiro.'
  ];

  // Contador para IDs das dezenas
  let dezenaId = passos.length + 1;

  // Contas das dezenas usando arrayDe
  for (let d = 0; d < 5; d++) {
    const dezena = d + 1;
    // Conta Grande
    passos.push({
      id: dezenaId++,
      secao: `Decena ${dezena}`,
      nomeConta: 'Conta Grande',
      textoOracao: mistériosMisericordia[0]
    });
    // 10 Contas Pequenas usando arrayDe de 1 a 10
    const contasPequenas = arrayDe(1, 10, (j) => ({
      id: dezenaId++,
      secao: `Decena ${dezena}`,
      nomeConta: `Conta ${j} de 10`,
      textoOracao: mistériosMisericordia[1]
    }));
    // Adiciona as contas pequenas
    for (let k = 0; k < contasPequenas.length; k++) {
      passos.push(contasPequenas[k]);
    }
  }

  // Orações Finais (3 contas)
  passos.push({
    id: dezenaId++,
    secao: 'Orações Finais',
    nomeConta: 'Deus Santo',
    textoOracao: 'Deus Santo, Deus Forte, Deus Imortal, tende piedade de nós e do mundo inteiro.'
  });
  passos.push({
    id: dezenaId++,
    secao: 'Orações Finais',
    nomeConta: 'Deus Santo',
    textoOracao: 'Deus Santo, Deus Forte, Deus Imortal, tende piedade de nós e do mundo inteiro.'
  });
  passos.push({
    id: dezenaId++,
    secao: 'Orações Finais',
    nomeConta: 'Deus Santo',
    textoOracao: 'Deus Santo, Deus Forte, Deus Imortal, tende piedade de nós e do mundo inteiro.'
  });

  return passos;
}

// ===== COROA / TERÇO DE COMBATE DE SÃO MIGUEL ARCANJO (46 contas) =====
const constroiPassosBatalha = (): PassoTerco[] => {
  const passos: PassoTerco[] = [
    // Sinal da Cruz
    { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' },
    // Invocação inicial
    { id: 1, secao: 'Inicial', nomeConta: 'Inicial', textoOracao: 'Deus, vinde em nosso auxílio. Senhor, socorrei-nos e salvai-nos. Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.' },
  ];

  // 9 Saudações aos 9 Coros Angélicos (4 contas cada = 36 contas)
  const nomesCoros = [
    'Serafins',
    'Querubins',
    'Tronos',
    'Dominações',
    'Potestades',
    'Virtudes',
    'Principados',
    'Arcanjos',
    'Anjos'
  ];

  // Saudações dos coroas
  for (let i = 0; i < 9; i++) {
    const coro = nomesCoros[i];

    // 1 Pai-Nosso com título do Coro
    passos.push({
      id: passos.length + 1,
      secao: `${i + 1}ª Saudação — Ao Coro dos ${coro}: Pela intercessão de São Miguel e do Coro Celeste dos ${coro}, o Senhor nos torne dignos de ardermos de uma perfeita caridade. Amém.`,
      nomeConta: 'Pai Nosso',
      textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.'
    });

    // 3 Ave-Marias
    for (let j = 1; j <= 3; j++) {
      passos.push({
        id: passos.length + 1,
        secao: `${i + 1}ª Saudação — Ao Coro dos ${coro}`,
        nomeConta: `Ave-Maria (${j} de 3)`,
        textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.'
      });
    }
  }

  // 4 Pai-Nosos Finais
  const nomesPaiNossoFinal = ['São Miguel Arcanjo', 'São Gabriel Arcanjo', 'São Rafael Arcanjo', 'Santo Anjo da Guarda'];
  for (let i = 0; i < 4; i++) {
    passos.push({
      id: passos.length + 1,
      secao: `Pai-Nosso Final — Em honra a ${nomesPaiNossoFinal[i]}`,
      nomeConta: 'Pai Nosso',
      textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.'
    });
  }

  // Encerramento (2 contas)
  passos.push({
    id: passos.length + 1,
    secao: 'Antífona',
    nomeConta: 'Antífona',
    textoOracao: 'Gloriosíssimo São Miguel, chefe e príncipe dos exércitos celestes, fiel guardião das almas, vencedor dos espíritos rebeldes, amado da casa de Deus, nosso admirável guia depois de Cristo; vós cuja excelência e virtude são eminentíssimas, dignai-vos livrar-nos de todos os males, nós todos que recorremos a vós com confiança, e fazei, pela vossa incomparável proteção, que adiantemos cada dia mais na fidelidade em servir a Deus. Rogai por nós, ó bem-aventurado São Miguel, príncipe da Igreja de Cristo, para que sejamos dignos de suas promessas.'
  });
  passos.push({
    id: passos.length + 1,
    secao: 'Oração Final',
    nomeConta: 'Oração Final',
    textoOracao: 'Deus todo-poderoso e eterno, que por um prodígio de bondade e misericórdia para a salvação dos homens escolhestes por príncipe de vossa Igreja o gloriosíssimo Arcanjo São Miguel, tornai-nos dignos, nós vo-lo pedimos, de sermos preservados de todos os nossos inimigos, a fim de que na hora da nossa morte nenhum deles nos possa inquietar, mas que nos seja dado sermos introduzidos por ele na presença da vossa poderosa e augusta Majestade, pelos merecimentos de Jesus Cristo, Nosso Senhor. Amém.'
  });

  return passos;
}

// ===== TERÇO DIVINA PROVIDÊNCIA (61 contas) =====
const constroiPassosProvidencia = (): PassoTerco[] => {
  const passos: PassoTerco[] = [
    // Sinal da Cruz
    { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' },
    // Vinde Espírito Santo
    { id: 1, secao: 'Orações Iniciais', nomeConta: 'Vinde Espírito Santo', textoOracao: 'Vinde, Espírito Santo, enchei os corações dos fiéis e acendei neles o fogo do vosso amor. Enviai o vosso Espírito e serão criados, e renovarei a face da terra.' },
    // Creio
    { id: 2, secao: 'Orações Iniciais', nomeConta: 'Creio', textoOracao: 'Creio em Deus Pai Todo-Poderoso, Criador do céu e da terra. E em Jesus Cristo, seu único Filho, Nosso Senhor, que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado. Desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus; está sentado à direita de Deus Pai Todo-Poderoso, de onde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo; na Santa Igreja Católica; na comunhão dos santos; na remissão dei pecados; na ressurreição da carne; na vida eterna. Amém.' },
    // Pai-Nosso
    { id: 3, secao: 'Orações Iniciais', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
    // Ave-Maria
    { id: 4, secao: 'Orações Iniciais', nomeConta: 'Ave-Maria', textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.' },
    // Glória ao Pai
    { id: 5, secao: 'Orações Iniciais', nomeConta: 'Glória ao Pai', textoOracao: 'Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.' },
  ];

  // 5 Dezenas (11 contas por dezena = 55 contas)
  let dezenaId = passos.length + 1;

  // Dezenas usando arrayDe
  for (let d = 0; d < 5; d++) {
    const dezena = d + 1;
    // Conta Grande
    passos.push({
      id: dezenaId++,
      secao: `Decena ${dezena}`,
      nomeConta: 'Conta Grande',
      textoOracao: 'Mãe da Divina Providência, providenciai!'
    });
    // 10 Contas Pequenas usando arrayDe
    const pequenas = arrayDe(1, 10, (j) => ({
      id: dezenaId++,
      secao: `Decena ${dezena}`,
      nomeConta: `Conta ${j} de 10`,
      textoOracao: 'Deus provê, Deus proverá, a Sua misericórdia não faltará.'
    }));
    for (let k = 0; k < pequenas.length; k++) {
      passos.push(pequenas[k]);
    }
  }

  // Oração Final (1 conta): Salve Rainha + extra
  passos.push({
    id: dezenaId++,
    secao: 'Oração Final',
    nomeConta: 'Salve Rainha',
    textoOracao: 'Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva; a vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei; e depois deste desterro mostrai-nos Jesus, bendito fruto do vosso ventre, ó clemente, ó piedosa, ó doce sempre Virgem Maria. Rogai por nós, Santa Mãe de Deus, para que sejamos dignos das promessas de Cristo. Amém.'
  });

  // *"Ó Maria concebida sem pecado, rogai por nós que recorremos a vós."*
  passos.push({
    id: dezenaId++,
    secao: 'Oração Final',
    nomeConta: 'Ó Maria concebida sem pecado',
    textoOracao: 'Ó Maria concebida sem pecado, rogai por nós que recorremos a vós.'
  });

  return passos;
}

// ===== TERÇO SANTAS CHAGAS (60 contas) =====
const constroiPassosSantasChagas = (): PassoTerco[] => {
  const passos: PassoTerco[] = [
    // Sinal da Cruz
    { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' },
    // Pai Nosso inicial
    { id: 1, secao: 'Orações Iniciais', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nous as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
    // Ave-Maria
    { id: 2, secao: 'Orações Iniciais', nomeConta: 'Ave-Maria', textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.' },
    // Creio
    { id: 3, secao: 'Orações Iniciais', nomeConta: 'Creio', textoOracao: 'Creio em Deus Pai Todo-Poderoso, Criador do céu e da terra. E em Jesus Cristo, seu único Filho, Nosso Senhor, que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado. Desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus; está sentado à direita de Deus Pai Todo-Poderoso, de onde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo; na Santa Igreja Católica; na comunhão dos santos; na remissão dei pecados; na ressurreição da carne; na vida eterna. Amém.' },
  ];

  // 5 Dezenas (11 contas por dezena)
  let dezenaId = passos.length + 1;

  // Dezenas usando arrayDe
  for (let d = 0; d < 5; d++) {
    const dezena = d + 1;
    // Conta Grande
    passos.push({
      id: dezenaId++,
      secao: `Decena ${dezena}`,
      nomeConta: 'Conta Grande',
      textoOracao: 'Eterno Pai, eu Vos ofereço as Santas Chagas de Nosso Senhor Jesus Cristo, para curar as de nossas almas.'
    });
    // 10 Contas Pequenas usando arrayDe
    const pequenas = arrayDe(1, 10, (j) => ({
      id: dezenaId++,
      secao: `Decena ${dezena}`,
      nomeConta: `Conta ${j} de 10`,
      textoOracao: 'Meu Jesus, perdão e misericórdia, pelos méritos de Vossas Santas Chagas.'
    }));
    for (let k = 0; k < pequenas.length; k++) {
      passos.push(pequenas[k]);
    }
  }

  // Oração Final (1 conta, repetida 3x)
  for (let r = 0; r < 3; r++) {
    passos.push({
      id: dezenaId++,
      secao: 'Oração Final',
      nomeConta: 'Oração Final',
      textoOracao: 'Eterno Pai, eu Vos ofereço as Santas Chagas de Nosso Senhor Jesus Cristo, para curar as de nossas almas.'
    });
  }

  return passos;
}

// Estrutura completa do Terço com todos os tipos
export const todosTerços: Record<TipoTercoId, { nome: string; passos: PassoTerco[] }> = {
  mariano: {
    nome: 'Santo Terço / Rosário',
    passos: constroiPassosMarianos()
  },
  misericordia: {
    nome: 'Divina Misericórdia',
    passos: constroiPassosMisericordia()
  },
  batalha: {
    nome: 'Combate (São Miguel)',
    passos: constroiPassosBatalha()
  },
  providencia: {
    nome: 'Divina Providência',
    passos: constroiPassosProvidencia()
  },
  'santas-chagas': {
    nome: 'Santas Chagas',
    passos: constroiPassosSantasChagas()
  }
};