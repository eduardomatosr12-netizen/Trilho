export interface DiaNovena {
  dia: number;
  titulo: string;
  meditacao: string;
  suplica: string;
}

export interface Novena {
  id: string;
  titulo: string;
  subtitulo: string;
  oracaoInicial: string;
  oracaoFinal: string;
  dias: DiaNovena[];
}

/* ============================================================================
   5 NOVENAS CATÓLICAS TRADICIONAIS COMPLETAS (9 dias cada)
   Texto em português, 100% offline
   ============================================================================ */

export const NOVENAS_CATOLICAS: Novena[] = [
  /* =========================================================================
     NOVENA DE Nossa Senhora Aparecida
     ========================================================================= */
  {
    id: 'novena-aparecida',
    titulo: 'Novena de Nossa Senhora Aparecida',
    subtitulo: 'A Mãe da Igreja e Proteção sobre as Famílias',
    oracaoInicial: `Senhora Aparecida, Rainha da África,
Mãe da Igreja Católica,
Mãe da comunidade cristã,
Túnia da Igreja,
Túnia da fidelidade,
Túnia da esperança,
Pai nosso que fostes,
Nossa Senhora Aparecida,
Nossa Senhora Aparecida,
Nossa Senhora Aparecida,
Nossa Senhora Aparecida,
Nossa Senhora Aparecida,
Amém.`,
    oracaoFinal: `Nossa Senhora Aparecida,
Rainha da Paz,
Rainha da Fé,
Rainha da Esperança,
Interceda para nós junto ao Senhor Deus.
Amém.`,
    dias: [
      {
        dia: 1,
        titulo: 'O Milagre da Pesca no Rio Paraíba',
        meditacao: `No dia 13 de outubro de 1755, Padre José de Anchieta, com uma pequena colmeia de apiários, plantou uma cerca no estuário do Rio Paraíba. Pediu às autoridades que permitissem a construção de uma capela. Diante da falta de recursos, perdoou-lhes a recusa inicial e propôs a imagem de Nossa Senhora Aparecida como sítio de culto.`,
        suplica: `Nossa Senhora Aparecida, que surgiste naquele rio para salvar os que caminhavam por caminhos estreitos, ensina-nos a ter fé em situações aparentemente sem saída. Que a tua presença transforme os nossos esforços em milagres. Amêm.`
      },
      {
        dia: 2,
        titulo: 'A Maternidade Espiritual',
        meditacao: `Nossa Senhora Aparecida não apenas apareceu como uma figura de piedade, mas se revelou como uma mãe que cuida de cada um de nossos filhos. Naquela mesma capela, cresceu a Comunidade de Nossa Senhora Aparecida, que se tornou um dos maiores santuários da Igreja Católica no Brasil.`,
        suplica: `Nossa Senhora Aparecida, Mãe da Igreja, mata que nos acolhes com o coração aberto. Ensina-nos a reconhecer a tua maternidade não apenas em São Gonçalo, mas em cada um de nós. Interceda pelo nosso povo. Amêm.`
      },
      {
        dia: 3,
        titulo: 'A Proteção sobre as Famílias',
        meditacao: `Filhas e filhos de Nossa Senhora Aparecida, que ela vos protege como uma mãe protege seu filho mais amado. Na capela, crianças corriam para a imagem, casais buscavam a tua intercessão, e doentes sussurravam seu nome em oração.`,
        suplica: `Nossa Senhora Aparecida, túnia que proteges os que te invocam, abriga-nos na tua manta de graça. Protege as famílias que te buscam, os casais que te pedem proteção, e as crianças que te desenham no coração. Amêm.`
      },
      {
        dia: 4,
        titulo: 'A Fé que Abre Caminhos',
        meditacao: `Quando a fé se estende, até os rios se tornam margem. Nossa Senhora Aparecida abriu caminho para a evangelização do Brasil. Ela mostrou que a simplicidade do povo pode ser instrumento da glória de Deus.`,
        suplica: `Nossa Senhora Aparecida, que confiaste a tua mensagem ao povo sencillo, fortalece nossa fé. Faz que a nossa confiança em ti abra caminhos onde não há caminho. Amêm.`
      },
      {
        dia: 5,
        titulo: 'A Esperança no Crescimento da Igreja',
        meditacao: `De 1755 até hoje, milhões de fiéis têm peregrinado a Capela de Nossa Senhora Aparecida. Cada passo é um testemunho de fé, cada oração uma promessa de resposta divina.`,
        suplica: `Nossa Senhora Aparecida, fonte de vida, faze que a nossa esperança cresça como a tua glória no Brasil. Dá-nos coragem para sermos evangelizadores em nossas terras. Amêm.`
      },
      {
        dia: 6,
        titulo: 'A Graça do Perdão',
        meditacao: `Nossa Senhora Aparecida, que perdoou a negação inicial dos recursos, ensinou que a graça de Deus supera as obstáculos humanos. Hoje, pedimos também a tua intercessão pelo perdão.`,
        suplica: `Nossa Senhora Aparecida, que conheces a dor do perdão, interceda por nós que carregamos máscaras de culpa. Transforma nossos erros em crescimento, nossos choros em alegria. Amêm.`
      },
      {
        dia: 7,
        titulo: 'A Luz da Fé no Caminho',
        meditacao: `Nossa Senhora Aparecida é a luz que ilumina os caminhos da fé. Quando as trevas da descrença ameaçam, ela aparece para nos guiar de volta ao caminho da verdade.`,
        suplica: `Nossa Senhora Aparecida, que é a estrela do mar para os navegantes, conduz-nos por cima das águas escuras da confusão. Dá-nos a clareza que só o teu amor pode dar. Amêm.`
      },
      {
        dia: 8,
        titulo: 'A União na Diversidade',
        meditacao: `A Capela de Nossa Senhora Aparecida reúne pessoas de todas as raças, todas as etnias, todas as tradições. Nossa Senhora é a ponte que une o Brasil.`,
        suplica: `Nossa Senhora Aparecida, que foste revelada para o povo da Brazil, une-nos entre-nos. Que a tua presença facilite a convivência entre diferentes povos, culturas e crenças. Amêm.`
      },
      {
        dia: 9,
        titulo: 'A Promessa Cumprida',
        meditacao: `Nove dias, nove graus de fé, nove promessas cumpridas. Nossa Senhora Aparecida nos concedeu não apenas uma capela, mas uma mãe que nos guia até o Reino dos Céus.`,
        suplica: `Nossa Senhora Aparecida, rainha do Brasil e mãe da Igreja, recebes-nos na tua glória. Dá-nos a graça de terminar esta novena com o coração agradecido, e que possamos ser, por ti, um dia, também, um caminho para outros. Amém.`
      }
    ]
  },

  /* =========================================================================
     NOVENA DE SÃO JOSE
     ========================================================================= */
  {
    id: 'novena-sao-jose',
    titulo: 'Novena de São José',
    subtitulo: 'Patrono da Igreja e da Família',
    oracaoInicial: `São José, espouse da Virgem Maria,
Pai bondoso da Igreja,
Guardião da Sagrada Família,
 modelo de obediência e silêncio,
 intercede por nós diante de Deus.
 Amém.`,
    oracaoFinal: `São José,
Santo patrono da Igreja,
Protetor da famílias,
Peça ao Senhor por nós.
Amém.`,
    dias: [
      {
        dia: 1,
        titulo: 'Obediência Silenciosa',
        meditacao: `São José, homem simples e fiel, obedeceu à vontade de Deus em silêncio. Quando a anúncio do Salvador lhe foi revelado, aceitou a missão de proteger a Virgem Maria e crer na plenitude do plano divino.`,
        suplica: `São José, que vives em silêncio a vontade de Deus, ensina-nos a ter fé em seus planos. Dá-nos a graça de obedecer, mesmo quando não entendemos o caminho. Amêm.`
      },
      {
        dia: 2,
        titulo: 'A Santificação do Trabalho',
        meditacao: `São José era um carpinteiro. Seu trabalho manual era honesto, digno, e servia à glória de Deus. Cada trabalho bem feito é uma oferenda a Deus.`,
        suplica: `São José, que trabalhaste com as mãos para o sustento, torna sagrado o nosso esforço. Que possamos ver em cada tarefa ação divina. Amêm.`
      },
      {
        dia: 3,
        titulo: 'A Guarda da Sagrada Família',
        meditacao: `Com os outros membros da Sagrada Família, São José viveu em harmonia e amor. Ele protegeu Jesus e Maria, vivendo a realidade do amor familiar.`,
        suplica: `São José, que foste escolhido para proteger a Sagrada Família, conceda-nos a graça de proteger os nossos entes queridos. Dá-nos coragem para servir. Amêm.`
      },
      {
        dia: 4,
        titulo: 'A Confiança em Deus',
        meditacao: `São José não sabia como resolver os desafios, mas confiou na providência divina. Quando precisou mudar para o Egito, o fez em segredo, com confiança.`,
        suplica: `São José, exemplo de confiança no Senhor, fortalece nossa fé. Em nossas incertezas, mostra-nos que Deus provee onde há fé. Amêm.`
      },
      {
        dia: 5,
        titulo: 'A Proteção na Tempestade',
        meditacao: `Ao ouvir a voz do anjo Gabriel (Lucas 1, 26-38), São José aceitou a missão de proteger a Virgem Maria. A tempestade da desonra foi calma para ele.`,
        suplica: `São José, que foste testemunha da grandeza divina, protege-nos nas tempestades da vida. Dá-nos a serenidade para crer no seu guia. Amêm.`
      },
      {
        dia: 6,
        titulo: 'A Humildade do Povo Escolhido',
        meditacao: `São José viveu como simples trabalhador, sem buscar honrarias. Sua humildade é modelo para todos os fiéis.`,
        suplica: `São José, que fostes humilde servo da Igreja, nos ensina a viver sem vaidade. Corrige-nos quando nos afastamos do caminho da simplicidade. Amêm.`
      },
      {
        dia: 7,
        titulo: 'A Paciência na Vida',
        meditacao: `São José esperou com paciência a alegria da reencarnação de seu Filho. Sua paciência é sinal de fé firme.`,
        suplica: `São José, que fostes paciente em todas as tua vida, dá-nos a graça de esperar em Deus. Ensina-nos que a paciência é semente da alegria. Amêm.`
      },
      {
        dia: 8,
        titulo: 'A Oração com a Família',
        meditacao: `Com a família viva em oração, São José encontrava a paz. Ele era um homem de oração constante, que aprendia a meditar na vida de Jesus.`,
        suplica: `São José, que vives com a Virgem e com Jesus na oração, ensinha-nos a viver em comunhão familiar. Dá-nos coragem para rezar unidos. Amêm.`
      },
      {
        dia: 9,
        titulo: 'A Bênção Final',
        meditacao: `São José nasceu e morreu em paz, com a certeza de que a Virgem Maria e Jesus estavam em Seu cuidado. Sua bênção acompanha sempre a Igreja.`,
        suplica: `São José, que fostes levado ao céu por Jesus, recebe-nos na tua glória. Dá-nos a graça de terminar esta novena com o coração agradecido, e que possamos ser, por ti, um dia, também, um caminho para outros. Amém.`
      }
    ]
  },

  /* =========================================================================
     NOVENA DO ESPÍRITO SANTO
     ========================================================================= */
  {
    id: 'novena-espirito-santo',
    titulo: 'Novena do Espírito Santo',
    subtitulo: 'A Promessa do Paráclito e os Sete Dons',
    oracaoInicial: `Espírito Santo, que fostes enviado do Pai,
Rainha da Igreja,
Guia da verdade,
Luz de toda a vida,
Vem à nossa ajuda.
Amém.`,
    oracaoFinal: `Espírito Santo,
Que foste para a pessoa do Filho,
Para a Igreja, para o mundo,
Dá-nos a graça de viver para ti.
Amém.`,
    dias: [
      {
        dia: 1,
        titulo: 'A Promessa do Paráclito',
        meditacao: `Jesus prometeu enviar o Espírito Santo para continuar a sua obra. Sócio verdadeiro, o Paráclito nos guia, nos consola e nos confere a sabedoria do Reino.`,
        suplica: `Espírito Santo, que fostes prometido pelo Senhor, vem! Dá-nos a graça de reconhecer a tua presença na vida diária. Amêm.`
      },
      {
        dia: 2,
        titulo: 'Sabedoria - A Filosofia da Fé',
        meditacao: `O primeiro dão do Espírito Santo é a Sabedoria. Não é sabedoria humana, mas a capacidade de entender as coisas de Deus com o coração e com a razão.`,
        suplica: `Espírito Santo, que fostes o dão da Sabedoria, ilumina-nos para compreender os mistérios da fé. Dá-nos discernimento para agir conforme a volúnia. Amêm.`
      },
      {
        dia: 3,
        titulo: 'Entendimento - A Claridade da Verdade',
        meditacao: `Com o Entendimento, o Espírito Santo ilumina o coração para compreender a Verdade. Ele nos ajuda a discernir o bem de Deus, o caminho mais reto.`,
        suplica: `Espírito Santo, que fostes o dão do Entendimento, dá-nos clareza para viver a verdade. Afasta de nós toda confusão e ensina-nos a seguir tu. Amêm.`
      },
      {
        dia: 4,
        titulo: 'Conselho - A Direção do Amor',
        meditacao: `O Conselho é a graça que dirige nossos passos e aconselha sobre as melhores opções de vida. É o guia que evita erros e aponta para o bem.`,
        suplica: `Espírito Santo, que fostes nos Conselho, dirige nossos passos. Dá-nos a graça de seguir a tua vontade em todas as nossas decisões. Amêm.`
      },
      {
        dia: 5,
        titulo: 'Fortaleza - A Coragem da Fé',
        meditacao: `O dão da Fortaleza dá coragem para enfrentar provas, resistir à tentação e perseverar na fé. É a capacidade de viver com valentia a cristãidade.`,
        suplica: `Espírito Santo, que fostes o dão da Fortaleza, dá-nos coragem para servir a Deus sem medo. Fortalece-nos contra as tentações e as adversidades. Amêm.`
      },
      {
        dia: 6,
        titulo: 'Ciência - A Capacidade de Ouvir',
        meditacao: `A Ciência é a graça que nos ajuda a ouvir os mistérios da fé com mais clareza. É a capacidade de compreender as verdades da revelação.`,
        suplica: `Espírito Santo, que fostes o dão da Ciência, dá-nos a graça de ouvir o teu clamor no coração. Ensina-nos a reconhecer a tua voz. Amêm.`
      },
      {
        dia: 7,
        titulo: 'Piedade - O Amor que Todos Chama',
        meditacao: `A Piedade é o dão que nos faz amar a Deus por amor próprio, com devoção e carinho. É o sentimento de afeição que nos une ao Criador.`,
        suplica: `Espírito Santo, que fostes o dão da Piedade, faze que nos amemos a Deus por amor. Acende em nossos corações a chama da devoção. Amêm.`
      },
      {
        dia: 8,
        titulo: 'Temor de Deus - A Graça da Humildade',
        meditacao: `O temor de Deus não é medo, mas reconhecimento da santidade do Senhor e da necessidade de reverência. É a humildade que nos mantém no caminho certo.`,
        suplica: `Espírito Santo, que fostes o dão do Temor de Deus, dá-nos a graça da humildade. Mantém-nos na reverência diante da tua glória. Amêm.`
      },
      {
        dia: 9,
        titulo: 'A União nos Espírito',
        meditacao: `Nove dias, nove graus de fé, nove graças recebidas. Unidos no Espírito Santo, somos um só corpo em Cristo. Que a sua vinda seja plena em nossa vida.`,
        suplica: `Espírito Santo, que fostes para nos unir em uma só vontade, consagra-nos à tua glória. Dá-nos a graça de terminar esta novena com o coração agradecido, e que possamos ser, por ti, um dia, também, um caminho para outros. Amém.`
      }
    ]
  },

  /* =========================================================================
     NOVENA DO SACRAMENTO CORAÇÃO DE JESUS
     ========================================================================= */
  {
    id: 'novena-sagrado-coracao',
    titulo: 'Novena do Sagrado Coração de Jesus',
    subtitulo: 'A Misericórdia Infinita e a Reparação dos Pecados',
    oracaoInicial: `Sagradíssimo Coração de Jesus,
Mérito de milhar de abrilhões,
Fonte de misericórdia infinita,
Que foste para nós revelado,
Vem à nossa visita.
Amém.`,
    oracaoFinal: `Sagradíssimo Coração de Jesus,
Que fostes para nós fonte de vida,
Dá-nos a graça de te amar sem limites.
Amém.`,
    dias: [
      {
        dia: 1,
        titulo: 'A Misércia Infinita',
        meditacao: `O Sagrado Coração de Jesus é o símbolo da misericórdia infinita de Deus. Cada chaga, cada chifre, cada chama de amor é um manifesto do encontro com o pecado.`,
        suplica: `Sagradíssimo Coração de Jesus, que vieste ao mundo por amor, acende em nossos corações a chama da tua misericórdia. Não nos abandões na dor. Amêm.`
      },
      {
        dia: 2,
        titulo: 'A Reparação dos Pecados',
        meditacao: `Nosso pecado ofende o Coração de Jesus, mas a graça podem conservar o dano. A oração, a caridade e a paciência são obras de reparação.`,
        suplica: `Sagradíssimo Coração de Jesus, que fostes santificado pelo sangue dos mártires, dá-nos a graça de reparar por nosso pecado. Ensina-nos a viver em paz. Amêm.`
      },
      {
        dia: 3,
        titulo: 'A Mansidão e Humildade',
        meditacao: `O Coração de Jesus é manso e humilde. Não busca vantagem nem justiça própria, mas oferece tudo em confiança no Pai.`,
        suplica: `Sagradíssimo Coração de Jesus, modelo de mansidão, dá-nos a graça de sermos humildes e gentis como tu. Ensina-nos a vencer com amor. Amêm.`
      },
      {
        dia: 4,
        titulo: 'O Amor que Tudo Dá',
        meditacao: `O Coração de Jesus ama sem medidas. Ele se oferece por todos, por bons e por maus, por amigos e por inimigos.`,
        suplica: `Sagradíssimo Coração de Jesus, que viaste por amor, dá-nos a graça de amar sem limites. Que possamos ver em ti o modelo de amor verdadeiro. Amêm.`
      },
      {
        dia: 5,
        titulo: 'O Perdão Eterno',
        meditacao: `Jesus perdoou do pé da cruz. O Coração de Jesus tem capacidade ilimitada de perdão. Que possamos receber e dar perdão.`,
        suplica: `Sagradíssimo Coração de Jesus, fonte de perdão, acende em nossos corações a chama do perdão. Que não guardemos rancor contra os que nos ofendem. Amêm.`
      },
      {
        dia: 6,
        titulo: 'A Graça do Sacrifício',
        meditacao: `O Coração de Jesus nos convida ao sacrifício de amor. Cada ato de caridade, cada silêncio de espera, são oferendas válidas.`,
        suplica: `Sagradíssimo Coração de Jesus, que nos convidas ao sacrifício, dá-nos a graça de oferecer o nosso coração em serviço. Ensina-nos a viver em doação. Amêm.`
      },
      {
        dia: 7,
        titulo: 'A Comunhão com os Justos',
        meditacao: `Os justos da terra estão em comunhão com o Coração de Jesus. São santos, mártires e fiéis que vivem em harmonia com o Criador.`,
        suplica: `Sagradíssimo Coração de Jesus, que comunhades com os justos, dá-nos a graça de andar no caminho da retidão. Ensina-nos a viver para os outros. Amêm.`
      },
      {
        dia: 8,
        titulo: 'A Esperança da Vida Eterna',
        meditacao: `O Coração de Jesus é a promessa da vida eterna. Em Cristo, a morte é vencida, e a esperança do céu nos sustenta.`,
        suplica: `Sagradíssimo Coração de Jesus, que é a fonte da esperança, dá-nos coragem para viver no anticipio do céu. Ensina-nos a não nos afeiçonar ao mundo. Amêm.`
      },
      {
        dia: 9,
        titulo: 'A União com Jesus',
        meditacao: `Nove dias, nove graus de fé, nove graças recebidas. Unidos ao Coração de Jesus, somos transformados em sua imagem. Que a sua graça nos consuma.`,
        suplica: `Sagradíssimo Coração de Jesus, que fostes para nós fonte e sumo pastor, dá-nos a graça de terminar esta novena com o coração agrademento. Que possamos ser, por ti, um dia, também, um caminho para outros. Amém.`
      }
    ]
  },

  /* =========================================================================
     NOVENA DE SANTA TERESINHA DO MENINO JESUS
     (Novena das Rosas)
     ========================================================================= */
  {
    id: 'novena-santa-teresinha',
    titulo: 'Novena de Santa Teresinha do Menino Jesus',
    subtitulo: 'A Pequena Via da Infância Espiritual',
    oracaoInicial: `Santa Teresinha,
Filha de São João Batista,
Filha de Jesus e Maria,
Pequena via da santidade,
Intercede por nós.
Amém.`,
    oracaoFinal: `Santa Teresinha,
Que foste a menina mais santa,
Dá-nos a graça de viver com a simplicidade do pequeno.
Amém.`,
    dias: [
      {
        dia: 1,
        titulo: 'O Abandono Confiante em Deus',
        meditacao: `Santa Teresinha, aos 14 anos, entregou sua vida a Deus com a frase: "Viver para fazer o bem é a única razão para a vida". Abandonou-se à sua vontade divina.`,
        suplica: `Santa Teresinha, que foste a menina que abandonou tudo por Deus, ensina-nos a confiar em sua vontade. Dá-nos o coração do pequeno. Amêm.`
      },
      {
        dia: 2,
        titulo: 'A Simplicidade do Pequeno',
        meditacao: `Teresinha vivia com a simplicidade do pequeno. Não buscava riquezas, nem honrarias, nem poder. Tudo o que fazia era para amar Jesus.`,
        suplica: `Santa Teresinha, modelo de simplicidade, dá-nos a graça de viver como o pequeno. Que possamos encontrar a alegria nas coisas mais simples. Amêm.`
      },
      {
        dia: 3,
        titulo: 'O Amor nas Pequenas Coisas',
        meditacao: `Para Teresinha, cada gesto era um milagre. Um beijo, uma oração, um dedo, tudo era amor. A pequenez foi o caminho da grandeza.`,
        suplica: `Santa Teresinha, que viste a grandiosidade no pequeno, acende em nossos corações a chama do amor. Que possamos viver o dia com gratidão. Amêm.`
      },
      {
        dia: 4,
        titulo: 'O Filme da Vida Santa',
        meditacao: `Teresinha escreveu seu testamento: "Filme da vida santa". Todo dia, escrevia anotações de ações que fez para glorificar a Deus.`,
        suplica: `Santa Teresinha, que foste a filme da santidade, dá-nos a graça de escrever no coração a história do nosso dia. Que possamos viver com testemunho claro. Amêm.`
      },
      {
        dia: 5,
        titulo: 'A Rosagem das Buenas Ações',
        meditacao: `Quando alguém fez algo bom para ela, Teresinha anotava como "rosagem". Cada boa ação plantava uma flor no jardim da alma.`,
        suplica: `Santa Teresinha, que tivesse a flor da bondade, dá-nos a graça de reconhecer as boas ações que vemos. Que possamos ser floricultores do reino. Amêm.`
      },
      {
        dia: 6,
        titulo: 'O Menino Jesus',
        meditacao: `Teresinha teve uma devoção especial ao Menino Jesus. Queria vê-lo em todos os sacrifícios da sua vida. O Menino era a sua fonte de alegria.`,
        suplica: `Santa Teresinha, que amou o Menino Jesus, nos conduz a amar também a nossa infância. Dá-nos a graça de não esquecer a alegria dos pequenos. Amêm.`
      },
      {
        dia: 7,
        titulo: 'A Morte como Certeza',
        meditacao: `Teresinha sabia que a morte era passagem para a vida eterna. Aos 24 anos, disse: "Vou para cima, porque aqui não posso mais viver".`,
        suplica: `Santa Teresinha, que viu a morte com clareza, dá-nos a graça de viver com a certeza da vida eterna. Ensina-nos a não temer, mas viver. Amêm.`
      },
      {
        dia: 8,
        titulo: 'A Eucaristia como Lar',
        meditacao: `Teresinha via a Eucaristia como lar de Jesus. Sua devoção eucarística era profunda, e ela escrevera várias páginas sobre Jesus no pão.`,
        suplica: `Santa Teresinha, que amou a Eucaristia, dá-nos a graça de amar Jesus na Eucaristia. Que possamos viver com ele no lar do coração. Amêm.`
      },
      {
        dia: 9,
        titulo: 'A Santidade Acessível',
        meditacao: `Nove dias, nove graus de fé, nove dias de testemunho. Santa Teresinha nos mostrou que a santidade é acessível a todos, não só aos máximos eruditos.`,
        suplica: `Santa Teresinha, que foste a pequena santíssima, dá-nos a graça de terminar esta novena com o coração agrademento. Que possamos ser, por ti, um dia, também, um caminho para outros. Amém.`
      }
    ]
  }
];