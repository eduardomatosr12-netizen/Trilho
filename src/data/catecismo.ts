export interface ParagrafoCatecismo {
  numero: number;
  titulo?: string;
  texto: string;
}

export interface CapituloCatecismo {
  id: string;
  titulo: string;
  paragrafos: ParagrafoCatecismo[];
}

export interface ParteCatecismo {
  id: string;
  numero: string;
  titulo: string;
  subtitulo: string;
  faixaParagrafos: string;
  capitulos: CapituloCatecismo[];
}

/* ============================================================================
   Catecismo da Igreja Católica (CIC) — 4 Partes (Pilares)
   Textos em português, 100% offline
   ============================================================================ */

export const CATECISMO_PARTES: ParteCatecismo[] = [
  /* =========================================================================
     1ª PARTE: A PROFISSÃO DA FÉ (O Credo — §§ 1–1065)
     ========================================================================= */
  {
    id: 'parte1',
    numero: '1ª Parte',
    titulo: 'A Profissão da Fé',
    subtitulo: 'O Credo',
    faixaParagrafos: '§§ 1–1065',
    capitulos: [
      {
        id: 'parte1-cap1',
        titulo: 'O desejo de Deus',
        paragrafos: [
          {
            numero: 1,
            titulo: 'A vocação do homem',
            texto: 'Deus, infinitamente perfeito e bem-aventurado em si mesmo, em um plano de pura bondade livremente criou o homem para o fazer participar da sua própria bem-aventurança. Por isso, em todos os tempos e em todos os lugares, Deus aproxima-se do homem. Chama o homem a buscá-lo, a conhecê-lo, a amá-lo com todas as suas forças. Convoca todos os homens, dispersos e divididos pelo pecado, à unidade da sua família, a Igreja. Para realizar este desígnio, quando chegou a plenitude dos tempos, Deus enviou o seu Filho como Redentor e Salvador.'
          },
          {
            numero: 27,
            titulo: 'O desejo de Deus escrito no coração do homem',
            texto: 'O desejo de Deus está inscrito no coração do homem, porque o homem foi criado por Deus e para Deus; Deus nunca cessa de atrair o homem a si. Somente em Deus encontrará a verdade e a felicidade que nunca cessa de procurar: \"A dignidade do homem repousa sobretudo no fato de ser chamado à comunhão com Deus. A oferta de dialogar com Deus é dirigida ao homem. Pois, se existir o homem, é porque Deus o criou por amor e por amor o conserva em existência. Não pode viver plenamente segundo a verdade, a menos que reconheça livremente esse amor e se entregue ao seu Criador.\" (Gaudium et spes, 19)'
          },
          {
            numero: 28,
            titulo: 'Caminhos que conduzem a Deus',
            texto: '\"Desde a criação do mundo, as perfeições invisíveis de Deus, seu poder eterno e sua divindade, são visíveis e inteligíveis por meio de suas obras\" (Rm 1, 20). Mas podemos também chegar a conhecer a existência de Deus a partir do homem: a partir de sua abertura ao verdadeiro e ao bom, a partir de sua abertura à beleza, a partir de sua necessidade de felicidade. Esses \"caminhos que conduzem a Deus\" são chamados provas da existência de Deus.'
          },
          {
            numero: 30,
            titulo: 'O homem pode conhecer a Deus pela razão natural',
            texto: '\"A santa Mãe Igreja ensina primeiro e ensina claramente que Deus, princípio e fim de tudo, pode ser conhecido com certeza pela luz natural da razão a partir das coisas criadas\" (Concílio Vaticano I, Dei Filius, 2: DS 3004).'
          },
          {
            numero: 44,
            titulo: 'O homem está em busca de Deus',
            texto: 'Em atos de adoração religiosa, o homem confessa que Deus é o primeiro e o último origem e fim de tudo. \"A religião, por sua natureza, é uma relação do homem com Deus.\" (Santo Tomás de Aquino, Suma Teológica, II-II, q. 81, a. 1).'
          },
          {
            numero: 50,
            titulo: 'Testemunhos da fé',
            texto: 'A Igreja, "povo de Deus peregrino na terra", é a primeira a se submeter ao testemunho da fé. Ela confessa o mesmo mistério de fé que os Apóstolos professaram: "Creio em um só Deus".'
          },
        ],
      },
      {
        id: 'parte1-cap2',
        titulo: 'A Revelação e a Fé',
        paragrafos: [
          {
            numero: 51,
            titulo: 'Deus revela seu mistério',
            texto: '\"Deus, que criou e conserva todas coisas pela sua Palavra, dá aos homens um testemunho permanente de si mesmo nas realidades criadas e, ainda mais, quis abrir o caminho para a revelação sobrenatural, manifestando-se a eles desde o início\" (Dei Verbum, 3).'
          },
          {
            numero: 65,
            titulo: 'A Revelação gradual',
            texto: '\"Deus, que revelou ao homem o seu amor, quis também revelar o seu plano eterno de salvação, preordenado em Cristo, para que todos tivessem acesso ao Pai, pelo Espírito Santo, e fossem feitos participantes da natureza divina\" (Dei Verbum, 2).'
          },
          {
            numero: 74,
            titulo: 'A Revelação se cumpre em Jesus Cristo',
            texto: '\"Deus, depois de ter falado outrora muitas vezes e de muitos modos aos pais pelos profetas, nestes dias, no fim dos tempos, nos falou pelo Filho\" (Hb 1, 1-2). Cristo, o Filho unigênito de Deus feito homem, é a definitiva Palavra do Pai.'
          },
          {
            numero: 80,
            titulo: 'A Sagrada Tradição e a Sagrada Escritura',
            texto: '\"A Sagrada Tradição e a Sagrada Escritura constituem um único sagrado depósito da Palavra de Deus, confiado à Igreja\" (Dei Verbum, 10).'
          },
          {
            numero: 142,
            titulo: 'A fé é um dom de Deus',
            texto: '\"A fé é um dom gratuito de Deus. Para acreditar, é necessário a ajuda interior do Espírito Santo\" (CIC 142).'
          },
          {
            numero: 150,
            titulo: 'A fé é uma adesão pessoal a Deus',
            texto: '\"A fé é uma adesão pessoal do homem a Deus. Ao mesmo tempo, é um livre assentimento a toda a verdade que Deus revelou\" (CIC 150).'
          },
          {
            numero: 166,
            titulo: 'A fé é uma certeza',
            texto: '\"A fé é uma certeza porque se fundamenta na Palavra de Deus, que não pode enganar-se nem ser enganada\" (CIC 166).'
          },
        ],
      },
      {
        id: 'parte1-cap3',
        titulo: 'Creio em Deus Pai, Filho e Espírito Santo',
        paragrafos: [
          {
            numero: 198,
            titulo: 'Creio em Deus Pai',
            texto: '\"Creio em Deus Pai, todo-poderoso, Criador do céu e da terra\". O Pai é a primeira Pessoa da Santíssima Trindade, a fonte eterna do Filho e do Espírito Santo.'
          },
          {
            numero: 234,
            titulo: 'O mistério da Santíssima Trindade',
            texto: '\"O mistério da Santíssima Trindade é o mistério central da fé cristã e da vida cristã. É o mistério de Deus em si mesmo\" (CIC 234).'
          },
          {
            numero: 279,
            titulo: 'A criação',
            texto: '\"No princípio, Deus criou o céu e a terra\" (Gn 1, 1). A criação é a obra comum das três divinas Pessoas.'
          },
          {
            numero: 422,
            titulo: 'Jesus Cristo, o único Salvador',
            texto: '\"Acreditamos e confessamos que Jesus de Nazaré, nascido de uma mulher, judeu da cidade de Nazaré, é o Filho eterno de Deus feito homem\" (CIC 422).'
          },
          {
            numero: 456,
            titulo: 'O Verbo se fez carne',
            texto: '\"A fé no verdadeiro encarnação do Filho de Deus é o sinal distintivo da fé cristã\" (CIC 456). \"O Verbo se fez carne e habitou entre nós\" (Jo 1, 14).'
          },
          {
            numero: 683,
            titulo: 'O Espírito Santo',
            texto: '\"Ninguém pode dizer: \"Jesus é o Senhor\", exceto pelo Espírito Santo\" (1 Cor 12, 3). O Espírito Santo é a terceira Pessoa da Santíssima Trindade, procedente do Pai e do Filho.'
          },
          {
            numero: 748,
            titulo: 'A Igreja',
            texto: '\"A Igreja é, na história, o germe e o início desse reino. Seu desenvolvimento e crescimento são figurados no Novo Testamento por muitas imagens\" (CIC 748).'
          },
          {
            numero: 811,
            titulo: 'A Igreja é uma, santa, católica e apostólica',
            texto: '\"A Igreja é una, santa, católica e apostólica. Estes são os quatro sinais que a distinguem\" (CIC 811).'
          },
          {
            numero: 988,
            titulo: 'A ressurreição dos mortos',
            texto: '\"Acredito na ressurreição da carne e na vida eterna. A ressurreição dos mortos é a esperança dos cristãos\" (CIC 988).'
          },
        ],
      },
    ],
  },
  /* =========================================================================
     2ª PARTE: A CELEBRAÇÃO DO MISTÉRIO CRISTÃO (Os Sacramentos — §§ 1066–1690)
     ========================================================================= */
  {
    id: 'parte2',
    numero: '2ª Parte',
    titulo: 'A Celebração do Mistério Cristão',
    subtitulo: 'Os Sacramentos',
    faixaParagrafos: '§§ 1066–1690',
    capitulos: [
      {
        id: 'parte2-cap1',
        titulo: 'A Liturgia e os Sete Sacramentos',
        paragrafos: [
          {
            numero: 1066,
            titulo: 'A Liturgia é a obra da Santíssima Trindade',
            texto: '\"A Liturgia é a obra de todo o Cristo, Cabeça e Corpo. Nossa Igreja, membro do Corpo de Cristo, participa da ação de Cristo. O Espírito Santo e a Igreja cooperam na celebração da Liturgia\" (CIC 1066).'
          },
          {
            numero: 1113,
            titulo: 'Os sacramentos são ações de Cristo e da Igreja',
            texto: '\"Os sacramentos são \"poderes\" que provêm do Corpo de Cristo, que é sempre vivo e vivificante. São ações do Espírito Santo agindo em seu Corpo, que é a Igreja\" (CIC 1113).'
          },
          {
            numero: 1127,
            titulo: 'Celebrados dignamente, os sacramentos conferem a graça que significam',
            texto: '\"Celebrados dignamente na fé, os sacramentos conferem a graça que significam. Eles são eficazes porque neles é Cristo mesmo quem atua\" (CIC 1127).'
          },
          {
            numero: 1210,
            titulo: 'O Cristo instituiu os sacramentos',
            texto: '\"Cristo instituiu os sete sacramentos da nova lei: Batismo, Confirmação (ou Crisma), Eucaristia, Penitência, Unção dos Enfermos, Ordem Sagrada e Matrimônio. Os sete sacramentos tocam todos os estágios e todos os momentos importantes da vida cristã\" (CIC 1210).'
          },
        ],
      },
      {
        id: 'parte2-cap2',
        titulo: 'Sacramentos da Iniciação Cristã: Batismo, Crisma e Eucaristia',
        paragrafos: [
          {
            numero: 1213,
            titulo: 'O Batismo',
            texto: '\"O Santo Batismo é o fundamento de toda a vida cristã, a porta de entrada à vida no Espírito (vitae spiritualis ianua), e o acesso que abre aos outros sacramentos\" (CIC 1213).'
          },
          {
            numero: 1262,
            titulo: 'Os efeitos do Batismo',
            texto: '\"Os diferentes efeitos do Batismo são significados pelos elementos perceptíveis do rito sacramental. A imersão na água simboliza não só a morte e a purificação, mas também a regeneração e a renovação. Assim, são os dois efeitos principais: a purificação dos pecados e o nascimento novo no Espírito Santo\" (CIC 1262).'
          },
          {
            numero: 1285,
            titulo: 'A Confirmação (Crisma)',
            texto: '\"O Batismo, a Eucaristia e o sacramento da Confirmação constituem juntos os \"sacramentos da iniciação cristã\", cuja unidade deve ser salvaguardada. Deve-se explicar aos fiéis que a recepção do sacramento da Confirmação é necessária para a consumação da graça batismal\" (CIC 1285).'
          },
          {
            numero: 1302,
            titulo: 'O efeito da Confirmação',
            texto: '\"O efeito especial do sacramento da Confirmação é a efusão do Espírito Santo, como outrora foi concedido aos apóstolos no dia de Pentecostes\" (CIC 1302).'
          },
          {
            numero: 1322,
            titulo: 'A Eucaristia',
            texto: '\"A santíssima Eucaristia completa a iniciação cristã. Aqueles que foram elevados à dignidade do sacerdócio real pelo Batismo e configurados mais profundamente a Cristo pela Confirmação participam com toda a comunidade do sacrifício do Senhor por meio da Eucaristia\" (CIC 1322).'
          },
          {
            numero: 1324,
            titulo: 'A Eucaristia é \"fonte e ápice de toda a vida cristã\"',
            texto: '\"A santíssima Eucaristia é o resumo e a síntoma de nossa fé: \"Nosso modo de pensar está atraído para a Eucaristia e a Eucaristia confirma nosso modo de pensar\" (São Irineu)\" (CIC 1324).'
          },
          {
            numero: 1374,
            titulo: 'A presença real de Cristo na Eucaristia',
            texto: '\"No santíssimo sacramento da Eucaristia \"estão contidos, verdadeira, real e substancialmente, o corpo e o sangue, juntamente com a alma e a divindade de nosso Senhor Jesus Cristo, e, portanto, o Cristo todo inteiro\" (CIC 1374).'
          },
          {
            numero: 1406,
            titulo: 'A Eucaristia é memorial da Páscoa de Cristo',
            texto: '\"A celebração eucarística é sempre memorial da Páscoa de Cristo, memorial de sua paixão, morte, ressurreição e glorificação\" (CIC 1406).'
          },
        ],
      },
      {
        id: 'parte2-cap3',
        titulo: 'Sacramentos de Cura e Serviço: Penitência/Confissão, Unção, Ordem e Matrimônio',
        paragrafos: [
          {
            numero: 1422,
            titulo: 'A Penitência',
            texto: '\"Aqueles que se aproximam do sacramento da Penitência obtêm do Pai da misericórdia o perdão da ofensa feita a Ele e, ao mesmo tempo, reconciliam-se com a Igreja, que feriram por seus pecados e que, pela caridade, pelo exemplo e pela oração, trabalha para sua conversão\" (CIC 1422).'
          },
          {
            numero: 1440,
            titulo: 'O Sacramento da Penitência é um ato de justiça e de misericórdia',
            texto: '\"O sacramento da Penitência é, ao mesmo tempo, um ato de justiça e de misericórdia. Justiça porque pede ao penitente que se examine, reconheça e confesse seus pecados; misericórdia porque Deus, no sacramento, perdoa e acolhe\" (CIC 1440).'
          },
          {
            numero: 1456,
            titulo: 'A confissão dos pecados graves',
            texto: '\"Todos os fiéis que atingiram a idade de discernimento são obrigados a confessar fielmente seus pecados graves pelo menos uma vez por ano\" (CIC 1456).'
          },
          {
            numero: 1499,
            titulo: 'A Unção dos Enfermos',
            texto: '\"O sacramento da Unção dos Enfermos tem por objetivo conferir uma graça especial ao cristão que encontra as dificuldades inerentes ao estado de doença grave ou velhice\" (CIC 1499).'
          },
          {
            numero: 1536,
            titulo: 'A Ordem Sagrada',
            texto: '\"A Ordem Sagrada é o sacramento pelo qual a missão confiada por Cristo aos seus apóstolos continua a ser exercida na Igreja até o fim dos tempos: é, portanto, o sacramento do ministério apostólico\" (CIC 1536).'
          },
          {
            numero: 1601,
            titulo: 'O Matrimônio',
            texto: '\"A comunhão de amor entre o homem e a mulher é imagem da absoluta e infindável fidelidade com a qual Deus ama o homem, selada no sangue da Aliança de Cristo\" (CIC 1601).'
          },
          {
            numero: 1641,
            titulo: 'O consentimento nos matrimônio',
            texto: '\"O consentimento pelo qual os esposos se entregam mútua e definitivamente um ao outro revela a natureza e o sentido do matrimônio\" (CIC 1641).'
          },
        ],
      },
    ],
  },
  /* =========================================================================
     3ª PARTE: A VIDA EM CRISTO (Os Mandamentos e a Moral — §§ 1691–2557)
     ========================================================================= */
  {
    id: 'parte3',
    numero: '3ª Parte',
    titulo: 'A Vida em Cristo',
    subtitulo: 'Os Mandamentos e a Moral',
    faixaParagrafos: '§§ 1691–2557',
    capitulos: [
      {
        id: 'parte3-cap1',
        titulo: 'A Dignidade da Pessoa Humana, Liberdade e Graça',
        paragrafos: [
          {
            numero: 1691,
            titulo: 'A vida cristã é vida no Espírito Santo',
            texto: '\"Cristo, pelo seu Espírito, comunica aos seus irmãos e irmãs a sua graça e a sua santidade. Por isso, a vida cristã é uma vida no Espírito Santo\" (CIC 1691).'
          },
          {
            numero: 1700,
            titulo: 'A dignidade da pessoa humana',
            texto: '\"A dignidade da pessoa humana está fundamentada no fato de que ela foi criada à imagem e semelhança de Deus\" (CIC 1700).'
          },
          {
            numero: 1730,
            titulo: 'A liberdade',
            texto: '\"Deus criou o homem como um ser racional, conferindo-lhe a dignidade de uma pessoa que pode iniciar e controlar suas próprias ações. \"Deus quis deixar o homem sob o poder de seu próprio conselho\" (Eclo 15, 14)\" (CIC 1730).'
          },
          {
            numero: 1776,
            titulo: 'A consciência moral',
            texto: '\"No íntimo de sua consciência, o homem descobre uma lei que não lhe foi imposta por si mesmo, mas que deve obedecer. Essa voz, que o chama sempre a amar e a fazer o bem e a evitar o mal, ressoa no seu coração no momento oportuno... Pois o homem tem na sua coração uma lei inscrita por Deus... A consciência é o núcleo mais secreto e o sagrário do homem, onde ele está a sós com Deus, cuja voz ecoa em sua intimidade\" (CIC 1776).'
          },
          {
            numero: 1803,
            titulo: 'As virtudes humanas',
            texto: '\"Tudo o que é verdadeiro, tudo o que é nobre, tudo o que é justo, tudo o que é puro, tudo o que é amável, tudo o que é digno de apreço, se houver alguma excelência e se houver algo digno de louvor, pensai nessas coisas\" (Fl 4, 8)\" (CIC 1803).'
          },
          {
            numero: 1812,
            titulo: 'A esperança cristã',
            texto: '\"A esperança é a virtude teologal pela qual desejamos e esperamos de Deus a vida eterna como nossa felicidade, confiando nas promessas de Cristo e contando com a ajuda da graça do Espírito Santo para merecê-la\" (CIC 1812).'
          },
          {
            numero: 1846,
            titulo: 'O pecado',
            texto: '\"O pecado é uma ofensa contra a razão, a verdade e a reta consciência; é uma falta pelo amor próprio, pelo desprezo do verdadeiro bem. É um ato, uma palavra ou um desejo contrário à lei eterna\" (CIC 1846).'
          },
          {
            numero: 1987,
            titulo: 'A graça',
            texto: '\"A graça é o favor, a ajuda gratuita e imerecida que Deus nos dá para responder à sua vocação de nos tornarmos filhos de Deus, filhos adotivos, participantes da natureza divina e da vida eterna\" (CIC 1987).'
          },
        ],
      },
      {
        id: 'parte3-cap2',
        titulo: 'Os Dez Mandamentos — Amor a Deus e ao Próximo',
        paragrafos: [
          {
            numero: 2052,
            titulo: 'O Décalogo',
            texto: '\"Deus revelou todos os seus preceitos, dizendo: \"Eu sou o Senhor teu Deus, que te tirou da terra do Egito, da casa da servidão\". Os Dez Mandamentos são um caminho de vida\" (CIC 2052).'
          },
          {
            numero: 2083,
            titulo: 'Primeiro Mandamento: Amar a Deus sobre todas as coisas',
            texto: '\"Amar a Deus com todo o coração, com toda a alma e com toda a força\" (Dt 6, 5). Este é o primeiro e grande mandamento.'
          },
          {
            numero: 2142,
            titulo: 'Segundo Mandamento: Não tomar o nome de Deus em vão',
            texto: '\"O segundo mandamento proíbe o abuso do nome de Deus, ou seja, mencioná-lo de forma inadequada, fazer um juramento falso\" (CIC 2142).'
          },
          {
            numero: 2168,
            titulo: 'Terceiro Mandamento: Santificar o domingo',
            texto: '\"O domingo deve ser santificado com a oração comum, a participação na Santa Missa e o repouso servil\" (CIC 2168).'
          },
          {
            numero: 2196,
            titulo: 'Quarto Mandamento: Honrar o pai e a mãe',
            texto: '\"Honra teu pai e tua mãe, para que tenhas longa vida na terra\" (Ex 20, 12).'
          },
          {
            numero: 2258,
            titulo: 'Quinto Mandamento: Não matarás',
            texto: '\"Não matarás\" (Ex 20, 13). A vida humana é sagrada porque desde o seu início envolve a ação criadora de Deus e permanece em relação especial com o Criador, seu único fim.'
          },
          {
            numero: 2331,
            titulo: 'Sexto Mandamento: Não cometer adultério',
            texto: '\"O homem e a mulher foram criados \"à imagem de Deus\"... \"masculino e feminino os criou\" (Gn 1, 27). Cristo veio para restaurar a ordem original da criação\" (CIC 2331).'
          },
          {
            numero: 2401,
            titulo: 'Sétimo Mandamento: Não furtarás',
            texto: '\"O sétimo mandamento proíbe usurpar o bem do próximo. O bem dos bens criados foi confiado pelo Criador à administração dos homens\" (CIC 2401).'
          },
          {
            numero: 2464,
            titulo: 'Oitavo Mandamento: Não levantar falso testemunho',
            texto: '\"O oitavo mandamento proíbe a falsidade. \"Falsificar o testemunho é um ato de desprezo para com o próximo\" (CIC 2464).'
          },
          {
            numero: 2514,
            titulo: 'Nono Mandamento: Não desejar a mulher do próximo',
            texto: '\"A batalha contra a concupiscência envolve a purificação do coração e a prática da temperança\" (CIC 2514).'
          },
          {
            numero: 2534,
            titulo: 'Décimo Mandamento: Não cobiçar os bens do próximo',
            texto: '\"O décimo mandamento proíbe a cobiça e a avareza, nascidas da paixão possessiva pelos bens do próximo\" (CIC 2534).'
          },
        ],
      },
    ],
  },
  /* =========================================================================
     4ª PARTE: A ORAÇÃO CRISTÃ (A Vida de Oração e o Pai-Nosso — §§ 2558–2865)
     ========================================================================= */
  {
    id: 'parte4',
    numero: '4ª Parte',
    titulo: 'A Oração Cristã',
    subtitulo: 'A Vida de Oração e o Pai-Nosso',
    faixaParagrafos: '§§ 2558–2865',
    capitulos: [
      {
        id: 'parte4-cap1',
        titulo: 'O que é a Oração e a Tradição da Oração',
        paragrafos: [
          {
            numero: 2558,
            titulo: 'O que é a oração',
            texto: '\"\"Grande mistério da oração!\", exclama Santa Teresa. A oração é a elevação da alma a Deus ou a petition de bens convenientes a Deus de acordo com a sua vontade. É sempre um dom de Deus que vem ao encontro da petição humana\" (CIC 2558).'
          },
          {
            numero: 2559,
            titulo: 'A oração como relação com Deus',
            texto: '\"\"Oração é a elevação da mente a Deus ou a petição de bens convenientes a Deus\" (São João Damasceno, De fide orthodoxa, 3, 24)\" (CIC 2559).'
          },
          {
            numero: 2564,
            titulo: 'A oração na vida de fé',
            texto: '\"A oração é a vida do novo coração. Deveria animar-nos em cada momento. Mas muitas vezes esquecemos Aquele que é nossa vida e nossa paz\" (CIC 2564).'
          },
          {
            numero: 2623,
            titulo: 'A oração de ação de graças',
            texto: '\"A ação de graças caracteriza a oração da Igreja que, celebrando a Eucaristia, revela e se comunica mais plenamente\" (CIC 2623).'
          },
          {
            numero: 2697,
            titulo: 'A oração na vida cristã',
            texto: '\"\"Ora sem cessar\", diz o Apóstolo (1 Ts 5, 17).\" (CIC 2697).'
          },
          {
            numero: 2700,
            titulo: 'A oração vocal',
            texto: '\"A oração vocal é a oração que usa as palavras, seja mentalmente ou em voz alta\" (CIC 2700).'
          },
          {
            numero: 2709,
            titulo: 'A meditação',
            texto: '\"A meditação é uma busca. A mente procura compreender o porquê e o como da vida cristã, a fim de aderir e responder ao que o Senhor está pedindo\" (CIC 2709).'
          },
          {
            numero: 2725,
            titulo: 'A oração contemplativa',
            texto: '\"A oração contemplativa é a simples expressão do mistério de oração. É um olhar de fé fixo em Jesus, uma atenção à Palavra de Deus, um silêncio de amor\" (CIC 2725).'
          },
        ],
      },
      {
        id: 'parte4-cap2',
        titulo: 'A Oração do Senhor: Pai-Nosso',
        paragrafos: [
          {
            numero: 2759,
            titulo: 'Jesus ensina a orar',
            texto: '\"\"Quando orardes, dizei: Pai\" (Lc 11, 2). Jesus nos ensina a orar com o Pai-Nosso\" (CIC 2759).'
          },
          {
            numero: 2777,
            titulo: 'O Pai-Nosso é a oração dos filhos',
            texto: '\"O Pai-Nosso é realmente \"a síntese de todo o evangelho\" (Tertuliano, De oratione, 1)\" (CIC 2777).'
          },
          {
            numero: 2803,
            titulo: 'Santificado seja o vosso nome',
            texto: '\"\"Santificado seja o vosso nome\" (Mt 6, 9). O nome do Pai é santo\" (CIC 2803).'
          },
          {
            numero: 2807,
            titulo: 'Venha o vosso reino',
            texto: '\"\"Venha a nós vosso Reino\" (Mt 6, 10). O Reino de Deus vem na pessoa de Cristo\" (CIC 2807).'
          },
          {
            numero: 2816,
            titulo: 'Seja feita a vossa vontade',
            texto: '\"\"Seja feita a vossa vontade, assim na terra como no céu\" (Mt 6, 10)\" (CIC 2816).'
          },
          {
            numero: 2822,
            titulo: 'O pão nosso de cada dia',
            texto: '\"\"Dai-nos hoje o nosso pão de cada dia\" (Mt 6, 11)\" (CIC 2822).'
          },
          {
            numero: 2828,
            titulo: 'Perdoai as nossas ofensas',
            texto: '\"\"Perdoai-nos as nossas dívidas, assim como nós perdoamos aos nossos devedores\" (Mt 6, 12)\" (CIC 2828).'
          },
          {
            numero: 2838,
            titulo: 'Não nos deixeis cair em tentação',
            texto: '\"\"E não nos deixeis cair em tentação\" (Mt 6, 13)\" (CIC 2838).'
          },
          {
            numero: 2846,
            titulo: 'Mas livrai-nos do mal',
            texto: '\"\"Mas livrai-nos do mal\" (Mt 6, 13). O último pedido do Pai-Nosso tem por objeto o Maligno\" (CIC 2846).'
          },
          {
            numero: 2850,
            titulo: 'O Amém final',
            texto: '\"O Amém final confirma o primeiro, ou seja, o \"nosso Pai\": podemos adorá-lo e amá-lo como Pai, graças ao Filho nos batizados no Espírito\" (CIC 2850).'
          },
        ],
      },
    ],
  },
];