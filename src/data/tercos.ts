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

function gerarMistérioCompleto(): PassoTerco[] {
  const passos: PassoTerco[] = [];
  let id = 0;

  // Mistérios Gozosos (Segunda-feira)
  const mistériosGozosos = [
    { secao: '1º Mistério Gozoso', subtitulo: 'Anunciação' },
    { secao: '2º Mistério Gozoso', subtitulo: 'Visitação' },
    { secao: '3º Mistério Gozoso', subtitulo: 'Nascimento' },
    { secao: '4º Mistério Gozoso', subtitulo: 'Apresentação' },
    { secao: '5º Mistério Gozoso', subtitulo: 'Encontro no Templo' }
  ];

  for (let i = 0; i < mistériosGozosos.length; i++) {
    const mistério = mistériosGozosos[i];

    // Sinal da Cruz (only once at the beginning)
    if (i === 0) {
      passos.push({
        id: id++,
        secao: 'Sinal da Cruz',
        nomeConta: 'Sinal da Cruz',
        textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.'
      });
    }

    // Offerimento (only once at the beginning)
    if (i === 0) {
      passos.push({
        id: id++,
        secao: 'Ofereimento',
        nomeConta: 'Oferecimento',
        textoOracao: 'Divino Jesus, nós Vos oferecemos este terço que vamos rezar, meditando nos mistérios da Vossa Redenção. Concedei-nos, por intercessão da Virgem Maria, Mãe de Deus e nossa Mãe, as virtudes que nos são necessárias para bem rezá-lo e a graça de ganharmos as indulgências desta santa devoção.'
      });
    }

    // Creio (only once at the beginning)
    if (i === 0) {
      passos.push({
        id: id++,
        secao: 'Creio',
        nomeConta: 'Creio',
        textoOracao: 'Creio em Deus Pai Todo-Poderoso, Criador do céu e da terra. E em Jesus Cristo, seu único Filho, Nosso Senhor, que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado. Desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus; está sentado à direita de Deus Pai Todo-Poderoso, de onde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo; na Santa Igreja Católica; na comunhão dos santos; na remissão dei pecados; na ressurreição da carne; na vida eterna. Amém.'
      });
    }

    // Pai Nosso (only once at the beginning)
    if (i === 0) {
      passos.push({
        id: id++,
        secao: 'Pai Nosso',
        nomeConta: 'Pai Nosso',
        textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.'
      });
    }

    // 3 Ave-Marias iniciais (only once at the beginning)
    if (i === 0) {
      for (let j = 1; j <= 3; j++) {
        passos.push({
          id: id++,
          secao: 'Ave-Maria Inicial',
          nomeConta: `Ave-Maria (${j} de 3)`,
          textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.'
        });
      }
    }

    // Glória ao Pai (only once at the beginning)
    if (i === 0) {
      passos.push({
        id: id++,
        secao: 'Glória ao Pai',
        nomeConta: 'Glória ao Pai',
        textoOracao: 'Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.'
      });
    }

    // 10 Ave-Marias para cada mistério
    for (let j = 1; j <= 10; j++) {
      passos.push({
        id: id++,
        secao: `${mistério.secao}`,
        subtitulo: mistério.subtitulo,
        nomeConta: `Ave-Maria (${j} de 10)`,
        textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.'
      });
    }

    // Glória ao Pai para o mistério
    passos.push({
      id: id++,
      secao: `${mistério.secao}`,
      nomeConta: 'Glória ao Pai',
      textoOracao: 'Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.'
    });

    // Ó Meu Jesus
    passos.push({
      id: id++,
      secao: `${mistério.secao}`,
      nomeConta: 'Ó Meu Jesus',
      textoOracao: 'Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno, levai as almas todas para o céu e socorrei principalmente as que mais precisarem.'
    });

    // Pai Nosso final do mistério
    passos.push({
      id: id++,
      secao: `${mistério.secao}`,
      nomeConta: 'Pai Nosso',
      textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mais livrai-nos do Mal. Amém.'
    });

    // Ave-Maria final
    passos.push({
      id: id++,
      secao: `${mistério.secao}`,
      nomeConta: 'Ave-Maria Final',
      textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.'
    });

    // Salve Rainha
    passos.push({
      id: id++,
      secao: 'Salve Rainha',
      nomeConta: 'Salve Rainha',
      textoOracao: 'Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva; a vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei; e depois deste desterro mostrai-nos Jesus, bendito fruto do vosso ventre, ó clemente, ó piedosa, ó doce sempre Virgem Maria. Rogai por nós, Santa Mãe de Deus, para que sejamos dignos das promessas de Cristo. Amém.'
    });
  }

  // Mistérios dos Dolorosos (Terça-feira)
  const mistériosDolorosos = [
    { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' },
    // 1º Mistério Doloroso – Agonia no Horto
    { id: 1, secao: '1º Mistério Doloroso', subtitulo: 'Agonia no Horto', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
    // 10 Ave-Marias (1º Mistério Doloroso)
    // ... (repetir 10 vezes a mesma Ave-Maria)
    // 2º Mistério Doloroso – Flagelação
    { id: 11, secao: '2º Mistério Doloroso', subtitulo: 'Flagelação', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
    // 10 Ave-Marias (2º Mistério Doloroso)
    // ... (repetir 10 vezes a mesma Ave-Maria)
    // 3º Mistério Doloroso – Coroa de Espinhos
    { id: 21, secao: '3º Mistério Doloroso', subtitulo: 'Coroa de Espinhos', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
    // 10 Ave-Marias (3º Mistério Doloroso)
    // ... (repetir 10 vezes a mesma Ave-Maria)
    // 4º Mistério Doloroso – Carregando a Cruz
    { id: 31, secao: '4º Mistério Doloroso', subtitulo: 'Carregando a Cruz', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair en tentação, mas livrai-nos do Mal. Amém.' },
    // 10 Ave-Marias (4º Mistério Doloroso)
    // ... (repetir 10 vezes a mesma Ave-Maria)
    // 5º Mistério Doloroso – Crucificação
    { id: 41, secao: '5º Mistério Doloroso', subtitulo: 'Crucificação', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
    // 10 Ave-Marias (5º Mistério Doloroso)
    // ... (repetir 10 vezes a mesma Ave-Maria)
  ];

  // Mistérios Gloriosos (Quarta-feira)
  const mistériosGloriosos = [
    { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' },
    // 1º Mistério Glorioso – Ressurreição
    { id: 1, secao: '1º Mistério Glorioso', subtitulo: 'Ressurreição', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
    // 10 Ave-Marias (1º Mistério Glorioso)
    // ... (repetir 10 vezes a mesma Ave-Maria)
    // 2º Mistério Glorioso – Ascensão
    { id: 11, secao: '2º Mistério Glorioso', subtitulo: 'Ascensão', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
    // 10 Ave-Marias (2º Mistério Glorioso)
    // ... (repetir 10 vezes a mesma Ave-Maria)
    // 3º Mistério Glorioso – Descida do Espírito Santo
    { id: 21, secao: '3º Mistério Glorioso', subtitulo: 'Descida do Espírito Santo', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
    // 10 Ave-Marias (3º Mistério Glorioso)
    // ... (repetir 10 vezes a mesma Ave-Maria)
    // 4º Mistério Glorioso – Assunção da Virgem Maria
    { id: 31, secao: '4º Mistério Glorioso', subtitulo: 'Assunção da Virgem Maria', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
    // 10 Ave-Marias (4º Mistério Glorioso)
    // ... (repetir 10 vezes a mesma Ave-Maria)
    // 5º Mistério Glorioso – Coroação da Virgem Maria
    { id: 41, secao: '5º Mistério Glorioso', subtitulo: 'Coroação da Virgem Maria', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
    // 10 Ave-Marias (5º Mistério Glorioso)
    // ... (repetir 10 vezes a mesma Ave-Maria)
  ];

  // Mistérios Luminosos (Quinta-feira)
  const mistériosLuminosos = [
    { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' },
    // 1º Mistério Luminoso – Baptismo no Jordão
    { id: 1, secao: '1º Mistério Luminoso', subtitulo: 'Baptismo no Jordão', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
    // 10 Ave-Marias (1º Mistério Luminoso)
    // ... (repetir 10 vezes a mesma Ave-Maria)
    // 2º Mistério Luminoso – Casamento de Caná
    { id: 11, secao: '2º Mistério Luminoso', subtitulo: 'Casamento de Caná', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
    // 10 Ave-Marias (2º Mistério Luminoso)
    // ... (repetir 10 vezes a mesma Ave-Maria)
    // 3º Mistério Luminoso – Pregação do Reino
    { id: 21, secao: '3º Mistério Luminoso', subtitulo: 'Pregação do Reino', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
    // 10 Ave-Marias (3º Mistério Luminoso)
    // ... (repetir 10 vezes a mesma Ave-Maria)
    // 4º Mistério Luminoso – Transfiguração
    { id: 31, secao: '4º Mistério Luminoso', subtitulo: 'Transfiguração', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
    // 10 Ave-Marias (4º Mistério Luminoso)
    // ... (repetir 10 vezes a mesma Ave-Maria)
    // 5º Mistério Luminoso – Instituição da Eucaristia
    { id: 41, secao: '5º Mistério Luminoso', subtitulo: 'Instituição da Eucaristia', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
    // 10 Ave-Marias (5º Mistério Luminoso)
    // ... (repetir 10 vezes a mesma Ave-Maria)
  ];

  // ... (continua com o restante do rosário completo, incluindo as demais orações como Salve Rainha, etc.) ...

  return passos;
}

export type { TipoTercoId, PassoTerco };

// Popula o dicionário todosTerços com os passos do Terço Mariano
// (já gerados pela função gerarMistérioCompleto() definida anteriormente).
const passosDoTercoMariano = gerarMistérioCompleto();

export const todosTerços: Record<TipoTercoId, { nome: string; passos: PassoTerco[] }> = {
  mariano: {
    nome: 'Santo Terço / Rosário',
    passos: passosDoTercoMariano
  },
  misericordia: {
    nome: 'Divina Misericórdia',
    passos: [
      // Passos da Divina Misericórdia -oração tradicional
      { id: 1, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' },
      { id: 2, secao: 'Pai Nosso', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
      { id: 3, secao: 'Ave Maria', nomeConta: 'Ave Maria', textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.' },
      { id: 4, secao: 'Glória ao Pai', nomeConta: 'Glória ao Pai', textoOracao: 'Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.' }
    ]
  },
  batalha: {
    nome: 'Combate (São Miguel)',
    passos: [
      // Passos do Combate (São Miguel Arcanjo)
      { id: 1, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' },
      { id: 2, secao: 'Oração a São Miguel Arcanjo', nomeConta: 'São Miguel Arcanjo', textoOracao: 'São Miguel Arcanjo, defendei-nos na batalha; sede nosso refúgio contra as maldades e ciladas do Demônio. Ordene-lhe Deus, instantaneamente, suplicamos; e tu, Príncipe da Milícia Celeste, com o poder divino, precipitai ao inferno a Satanás e aos outros espíritos malignos que andam pelo mundo para perder as almas. Amém.' },
      { id: 3, secao: 'Credo', nomeConta: 'Creio', textoOracao: 'Creio em Deus Pai Todo-Poderoso, Criador do céu e da terra. E em Jesus Cristo, seu único Filho, Nosso Senhor, que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado. Desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus; está sentado à direita de Deus Pai Todo-Poderoso, de onde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo; na Santa Igreja Católica; na comunhão dos santos; na remissão dei pecados; na ressurreição da carne; na vida eterna. Amém.' },
      { id: 4, secao: 'Pai Nosso', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
      { id: 5, secao: 'Ave Maria', nomeConta: 'Ave Maria', textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.' },
      { id: 6, secao: 'Glória ao Pai', nomeConta: 'Glória ao Pai', textoOracao: 'Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.' }
    ]
  },
  providencia: {
    nome: 'Providência',
    passos: [
      // Passos da Providência
      { id: 1, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' },
      { id: 2, secao: 'Acto de Contrição', nomeConta: 'Acto de Contrição', textoOracao: 'Meu Deus, eu estou sinceramente arrependido de ter offendido The, e abomino todos os meus pecados, porque mereço os teus castigos, mas acima de tudo porque te offendi, que artíssimo bem summo. Propôso em firmeza de jamais mais offendê-Lo, e pela tua graça me propõem em emenda perfeita, não só evitar o pecado, como também evitar as ocasiões proximas dele. Amém.' },
      { id: 4, secao: 'Pai Nosso', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mas livrai-nos do Mal. Amém.' },
      { id: 5, secao: 'Ave Maria', nomeConta: 'Ave Maria', textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.' },
      { id: 6, secao: 'Glória ao Pai', nomeConta: 'Glória ao Pai', textoOracao: 'Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.' }
    ]
  },
  'santas-chagas': {
    nome: 'Santas Chagas',
    passos: [
      // Passos das Santas Chagas
      { id: 1, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.' },
      { id: 2, secao: 'Cremos em Deus', nomeConta: 'Cremos em Deus', textoOracao: 'Cremos em Deus, Pai Todo-Poderoso, Criador do céu e da terra; e em Jesus Cristo, seu único Filho, nosso Senhor, que foi concebido pelo poder do Espírito Santo, nasceu da Virgem Maria, padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado, descendeu aos infernos, ressuscitou ao terceiro dia, está sentado à direita de Deus Pai Todo-Poderoso, de onde há de vir a julgar os vivos e os mortos.' },
      { id: 4, secao: 'Pai Nosso', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso que estais nos Céus, santificado seja o vosso Nome, venha a nós o vosso Reino, seja feita a vossa vontade assim na terra como no Céu. O pão nosso de cada dia nos dai hoje, perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido, e não nos deixeis cair em tentação, mais livrai-nos do Mal. Amém.' },
      { id: 5, secao: 'Ave Maria', nomeConta: 'Ave Maria', textoOracao: 'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois entre as mulheres e bendito é o fruto do teu ventre, Jesus.' },
      { id: 6, secao: 'Glória ao Pai', nomeConta: 'Glória ao Pai', textoOracao: 'Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.' }
    ]
  }
};