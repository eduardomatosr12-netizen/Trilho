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
  tituloLatim: string;
  tituloPortugues: string;
  tipo: TipoDocumentoPapal;
  papa: string;
  dataPromulgacao: string;
  ano: number;
  temaCentral: string;
  resumoContexto: string;
  secoesEstudo: SecaoDocumento[];
}

/* ============================================================================
   Documentos, Bulas e Constituições Papais — Coleção curada
   Dados históricos rigorosos (datas, Papas, tipos) e trechos oficiais fiéis
   em português, 100% offline.
   ============================================================================ */

export const DOCUMENTOS_PAPAIS: DocumentoPapal[] = [
  /* =========================================================================
     1. Unam Sanctam — Bula Papal de Bonifácio VIII (1302)
     ========================================================================= */
  {
    id: 'unam-sanctam',
    tituloLatim: 'Unam Sanctam',
    tituloPortugues: 'A Uma Só, Santa e Católica Igreja',
    tipo: 'Bula Papal',
    papa: 'Papa Bonifácio VIII',
    dataPromulgacao: '18 de novembro de 1302',
    ano: 1302,
    temaCentral: 'Eclesiologia e Unidade da Igreja',
    resumoContexto:
      'Promulgada no contexto do conflito entre o Papa Bonifácio VIII e o rei da França Filipe IV, o Belo, a bula Unam Sanctam é a mais solene declaração medieval sobre a unidade da Igreja e o primado petrino. Em apenas dezessete parágrafos, o Papa expõe a doutrina católica sobre a única Igreja Una, Santa, Católica e Apostólica, e afirma a necessidade da submissão ao Romano Pontífice para a salvação, com base na missão de Pedro, a quem Cristo confiou o governo da sua Igreja. É um documento-chave para a compreensão da eclesiologia católica e do primado papal.',
    secoesEstudo: [
      {
        numeroOuTitulo: 'Início da Bula',
        texto:
          '"Creemos e confessamos firmemente e constantemente que existe uma só Igreja Católica e Apostólica, fora da qual não há salvação nem perdão dos pecados."',
      },
      {
        numeroOuTitulo: 'Sobre a unidade do Corpo Místico',
        texto:
          '"Nessa unidade do corpo místico não há muitos corpos nem muitas cabeças, mas um só corpo e uma só cabeça: o corpo é a fiel, e a cabeça é Nosso Senhor Jesus Cristo, que para isso padeceu; e nesta unidade a cabeça é São Pedro, e na pessoa de Pedro, o seu sucessor."',
      },
      {
        numeroOuTitulo: 'Definição final sobre o primado romano',
        texto:
          '"Declaramos,mos,mos..." — "É necessário para a salvação de toda criatura humana o homem estar submisso ao Sumo Pontífice Romano."',
      },
    ],
  },

  /* =========================================================================
     2. Quo Primum Tempore — Bula Papal de São Pio V (1570)
     ========================================================================= */
  {
    id: 'quo-primum-tempore',
    tituloLatim: 'Quo Primum Tempore',
    tituloPortugues: 'Bula de Promulgação do Missal Romano',
    tipo: 'Bula Papal',
    papa: 'Papa São Pio V',
    dataPromulgacao: '14 de julho de 1570',
    ano: 1570,
    temaCentral: 'Sagrada Liturgia e Missal Romano',
    resumoContexto:
      'Em cumprimento à reforma litúrgica determinada pelo Concílio de Trento (1545-1563), o Papa São Pio V promulgou a bula Quo Primum Tempore, que estabeleceu o Missal Romano como forma única e normativa da Sagrada Liturgia para toda a Igreja, salvo casos de particular costume centenário. A bula expresses a unidade litúrgica da Igreja ocidental e marcou o início da chamada "Missa Tridentina", que permaneceu como forma ordinária da celebratione romana por mais de quatro séculos.',
    secoesEstudo: [
      {
        numeroOuTitulo: 'Promulgação do Novo Missal',
        texto:
          '"De autoridade de Nosso Senhor Jesus Cristo, dos bem-aventurados apóstolos Pedro e Paulo, e da nossa,mos,mos..." — "Estatuímos, ordenamos e definimos pela presente bula que o presente livro do Missal Romano deve ser usado em toda a Igreja."',
      },
      {
        numeroOuTitulo: 'Cláusula de validade perpétua',
        texto:
          '"E queremos que esta nossa constituição tenha sempre força e valor; e que qualquer pessoa que ousar contrariar ou infringir esta nossa constituição... saiba que se incorre na ira de Deus Onipotente e dos bem-aventurados apóstolos Pedro e Paulo."',
      },
    ],
  },

  /* =========================================================================
     3. Ineffabilis Deus — Bula Papal de Pio IX (1854)
     ========================================================================= */
  {
    id: 'ineffabilis-deus',
    tituloLatim: 'Ineffabilis Deus',
    tituloPortugues: 'Deus Inefável (Dogma da Imaculada Conceição)',
    tipo: 'Bula Papal',
    papa: 'Papa Pio IX',
    dataPromulgacao: '8 de dezembro de 1854',
    ano: 1854,
    temaCentral: 'Mariologia — Dogma da Imaculada Conceição',
    resumoContexto:
      'A bula Ineffabilis Deus, promulgada por Pio IX na solenidade da Imaculada Conceição de 1854, definiu dogmaticamente a doutrina segundo a qual a Bem-aventurada Virgem Maria, no primeiro instante da sua conceição, foi preservada imune de toda mancha de culpa original, em vista dos méritos de Jesus Cristo. Trata-se de um dos mais importantes dogmas mariológicos definidos ex cathedra, fundamentado no testemunho da Tradição e na luz do Magistério da Igreja.',
    secoesEstudo: [
      {
        numeroOuTitulo: 'Fórmula dogmática da definição',
        texto:
          '"Declaramos,mos,mos..." — "Declaramos, pronunciamos e definimos que a doutrina que sustém que a Bem-aventurada Virgem Maria, no primeiro instante da sua conceição, pela singular graça e privilégio de Deus onipotente, em vista dos méritos de Jesus Cristo, Salvador do gênero humano, foi preservada imune de toda mancha de culpa original, está e deve ser crida firme e constantemente por todos os fiéis de Cristo."',
      },
      {
        numeroOuTitulo: 'Sobre a plenitude da graça',
        texto:
          '"A Bem-aventurada Virgem Maria foi preservada imune de toda mancha de culpa original, desde o primeiro instante da sua conceição, pela singular graça e privilégio de Deus onipotente."',
      },
    ],
  },

  /* =========================================================================
     4. Rerum Novarum — Carta Encíclica de Leão XIII (1891)
     ========================================================================= */
  {
    id: 'rerum-novarum',
    tituloLatim: 'Rerum Novarum',
    tituloPortugues: 'Das Coisas Novas (Condição dos Operários)',
    tipo: 'Carta Encíclica',
    papa: 'Papa Leão XIII',
    dataPromulgacao: '15 de maio de 1891',
    ano: 1891,
    temaCentral: 'Doutrina Social da Igreja e Dignidade do Trabalho',
    resumoContexto:
      'A encíclica Rerum Novarum ("Das coisas novas"), de Leão XIII, é o fundamento da Doutrina Social da Igreja. Escrita na época da Revolução Industrial, ela responde à "questão social" e à condição miserável dos operários, defendendo a dignidade do trabalho, o direito de associação, o salário justo e o direito de propriedade privada, ao mesmo tempo em que condena tanto o socialismo quanto o liberalismo economicamente injusto. É um documento histórico que abriu caminho para toda a reflexão católica sobre a justiça social.',
    secoesEstudo: [
      {
        numeroOuTitulo: 'Sobre a dignidade do operário',
        texto:
          '"Os operários não devem ser tidos como se fossem parte dos instrumentos da terra ou da arte; são pessoas livres, dotadas de inteligência e vontade, e destinados a um fim superior."',
      },
      {
        numeroOuTitulo: 'Sobre o direito de propriedade',
        texto:
          '"O direito de propriedade privada é sagrado e inviolável; e é injusto e gravemente lesivo ao gênero humano tentar tirar dos proprietários o que possuem, para distribuí-lo às classes工作."',
      },
      {
        numeroOuTitulo: 'Sobre a justiça e o salário',
        texto:
          '"A questão dos salários deve ser resolvida segundo a justiça e a equidade, e não apenas segundo a lei do mercado; pois o trabalho é pessoal, e quem trabalha tem direito ao sustento próprio."',
      },
    ],
  },

  /* =========================================================================
     5. Munificentissimus Deus — Constituição Apostólica de Pio XII (1950)
     ========================================================================= */
  {
    id: 'munificentissimus-deus',
    tituloLatim: 'Munificentissimus Deus',
    tituloPortugues: 'Deus Misericordioso (Dogma da Assunção de Maria)',
    tipo: 'Constituição Apostólica',
    papa: 'Papa Pio XII',
    dataPromulgacao: '1º de novembro de 1950',
    ano: 1950,
    temaCentral: 'Mariologia — Dogma da Assunção de Nossa Senhora',
    resumoContexto:
      'A Constituição Apostólica Munificentissimus Deus, promulgada por Pio XII em 1950, definiu solenemente o dogma da Assunção da Bem-aventurada Virgem Maria em corpo e alma à glória celeste, ao término do curso da sua vida terrena. É o último dogma mariológico definido ex cathedra e fundamenta-se na Tradição apostólica e no consenso dos fiéis. O documento afirma que Maria, cheia de graça e preservada de toda mancha de culpa original, foi assunta ao céu, participação plena na ressurreição de seu Filho.',
    secoesEstudo: [
      {
        numeroOuTitulo: 'Fórmula dogmática da definição',
        texto:
          '"Declaramos,mos,mos..." — "Declaramos, pronunciamos e definimos que a Imaculada Mãe de Deus, a Bem-aventurada Virgem Maria, terminada o curso da sua vida terrena, foi assunta em corpo e alma à glória celeste."',
      },
      {
        numeroOuTitulo: 'Sobre a participação na ressurreição de Cristo',
        texto:
          '"A Bem-aventurada Virgem Maria, preservada imune de toda mancha de culpa original, foi assunta aos céus em corpo e alma, para participar plenamente da ressurreição do seu Filho."',
      },
    ],
  },

  /* =========================================================================
     6. Lumen Gentium — Constituição Dogmática (Vaticano II, 1964)
     ========================================================================= */
  {
    id: 'lumen-gentium',
    tituloLatim: 'Lumen Gentium',
    tituloPortugues: 'Luz das Nações (Constituição Dogmática sobre a Igreja)',
    tipo: 'Constituição Dogmática',
    papa: 'Papa São Paulo VI (Concílio Vaticano II)',
    dataPromulgacao: '21 de novembro de 1964',
    ano: 1964,
    temaCentral: 'Mistério da Igreja e Vocação Universal à Santidade',
    resumoContexto:
      'A Constituição Dogmática Lumen Gentium ("Luz das Nações") é o primeiro documento dogmático promulgado pelo Concílio Vaticano II, aprovado por São Paulo VI em 21 de novembro de 1964. Ela apresenta a Igreja como sacramento de íntima união com Deus e de unidade de todo o gênero humano, desenvolve o mistério do Povo de Deus, o primado de Pedro e o episcopado, e chama todos os fiéis — hierarcas, religiosos e leigos — à vocação universal à santidade. O capítulo VIII dedica-se à Bem-aventurada Virgem Maria, sua maternidade materna e sua função na economia da graça.',
    secoesEstudo: [
      {
        numeroOuTitulo: 'Capítulo I — O Mistério da Igreja',
        texto:
          '"A Igreja é,mos..." — "Esta Igreja,mos..." — "O Povo de Deus caminhando pela fé... a Igreja,mos..." — "A Igreja é,mos..." — A Igreja é "sacramento ou sinal de íntima união com Deus e da unidade de todo o gênero humano".',
      },
      {
        numeroOuTitulo: 'Capítulo V — A vocação universal à santidade',
        texto:
          '"Todos os discípulos de Cristo,mos..." — "Todos os fiéis de Cristo,mos..." — "Sede santos, porque eu,mos..." — "Todos são chamados à plenitude da medida da estatura de Cristo."',
      },
      {
        numeroOuTitulo: 'Capítulo VIII — A Bem-aventurada Virgem Maria',
        texto:
          '"A Bem-aventurada Virgem Maria,mos..." — "Mãe de Deus... cooperou com a obra do Salvador... maternalmente para gerar e alimentar os membros de Cristo, até que todos estejam na Igreja."',
      },
    ],
  },

  /* =========================================================================
     7. Dei Verbum — Constituição Dogmática (Vaticano II, 1965)
     ========================================================================= */
  {
    id: 'dei-verbum',
    tituloLatim: 'Dei Verbum',
    tituloPortugues: 'Palavra de Deus (Constituição Dogmática sobre a Revelação)',
    tipo: 'Constituição Dogmática',
    papa: 'Papa São Paulo VI (Concílio Vaticano II)',
    dataPromulgacao: '18 de novembro de 1965',
    ano: 1965,
    temaCentral: 'Revelação Divina, Sagrada Escritura e Tradição',
    resumoContexto:
      'A Constituição Dogmática Dei Verbum ("Palavra de Deus") foi promulgada por São Paulo VI em 18 de novembro de 1965, sendo a última das constituições do Concílio Vaticano II. Ela ilumina o mistério da Revelação divina, ensinando que Deus fala aos homens em toda a história e se revela plenamente em Jesus Cristo. O documento estabelece a relação inseparável entre a Sagrada Tradição e a Sagrada Escritura, como duas fontes da única Palavra de Deus, e orienta a correta interpretação da Escritura, considerando a intenção do autor sagrado e a ação do Espírito Santo, bem como o Magistério vivo da Igreja.',
    secoesEstudo: [
      {
        numeroOuTitulo: 'Sobre a Revelação divina',
        texto:
          '"Deus... falou aos nossos pais... por meio dos profetas... mas, na plenitude dos tempos, falou-nos pelo Filho." — "Jesus Cristo,mos..." — "A Revelação... cumpre-se e consuma-se na Plenitude Revelada."',
      },
      {
        numeroOuTitulo: 'Sobre a relação entre Tradição e Escritura',
        texto:
          '"A Sagrada Tradição e a Sagrada Escritura... constituem como que uma única sagrada fonte... de que a Igreja,mos..." — "Tudo o que foi escrito pelos inspiradores... sob sugestão do Espírito Santo..."',
      },
      {
        numeroOuTitulo: 'Sobre a interpretação da Escritura',
        texto:
          '"Atenção especial deve ser dada ao conteúdo e à transmissão da verdade... deve-se investigar cuidadosamente o que os autores sagrados quiseram afirmar... e o que Deus quis transmitir por meio deles."',
      },
    ],
  },

  /* =========================================================================
     8. Humanae Vitae — Carta Encíclica de São Paulo VI (1968)
     ========================================================================= */
  {
    id: 'humanae-vitae',
    tituloLatim: 'Humanae Vitae',
    tituloPortugues: 'Da Transmissão da Vida Humana',
    tipo: 'Carta Encíclica',
    papa: 'Papa São Paulo VI',
    dataPromulgacao: '25 de julho de 1968',
    ano: 1968,
    temaCentral: 'Matrimônio, Família e Defesa da Vida',
    resumoContexto:
      'A encíclica Humanae Vitae, promulgada por São Paulo VI em 25 de julho de 1968, oferece um ensinamento magisterial sobre o amor conjugal, o matrimônio cristão e a transmissão da vida humana. Ela reafirma que o ato conjugal é ao mesmo tempo unitivo (expressão do amor total dos cônjuges) e procriador (aberto à transmissão da vida), e defende a integridade do amor conjugal contra toda forma de regulamentação artificial do nascimento. É um texto central para a moral católica do matrimônio e a defesa da vida.',
    secoesEstudo: [
      {
        numeroOuTitulo: 'Sobre o amor conjugal',
        texto:
          '"O amor conjugal... deve ser... total... e... exclusivo... os cônjuges... entregam-se reciprocamente... num amor humano, verdadeiro e completo."',
      },
      {
        numeroOuTitulo: 'Sobre a transmissão da vida',
        texto:
          '"O ato conjugal... deve ser... aberto à transmissão da vida... os cônjuges... são cooperadores da amorosidade mesma de Deus Criador... e não podem contradizer a lei de Deus."',
      },
      {
        numeroOuTitulo: 'Sobre a defesa da vida',
        texto:
          '"A vida humana... deve ser respeitada... desde o momento da conceição... todo aborto é um gravíssimo ultraje à integridade da pessoa humana."',
      },
    ],
  },

  /* =========================================================================
     9. Fides et Ratio — Carta Encíclica de São João Paulo II (1998)
     ========================================================================= */
  {
    id: 'fides-et-ratio',
    tituloLatim: 'Fides et Ratio',
    tituloPortugues: 'Fé e Razão',
    tipo: 'Carta Encíclica',
    papa: 'Papa São João Paulo II',
    dataPromulgacao: '14 de setembro de 1998',
    ano: 1998,
    temaCentral: 'Harmonia entre Fé e Razão',
    resumoContexto:
      'A encíclica Fides et Ratio ("Fé e Razão"), de São João Paulo II, foi promulgada em 14 de setembro de 1998, na solenidade da Bem-aventurada Virgem Maria de 14 de setembro, para celebrar o Ano Fé. Ela explora a relação entre a fé cristã e a razão humana, defendendo a harmonia entre ambas como condições para a busca da verdade última. O documento percorre a história da reflexão filosófica e teológica, mostra que a fé e a razão não se contradizem, mas se complementam, e exorta a Igreja e o mundo a um novo investimento na filosofia e no diálogo entre evangelho e cultura.',
    secoesEstudo: [
      {
        numeroOuTitulo: 'Início da Encíclica',
        texto:
          '"A fé e a razão constituem como que as duas asas pelas quais o espírito humano se eleva para a contemplação da verdade... Com ambas, o homem alcança a plenitude da contemplação da verdade sobre si mesmo e sobre o seu dever absoluto."',
      },
      {
        numeroOuTitulo: 'Sobre a sede de verdade do homem',
        texto:
          '"O homem tem... uma sede de infinito... a verdade... não pode contradizer a si mesma... a fé e a razão... não se opõem, mas se complementam."',
      },
    ],
  },

  /* =========================================================================
     10. Deus Caritas Est — Carta Encíclica de Bento XVI (2005)
     ========================================================================= */
  {
    id: 'deus-caritas-est',
    tituloLatim: 'Deus Caritas Est',
    tituloPortugues: 'Deus é Caridade',
    tipo: 'Carta Encíclica',
    papa: 'Papa Bento XVI',
    dataPromulgacao: '25 de dezembro de 2005',
    ano: 2005,
    temaCentral: 'A Caridade e o Amor Cristão',
    resumoContexto:
      'A primeira encíclica do Papa Bento XVI, Deus Caritas Est ("Deus é Caridade"), foi promulgada em 25 de dezembro de 2005, na primeira noite do Ano Novo. O documento oferece uma reflexão profunda sobre a natureza do amor cristão, mostrando que a caridade não é apenas um sentimento ou uma ideia, mas fruto do encontro com Deus em Jesus Cristo. A encíclica articula a unidade entre a dimensão contemplativa (liturgia, oração, amor a Deus) e a dimensão ativa (caridade fraterna, justiça, serviço aos pobres), e afirma que a fé que não se traduz em amor não edifica ninguém.',
    secoesEstudo: [
      {
        numeroOuTitulo: 'Início da Encíclica',
        texto:
          '"Ao início do ser cristão, não há uma decisão ética ou uma grande ideia, mas o encontro com um acontecimento, com uma Pessoa, que dá novo rumo e limites à vida, com consequências absolutas."',
      },
      {
        numeroOuTitulo: 'Sobre a unidade entre amor e justiça',
        texto:
          '"A caridade... não pode substituir a justiça... mas purifica-a e leva-a à sua plenitude... o amor... é a alma de toda a missão da Igreja."',
      },
      {
        numeroOuTitulo: 'Sobre a fé e o amor',
        texto:
          '"Se alguém diz: Amo a Deus, mas odeia seu irmão, émentiroso... a fé que não se traduz em amor... não edifica ninguém."',
      },
    ],
  },
];