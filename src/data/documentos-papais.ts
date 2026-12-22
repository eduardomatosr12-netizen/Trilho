export type TipoDocumentoPapal =
  | 'Bula Papal'
  | 'Constituição Apostólica'
  | 'Constituição Dogmática'
  | 'Carta Encíclica';

export interface SecaoDocumento {
  numeroOuTitulo: string;
  texto: string;
}

export interface DocumentoPapal {
  id: string;
  tituloLatim: string;         // Ex: "Ineffabilis Deus"
  tituloPortugues: string;     // Ex: "Deus Inefável (Dogma da Imaculada Conceição)"
  tipo: TipoDocumentoPapal;    // Ex: "Bula Papal"
  papa: string;                // Ex: "Papa Pio IX"
  dataPromulgacao: string;     // Data exata por extenso: "8 de dezembro de 1854"
  ano: number;                 // Ex: 1854 (para ordenação/filtro cronológico)
  temaCentral: string;         // Ex: "Mariologia / Dogma"
  resumoContexto: string;      // Explicação histórica e doutrinária fiel do motivo e importância do documento
  secoesEstudo: SecaoDocumento[]; // Trechos oficiais essenciais e fiéis do documento para estudo e citação
}

export const DOCUMENTOS_PAPAIS: DocumentoPapal[] = [
  {
    id: 'unam-sanctam',
    tituloLatim: 'Unam Sanctam',
    tituloPortugues: 'Unam Sanctam',
    tipo: 'Bula Papal',
    papa: 'Papa Bonifácio VIII',
    dataPromulgacao: '18 de novembro de 1302',
    ano: 1302,
    temaCentral: 'Eclesiologia e Unidade da Igreja',
    resumoContexto: 'Bula papal que define a unidade da Igreja como uma, santa, católica e apostólica, reafirmando a autoridade del Papa como sucessor de São Pedro e a necessidade de comunhão entre os fiéis.',
    secoesEstudo: [
      { numeroOuTitulo: 'Introdução', texto: 'A Igreja é uma, santa, católica e apostólica; todo o mundo deve estar unido sob o pontífice.' },
      { numeroOuTitulo: 'Definição', texto: 'Todo o fiel deve estar em comunhão com o Papa e com os demais cristãos, pois a unidade é sinal da verdadeira Igreja.' }
    ]
  },
  {
    id: 'quo-primum-tempora',
    tituloLatim: 'Quo Primum Tempore',
    tituloPortugues: 'Sobre o Missal Romano',
    tipo: 'Bula Papal',
    papa: 'Papa São Pio V',
    dataPromulgacao: '14 de julho de 1570',
    ano: 1570,
    temaCentral: 'Sagrada Liturgia e Missal Romano',
    resumoContexto: 'Bula que promove a adoção do Missal Romano como norma litúrgica universal após o Concílio de Trento, reforçando a disciplina litúrgica e a uniformidade da celebração eucarística.',
    secoesEstudo: [
      { numeroOuTitulo: 'Motivação', texto: 'Após o Concílio de Trento, era necessário restaurar a liturgia conforme a tradição apostólica.' },
      { numeroOuTitulo: 'Disposição', texto: 'O Missal Romano deve ser usado em todas as missas, mantendo la mesma ordem e rubrica.' }
    ]
  },
  {
    id: 'ineffabilis-deus',
    tituloLatim: 'Ineffabilis Deus',
    tituloPortugues: 'Dogma da Imaculada Conceição',
    tipo: 'Bula Papal',
    papa: 'Papa Pio IX',
    dataPromulgacao: '8 de dezembro de 1854',
    ano: 1854,
    temaCentral: 'Mariologia — Dogma da Imaculada Conceição',
    resumoContexto: 'Definição dogmática da Imaculada Conceição de Maria, afirmando que Maria foi concebida sem pecado original, por divina providência.',
    secoesEstudo: [
      { numeroOuTitulo: 'Fórmula', texto: 'Maria, por divina providência, está isenta do pecado original e é concebida sem mancha.' },
      { numeroOuTitulo: 'Base Bíblica', texto: 'Lucas 1:28: “Cheia de graça, cheia de graça está a Virgem Maria.”' }
    ]
  },
  {
    id: 'rerum-novarum',
    tituloLatim: 'Rerum Novarum',
    tituloPortugues: 'Sobre a Condição dos Operários',
    tipo: 'Carta Encíclica',
    papa: 'Papa Leão XIII',
    dataPromulgacao: '15 de maio de 1891',
    ano: 1891,
    temaCentral: 'Doutrina Social da Igreja e Dignidade do Trabalho',
    resumoContexto: 'Encarna a doutrina social da Igreja, abordando la condição dos operários, a necessidade de justiça social, a crítica à propriedade privada excessiva e a promoção da solidariedade.',
    secoesEstudo: [
      { numeroOuTitulo: 'Direitos dos Operários', texto: 'Os operários têm o direito à justa remuneração e à proteção contra a exploração.' },
      { numeroOuTitulo: 'Justiça Social', texto: 'A sociedade deve garantir condições dignas de vida, proibindo o abuso de poder e a desigualdade extrema.' }
    ]
  },
  {
    id: 'munificentissimus-deus',
    tituloLatim: 'Munificentissimus Deus',
    tituloPortugues: 'Dogma da Assunção de Nossa Senhora',
    tipo: 'Constituição Apostólica',
    papa: 'Papa Pio XII',
    dataPromulgacao: '1º de novembro de 1950',
    ano: 1950,
    temaCentral: 'Mariologia — Dogma da Assunção de Nossa Senhora',
    resumoContexto: 'Define o dogma da Assunção da Virgem Maria, afirmando que Maria, ao final da vida, foi elevada ao céu corpo e alma, sendo incorrupta.',
    secoesEstudo: [
      { numeroOuTitulo: 'Fórmula', texto: 'Maria, ao fim dos tempos, foi assumida ao céu, corpo e alma, gloriosa.' },
      { numeroOuTitulo: 'Fundamento', texto: 'A Assunção foi definida com base na tradição apostólica e na sagrada escritura.' }
    ]
  },
  {
    id: 'lumen-gentium',
    tituloLatim: 'Lumen Gentium',
    tituloPortugues: 'Sobre o Mistério da Igreja',
    tipo: 'Constituição Dogmática',
    papa: 'Papa São Paulo VI (Concílio Vaticano II)',
    dataPromulgacao: '21 de novembro de 1964',
    ano: 1964,
    temaCentral: 'Mistério da Igreja e Vocação Universal à Santidade',
    resumoContexto: 'Documento fundamental do Concílio Vaticano II que descreve a Igreja como o Corpo de Cristo, com todos os fiéis chamada à santidade universal e destaca o papel da Virgem Maria.',
    secoesEstudo: [
      { numeroOuTitulo: 'Mistério da Igreja', texto: 'A Igreja de Cristo está no mundo como sinal e instrumento da salvação, com todos os batizados chamado à plena comunhão.' },
      { numeroOuTitulo: 'Vocação Universal', texto: 'Todos os homens são chamados à santidade, independentemente de cultura ou condição social.' },
      { numeroOuTitulo: 'Maria', texto: 'A Virgem Maria é modelo de fé e santidade, com participação singular na missão da Igreja.' }
    ]
  },
  {
    id: 'dei-verbum',
    tituloLatim: 'Dei Verbum',
    tituloPortugues: 'Sobre a Revelação Divina',
    tipo: 'Constituição Dogmática',
    papa: 'Papa São Paulo VI (Concílio Vaticano II)',
    dataPromulgacao: '18 de novembro de 1965',
    ano: 1965,
    temaCentral: 'Revelação Divina, Sagrada Escritura e Tradição',
    resumoContexto: 'Explora a relação entre a Sagrada Escritura, a Sagrada Tradição e o Magistério da Igreja, afirmando a inspiração divina da Escritura e a viva tradição oral.',
    secoesEstudo: [
      { numeroOuTitulo: 'Inspiração', texto: 'A Sagrada Escritura é a palavra de Deus, inspirada pelo Espírito Santo.' },
      { numeroOuTitulo: 'Tradição', texto: 'A Tradição Oral, transmitida pelos Apóstolos, complementa a Escritura.' },
      { numeroOuTitulo: 'Magistério', texto: 'O Magistério da Igreja interpreta fielmente a Escritura e a Tradição, preservando a verdade revelada.' }
    ]
  },
  {
    id: 'humanae-vitae',
    tituloLatim: 'Humanae Vitae',
    tituloPortugues: 'Sobre o Matrimônio e a Vida',
    tipo: 'Carta Encíclica',
    papa: 'Papa São Paulo VI',
    dataPromulgacao: '25 de julho de 1968',
    ano: 1968,
    temaCentral: 'Matrimônio, Família e Defesa da Vida',
    resumoContexto: 'Reafirma a ensinação católica sobre o matrimônio como sacramento, a transmissão responsável da vida e a oposição à contraception artificial, defendendo la vida humana desde a concepção.',
    secoesEstudo: [
      { numeroOuTitulo: 'Matrimônio Sacramental', texto: 'O matrimônio é um sinal do amor cristão entre Cristo e a Igreja, fundado no self-giving.' },
      { numeroOuTitulo: 'Transmissão da Vida', texto: 'Os casais são chamados a ser responsáveis na transmissão da vida humana, evitando métodos que bloqueiem a procriação natural.' }
    ]
  },
  {
    id: 'fides-et-ratio',
    tituloLatim: 'Fides et Ratio',
    tituloPortugues: 'Sobre a Harmonia entre Fé e Razão',
    tipo: 'Carta Encíclica',
    papa: 'Papa São João Paulo II',
    dataPromulgacao: '14 de setembro de 1998',
    ano: 1998,
    temaCentral: 'Harmonia entre Fé e Razão',
    resumoContexto: 'Enfatiza que fé e razão são duas asas que elevam o espírito humano à busca da verdade, defendendo a integração entre estudo racional e devoção cristã.',
    secoesEstudo: [
      { numeroOuTitulo: 'Fé e Razão', texto: 'A fé e a razão constituem como que as duas asas pelas quais o espírito humano se eleva para a contemplação da verdade...' },
      { numeroOuTitulo: 'Busca da Verdade', texto: 'A filosofia e a ciência, quando orientadas pela fé, ajudam a compreender melhor a criação divina.' }
    ]
  },
  {
    id: 'deus-caritas-est',
    tituloLatim: 'Deus Caritas Est',
    tituloPortugues: 'Sobre o Amor Cristão',
    tipo: 'Carta Encíclica',
    papa: 'Papa Bento XVI',
    dataPromulgacao: '25 de dezembro de 2005',
    ano: 2005,
    temaCentral: 'A Caridade e o Amor Cristão',
    resumoContexto: 'Encarna o princípio da caridade cristã, afirmando que o amor ao próximo é o sinal distintivo do discípulo de Cristo.',
    secoesEstudo: [
      { numeroOuTitulo: 'Amor ao Próximo', texto: 'Ao início do ser cristão, não há uma decisão ética ou uma grande ideia, mas o encontro com um acontecimento, com uma Pessoa...' },
      { numeroOuTitulo: 'Caridade', texto: 'A caridade não é meramente sentimento, mas ação concreta de amor que se manifesta na prática.' }
    ]
  }
];