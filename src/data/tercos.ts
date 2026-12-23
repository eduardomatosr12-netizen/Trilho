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

// Mapeamento do dia da semana para os mistérios do Terço
// 0=Domingo, 1=Segunda, 2=Terça, 3=Quarta, 4=Quinta, 5=Sexta, 6=Sábado
const mistériosPorDia = [
  'gloriosos', // Domingo
  'gozosos',   // Segunda-feira
  'dolorosos', // Terça-feira
  'luminosos', // Quarta-feira
  'gozosos',   // Quinta-feira
  'dolorosos', // Sexta-feira
  'gloriosos'  // Sábado
] as const;

// Dados dos mistériros do Santo Terço (títulos, meditações e referências bíblicas)
const dadosMisterios = {
  gozosos: [
    { id: 1, titulo: '1º Mistério Gozoso: A Anunciação do Anjo a Nossa Senhora', subtitulo: 'Filialidade divina', versiculo: 'Lucas 1, 26-38' },
    { id: 2, titulo: '2º Mistério Gozoso: A Visitação', subtitulo: 'Caridade fraterna', versiculo: 'Lucas 1, 39-45' },
    { id: 3, titulo: '3º Mistério Gozoso: O Nascimento do Menino Jesus', subtitulo: 'Pobreza santa', versiculo: 'Lucas 2, 1-7' },
    { id: 4, titulo: '4º Mistério Gozoso: A Apresentação do Menino Jesus no Templo', subtitulo: 'Obediência à Lei', versiculo: 'Lucas 2, 22-38' },
    { id: 5, titulo: '5º Mistério Gozoso: O Menino Jesus no Templo', subtitulo: 'Fé filial', versiculo: 'Lucas 2, 41-52' }
  ],
  dolorosos: [
    { id: 1, titulo: '1º Mistério Doloroso: A Agonia no Horto', subtitulo: 'Obediência à vontade', versiculo: 'Mateus 26, 36-46' },
    { id: 2, titulo: '2º Mistério Doloroso: A Flagelação', subtitulo: 'Purificação do pecado', versiculo: 'Mateus 27, 26-31' },
    { id: 3, titulo: '3º Mistério Doloroso: A Coroa de Espinhos', subtitulo: 'Rei da verdade', versiculo: 'Mateus 27, 31-35' },
    { id: 4, titulo: '4º Mistério Doloroso: o Carregamento da Cruz', subtitulo: 'Perdão e esperança', versiculo: 'Lucas 23, 26-32' },
    { id: 5, titulo: '5º Mistério Doloroso: A Crucificação', subtitulo: 'Vida eterna', versiculo: 'João 19, 17-30' }
  ],
  gloriosos: [
    { id: 1, titulo: '1º Mistério Glorioso: A Ressurreição', subtitulo: 'Vida nova', versiculo: 'João 20, 1-18' },
    { id: 2, titulo: '2º Mistério Glorioso: A Ascensão', subtitulo: 'Esperança celestial', versiculo: 'Atos 1, 6-11' },
    { id: 3, titulo: '3º Mistério Glorioso: A Descida do Espírito Santo', subtitulo: 'Fogo do amor', versiculo: 'Atos 2, 1-21' },
    { id: 4, titulo: '4º Mistério Glorioso: A Assunção da Virgem Maria', subtitulo: 'Maternidade gloriosa', versiculo: 'Apocalipse 11, 19 - 12, 10' },
    { id: 5, titulo: '5º Mistério Glorioso: A Coroação da Virgem Maria', subtitulo: 'Rainha do céu', versiculo: 'Apocalipse 12, 1-6' }
  ],
  luminosos: [
    { id: 1, titulo: '1º Mistério Luminoso: O Batismo no Rio Jordão', subtitulo: 'Início público', versiculo: 'Mateus 3, 13-17' },
    { id: 2, titulo: '2º Mistério Luminoso: As Bodas de Caná', subtitulo: 'Sinal de fé', versiculo: 'João 2, 1-12' },
    { id: 3, titulo: '3º Mistério Luminoso: O Anúncio do Reino', subtitulo: 'Conversão', versiculo: 'Marcos 1, 14-20' },
    { id: 4, titulo: '4º Mistério Luminoso: A Transfiguração', subtitulo: 'Glória divina', versiculo: 'Mateus 17, 1-8' },
    { id: 5, titulo: '5º Mistério Luminoso: A Instituição da Eucaristia', subtitulo: 'Memorial pascoal', versiculo: 'Lucas 22, 14-23' }
  ]
};

