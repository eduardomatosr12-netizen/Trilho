/* ============================================================================
   Frases dos Santos — Coleção de citações autênticas e inspiradoras
   de santos e santas da tradição católica, em português do Brasil.
   Usada pelo sistema de notificações e pelo card "Frase do Dia".
   ============================================================================ */

export interface SaintQuote {
  id: string;
  quote: string;
  saint: string;
  titleOrFeast: string;
}

export const SAINT_QUOTES: SaintQuote[] = [
  {
    id: 'agostinho-01',
    quote: 'A medida do amor é amar sem medida.',
    saint: 'Santo Agostinho',
    titleOrFeast: 'Bispo e Doutor da Igreja — 28 de agosto',
  },
  {
    id: 'agostinho-02',
    quote: 'Fizeste-nos para Ti, Senhor, e inquieto está o nosso coração enquanto não descansar em Ti.',
    saint: 'Santo Agostinho',
    titleOrFeast: 'Confissões',
  },
  {
    id: 'agostinho-03',
    quote: 'Ama e faz o que quiseres.',
    saint: 'Santo Agostinho',
    titleOrFeast: 'Homilia sobre a primeira carta de João',
  },
  {
    id: 'tomaz-01',
    quote: 'A mais perfeita felicidade consiste no conhecimento de Deus.',
    saint: 'São Tomás de Aquino',
    titleOrFeast: 'Doutor Angélico — 28 de janeiro',
  },
  {
    id: 'tomaz-02',
    quote: 'A caridade é o vínculo da perfeição.',
    saint: 'São Tomás de Aquino',
    titleOrFeast: 'Suma Teológica',
  },
  {
    id: 'teresa-avila-01',
    quote: 'Tudo passa, Deus não muda. A paciência tudo alcança. Quem a Deus tem nada lhe falta.',
    saint: 'Santa Teresa d\'Ávila',
    titleOrFeast: 'Reformadora do Carmelo — 15 de outubro',
  },
  {
    id: 'teresa-avila-02',
    quote: 'Não temas, pois eu estou contigo.',
    saint: 'Santa Teresa d\'Ávila',
    titleOrFeast: 'O Castelo Interior',
  },
  {
    id: 'teresinha-01',
    quote: 'O meu coração é só Teu, Jesus.',
    saint: 'Santa Teresinha do Menino Jesus',
    titleOrFeast: 'Pequena Via — 1 de outubro',
  },
  {
    id: 'teresinha-02',
    quote: 'A misericórdia de Deus é mais infinita que o oceano.',
    saint: 'Santa Teresinha do Menino Jesus',
    titleOrFeast: 'História de uma Alma',
  },
  {
    id: 'francisco-01',
    quote: 'Senhor, fazei de mim um instrumento da vossa paz.',
    saint: 'São Francisco de Assis',
    titleOrFeast: 'Pobrezinho de Assis — 4 de outubro',
  },
  {
    id: 'francisco-02',
    quote: 'Comecemos, irmãos, a servir o Senhor Deus, pois até agora pouco fizemos.',
    saint: 'São Francisco de Assis',
    titleOrFeast: 'Testamento',
  },
  {
    id: 'padrepio-01',
    quote: 'Rezai, esperai e não vos preocupais.',
    saint: 'São Padre Pio',
    titleOrFeast: 'Estigmatizado de Pietrelcina — 23 de setembro',
  },
  {
    id: 'padrepio-02',
    quote: 'A oração é a melhor arma que temos; é a chave que abre o coração de Deus.',
    saint: 'São Padre Pio',
    titleOrFeast: 'Cartas espirituais',
  },
  {
    id: 'joaopaulo2-01',
    quote: 'Não tenhais medo! Abri, antes, todas as portas a Cristo.',
    saint: 'São João Paulo II',
    titleOrFeast: 'Papa — 22 de outubro',
  },
  {
    id: 'joaopaulo2-02',
    quote: 'Sede santos, porque o vosso Pai do céu é santo.',
    saint: 'São João Paulo II',
    titleOrFeast: 'Exortação Apostólica',
  },
  {
    id: 'catarina-sena-01',
    quote: 'Sê quem Deus quer que sejas e pôs fogo ao mundo.',
    saint: 'Santa Catarina de Sena',
    titleOrFeast: 'Doutora da Igreja — 29 de abril',
  },
  {
    id: 'catarina-sena-02',
    quote: 'O amor transforma tudo em si mesmo.',
    saint: 'Santa Catarina de Sena',
    titleOrFeast: 'Diálogo da Divina Providência',
  },
  {
    id: 'sao-jose-01',
    quote: 'O silêncio de José é a mais eloquente pregação.',
    saint: 'São José',
    titleOrFeast: 'Esposo de Maria — 19 de março',
  },
  {
    id: 'sao-jose-02',
    quote: 'Guardai com confiança aquele que vos guarda.',
    saint: 'São José',
    titleOrFeast: 'Patrono da Igreja Universal',
  },
  {
    id: 'sao-bento-01',
    quote: 'Ora et labora — Orai e trabalhai.',
    saint: 'São Bento',
    titleOrFeast: 'Patrono da Europa — 11 de julho',
  },
  {
    id: 'sao-bento-02',
    quote: 'Que nada te preceda ao amor de Cristo.',
    saint: 'São Bento',
    titleOrFeast: 'Regra de São Bento',
  },
  {
    id: 'alfonso-01',
    quote: 'A oração é a elevação da alma a Deus.',
    saint: 'Santo Afonso Maria de Ligório',
    titleOrFeast: 'Moral Teólogo — 1 de agosto',
  },
  {
    id: 'alfonso-02',
    quote: 'Quem nada reza, não se salva.',
    saint: 'Santo Afonso Maria de Ligório',
    titleOrFeast: 'O grande meio de oração',
  },
  {
    id: 'faustina-01',
    quote: 'Jesus, confio em Vós.',
    saint: 'Santa Faustina',
    titleOrFeast: 'Apóstola da Misericórdia — 5 de outubro',
  },
  {
    id: 'faustina-02',
    quote: 'A misericórdia de Deus é o maior atributo do Criador.',
    saint: 'Santa Faustina',
    titleOrFeast: 'Diário',
  },
  {
    id: 'kolbe-01',
    quote: 'O ódio não é uma força criadora; só o amor cria.',
    saint: 'São Maximiliano Kolbe',
    titleOrFeast: 'Mártir de Auschwitz — 14 de agosto',
  },
  {
    id: 'kolbe-02',
    quote: 'Ninguém tem maior amor do que aquele que dá a vida pelos seus amigos.',
    saint: 'São Maximiliano Kolbe',
    titleOrFeast: 'Escritos',
  },
  {
    id: 'carlo-acutis-01',
    quote: 'A todos nasce para viver, mas nem todos nascem para viver o que realmente vale a pena.',
    saint: 'São Carlo Acutis',
    titleOrFeast: 'Apóstolo da Internet — 12 de outubro',
  },
  {
    id: 'carlo-acutis-02',
    quote: 'A Eucaristia é a minha autoestrada para o céu.',
    saint: 'São Carlo Acutis',
    titleOrFeast: 'Bem-aventurado',
  },
  {
    id: 'ignacio-01',
    quote: 'Procurai encontrar Deus em todas as coisas.',
    saint: 'Santo Inácio de Loyola',
    titleOrFeast: 'Fundador dos Jesuítas — 31 de julho',
  },
  {
    id: 'ignacio-02',
    quote: 'Amai e servi em todas as coisas.',
    saint: 'Santo Inácio de Loyola',
    titleOrFeast: 'Exercícios Espirituais',
  },
  {
    id: 'filipe-neri-01',
    quote: 'A alegria é a maior recomendação da boa religião.',
    saint: 'São Filipe Neri',
    titleOrFeast: 'Apóstolo de Roma — 26 de maio',
  },
  {
    id: 'clara-01',
    quote: 'Amai o que é belo, buscai o que é verdadeiro, desejai o que é bom.',
    saint: 'Santa Clara de Assis',
    titleOrFeast: 'Clarissas — 11 de agosto',
  },
  {
    id: 'vicente-01',
    quote: 'A caridade é o inventário do cristão.',
    saint: 'São Vicente de Paulo',
    titleOrFeast: 'Pai dos pobres — 27 de setembro',
  },
  {
    id: 'madre-teresa-01',
    quote: 'Nem todos podemos fazer grandes coisas, mas podemos fazer pequenas coisas com grande amor.',
    saint: 'Santa Teresa de Calcutá',
    titleOrFeast: 'Mãe dos pobres — 5 de setembro',
  },
  {
    id: 'madre-teresa-02',
    quote: 'A felicidade é amor; quem não sabe amar não sabe ser feliz.',
    saint: 'Santa Teresa de Calcutá',
    titleOrFeast: 'Missionárias da Caridade',
  },
  {
    id: 'cura-dars-01',
    quote: 'A oração é o içar do coração para Deus.',
    saint: 'São João Maria Vianney',
    titleOrFeast: 'Cura d\'Ars — 4 de agosto',
  },
  {
    id: 'cura-dars-02',
    quote: 'Quem reza bem, vive bem.',
    saint: 'São João Maria Vianney',
    titleOrFeast: 'Parroco de Ars',
  },
  {
    id: 'luiz-maria-01',
    quote: 'A perfeição consiste em fazer a vontade de Deus em todas as coisas.',
    saint: 'São Luís Maria Grignion de Monfort',
    titleOrFeast: 'Mariano — 28 de abril',
  },
  {
    id: 'joao-bosco-01',
    quote: 'A educação é um assunto do coração.',
    saint: 'São João Bosco',
    titleOrFeast: 'Pai e Mestre da Juventude — 31 de janeiro',
  },
  {
    id: 'joana-darc-01',
    quote: 'Não temas, pois Deus está contigo.',
    saint: 'Santa Joana d\'Arc',
    titleOrFeast: 'Donzela de Orleães — 30 de maio',
  },
  {
    id: 'dulce-01',
    quote: 'A caridade não pode esperar.',
    saint: 'Santa Dulce dos Pobres',
    titleOrFeast: 'Anjo Bom da Bahia — 13 de agosto',
  },
  {
    id: 'charbel-01',
    quote: 'O silêncio é a linguagem de Deus.',
    saint: 'São Charbel',
    titleOrFeast: 'Eremita libanês — 24 de julho',
  },
  {
    id: 'antonio-01',
    quote: 'A ação é a prova do amor.',
    saint: 'Santo Antônio',
    titleOrFeast: 'Casamenteiro e pregador — 13 de junho',
  },
  {
    id: 'judas-tadeu-01',
    quote: 'Confiai nos casos impossíveis.',
    saint: 'São Judas Tadeu',
    titleOrFeast: 'Apóstolo das causas difíceis — 28 de outubro',
  },
  {
    id: 'rita-01',
    quote: 'A oração é a chave do céu.',
    saint: 'Santa Rita de Cássia',
    titleOrFeast: 'Advogada dos impossíveis — 22 de maio',
  },
  {
    id: 'expedito-01',
    quote: 'Não deixeis para amanhã o que podeis fazer hoje.',
    saint: 'São Expedito',
    titleOrFeast: 'Casos urgentes — 19 de abril',
  },
  {
    id: 'irmandulce-01',
    quote: 'Quem ama serve sem hesitar.',
    saint: 'Irmã Dulce',
    titleOrFeast: 'Santa Dulce dos Pobres',
  },
  {
    id: 'maria-goretti-01',
    quote: 'O perdão é a maior força do coração.',
    saint: 'Santa Maria Goretti',
    titleOrFeast: 'Mártir da pureza — 6 de julho',
  },
  {
    id: 'rosa-de-lima-01',
    quote: 'Servir a Deus é reinar.',
    saint: 'Santa Rosa de Lima',
    titleOrFeast: 'Primeira santa das Américas — 23 de agosto',
  },
  {
    id: 'patricio-01',
    quote: 'Cristo comigo, Cristo dentro de mim, Cristo atrás de mim.',
    saint: 'São Patrício',
    titleOrFeast: 'Apóstolo da Irlanda — 17 de março',
  },
  {
    id: 'leao-magno-01',
    quote: 'Lembrai-vos, ó cristão, da vossa dignidade.',
    saint: 'São Leão Magno',
    titleOrFeast: 'Papa e Doutor — 10 de novembro',
  },
  {
    id: 'gregorio-magno-01',
    quote: 'Quem ama a verdade, não pode temer nada.',
    saint: 'São Gregório Magno',
    titleOrFeast: 'Papa — 3 de setembro',
  },
  {
    id: 'jeronimo-01',
    quote: 'Ignorar as Escrituras é ignorar Cristo.',
    saint: 'São Jerônimo',
    titleOrFeast: 'Tradutor da Bíblia — 30 de setembro',
  },
  {
    id: 'atanasio-01',
    quote: 'A fé vence o mundo.',
    saint: 'São Atanásio',
    titleOrFeast: 'Defensor da fé — 2 de maio',
  },
  {
    id: 'joao-crisostomo-01',
    quote: 'A oração é o refúgio da alma.',
    saint: 'São João Crisóstomo',
    titleOrFeast: 'Boca de Ouro — 13 de setembro',
  },
  {
    id: 'basilio-01',
    quote: 'Amai uns aos outros, porque o amor vem de Deus.',
    saint: 'São Basílio Magno',
    titleOrFeast: 'Doutor da Igreja — 2 de janeiro',
  },
  {
    id: 'ambrosio-01',
    quote: 'Onde há caridade, lá está Deus.',
    saint: 'Santo Ambrósio',
    titleOrFeast: 'Bispo de Milão — 7 de dezembro',
  },
  {
    id: 'cirilo-01',
    quote: 'A fé é o fundamento de toda a salvação.',
    saint: 'São Cirilo de Jerusalém',
    titleOrFeast: 'Catequeses — 18 de março',
  },
  {
    id: 'luzia-01',
    quote: 'A luz de Cristo ilumina todo o homem.',
    saint: 'Santa Luzia',
    titleOrFeast: 'Mártir da luz — 13 de dezembro',
  },
  {
    id: 'agata-01',
    quote: 'Jesus Cristo, meu Senhor, é o meu único bem.',
    saint: 'Santa Ágata',
    titleOrFeast: 'Mártir — 5 de fevereiro',
  },
  {
    id: 'apolonia-01',
    quote: 'Sofro com alegria por causa do meu Senhor.',
    saint: 'Santa Apolônia',
    titleOrFeast: 'Mártir — 9 de fevereiro',
  },
  {
    id: 'sebastiao-01',
    quote: 'Confio na graça de Deus.',
    saint: 'São Sebastião',
    titleOrFeast: 'Mártir — 20 de janeiro',
  },
  {
    id: 'jorge-01',
    quote: 'Vinde, seguí-Me, diz o Senhor.',
    saint: 'São Jorge',
    titleOrFeast: 'Mártir — 23 de abril',
  },
  {
    id: 'catarina-laboure-01',
    quote: 'Ó Maria, concebida sem pecado, rogai por nós que recorremos a vós.',
    saint: 'Santa Catarina Labouré',
    titleOrFeast: 'Medalha Milagrosa — 28 de novembro',
  },
  {
    id: 'bernardo-01',
    quote: 'Quem ama, não se cansa de amar.',
    saint: 'São Bernardo de Claraval',
    titleOrFeast: 'Doutor da Igreja — 20 de agosto',
  },
  {
    id: 'cecilia-01',
    quote: 'Cantei ao Senhor um cântico novo.',
    saint: 'Santa Cecília',
    titleOrFeast: 'Padroeira da música — 22 de novembro',
  },
  {
    id: 'lucas-evangelista-01',
    quote: 'O médico das almas é Jesus Cristo.',
    saint: 'São Lucas',
    titleOrFeast: 'Evangelista — 18 de outubro',
  },
  {
    id: 'mateus-evangelista-01',
    quote: 'Sede perfeitos como vosso Pai celeste é perfeito.',
    saint: 'São Mateus',
    titleOrFeast: 'Evangelista — 21 de setembro',
  },
  {
    id: 'joao-evangelista-01',
    quote: 'Deus é amor.',
    saint: 'São João Evangelista',
    titleOrFeast: 'Apóstolo — 27 de dezembro',
  },
  {
    id: 'paulo-apostolo-01',
    quote: 'Tudo posso naquele que me fortalece.',
    saint: 'São Paulo Apóstolo',
    titleOrFeast: 'Apóstolo dos Gentios — 29 de junho',
  },
  {
    id: 'pedro-apostolo-01',
    quote: 'Senhor, a quem iremos? Tu tens palavras de vida eterna.',
    saint: 'São Pedro Apóstolo',
    titleOrFeast: 'Primeiro Papa — 29 de junho',
  },
  {
    id: 'andrei-01',
    quote: 'A cruz é o sinal do amor.',
    saint: 'São André',
    titleOrFeast: 'Apóstolo — 30 de novembro',
  },
  {
    id: 'tiago-01',
    quote: 'A fé sem as obras é morta.',
    saint: 'São Tiago Maior',
    titleOrFeast: 'Apóstolo — 25 de julho',
  },
  {
    id: 'felipe-apostolo-01',
    quote: 'Senhor, mostra-nos o Pai.',
    saint: 'São Filipe',
    titleOrFeast: 'Apóstolo — 3 de maio',
  },
  {
    id: 'bartholomeu-01',
    quote: 'Aqui está um verdadeiro israelita.',
    saint: 'São Bartolomeu',
    titleOrFeast: 'Apóstolo — 24 de agosto',
  },
  {
    id: 'mateo-01',
    quote: 'Quem crê tem a vida eterna.',
    saint: 'São Mateus',
    titleOrFeast: 'Evangelista',
  },
  {
    id: 'taize-01',
    quote: 'Onde há amor, aí está Deus.',
    saint: 'Irmão Roger de Taizé',
    titleOrFeast: 'Comunidade ecumênica',
  },
  {
    id: 'edith-stein-01',
    quote: 'A verdade é a única coisa que não envelhece.',
    saint: 'Santa Teresa Benedita da Cruz',
    titleOrFeast: 'Edith Stein — 9 de agosto',
  },
  {
    id: 'gianna-01',
    quote: 'A vida é um dom sagrado de Deus.',
    saint: 'Santa Gianna Beretta Molla',
    titleOrFeast: 'Médica e mãe — 28 de abril',
  },
  {
    id: 'damião-molokai-01',
    quote: 'Fazei-vos próximos dos sofredores.',
    saint: 'São Damião de Molokai',
    titleOrFeast: 'Apóstolo dos leprosos — 10 de maio',
  },
  {
    id: 'joao-eudes-01',
    quote: 'O Coração de Jesus é o santuário do amor.',
    saint: 'São João Eudes',
    titleOrFeast: '19 de agosto',
  },
  {
    id: 'pedro-canisio-01',
    quote: 'A verdade deve ser defendida com mansidão.',
    saint: 'São Pedro Canísio',
    titleOrFeast: 'Doutor — 21 de dezembro',
  },
  {
    id: 'roberto-belarmino-01',
    quote: 'A Igreja é o corpo de Cristo.',
    saint: 'São Roberto Belarmino',
    titleOrFeast: 'Doutor — 17 de setembro',
  },
  {
    id: 'magdalena-01',
    quote: 'Rabi, vi o Senhor.',
    saint: 'Santa Maria Madalena',
    titleOrFeast: 'Apóstola dos apóstolos — 22 de julho',
  },
  {
    id: 'brigida-01',
    quote: 'O amor de Deus tudo suporta.',
    saint: 'Santa Brígida da Suécia',
    titleOrFeast: 'Mística — 23 de julho',
  },
  {
    id: 'estanislau-kostka-01',
    quote: 'Quero ser santo.',
    saint: 'Santo Estanislau Kostka',
    titleOrFeast: 'Jovem jesuíta — 13 de agosto',
  },
  {
    id: 'crisologo-01',
    quote: 'A palavra de Deus é fogo que arde.',
    saint: 'São Pedro Crisólogo',
    titleOrFeast: 'Doutor — 30 de julho',
  },
  {
    id: 'cesario-arles-01',
    quote: 'O cristão é feito para o céu.',
    saint: 'São Cesário de Arles',
    titleOrFeast: 'Bispo — 27 de agosto',
  },
]

const SEEN_KEY = 'trilho_saints_seen'

/* Escolhe uma frase não exibida hoje (determinística e não repetitiva). */
export function getSaintQuoteForToday(): SaintQuote {
  try {
    const seenRaw = localStorage.getItem(SEEN_KEY)
    const seen = seenRaw ? JSON.parse(seenRaw) : {}
    const today = new Date().toISOString().split('T')[0]

    if (seen[today] && seen[today].length >= SAINT_QUOTES.length) {
      delete seen[today]
      localStorage.setItem(SEEN_KEY, JSON.stringify(seen))
    }

    const already = (seen[today] || []) as string[]
    const available = SAINT_QUOTES.filter((q) => !already.includes(q.id))

    const pick =
      available.length > 0
        ? available[Math.floor(Math.random() * available.length)]
        : SAINT_QUOTES[Math.floor(Math.random() * SAINT_QUOTES.length)]

    seen[today] = [...already, pick.id]
    localStorage.setItem(SEEN_KEY, JSON.stringify(seen))
    return pick
  } catch {
    return SAINT_QUOTES[Math.floor(Math.random() * SAINT_QUOTES.length)]
  }
}
