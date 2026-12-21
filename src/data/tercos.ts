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

// Mistérios dos Gozentos (Segunda-feira) - 17 passos
function gerarMistérioCompleto(): PassoTerco[] {
  const passos: PassoTerco[] = [];
  let id = 0;

  const mistériosGozosos = [
    { secao: '1º Mistério Gozoso', subtitulo: 'A anunciação do anúncio e a fé de Santa Ana na encarnação de Jesus.', nome: 'Anunciação' },
    { secao: '2º Mistério Gozoso', subtitulo: 'O milagro de Jesus que curou o neto de Jairus.', nome: 'Nascimento' },
    { secao: '3º Mistério Gozoso', subtitulo: 'A multiplicação dos pães e pescados por Jesus.', nome: 'Presentação' },
    { secao: '4º Mistério Gozoso', subtitulo: 'O perdão de Jesus à mulher adúltera.', nome: 'Perdão' },
    { secao: '5º Mistério Gozoso', subtitulo: 'A triunfação de Jesus ressuscitado.', nome: 'Triunfando' }
  ];

  for (let i = 0; i < 5; i++) {
    // Sinal da Cruz (apenas uma vez no início)
    if (i === 0) {
      passos.push({
        id: id++,
        secao: 'Sinal da Cruz',
        nomeConta: 'Sinal da Cruz',
        textoOracao: 'Bênção te seja da Deusa que nasceu de Maria e da Santa Igreja, que nos guia na luz da fé.'
      });
    }

    // Oferecimento (apenas no início)
    if (i === 0) {
      passos.push({
        id: id++,
        secao: 'Oferecimento',
        nomeConta: 'Oferecimento',
        textoOracao: 'Venham, Senhor, ao vosso templo, o vosso servo, o vosso inseparável servo, o vosso santo e amado filho, o vosso servo, o vosso inseparável servo.'
      });
    }

    // Creio (apenas no início)
    if (i === 0) {
      passos.push({
        id: id++,
        secao: 'Creio',
        nomeConta: 'Creio',
        textoOracao: 'Credo in Deum, Patrem omnipotentem, facientem caelum et terram, visibil et invisibilam, sapientiam et virtutem suam nativam, et ad salutem nostrum incohatam.'
      });
    }

    // Padre Nosso (apenas no início)
    if (i === 0) {
      passos.push({
        id: id++,
        secao: 'Pai Nosso',
        nomeConta: 'Pai Nosso',
        textoOracao: 'Pai Nosso, que foste, redimido somos por sangue do Bom Pastor que se foi sobre a nossa alma cedo... Amém.'
      });
    }

    // 3 Ave-Marias iniciais (apenas no início)
    if (i === 0) {
      for (let j = 1; j <= 3; j++) {
        passos.push({
          id: id++,
          secao: 'Ave-Maria Inicial',
          nomeConta: `Ave-Maria (${j} de 3)`,
          textoOracao: 'Ave, Maria, cheia de graça, o Senhor é convosco; bendita tu és entre todas as mulheres; bendito o fruto do teu ventre, Jesus.'
        });
      }
    }

    // Glória ao Pai (apenas no início)
    if (i === 0) {
      passos.push({
        id: id++,
        secao: 'Glória ao Pai',
        nomeConta: 'Glória ao Pai',
        textoOracao: 'Glória ao Pai, e ao Filho, e ao Espírito Santo, como eram no princípio e agora e sempre, por todos os séculos. Amém.'
      });
    }

    // 10 Ave-Marias para cada mistério
    for (let j = 1; j <= 10; j++) {
      passos.push({
        id: id++,
        secao: `${i + 1}º Mistério ${i === 0 ? 'Gozoso' : i === 1 ? 'Doloroso' : i === 2 ? 'Glorioso' : 'Luminoso'}`,
        subtitulo: mistériosGozosos[i].subtitulo,
        nomeConta: `Ave-Maria (${j} de 10)`,
        textoOracao: 'Santa Maria, cheia de graça, o Senhor é convosco; bendita tu és entre todas as mulheres; bendito o fruto do teu ventre, Jesus.'
      });
    }

    // Glória ao Pai para o mistério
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

    // Padre Nosso final do mistério
    passos.push({
      id: id++,
      secao: `${i + 1}º Mistério ${i === 0 ? 'Gozoso' : i === 1 ? 'Doloroso' : i === 2 ? 'Glorioso' : 'Luminoso'}`,
      nomeConta: 'Pai Nosso',
      textoOracao: 'Pai Nosso, que foste, redimido somos por sangue do Bom Pastor que se foi sobre a nossa alma cedo... Amém.'
    });

    // Ave-Maria final
    passos.push({
      id: id++,
      secao: `${i + 1}º Mistério ${i === 0 ? 'Gozoso' : i === 1 ? 'Doloroso' : i === 2 ? 'Glorioso' : 'Luminoso'}`,
      nomeConta: 'Ave-Maria Final',
      textoOracao: 'Santa Maria, salva-nos na noite de tempo, e ignora-nos quando não vimos o sol nascente.'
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

// Mistérios dos Dolorosos (Terça-feira)
const mistériosDolorosos: PassoTerco[] = [
  { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Bênção te seja da Deusa que nasceu de Maria e da Santa Igreja, que nos guia na luz da fé.' },
  { id: 1, secao: '1º Mistério Doloroso', subtitulo: 'A oferenda de Jesus no Templo de Jerusalém.', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso, que foste, redimido somos por sangue do Bom Pastor que se foi sobre a nossa alma cedo... Amém.' },
  { id: 2, secao: '1º Mistério Doloroso', nomeConta: 'Ave-Maria (1 de 10)', textoOracao: 'Santa Maria, cheia de graça, o Senhor é convosco; bendita tu és entre todas as mulheres; bendito o fruto do teu ventre, Jesus.' },
  { id: 3, secao: '1º Mistério Doloroso', nomeConta: 'Ave-Maria (2 de 10)', textoOracao: 'Santa Maria, cheia de graça, o Senhor é convosco; bendita tu és entre todas as mulheres; bendito o fruto do teu ventre, Jesus.' },
  // ... continua com todos os 10 Ave-Maria
];

// Mistérios dos Gloriosos (Quinta-feira)
const mistériosGloriosos: PassoTerco[] = [
  { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Bênção te seja da Deusa que nasceu de Maria e da Santa Igreja, que nos guia na luz da fé.' },
  { id: 1, secao: '1º Mistério Glorioso', subtitulo: 'A ressurreição de Jesus.', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso, que foste, redimido somos por sangue do Bom Pastor que se foi sobre a nossa alma cedo... Amém.' },
];

// Mistérios dos Luminosos (Sexta-feira)
const mistériosLuminosos: PassoTerco[] = [
  { id: 0, secao: 'Sinal da Cruz', nomeConta: 'Sinal da Cruz', textoOracao: 'Bênção te seja da Deusa que nasceu de Maria e da Santa Igreja, que nos guia na luz da fé.' },
  { id: 1, secao: '1º Mistério Luminoso', subtitulo: 'A anunciação de Jesus.', nomeConta: 'Pai Nosso', textoOracao: 'Pai Nosso, que foste, redimido somos por sangue do Bom Pastor que se foi sobre a nossa alma cedo... Amém.' },
];

// Terço Santo / Rosário completo
const terçoMarianoCompleto: PassoTerco[] = [];

let tId = 0;

// Sinal da Cruz
terçoMarianoCompleto.push({
  id: tId++,
  secao: 'Sinal da Cruz',
  nomeConta: 'Sinal da Cruz',
  textoOracao: 'Bênção te seja da Deusa que nasceu de Maria e da Santa Igreja, que nos guia na luz da fé.'
});

// Oferecimento
terçoMarianoCompleto.push({
  id: tId++,
  secao: 'Oferecimento',
  nomeConta: 'Oferecimento',
  textoOracao: 'Venham, Senhor, ao vosso templo, o vosso servo, o vosso inseparável servo, o vosso santo e amado filho, o vosso servo, o vosso inseparável servo.'
});

// Creio
terçoMarianoCompleto.push({
  id: tId++,
  secao: 'Creio',
  nomeConta: 'Creio',
  textoOracao: 'Credo in Deum, Patrem omnipotentem, facientem caelum et terram, visibil et invisibilam, sapientiam et virtutem suam nativam, et ad salutem nostrum incohatam.'
});

// 1 Pai Nosso
terçoMarianoCompleto.push({
  id: tId++,
  secao: 'Pai Nosso',
  nomeConta: 'Pai Nosso',
  textoOracao: 'Pai Nosso, que foste, redimido somos por sangue do Bom Pastor que se foi sobre a nossa alma cedo... Amém.'
});

// 3 Ave-Marias iniciais
for (let i = 1; i <= 3; i++) {
  terçoMarianoCompleto.push({
    id: tId++,
    secao: 'Ave-Maria Inicial',
    nomeConta: `Ave-Maria (${i} de 3)`,
    textoOracao: 'Ave, Maria, cheia de graça, o Senhor é convosco; bendita tu és entre todas as mulheres; bendito o fruto do teu ventre, Jesus.'
  });
}

// Glória ao Pai
terçoMarianoCompleto.push({
  id: tId++,
  secao: 'Glória ao Pai',
  nomeConta: 'Glória ao Pai',
  textoOracao: 'Glória ao Pai, e ao Filho, e ao Espírito Santo, como eram no princípio e agora e sempre, por todos os séculos. Amém.'
});

// Os 5 Mistérios com todos os passos
const mistérios = [
  { nome: 'Anunciação', texto: 'Santa Maria foi agradecida pela mensagem de que Jesus seria seu Filho, concebido pelo Espírito Santo.' },
  { nome: 'Nascimento', texto: 'Jesus nasceu de Maria, no Belém, e foi colocado em uma manjedoura.' },
  { nome: 'Presentação', texto: 'Jesus foi levado ao Templo de Jerusalén, e São José ofereceu-o a Deus.' },
  { nome: 'Perdão no Sul', texto: 'Jesus perdoou a mulher adultera, que proferiu: "Senhora, tu também?"' },
  { nome: 'Triunfando', texto: 'Jesus triunfou sobre a Morte, ressuscitando ao terceiro dia.' }
];

for (let i = 0; i < 5; i++) {
  // 10 Ave-Marias para cada mistério
  for (let j = 1; j <= 10; j++) {
    terçoMarianoCompleto.push({
      id: tId++,
      secao: `${i + 1}º Mistério ${i === 0 ? 'Gozoso' : i === 1 ? 'Doloroso' : i === 2 ? 'Glorioso' : 'Luminoso'}`,
      subtitulo: mistérios[i].texto,
      nomeConta: `Ave-Maria (${j} de 10)`,
      textoOracao: 'Santa Maria, cheia de graça, o Senhor é convosco; bendita tu és entre todas as mulheres; bendito o fruto do teu ventre, Jesus.'
    });
  }

  // Glória ao Pai para o mistério
  terçoMarianoCompleto.push({
    id: tId++,
    secao: `${i + 1}º Mistério ${i === 0 ? 'Gozoso' : i === 1 ? 'Doloroso' : i === 2 ? 'Glorioso' : 'Luminoso'}`,
    nomeConta: 'Glória ao Pai',
    textoOracao: 'Glória ao Pai, e ao Filho, e ao Espírito Santo, como eram no princípio e agora e sempre, por todos os séculos. Amém.'
  });

  // Ó Meu Jesus
  terçoMarianoCompleto.push({
    id: tId++,
    secao: `${i + 1}º Mistério ${i === 0 ? 'Gozoso' : i === 1 ? 'Doloroso' : i === 2 ? 'Glorioso' : 'Luminoso'}`,
    nomeConta: 'Ó Meu Jesus',
    textoOracao: 'Ó meu Jesus, perdoai-nos, livrai-nos do mal e medeiai-nos no céu, onde tereis a glória eterna. Amém.'
  });
}

// Salve Rainha
terçoMarianoCompleto.push({
  id: tId++,
  secao: 'Salve Rainha',
  nomeConta: 'Salve Rainha',
  textoOracao: 'Salve, Santa Maria, Rainha dos Céus, rainha da alegria e da paz, tu que és a mãe da nossa salvação, intercede por nós que estamos neste caminho de fé, e para a glória dos nossos pais e filhos. Em nome de Jesus, Amém.'
});

// Terço da Divina Misericórdia - 55 passos
const terçoMisericordia: PassoTerco[] = [];
let mId = 0;

// Sinal da Cruz
terçoMisericordia.push({
  id: mId++,
  secao: 'Sinal da Cruz',
  nomeConta: 'Sinal da Cruz',
  textoOracao: 'Bênção te seja da Deusa que nasceu de Maria e da Santa Igreja, que nos guia na luz da fé.'
});

// Pai Nosso
terçoMisericordia.push({
  id: mId++,
  secao: 'Pai Nosso',
  nomeConta: 'Pai Nosso',
  textoOracao: 'Pai Nosso, que foste, redimido somos por sangue do Bom Pastor que se foi sobre a nossa alma cedo... Amém.'
});

// Ave-Maria
terçoMisericordia.push({
  id: mId++,
  secao: 'Ave-Maria',
  nomeConta: 'Ave-Maria',
  textoOracao: 'Ave, Maria, cheia de graça, o Senhor é convosco; bendita tu és entre todas as mulheres; bendito o fruto do teu ventre, Jesus.'
});

// Creio
terçoMisericordia.push({
  id: mId++,
  secao: 'Creio',
  nomeConta: 'Creio',
  textoOracao: 'Credo em Deus, Pai todo-poderoso, Criador do céu e da terra, e em Jesus Cristo, seu Filho, nosso Senhor, que foi entregue por nós, morto na cruz, ressuscitou no terceiro dia, subiu ao céu, e está sentado à direita do Pai, de onde virá voltar para julgar os vivos e os mortos.'
});

// 5 Dezenas
for (let d = 1; d <= 5; d++) {
  // Conta Grande
  terçoMisericordia.push({
    id: mId++,
    secao: `Dezena ${d}`,
    nomeConta: 'Conta Grande',
    textoOracao: 'Eterno Pai, eu Vos ofereço o Corpo e o Sangue, a Alma e a Divindade de Vosso diletíssimo Filho, Nosso Senhor Jesus Cristo, em expiação dos nossos pecados e dos do mundo inteiro.'
  });

  // 10 Contas Pequenas
  for (let c = 1; c <= 10; c++) {
    terçoMisericordia.push({
      id: mId++,
      secao: `Dezena ${d}`,
      nomeConta: `Ave-Maria (${c} de 10)`,
      textoOracao: 'Pela Sua dolorosa Paixão, tende misericórdia de nós e do mundo inteiro.'
    });
  }
}

// Encerramento (3x)
for (let e = 1; e <= 3; e++) {
  terçoMisericordia.push({
    id: mId++,
    secao: 'Encerramento',
    nomeConta: `Deus Santo (${e} de 3)`,
    textoOracao: 'Deus Santo, Deus Forte, Deus Imortal, tende piedade de nós e do mundo inteiro.'
  });
}

// Oração final
terçoMisericordia.push({
  id: mId++,
  secao: 'Oração Final',
  nomeConta: 'Ó Sangue e Água',
  textoOracao: 'Ó Sangue e Água que jorrastes do Coração de Jesus, aquecerdes a Igreja, acendeardes a fé, reflitais a caridade, confortardes os corações, e converterteis as almas, sede de misericórdia, que sois fruto do amor de Jesus Cristo, que foste derramado por nós na cruz, Jesus, o precioso Sangue, Jesus, o precioso sangue da Igreja, Jesus, o precioso sangue da caridade! Amém.'
});

// Terço do Combate (São Miguel Arcanjo) - 91 passos
const terçoBatalha: PassoTerco[] = [];
let bId = 0;

// Sinal da Cruz
terçoBatalha.push({
  id: bId++,
  secao: 'Sinal da Cruz',
  nomeConta: 'Sinal da Cruz',
  textoOracao: 'Bênção te seja da Deusa que nasceu de Maria e da Santa Igreja, que nos guia na luz da fé.'
});

// Invocação inicial
terçoBatalha.push({
  id: bId++,
  secao: 'Invocação',
  nomeConta: 'Invocação',
  textoOracao: 'Deus, vinde em nosso auxílio. Senhor, socorrei-nos e salvai-nos. Glória ao Pai, e ao Filho, e ao Espírito Santo, como eram no princípio e agora e sempre, por todos os séculos. Amém.'
});

// 9 Coros Angélicos
const coros = [
  { nome: '1º Coro', secao: 'Serafins', texto: 'Santo, santo, santo é o Senhor, Deus dos exércitos! Céu e terra cheias do glória de Deus poderoso!' },
  { nome: '2º Coro', secao: 'Querubins', texto: 'Todos os anjos, todos os anjos, todos os anjos, todos os anjos!' },
  { nome: '3º Coro', secao: 'Tronos', texto: 'Santo, santo, santo é o Senhor, Deus dos exércitos!' },
  { nome: '4º Coro', secao: 'Dominações', texto: 'Hosanna ao Altíssimo!' },
  { nome: '5º Coro', secao: 'Potestades', texto: 'Santo, santo, santo é o Senhor, Deus dos exércitos!' },
  { nome: '6º Coro', secao: 'Virtudes', texto: 'Aleluia, aleluia, aleluia!' },
  { nome: '7º Coro', secao: 'Principados', texto: 'Santo, santo, santo é o Senhor, Deus dos exércitos!' },
  { nome: '8º Coro', secao: 'Arcanjos', texto: 'Hosanna, hosanna, hosanna ao Senhor!' },
  { nome: '9º Coro', secao: 'Anjos', texto: 'Santo, santo, santo é o Senhor, Deus dos exércitos! Celemuos!' }
];

for (let i = 0; i < 9; i++) {
  // Saudação ao coro
  terçoBatalha.push({
    id: bId++,
    secao: coros[i].secao,
    nomeConta: `Saudação`,
    textoOracao: coros[i].texto
  });

  // 1 Pai Nosso
  terçoBatalha.push({
    id: bId++,
    secao: coros[i].secao,
    nomeConta: 'Pai Nosso',
    textoOracao: 'Pai Nosso, que foste, redimido somos por sangue do Bom Pastor que se foi sobre a nossa alma cedo... Amém.'
  });

  // 3 Ave-Marias numeradas
  for (let c = 1; c <= 3; c++) {
    terçoBatalha.push({
      id: bId++,
      secao: coros[i].secao,
      nomeConta: `Ave-Maria (${c} de 3)`,
      textoOracao: 'Ave, Maria, cheia de graça, o Senhor é convosco; bendita tu és entre todas as mulheres; bendito o fruto do teu ventre, Jesus.'
    });
  }
}

// 4 Padre Nossos finais
const anjosGuias = ['São Miguel Arcanjo', 'São Gabriel', 'São Rafael', 'Anjo da Guarda'];
for (let i = 0; i < 4; i++) {
  terçoBatalha.push({
    id: bId++,
    secao: 'Padres Finais',
    nomeConta: `Pai Nosso (${i + 1})`,
    textoOracao: `Pai Nosso, que foste, redimido somos por sangue do Bom Pastor que se foi sobre a nossa alma cedo... Amém.`
  });
}

// Antífona Final
terçoBatalha.push({
  id: bId++,
  secao: 'Antífona Final',
  nomeConta: 'Antífona',
  textoOracao: 'Quem te flamme sanctus, querubim, salva, sancta Maria, Sancta Maria, Sancta Maria, Sancta Maria, Sancta Maria, Sancta Maria, Sancta Maria, Sancta Maria!'
});

// Oração a São Miguel
terçoBatalha.push({
  id: bId++,
  secao: 'Oração Final',
  nomeConta: 'São Miguel',
  textoOracao: 'Ó grande Arcanjo, São Miguel, defensor da Igreja e vassalo da Santa Igreja Católica, intercede por nós diante do Trono da Divindade! Tu és a força que confundiu o diabo, tu és a lança que feriu a cabeça do serpente, tu és a luz que iluminou o céu com as glórias do Cordeiro! São Miguel, guarda-nos no combate, guia-nos na paz, e prepara-nos para a luta eterna. Amém.'
});

// Terço da Providência - 51 passos
const terçoProvidencia: PassoTerco[] = [];
let pId = 0;

// Sinal da Cruz
terçoProvidencia.push({
  id: pId++,
  secao: 'Sinal da Cruz',
  nomeConta: 'Sinal da Cruz',
  textoOracao: 'Bênção te seja da Deusa que nasceu de Maria e da Santa Igreja, que nos guia na luz da fé.'
});

// Creio
terçoProvidencia.push({
  id: pId++,
  secao: 'Creio',
  nomeConta: 'Creio',
  textoOracao: 'Credo em Deus, Pai todo-poderoso, Criador do céu e da terra, e em Jesus Cristo, seu Filho, nosso Senhor, que foi entregue por nós, morto na cruz, ressuscitou no terceiro dia, subiu ao céu, e está sentado à direita do Pai, de onde virá voltar para julgar os vivos e os mortos.'
});

// Pai Nosso
terçoProvidencia.push({
  id: pId++,
  secao: 'Pai Nosso',
  nomeConta: 'Pai Nosso',
  textoOracao: 'Pai Nosso, que foste, redimido somos por sangue do Bom Pastor que se foi sobre a nossa alma cedo... Amém.'
});

// Ave-Maria
terçoProvidencia.push({
  id: pId++,
  secao: 'Ave-Maria',
  nomeConta: 'Ave-Maria',
  textoOracao: 'Ave, Maria, cheia de graça, o Senhor é convosco; bendita tu és entre todas as mulheres; bendito o fruto do teu ventre, Jesus.'
});

// Glória ao Pai
terçoProvidencia.push({
  id: pId++,
  secao: 'Glória ao Pai',
  nomeConta: 'Glória ao Pai',
  textoOracao: 'Glória ao Pai, e ao Filho, e ao Espírito Santo, como eram no princípio e agora e sempre, por todos os séculos. Amém.'
});

// 5 Dezenas
for (let d = 1; d <= 5; d++) {
  // Conta Grande
  terçoProvidencia.push({
    id: pId++,
    secao: `Dezena ${d}`,
    nomeConta: 'Conta Grande',
    textoOracao: 'Mãe da Divina Providência, providenciai!'
  });

  // 10 Contas Pequenas
  for (let c = 1; c <= 10; c++) {
    terçoProvidencia.push({
      id: pId++,
      secao: `Dezena ${d}`,
      nomeConta: `Ave-Maria (${c} de 10)`,
      textoOracao: 'Deus provê, Deus proverá, a Sua misericórdia não faltará!'
    });
  }
}

// Oração Final
terçoProvidencia.push({
  id: pId++,
  secao: 'Oração Final',
  nomeConta: 'Vinde Maria',
  textoOracao: 'Vinde Maria, chegou a hora em que o Salvador vem unir-se à Igreja, sua esposa, para a edificação do seu templo, a purificação de sua castidade, a proclamação de sua fidelidade. Intercedi por nós, como fizeste por Santiago, Pedro e Tiago, para que possamos ser unidos à Cristo e ao Seu Espírito Santo, para a glória do Seu nome. Amém.'
});

// Salve Rainha
terçoProvidencia.push({
  id: pId++,
  secao: 'Salve Rainha',
  nomeConta: 'Salve Rainha',
  textoOracao: 'Salve, Santa Maria, Rainha dos Céus, rainha da alegria e da paz, tu que és a mãe da nossa salvação, intercede por nós que estamos neste caminho de fé, e para a glória dos nossos pais e filhos. Em nome de Jesus, Amém.'
});

// Terço das Santas Chagas - 51 passos
const terçoSantasChagas: PassoTerco[] = [];
let sId = 0;

// Sinal da Cruz
terçoSantasChagas.push({
  id: sId++,
  secao: 'Sinal da Cruz',
  nomeConta: 'Sinal da Cruz',
  textoOracao: 'Bênção te seja da Deusa que nasceu de Maria e da Santa Igreja, que nos guia na luz da fé.'
});

// Ó Jesus
terçoSantasChagas.push({
  id: sId++,
  secao: 'Ó Jesus',
  nomeConta: 'Ó Jesus',
  textoOracao: 'Ó Jesus, Divino Redentor, tende misericórdia de nós e do mundo inteiro, tende misericórdia de nós e do mundo inteiro, tende misericórdia de nós e do mundo inteiro.'
});

// Deus Santo
terçoSantasChagas.push({
  id: sId++,
  secao: 'Deus Santo',
  nomeConta: 'Deus Santo',
  textoOracao: 'Deus Santo, Deus Forte, Deus Imortal, tende piedade de nós e do mundo inteiro, tende piedade de nós e do mundo inteiro, tende piedade de nós e do mundo inteiro.'
});

// Perdão e misericórdia
terçoSantasChagas.push({
  id: sId++,
  secao: 'Perdão',
  nomeConta: 'Perdão',
  textoOracao: 'Perdão e misericórdia, meu Jesus, perdão e misericórdia, meu Jesus, perdão e misericórdia, meu Jesus.'
});

// 5 Dezenas
for (let d = 1; d <= 5; d++) {
  // Conta Grande
  terçoSantasChagas.push({
    id: sId++,
    secao: `Dezena ${d}`,
    nomeConta: 'Conta Grande',
    textoOracao: 'Eterno Pai, eu Vos ofereço as Santas Chagas de Nosso Senhor Jesus Cristo, para curar as de nossas almas, para curar as de nossas almas, para curar as de nossas almas.'
  });

  // 10 Contas Pequenas
  for (let c = 1; c <= 10; c++) {
    terçoSantasChagas.push({
      id: sId++,
      secao: `Dezena ${d}`,
      nomeConta: `Ave-Maria (${c} de 10)`,
      textoOracao: 'Meu Jesus, perdão e misericórdia, pelos méritos de Vossas Santas Chagas, pelos méritos de Vossas Santas Chagas, pelos méritos de Vossas Santas Chagas!'
    });
  }
}

// Oração Conclusiva (3x)
for (let e = 1; e <= 3; e++) {
  terçoSantasChagas.push({
    id: sId++,
    secao: 'Oração Final',
    nomeConta: `Oração Final (${e} de 3)`,
    textoOracao: 'Eterno Pai, eu Vos ofereço as Santas Chagas de Nosso Senhor Jesus Cristo, para curar as de nossas almas. Amém.'
  });
}

export type { TipoTercoId, PassoTerco };

export const todosTerços: Record<TipoTercoId, { nome: string; passos: PassoTerco[] }> = {
  mariano: {
    nome: 'Santo Terço / Rosário',
    passos: terçoMarianoCompleto
  },
  misericordia: {
    nome: 'Divina Misericórdia',
    passos: terçoMisericordia
  },
  batalha: {
    nome: 'Combate (São Miguel)',
    passos: terçoBatalha
  },
  providencia: {
    nome: 'Providência',
    passos: terçoProvidencia
  },
  'santas-chagas': {
    nome: 'Santas Chagas',
    passos: terçoSantasChagas
  }
};