// Constrói a estrutura de passos para cada mistério do Terço
const constroiPassosMisterio = (misterio: keyof typeof dadosMisterios): PassoTerco[] => {
  const passos: PassoTerco[] = [
    // Sinal da Cruz (primeira peça)
    { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' }
  ];

  const mist = dadosMisterios[misterio];
  if (!mist) return passos;

  // 1º Mistério: Pai Nosso + 3 Ave-Marias + Glória
  passos.push(
    { id: 1, secao: `${mist.numero}º ${mist.titulo}`, subtitulo: mist.subtitulo, nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mais livrai-nos do Mal. Amém.' }
  );

  // 3 Ave-Marias
  for (let j = 1; j <= 3; j++) {
    passos.push({
      id: 1 + j,
      secao: `${mist.numero}º ${mist.titulo}`,
      nomeConta: `Ave-Maria (${j} de 3)`,
      textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.'
    });
  }

  // Glória ao Pai
  passos.push({
    id: 1 + 3 + 1,
    secao: `${mist.numero}º ${mist.titulo}`,
    nomeConta: 'Glória ao Pai',
    textoOracao: 'Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.'
  });

  // Ó Meu Jesus
  passos.push({
    id: 1 + 3 + 1 + 1,
    secao: `${mist.numero}º ${mist.titulo}`,
    nomeConta: 'Ó Meu Jesus',
    textoOracao: 'Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno, levai as almas todas para o céu e socorrei principalmente as que mais precisarem.'
  });

  // Pai Nosso final do mistério
  passos.push({
    id: 1 + 3 + 1 + 1 + 1,
    secao: `${mist.numero}º ${mist.titulo}`,
    nomeConta: 'Pai Nosso',
    textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mais livrai-nos do Mal. Amém.'
  });

  // Ave-Maria final
  passos.push({
    id: 1 + 3 + 1 + 1 + 1 + 1,
    secao: `${mist.numero}º ${mist.titulo}`,
    nomeConta: 'Ave-Maria Final',
    textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.'
  });

  // Salve Rainha
  passos.push({
    id: 1 + 3 + 1 + 1 + 1 + 1 + 1,
    secao: 'Salve Rainha',
    nomeConta: 'Salve Rainha',
    textoOracao: 'Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva; a vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei; e depois deste desterro mostrai-nos Jesus, bendito fruto do vosso ventre, ó clemente, ó piedosa, ó doce sempre Virgem Maria. Rogai por nós, Santa Mãe de Deus, para que sejamos dignos das promessas de Cristo. Amém.'
  });

  return passos;
}

// Gera os passos completos do Terço Mariano (misterio gozosos)
const passosDoTercoMariano = constroiPassosMisterio('gozosos');

// Estrutura completa do Terço com todos os tipos
export const todosTerços: Record<TipoTercoId, { nome: string; passos: PassoTerco[] }> = {
  mariano: {
    nome: 'Santo Terço / Rosário',
    passos: passosDoTercoMariano
  },
  misericordia: {
    nome: 'Divina Misericórdia',
    passos: [
      { id: 1, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' },
      { id: 2, secao: 'Pai Nosso', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
      { id: 3, secao: 'Ave Maria', nomeConta: 'Ave Maria', textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.' },
      { id: 3, secao: 'Glória ao Pai', nomeConta: 'Glória ao Pai', textoOracao: 'Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.' }
    ]
  },
  batalha: {
    nome: 'Combate (São Miguel)',
    passos: [
      { id: 1, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' },
      { id: 2, secao: 'Oração a São Miguel Arcanjo', nomeConta: 'São Miguel Arcanjo', textoOracao: 'São Miguel Arcanjo, defendei-nos na batalha; sede nosso refúgio contra as maldades e ciladas do Demônio. Ordene-lhe Deus, instantaneamente, suplicamos; e tu, Príncipe da Milícia Celeste, com o poder divino, precipitai ao inferno a Satanás e aos outros espíritos malignos que andam pelo mundo para perder as almas. Amém.' },
      { id: 3, secao: 'Credo', nomeConta: 'Creio', textoOracao: 'Creio em Deus Pai Todo-Poderoso, Criador do céu e da terra. E em Jesus Cristo, seu único Filho, Nosso Senhor, que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado. Desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus; está sentado à direita de Deus Pai Todo-Poderoso, de onde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo; na Santa Igreja Católica; na comunhão dos santos; na remissão dei pecados; na ressurreição da carne; na vida eterna. Amém.' },
      { id: 4, secao: 'Pai Nosso', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
      { id: 5, secao: 'Ave Maria', nomeConta: 'Ave Maria', textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.' },
      { id: 5, secao: 'Glória ao Pai', nomeConta: 'Glória ao Pai', textoOracao: 'Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.' }
    ]
  },
  providencia: {
    nome: 'Providência',
    passos: [
      { id: 1, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' },
      { id: 2, secao: 'Acto de Contrição', nomeConta: 'Acto de Contrição', textoOracao: 'Meu Deus, eu estou sinceramente arrependido de ter offendido The, e abomino todos os meus pecados, porque mereço os teus castigos, mas acima de tudo porque te offendi, que artíssimo bem summo. Propôso em firmeza de jamais mais offendê-Lo, e pela sua graça me propõem em emenda perfeita, não só evitar o pecado, como também evitar as ocasiões proximas dele. Amém.' },
      { id: 4, secao: 'Pai Nosso', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
      { id: 5, secao: 'Ave Maria', nomeConta: 'Ave Maria', textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.' },
      { id: 6, secao: 'Glória ao Pai', nomeConta: 'Glória ao Pai', textoOracao: 'Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.' }
    ]
  },
  'santas-chagas': {
    nome: 'Santas Chagas',
    passos: [
      { id: 1, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' },
      { id: 2, secao: 'Cremos em Deus', nomeConta: 'Cremos em Deus', textoOracao: 'Cremos em Deus, Pai Todo-Poderoso, Criador do céu e da terra; e em Jesus Cristo, seu único Filho, nosso Senhor, que foi concebido pelo poder do Espírito Santo, nasceu da Virgem Maria, padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado, descendeu aos infernos, ressuscitou ao terceiro dia, está sentado à direita de Deus Pai Todo-Poderoso, de onde há de vir a julgar os vivos e os mortos.' },
      { id: 4, secao: 'Pai Nosso', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mais livrai-nos do Mal. Amém.' },
      { id: 5, secao: 'Ave Maria', nomeConta: 'Ave Maria', textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.' },
      { id: 6, secao: 'Glória ao Pai', nomeConta: 'Glória ao Pai', textoOracao: 'Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.' }
    ]
  }
};