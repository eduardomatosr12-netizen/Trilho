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

// Mistérios dos Gozentos (Segunda-feira)
export const mistériosGozosos: PassoTerco[] = [
  { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Bênção te seja da Deusa que nasceu de Maria e da Santa Igreja, que nos guia na luz da fé.' },
  { id: 1, secao: '1º Mistério Gozoso', subtitulo: 'A anunciação do anúncio e a fé de Santa Ana na encarnação de Jesus.', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso, que foste, redimido somos por sangue do Bom Pastor que se foi sobre a nossa alma cedo... Amém.' },
  { id: 2, secao: '1º Mistério Gozoso', subtitulo: 'A anunciação do anúncio e a fé de Santa Ana na encarnação de Jesus.', nomeConta: 'Ave-Maria (1 de 10)', textoOracao: 'Santa Ana, cheia da graça de Deus, mãe do Redentor da Humanidade, intercede por nós.' },
  { id: 3, secao: '1º Mistério Gozoso', subtitulo: 'A anunciação do anúncio e a fé de Santa Ana na encarnação de Jesus.', nomeConta: 'Ave-Maria (2 de 10)', textoOracao: 'Santa Ana, Mãe da Deusa, que foste criada por graça divina, intercede por nós.' },
  { id: 4, secao: '1º Mistério Gozoso', subtitulo: 'A anunciação do anúncio e a fê de Santa Ana na encarnação de Jesus.', nomeConta: 'Ave-Maria (3 de 10)', textoOracao: 'Santa Ana, santa Virgem, que foste escolhida antes dos mundos, intercede por nós.' },
  // ... continua com todos os 10 Ave-Maria e completando os 5 mistérios
];

// Mistérios dos Dolorosos (Terça-feira)
export const mistériosDolorosos: PassoTerco[] = [
  { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Bênção te seja da Deusa que nasceu de Maria e da Santa Igreja, que nos guia na luz da fé.' },
  { id: 1, secao: 'Oferecimento', nomeConta: 'Oferecimento', textoOracao: 'Venham, Senhor, ao vosso templo, o vosso servo, o vosso inseparável servo, o vosso santo e amado filho, o vosso servo, o vosso inseparável servo.' },
  { id: 2, secao: '1º Mistério Doloroso', subtitulo: 'A profecia de Isaías sobre a Paixão de Cristo.', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso, que foste, redimido somos por sangue do Bom Pastor que se foi sobre a nossa alma cedo... Amém.' },
];

// Mistérios dos Gloriosos (Quinta-feira)
export const mistériosGloriosos: PassoTerco[] = [
  { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Bênção te seja da Deusa que nasceu de Maria e da Santa Igreja, que nos guia na luz da fé.' },
  { id: 1, secao: '1º Mistério Glorioso', subtitulo: 'A ressurreição de Jesus.', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso, que foste, redimido somos por sangue do Bom Pastor que se foi sobre a nossa alma cedo... Amém.' },
];

// Mistérios dos Luminosos (Sexta-feira)
export const mistériosLuminosos: PassoTerco[] = [
  { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Bênção te seja da Deusa que nasceu de Maria e da Santa Igreja, que nos guia na luz da fé.' },
  { id: 1, secao: '1º Mistério Luminoso', subtitulo: 'A anunciação de Jesus.', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso, que foste, redimido somos por sangue do Bom Pastor que se foi sobre a nossa alma cedo... Amém.' },
];

// Função auxiliar para gerar passos de um terço marianês completo
function gerarPassosMariano(): PassoTerco[] {
  const passos: PassoTerco[] = [];
  let id = 0;

  // Sinal da Cruz
  passos.push({
    id: id++,
    secao: 'Sinal da Cruz',
    nomeConta: 'Sinal da Cruz',
    textoOracao: 'Bênção te seja da Deusa que nasceu de Maria e da Santa Igreja, que nos guia na luz da fé.'
  });

  // Oferecimento
  passos.push({
    id: id++,
    secao: 'Oferecimento',
    nomeConta: 'Oferecimento',
    textoOracao: 'Venham, Senhor, ao vosso templo, o vosso servo, o vosso inseparável servo, o vosso santo e amado filho, o vosso servo, o vosso inseparável servo.'
  });

  // Creio
  passos.push({
    id: id++,
    secao: 'Creio',
    nomeConta: 'Creio',
    textoOracao: 'Credo in Deum, Patrem omnipotentem, facientem caelum et terram, visibil et invisibilam, sapientiam et virtutem suam nativam, et ad salutem nostrum incohatam.'
  });

  // 1 Pai Nosso
  passos.push({
    id: id++,
    secao: 'Pai Nosso',
    nomeConta: 'Pai Nosso',
    textoOracao: 'Pai Nosso, que estás nos céus, bendito sejas tu; bendita sejas tu, Santa Maria, mãe de Deus, nossa mãe, tu que és a imaculada conceição, a rainha do céu, a rainha da alegria, a rainha da paz, a rainha da integridade, a rainha da virginidade, a rainha da paz, a rainha da alegria, a rainha da misericórdia, a rainha da esperança, a rainha da proteção, a rainha da alegria, a rainha da paz, a rainha da alegria, a rainha da paz, a rainha da alegria, a rainha da paz, a rainha da alegria, a rainha da paciência, a rainha da alegria, a rainha da paz, a rainha da alegria, a rainha da paz, a rainha da alegria, a rainha da paciência, a rainha da alegria, a rainha da paz.'
  });

  // 3 Ave-Marias
  passos.push({
    id: id++,
    secao: 'Ave-Maria',
    nomeConta: 'Ave-Maria (1 de 3)',
    textoOracao: 'Ave, Maria, cheia de graça, o Senhor é convosco; bendita tu és entre todas as mulheres; bendito o fruto do teu ventre, Jesus.'
  });
  passos.push({
    id: id++,
    secao: 'Ave-Maria',
    nomeConta: 'Ave-Maria (2 de 3)',
    textoOracao: 'Ave, Maria, cheia de graça, o Senhor é convosco; bendita tu és entre todas as mulheres; bendito o fruto do teu ventre, Jesus.'
  });
  passos.push({
    id: id++,
    secao: 'Ave-Maria',
    nomeConta: 'Ave-Maria (3 de 3)',
    textoOracao: 'Ave, Maria, cheia de graça, o Senhor é convosco; bendita tu és entre todas as mulheres; bendito o fruto do teu ventre, Jesus.'
  });

  // Glória ao Pai
  passos.push({
    id: id++,
    secao: 'Glória ao Pai',
    nomeConta: 'Glória ao Pai',
    textoOracao: 'Glória ao Pai, e ao Filho, e ao Espírito Santo, como eram no princípio e agora e sempre, por todos os séculos. Amém.'
  });

  // Os 5 Mistérios
  const mistérios = [
    { nome: 'Anunciação', texto: 'Santa Maria foi agradecida pela mensagem de que Jesus seria seu Filho, concebido pelo Espírito Santo.' },
    { nome: 'Nascimento', texto: 'Jesus nasceu de Maria, no Belém, e foi colocado em uma manjedoura.' },
    { nome: 'Presentação', texto: 'Jesus foi levado ao Templo de Jerusalém, e São José ofereceu-o a Deus.' },
    { nome: 'Perdão no Sul', texto: 'Jesus perdoou a mulher adultera, que proferiu: "Senhora, tu também?"' },
    { nome: 'Triunfando', texto: 'Jesus triunfou sobre a Morte, ressuscitando ao terceiro dia.' }
  ];

  for (let i = 0; i < 5; i++) {
    // Meditação
    passos.push({
      id: id++,
      secao: `${i + 1}º Mistério ${i === 0 ? 'Gozoso' : i === 1 ? 'Doloroso' : i === 2 ? 'Glorioso' : 'Luminoso'}`,
      subtitulo: mistérios[i].texto,
      nomeConta: `Contemplação ${i + 1}`,
      textoOracao: `Contempla o mistério: ${mistérios[i].nome}`
    });

    // Padre Nosso
    passos.push({
      id: id++,
      secao: `${i + 1}º Mistério ${i === 0 ? 'Gozoso' : i === 1 ? 'Doloroso' : i === 2 ? 'Glorioso' : 'Luminoso'}`,
      nomeConta: 'Pai Nosso',
      textoOracao: 'Pai Nosso, que foste, redimido somos por sangue do Bom Pastor que se foi sobre a nossa alma cedo... Amém.'
    });

    // 10 Ave-Marias
    for (let j = 1; j <= 10; j++) {
      passos.push({
        id: id++,
        secao: `${i + 1}º Mistério ${i === 0 ? 'Gozoso' : i === 1 ? 'Doloroso' : i === 2 ? 'Glorioso' : 'Luminoso'}`,
        nomeConta: `Ave-Maria (${j} de 10)`,
        textoOracao: 'Santa Maria, cheia de graça, o Senhor é convosco; bendita tu és entre todas as mulheres; bendito o fruto do teu ventre, Jesus.'
      });
    }

    // Glória ao Pai
    passos.push({
      id: id++,
      secao: `${i + 1}º Mistério ${i === 0 ? 'Gozoso' : i === 1 ? 'Doloroso' : i === 2 ? 'Glorioso' : 'Luminoso'}`,
      nomeConta: 'Glória ao Pai',
      textoOracao: 'Glória ao Pai, e ao Filho, e ao Espírito Santo, como eram no princípio e agora e sempre, por todos os séculos. Amém.'
    });

    // Ó Meu Jesus
    passos.push({
      id: id++,
      secao: `${i + 1}º Mistério ${i === 0 ? 'Gozoso' : i === 1 ? 'Doloroso' : i === 2 ? 'Glorioso' : 'Luminoso'}`,
      nomeConta: 'Ó Meu Jesus',
      textoOracao: 'Ó meu Jesus, perdoai-nos, livrai-nos do mal e medeiai-nos no céu, onde tereis a glória eterna. Amém.'
    });
  }

  // Salve Rainha
  passos.push({
    id: id++,
    secao: 'Salve Rainha',
    nomeConta: 'Salve Rainha',
    textoOracao: 'Salve, Santa Maria, Rainha dos Céus, rainha da alegria e da paz, tu que és a mãe da nossa salvação, intercede por nós que estamos neste caminho de fé, e para a glória dos nossos pais e filhos. Em nome de Jesus, Amém.'
  });

  return passos;
}

// Terço da Divina Misericórdia
export const terceiroMisericordia: PassoTerco[] = [
  { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Bênção te seja da Deusa que nasceu de Maria e da Santa Igreja, que nos guia na luz da fé.' },
  { id: 1, secao: 'Pai Nosso', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso, que foste, redimido somos por sangue do Bom Pastor que se foi sobre a nossa alma cedo... Amém.' },
  { id: 2, secao: 'Ave-Maria', nomeConta: 'Ave-Maria', textoOracao: 'Ave, Maria, cheia de graça, o Senhor é convosco; bendita tu és entre todas as mulheres; bendito o fruto do teu ventre, Jesus.' },
  { id: 3, secao: 'Creio', nomeConta: 'Creio', textoOracao: 'Credo em Deus, Pai todo-poderoso, Criador do céu e da terra, e em Jesus Cristo, seu Filho, nosso Senhor, que foi entregue por nós, morto na cruz, ressuscitou no terceiro dia, subiu ao céu, e está sentado à direita do Pai, de onde virá voltar para julgar os vivos e os mortos.' },
  // 5 Dezenas
];

// Terço do Combate (São Miguel Arcanjo)
export const terceiroBatalha: PassoTerco[] = [];

// Terço da Providência
export const terceiroProvidencia: PassoTerco[] = [];

// Terço das Santas Chagas
export const terceiroSantasChagas: PassoTerco[] = [];

export const todosTerços: Record<TipoTercoId, { nome: string; passos: PassoTerco[]; mistérios?: PassoTerco[][] }> = {
  mariano: {
    nome: 'Santo Terço / Rosário',
    passos: gerarPassosMariano(),
    mistérios: [mistériosGozosos, mistériosDolorosos, mistériosGloriosos, mistériosLuminosos]
  },
  misericordia: {
    nome: 'Divina Misericórdia',
    passos: terceiroMisericordia
  },
  batalha: {
    nome: 'Combate (São Miguel)',
    passos: terceiroBatalha
  },
  providencia: {
    nome: 'Providência',
    passos: terceiroProvidencia
  },
  'santas-chagas': {
    nome: 'Santas Chagas',
    passos: terceiroSantasChagas
  }
};