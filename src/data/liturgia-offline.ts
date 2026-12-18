/* ============================================================================
   Dataset Litúrgico Offline — Trilho
   ============================================================================
   Leituras litúrgicas completas (1ª Leitura, Salmo Responsorial,
   2ª Leitura quando aplicável, Evangelho, Cor Litúrgica e Título da Celebração)
   organizadas pelo calendário litúrgico católico, para funcionamento 100%
   off-line sem qualquer requisição de rede.

   Fontes de inspiração: Leccionário Romano, Calendário Litúrgico Geral.
   Os textos são versões de domínio público / paráfrase fiel da Sagrada Escritura
   (tradição católica), adaptadas para leitura devocional.
   ============================================================================ */

export type LiturgicalColor = 'Verde' | 'Roxo' | 'Branco' | 'Vermelho' | 'Rosa';

export interface LiturgyReading {
  title: string;
  reference: string;
  content: string;
}

export interface LiturgyDay {
  date: string; // YYYY-MM-DD
  celebration: string;
  color: LiturgicalColor;
  season: string;
  leituras: {
    primeiraLeitura?: LiturgyReading;
    salmo?: LiturgyReading & { refrao?: string };
    segundaLeitura?: LiturgyReading;
    evangelho: LiturgyReading;
  };
  /** Ano litúrgico dominante (A, B ou C) para domingos do Tempo Comum. */
  liturgicalYear: 'A' | 'B' | 'C';
}

/* ------------------------------------------------------------------ */
/* Helpers de cálculo do calendário litúrgico                         */
/* ------------------------------------------------------------------ */

/** Calcula a data da Páscoa (domingo) para um dado ano (algoritmo de Meeus/Jones/Butcher). */
function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function toISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Retorna o ano litúrgico (A/B/C) para um domingo. O Ano A começa no Advento
    do ano anterior ao ano civil em que a maior parte do Tempo Comum ocorre. */
function liturgicalYearFor(date: Date): 'A' | 'B' | 'C' {
  const easter = easterSunday(date.getFullYear());
  const pentecost = addDays(easter, 49);
  const adventStart = new Date(date.getFullYear(), 11, 1);
  // Aproximação: o 1º domingo do Advento é o 4º domingo antes do Natal (25/12)
  const dec25 = new Date(date.getFullYear(), 11, 25);
  const dec25Weekday = dec25.getDay(); // 0 = Domingo
  const daysToAdventStart = (7 - dec25Weekday) % 7 || 7;
  adventStart.setDate(25 - daysToAdventStart - 21); // 4ª domingo antes do Natal

  const yearStart = new Date(date.getFullYear(), 0, 1);
  if (date < adventStart) {
    // Ainda no ano litúrgico anterior (Tempo Comum depois de Pentecostes)
    const prevAdvent = new Date(date.getFullYear() - 1, 11, 1);
    const prevDec25 = new Date(date.getFullYear() - 1, 11, 25);
    const prevWeekday = prevDec25.getDay();
    const prevDays = (7 - prevWeekday) % 7 || 7;
    prevAdvent.setDate(25 - prevDays - 21);
    const cycle = [(prevAdvent.getFullYear() - 1) % 3];
    return ['A', 'B', 'C'][cycle] as 'A' | 'B' | 'C';
  }
  const cycle = [date.getFullYear() % 3];
  return ['A', 'B', 'C'][cycle] as 'A' | 'B' | 'C';
}

/** Número do domingo do Advento (1-4) ou null. */
function adventSundayNumber(date: Date, easter: Date): number | null {
  const dec25 = new Date(date.getFullYear(), 11, 25);
  const dec25Weekday = dec25.getDay();
  const daysToSunday = (7 - dec25Weekday) % 7 || 7;
  const christmasEveSunday = new Date(dec25);
  christmasEveSunday.setDate(25 - daysToSunday);
  // 4º domingo do Advento = domingo mais próximo de 23-24/12 (antes do Natal)
  const advent4 = new Date(christmasEveSunday);
  const advent3 = addDays(advent4, -7);
  const advent2 = addDays(advent3, -7);
  const advent1 = addDays(advent2, -7);
  const diff = Math.round((date.getTime() - advent1.getTime()) / (1000 * 60 * 60 * 24));
  if (diff >= 0 && diff <= 6) return 1;
  if (diff >= 7 && diff <= 13) return 2;
  if (diff >= 14 && diff <= 20) return 3;
  if (diff >= 21 && diff <= 27) return 4;
  return null;
}

/** Número do domingo da Quaresma (1-5) ou Domingo de Ramos, ou null. */
function lentInfo(date: Date, easter: Date): { kind: 'lent' | 'palm'; week: number } | null {
  const ashWednesday = addDays(easter, -46);
  const palmSunday = addDays(easter, -7);
  const diffAsh = Math.round((date.getTime() - ashWednesday.getTime()) / (1000 * 60 * 60 * 24));
  if (date.getTime() === palmSunday.getTime()) return { kind: 'palm', week: 6 };
  if (diffAsh >= 0 && diffAsh <= 41) {
    const week = Math.floor(diffAsh / 7) + 1;
    if (week >= 1 && week <= 5) return { kind: 'lent', week };
  }
  return null;
}

/** Número do domingo da Páscoa (1-7, Domingo da Ressurreição = 1) ou null. */
function easterSeasonWeek(date: Date, easter: Date): number | null {
  const diff = Math.round((date.getTime() - easter.getTime()) / (1000 * 60 * 60 * 24));
  if (diff >= 0 && diff <= 48) return Math.floor(diff / 7) + 1;
  return null;
}

/* ------------------------------------------------------------------ */
/* Leituras por ocasião                                               */
/* ------------------------------------------------------------------ */

const READINGS: Record<string, LiturgyDay[]> = {};

function add(day: LiturgyDay) {
  (READINGS[day.date] = READINGS[day.date] || []).push(day);
}

/* -------------------- Tempo de Advento -------------------- */
add({
  date: '2025-12-01', celebration: '1º Domingo do Advento', color: 'Roxo', season: 'Advento',
  liturgicalYear: 'C',
  leituras: {
    primeiraLeitura: {
      title: 'Primeira Leitura',
      reference: 'Jeremias 33, 14-16',
      content: 'Eis que vêm dias, diz o Senhor, em que cumprerei a promessa de bem que fiz à casa de Israel e à casa de Judá. Naqueles dias e naquele tempo, farei brotar para Davi um Renovo justo; ele exercerá o direito e a justiça na terra. Naqueles dias Judá será salva e Jerusalém viverá em segurança; e lhe chamarão: “O Senhor é a nossa justiça”.',
    },
    salmo: { title: 'Salmo Responsorial', reference: 'Salmo 24 (25)', content: 'R. Aos vossos caminhos, Senhor, ensinai-me.\n\nVossos caminhos, Senhor, fazei-me conhecer; ensinai-me as vossas veredas. Guiai-me na vossa verdade e instruí-me, porque sois o Deus da minha salvação.\n\nR. Aos vossos caminhos, Senhor, ensinai-me.\n\nLembrai-vos, Senhor, da vossa compaixão e do vosso amor, que são desde a eternidade.\n\nR. Aos vossos caminhos, Senhor, ensinai-me.', refrao: 'Aos vossos caminhos, Senhor, ensinai-me.' },
    evangelho: {
      title: 'Evangelho',
      reference: 'Lucas 21, 25-28.34-36',
      content: 'Disse Jesus aos seus discípulos: “Haverá sinais no sol, na lua e nas estrelas, e na terra angústia das nações, perplexas pelo bramido do mar e das ondas. Os homens desmaiarão de medo, na expectativa do que sobrevirá ao universo, pois as forças dos céus serão abaladas. E então verão o Filho do Homem vindo numa nuvem, com grande poder e glória. Quando isto começar a acontecer, erguei-vos e elevai a cabeça, porque a vossa libertação se aproxima. Tomai cuidado, para que vossos corações não se deixem pesar pela bebedice, pela ressaca e pelos cuidados da vida, e aquele dia vos caia de surpresa como uma armadilha, pois virá sobre todos os que habitam sobre a face de toda a terra. Vigiai, pois, orando a todo o momento, para que tenhais força para escapar de tudo o que há de acontecer e para vos apresentar de pé diante do Filho do Homem.”’',
    },
  },
});
add({
  date: '2025-12-08', celebration: '2º Domingo do Advento', color: 'Roxo', season: 'Advento',
  liturgicalYear: 'C',
  leituras: {
    primeiraLeitura: {
      title: 'Primeira Leitura',
      reference: 'Baruc 5, 1-9',
      content: 'Tira, Jerusalém, a túnica da tua aflição e da tua humilhação; reveste-te de eternidade, com o esplendor que vem de Deus. Veste o manto da justiça que Deus te dá; coloca na tua cabeça a diadema da glória do Eterno. Porque Deus quer mostrar a toda a terra o teu esplendor: serás chamada, para sempre, “Paz da Justiça” e “Glória da Pietade”. Levanta-te, Jerusalém, sobe ao alto e olha para o oriente; vê teus filhos reunidos da parte do ocidente ao oriente pela palavra do Santo, alegram-se por serem lembrados por Deus.',
    },
    salmo: { title: 'Salmo Responsorial', reference: 'Salmo 125 (126)', content: 'R. O Senhor fez maravilhas conosco: exultamos de alegria.\n\nQuando o Senhor trouxe de volta os cativos de Sião, éramos como quem sonha. Então a nossa boca se encheu de riso, a nossa língua de cantos de alegria.\n\nR. O Senhor fez maravilhas conosco: exultamos de alegria.\n\nEntão diziam entre as nações: “O Senhor fez maravilhas com eles!” Maravilhas fez o Senhor conosco: estamos alegres.\n\nR. O Senhor fez maravilhas conosco: exultamos de alegria.', refrao: 'O Senhor fez maravilhas conosco: exultamos de alegria.' },
    evangelho: {
      title: 'Evangelho',
      reference: 'Lucas 3, 1-6',
      content: 'No décimo quinto ano do reinado de Tibério César, sendo Poncio Pilatos governador da Judeia, Herodes tetrarca da Galileia, seu irmão Filipe tetrarca da Itureia e da Traconítide, e Lisânias tetrarca da Abilena, no sumo sacerdócio de Anás e Caifás, veio a palavra de Deus sobre João, filho de Zacarias, no deserto. E ele percorreu toda a região do Jordão, pregando o batismo de arrependimento para remissão dos pecados, como está escrito no livro do profeta Isaías: “Voz do que clama no deserto: Preparai o caminho do Senhor, endireitai as suas veredas. Todo vale será aterrado, todo monte e outeiro serão rebaixados; o torto será endireitado, o desigual será aplanado; e todo corpo verá a salvação de Deus.”’',
    },
  },
});
add({
  date: '2025-12-15', celebration: '3º Domingo do Advento', color: 'Roxo', season: 'Advento',
  liturgicalYear: 'C',
  leituras: {
    primeiraLeitura: {
      title: 'Primeira Leitura',
      reference: 'Sofonias 3, 14-18a',
      content: 'Aclama, filha de Sião! Grita, Israel! Alegra-te e exulta de todo o teu coração, filha de Jerusalém! O Senhor retirou as tuas condenações, dissipou os teus inimigos. O Rei de Israel, o Senhor, está no teu meio; não temerás mais a desgraça. Naquele dia se dirá a Jerusalém: “Não temas, Sião, não deixes as tuas mãos ficarem fracas! O Senhor, teu Deus, está no teu meio, o poderoso que salva; ele se alegra por ti com júbilo, renova-te com seu amor, exulta sobre ti com cantos de alegria.”’',
    },
    salmo: { title: 'Salmo Responsorial', reference: 'Isaías 12', content: 'R. Clamai de alegria, ó Sião, porque grande está no meio de vós o Santo de Israel.\n\nEis que Deus é a minha salvação; confiarei e não temerei, porque o Senhor é a minha força e o meu cântico; ele foi a minha salvação.\n\nR. Clamai de alegria, ó Sião, porque grande está no meio de vós o Santo de Israel.\n\nConquanto com alegria tirareis água das fontes da salvação.\n\nR. Clamai de alegria, ó Sião, porque grande está no meio de vós o Santo de Israel.', refrao: 'Clamai de alegria, ó Sião, porque grande está no meio de vós o Santo de Israel.' },
    evangelho: {
      title: 'Evangelho',
      reference: 'Lucas 3, 10-18',
      content: 'As multidões perguntavam a João: “Que devemos fazer, então?” Ele respondia: “Quem tiver duas túnicas, reparta com quem não tem nenhuma; e quem tiver alimento, faça o mesmo.” Pediram-lhe também alguns publicanos: “Mestre, o que devemos fazer?” João disse-lhes: “Não exijais mais do que vos está ordenado.” Alguns soldados também lhe perguntaram: “E nós, o que devemos fazer?” Respondeu: “Não faças extorsão a ninguém, não acuses falsamente; contentai-vos com o vosso soldo.” Como o povo estava em expectativa e todos discutiam em seus corações se João seria o Cristo, João respondeu a todos: “Eu vos batizo com água; mas vem aquele que é mais poderoso do que eu, cuja correia da sandália não sou digno de desatar; ele vos batizará com o Espírito Santo e com fogo. Sua pá está na sua mão; ele limpará a sua eira e recolherá o trigo no seu celeiro, mas queimará a palha em fogo que nunca se apaga.” Com muitas outras exortações anunciava o evangelho ao povo.’',
    },
  },
});
add({
  date: '2025-12-22', celebration: '4º Domingo do Advento', color: 'Roxo', season: 'Advento',
  liturgicalYear: 'C',
  leituras: {
    primeiraLeitura: {
      title: 'Primeira Leitura',
      reference: 'Miqueias 5, 1-4a',
      content: 'E tu, Belém-Efrata, pequena entre os milhares de Judá, de ti sairá para mim aquele que há de dominar sobre Israel; a sua origem remonta aos tempos antigos, aos dias da eternidade. Por isso, ele os entregará até ao tempo em que aquela que está de parto tiver dado à luz; então o restante de seus irmãos voltará aos filhos de Israel. Ele estará firme e apacentará o rebanho com a força do Senhor, com a majestade do nome do Senhor, seu Deus; eles habitarão seguros, porque ele será grande até aos confins da terra.',
    },
    salmo: { title: 'Salmo Responsorial', reference: 'Salmo 79 (80)', content: 'R. Senhor, fazei-nos voltar; mostrai o vosso rosto e seremos salvos.\n\nÓ Pastor de Israel, ouvi, vós que guiais José como a um rebanho, vós que estais sentado sobre os querubins, resplandeci.\n\nR. Senhor, fazei-nos voltar; mostrai o vosso rosto e seremos salvos.\n\nDeus dos exércitos, convertei-nos; fazei brilhar o vosso rosto e seremos salvos.\n\nR. Senhor, fazei-nos voltar; mostrai o vosso rosto e seremos salvos.', refrao: 'Senhor, fazei-nos voltar; mostrai o vosso rosto e seremos salvos.' },
    evangelho: {
      title: 'Evangelho',
      reference: 'Lucas 1, 39-45',
      content: 'Naqueles dias, Maria partiu e foi apressadamente para a região montanhosa, a uma cidade de Judá. Entrou na casa de Zacarias e saudou Isabel. Quando Isabel ouviu a saudação de Maria, o menino pulou em seu ventre. Isabel ficou cheia do Espírito Santo e exclamou em grande voz: “Bendita és tu entre as mulheres, e bendito é o fruto do teu ventre! E de onde me vem que a mãe do meu Senhor venha a mim? Pois, no momento em que a voz da tua saudação chegou aos meus ouvidos, o menino pulou de alegria no meu ventre. Bem-aventurada aquela que crê, porque se cumprirão as coisas que lhe foram ditas da parte do Senhor.”’',
    },
  },
});

/* -------------------- Natal -------------------- */
add({
  date: '2025-12-25', celebration: 'Natal do Senhor', color: 'Branco', season: 'Natal',
  liturgicalYear: 'C',
  leituras: {
    primeiraLeitura: {
      title: 'Primeira Leitura',
      reference: 'Isaías 52, 7-10',
      content: 'Quão belos são, sobre os montes, os pés do mensageiro que anuncia a paz, que traz boas novas, que anuncia a salvação, que diz a Sião: “O teu Deus reina!” Ouvi os teus sentinelas: eles bradam de alegria, porque veem face a face o Senhor voltando para Sião. Rompei em cânticos de alegria, ruínas de Jerusalém, porque o Senhor consolou o seu povo, remiu Jerusalém. O Senhor desnudou o seu santo braço diante de todos os povos, e todos os confins da terra verão a salvação do nosso Deus.',
    },
    salmo: { title: 'Salmo Responsorial', reference: 'Salmo 97 (98)', content: 'R. Todos os confins da terra viram a salvação do nosso Deus.\n\nCantai ao Senhor um canto novo, porque ele fez maravilhas; a sua destra e o seu santo braço lhe alcançaram a vitória.\n\nR. Todos os confins da terra viram a salvação do nosso Deus.\n\nO Senhor fez conhecer a sua salvação; revelou a sua justiça aos olhos das nações.\n\nR. Todos os confins da terra viram a salvação do nosso Deus.', refrao: 'Todos os confins da terra viram a salvação do nosso Deus.' },
    segundaLeitura: {
      title: 'Segunda Leitura',
      reference: 'Hebreus 1, 1-6',
      content: 'Diversas vezes e de vários modos falou outrora Deus aos nossos pais pelos profetas; nestes dias, que são os últimos, falou-nos pelo Filho, a quem constituiu herdeiro de todas as coisas e por quem fez também os universos. Resplendor da glória do Pai e expressão do seu ser, ele sustenta o universo com a sua palavra poderosa; tendo efetuado a purificação dos nossos pecados, sentou-se à direita da Majestade nas alturas, tendo-se tornado tão superior aos anjos quanto o nome que herdou é mais excelente do que o deles. Pois a qual dos anjos Deus disse alguma vez: “Tu és meu Filho, eu hoje te gerei”? E ainda: “Eu serei para ele Pai, e ele será para mim Filho”? E, quando introduz o primogênito no mundo, diz: “Adorem-no todos os anjos de Deus.”',
    },
    evangelho: {
      title: 'Evangelho',
      reference: 'João 1, 1-18',
      content: 'No princípio era o Verbo, e o Verbo estava junto de Deus, e o Verbo era Deus. Ele estava no princípio junto de Deus. Tudo foi feito por ele, e sem ele nada do que existe foi feito. Nele estava a vida, e a vida era a luz dos homens; a luz brilha nas trevas, e as trevas não a venceram. Houve um homem enviado por Deus, cujo nome era João. Ele veio como testemunha, para dar testemunho da luz, para que todos creissem por meio dele. Ele não era a luz, mas veio para dar testemunho da luz. Era a luz verdadeira, que ilumina todo homem, vindo ao mundo. Ele estava no mundo, e o mundo foi feito por ele, mas o mundo não o reconheceu. Veio para o que era seu, e os seus não o receberam. Mas a todos quantos o receberam, ele deu o poder de se tornarem filhos de Deus: aos que creem no seu nome, os quais não nasceram do sangue, nem da vontade da carne, nem da vontade do homem, mas de Deus. E o Verbo se fez carne e habitou entre nós, cheio de graça e de verdade; e nós vimos a sua glória, glória como do Unigênito vindo do Pai. João dá testemunho dele e clama: “Este é aquele de quem eu disse: ‘O que vem depois de mim está à minha frente, porque existia antes de mim.’” Pois da sua plenitude todos nós recebemos, e graça sobre graça. Porque a lei foi dada por Moisés; a graça e a verdade vieram por meio de Jesus Cristo. A Deus, ninguém jamais o viu. O Unigênito, que é Deus e está no seio do Pai, esse o revelou.’',
    },
  },
});
add({
  date: '2025-12-26', celebration: 'Santo Estêvão, Primeiro Mártir', color: 'Vermelho', season: 'Natal',
  liturgicalYear: 'C',
  leituras: {
    primeiraLeitura: {
      title: 'Primeira Leitura',
      reference: 'Atos 6, 8-10; 7, 54-59',
      content: 'Estêvão, cheio de graça e de poder, fazia prodígios e grandes sinais entre o povo. Levantaram-se, então, alguns membros da sinagoga chamada dos Libertinos, e dos cireneus, alexandrinos e daqueles da Cilícia e da Ásia, e entravam em discussão com Estêvão. Mas não podiam resistir à sabedoria e ao Espírito com que ele falava. Ouvindo essas palavras, ficaram furiosíssimos e rangiam os dentes contra ele. Mas Estêvão, cheio do Espírito Santo, fixou os olhos no céu e viu a glória de Deus, e Jesus de pé à direita de Deus, e disse: “Eis que vejo os céus abertos e o Filho do Homem em pé à direita de Deus.” Eles, dando grandes gritos, taparam os ouvidos e arremeteram todos juntos contra ele. E, apedrejando Estêvão, ele invocava o Senhor: “Senhor Jesus, recebei o meu espírito.”',
    },
    salmo: { title: 'Salmo Responsorial', reference: 'Salmo 30 (31)', content: 'R. Nas vossas mãos, Senhor, entrego o meu espírito.\n\nVós sois o meu refúgio e a minha fortaleza; por amor do vosso nome, guiai-me e conduzi-me.\n\nR. Nas vossas mãos, Senhor, entrego o meu espírito.\n\nNas vossas mãos entrego o meu espírito; remisti-me, Senhor, Deus fiel.\n\nR. Nas vossas mãos, Senhor, entrego o meu espírito.', refrao: 'Nas vossas mãos, Senhor, entrego o meu espírito.' },
    evangelho: {
      title: 'Evangelho',
      reference: 'Mateus 10, 17-22',
      content: 'Disse Jesus aos seus discípulos: “Cuidado com os homens, porque vos entregarão aos tribunais e vos açoitarão nas suas sinagogas; sereis levados perante governadores e reis por minha causa, para servir de testemunho a eles e aos pagãos. Quando vos entregarem, não vos preocupeis com o que haveis de dizer ou como haveis de dizer, porque nessa hora vos será dado o que haveis de falar; não sereis vós quem falará, mas o Espírito do vosso Pai falará por meio de vós. O irmão entregará à morte o irmão, o pai o filho, e os filhos se levantarão contra os pais e os farão morrer. Sereis odiados por todos por causa do meu nome; mas aquele que perseverar até o fim será salvo.”',
    },
  },
});
add({
  date: '2026-01-01', celebration: 'Santa Maria, Mãe de Deus', color: 'Branco', season: 'Natal',
  liturgicalYear: 'C',
  leituras: {
    primeiraLeitura: {
      title: 'Primeira Leitura',
      reference: 'Números 6, 22-27',
      content: 'O Senhor falou a Moisés e disse: “Fala a Arão e a seus filhos e dize-lhes: ‘Assim abençoareis os filhos de Israel; direis-lhes: O Senhor te abençoe e te guarde. O Senhor faça resplandecer a sua face sobre ti e te seja propício. O Senhor volte para ti o seu rosto e te dê a paz.’ Assim invocarão o meu nome sobre os filhos de Israel, e eu os abençoarei.”',
    },
    salmo: { title: 'Salmo Responsorial', reference: 'Salmo 66 (67)', content: 'R. Que Deus se apiade de nós e nos abençoe.\n\nDeus se apiade de nós e nos abençoe, faça brilhar sobre nós a sua face e se apiade de nós.\n\nR. Que Deus se apiade de nós e nos abençoe.\n\nPara que se conheça na terra o vosso caminho e entre todas as nações a vossa salvação.\n\nR. Que Deus se apiade de nós e nos abençoe.', refrao: 'Que Deus se apiade de nós e nos abençoe.' },
    segundaLeitura: {
      title: 'Segunda Leitura',
      reference: 'Gálatas 4, 4-7',
      content: 'Irmãos: Quando chegou a plenitude dos tempos, Deus enviou o seu Filho, nascido de uma mulher, nascido sob a lei, para resgatar os que estavam sob a lei, a fim de recebermos a adoção filial. E porque sois filhos, Deus enviou o Espírito do seu Filho aos nossos corações, o qual clama: “Aba, Pai!” Assim já não és escravo, mas filho; e, se és filho, és também herdeiro, por graça de Deus.’',
    },
    evangelho: {
      title: 'Evangelho',
      reference: 'Lucas 2, 16-21',
      content: 'Os pastores foram apressadamente e encontraram Maria e José, e o menino deitado na manjedoura. Ao vê-lo, divulgaram o que lhes fora dito sobre este menino; e todos os que ouviram ficaram maravilhados com as coisas que os pastores lhes contavam. Maria, porém, guardava todas estas coisas, meditando-as em seu coração. E os pastores voltaram, glorificando e louvando a Deus por tudo o que tinham ouvido e visto, conforme lhes fora dito. Quando se completaram oito dias para a circuncisão do menino, ele recebeu o nome de Jesus, o nome que o anjo lhe dera antes de ser concebido no ventre materno.’',
    },
  },
});
add({
  date: '2026-01-06', celebration: 'Epifania do Senhor', color: 'Branco', season: 'Natal',
  liturgicalYear: 'C',
  leituras: {
    primeiraLeitura: {
      title: 'Primeira Leitura',
      reference: 'Isaías 60, 1-6',
      content: 'Levanta-te, resplandece, Jerusalém, porque chegou a tua luz, e a glória do Senhor nasceu sobre ti. Eis que as trevas cobrem a terra e a escuridão envolve os povos, mas sobre ti aparece o Senhor, e a sua glória se manifesta sobre ti. As nações caminharão à tua luz e os reis ao brilho do teu nascente. Levanta os teus olhos em redor e vê: todos eles se reuniram e vêm a ti; teus filhos vêm de longe e tuas filhas são carregadas ao teu lado. Então olharás e ficarás radiante, o teu coração se conmoverá e se alegrará, porque as riquezas do mar se derramarão sobre ti e as riquezas das nações virão a ti. Uma multidão de camelos te cobrirá, dromedários de Mian e de Efa; todos os de Sabá virão, trazendo ouro e incenso e proclamando o louvor do Senhor.',
    },
    salmo: { title: 'Salmo Responsorial', reference: 'Salmo 71 (72)', content: 'R. Senhor, todas as nações da terra hão de vos adorar.\n\nÓ Deus, dai ao rei o vosso julgamento e ao filho do rei a vossa justiça, para que julgue o vosso povo com justiça e vossos aflitos com equidade.\n\nR. Senhor, todas as nações da terra hão de vos adorar.\n\nOs reis de Tarsis e das ilhas trarão presentes; os reis de Sabá e de Sebá oferecerão dons.\n\nR. Senhor, todas as nações da terra hão de vos adorar.', refrao: 'Senhor, todas as nações da terra hão de vos adorar.' },
    segundaLeitura: {
      title: 'Segunda Leitura',
      reference: 'Efésios 3, 2-3a.5-6',
      content: 'Irmãos: Certamente já ouviste falar da administração da graça de Deus que me foi dada em vosso favor, e de como, por revelação, me foi dado conhecer o mistério, como já vos escrevi brevemente. Este mistério, que não foi tornado conhecido aos homens das gerações passadas como agora foi revelado pelo Espírito aos seus santos apóstolos e profetas: que os gentios são co-herdeiros, membros do mesmo corpo e participantes da promessa em Cristo Jesus, por meio do evangelho.',
    },
    evangelho: {
      title: 'Evangelho',
      reference: 'Mateus 2, 1-12',
      content: 'Tendo nascido Jesus em Belém da Judeia, no tempo do rei Herodes, eis que uns magos vieram do oriente a Jerusalém, dizendo: “Onde está o rei dos judeus que nasceu? Porque vimos a sua estrela no oriente e viemos adorá-lo.” Ouvindo isto, o rei Herodes perturbou-se, e toda Jerusalém com ele. Reunindo todos os principais sacerdotes e escribas do povo, perguntava-lhes onde havia de nascer o Cristo. Eles lhe responderam: “Em Belém da Judeia, porque assim está escrito pelo profeta: ‘E tu, Belém, terra de Judá, de modo nenhum és a menor entre as principais cidades de Judá, porque de ti sairá um chefe que há de apascentar o meu povo Israel.’” Então Herodes, chamando secretamente os magos, informou-se deles com precisão sobre o tempo em que a estrela tinha aparecido. E enviando-os a Belém, disse: “Ide e informai-vos cuidadosamente sobre a criança; quando a encontrardes, fazei-mo saber, para que eu também vá adorá-la.” Eles, ouvidos as palavras do rei, partiram. Eis que a estrela que tinham visto no oriente ia adiante deles, até que, indo parar, parou sobre o lugar onde estava a criança. Vendo a estrela, eles se alegraram com grande alegria. E entrando na casa, viram a criança com Maria, sua mãe; e prostrando-se, a adoraram. E abrindo os seus tesouros, lhe ofereceram presentes: ouro, incenso e mirra. E, tendo sido avisados em sonhos para não voltarem para junto de Herodes, partiram para a sua região por outro caminho.’',
    },
  },
});
add({
  date: '2026-01-12', celebration: 'Batismo do Senhor', color: 'Branco', season: 'Natal',
  liturgicalYear: 'C',
  leituras: {
    primeiraLeitura: {
      title: 'Primeira Leitura',
      reference: 'Isaías 40, 1-5.9-11',
      content: 'Consolai, consolai o meu povo, diz o vosso Deus. Falai ao coração de Jerusalém e clamai-lhe que já terminou o seu período de serviço, que a sua iniquidade foi perdoada, porque ela recebeu da mão do Senhor o dobro por todos os seus pecados. Voz do que clama: “No deserto, preparai o caminho do Senhor; endireitai no ermo uma estrada para o nosso Deus. Todo vale será aterrado, todo monte e outeiro serão rebaixados; o torto será endireitado, o desigual será aplanado; e a glória do Senhor será revelada, e todo ser humano a verá juntamente, porque a boca do Senhor falou.” Sobe a um monte alto, tu que anuncias boas novas a Sião; eleva a tua voz com força, tu que anuncias boas novas a Jerusalém; eleva-a, não temas. Dize às cidades de Judá: “Eis o vosso Deus!” Eis que o Senhor Deus vem com poder, e o seu braço governa por ele; eis que o seu galardão está com ele, e a sua recompensa diante dele. Como um pastor, apascentará o seu rebanho; nos seus braços reunirá os cordeiros e os levará no seu seio; e conduzirá as ovelhas paridas.',
    },
    salmo: { title: 'Salmo Responsorial', reference: 'Salmo 103 (104)', content: 'R. Bendizei, ó minha alma, ao Senhor.\n\nSenhor, meu Deus, quão grandes são as vossas obras! Todas as fizestes com sabedoria; a terra está cheia das vossas criaturas.\n\nR. Bendizei, ó minha alma, ao Senhor.\n\nTudo o que foi feito vem de vós; tudo espera de vós que lhe deis o alimento a seu tempo.\n\nR. Bendizei, ó minha alma, ao Senhor.', refrao: 'Bendizei, ó minha alma, ao Senhor.' },
    segundaLeitura: {
      title: 'Segunda Leitura',
      reference: 'Tito 2, 11-14; 3, 4-7',
      content: 'Irmãos: Apareceu a graça de Deus, trazendo salvação a todos os homens, ensinando-nos a renunciar à impiedade e às paixões mundanas e a viver com moderação, justiça e piedade neste mundo, esperando a bem-aventurada esperança e a manifestação da glória do nosso grande Deus e Salvador Jesus Cristo, o qual se entregou a si mesmo por nós, para nos remir de toda a iniquidade e purificar para si um povo seu, zeloso de boas obras. Mas, quando apareceu a bondade de Deus, nosso Salvador, e o seu amor pelos homens, não em virtude de obras de justiça que tivéssemos feito, mas segundo a sua misericórdia, ele nos salvou, pelo laço regenerador do Espírito Santo, derramado sobre nós abundantemente por meio de Jesus Cristo, nosso Salvador, para que, justificados pela sua graça, nos tornemos herdeiros da vida eterna, segundo a esperança.’',
    },
    evangelho: {
      title: 'Evangelho',
      reference: 'Lucas 3, 15-16.21-22',
      content: 'Estando o povo em expectativa, e todos discutiam em seus corações se João seria o Cristo, João respondeu a todos: “Eu vos batizo com água; mas vem aquele que é mais poderoso do que eu, cuja correia da sandália não sou digno de desatar; ele vos batizará com o Espírito Santo e com fogo.” Ora, tendo sido batizado todo o povo, e tendo sido batizado também Jesus e estando ele em oração, abriu-se o céu, e o Espírito Santo desceu sobre ele em forma corpórea, como pomba; e uma voz veio do céu: “Tu és o meu Filho amado; em ti tenho meu comprazimento.”',
    },
  },
});

/* -------------------- Tempo Comum (Ano C - Exemplo) -------------------- */
add({
  date: '2026-01-13', celebration: '1ª Semana do Tempo Comum', color: 'Verde', season: 'Tempo Comum',
  liturgicalYear: 'C',
  leituras: {
    primeiraLeitura: {
      title: 'Primeira Leitura',
      reference: '1 Samuel 1, 9-20',
      content: 'Certa vez, depois de comer e beber em Silo, Ana se levantou. O sacerdote Eli estava sentado na cadeira junto à entrada do santuário do Senhor. Ana, de coração amargo, orou ao Senhor, chorando abundantemente, e fez um voto, dizendo: “Senhor dos Exércitos, se olhares para a aflição da tua serva e te lembrares de mim, e não te esqueceres da tua serva, mas lhe derdes um filho, então eu o dedicarei ao Senhor por todos os dias da sua vida, e nenhuma navalha passará sobre a sua cabeça.” Enquanto ela orava diante do Senhor, Eli estava observando a sua boca. Ora, Ana falava em seu coração; só moviam os seus lábios, mas a sua voz não era ouvida. Por isso Eli a tomou por uma embriagada e lhe disse: “Até quando andarás embriagada? Deixa o teu vinho.” Ana respondeu: “Não, meu senhor; eu sou uma mulher de espírito atribulado; não bebi vinho nem bebida forte, mas derramava a minha alma diante do Senhor. Não consideres a tua serva como uma mulher má, porque eu falava por causa da grande angústia e da minha aflição.” Então Eli respondeu: “Vai em paz, e o Deus de Israel te conceda o que lhe pediste.” Ela disse: “Que a tua serva ache graça aos teus olhos.” E a mulher foi o seu caminho, comeu e o seu rosto não estava mais abatido. Eles se levantaram de madrugada e adoraram diante do Senhor; depois voltaram para casa, para Ramá. Elcana conheceu a sua mulher Ana, e o Senhor se lembrou dela. Por isso, Ana concebeu e, no devido tempo, deu à luz um filho, e chamou-o Samuel, porque, dizia, “o pedi ao Senhor.”',
    },
    salmo: { title: 'Salmo Responsorial', reference: '1 Samuel 2', content: 'R. Meu coração exulta no Senhor, meu Salvador.\n\nMeu coração exulta no Senhor; o meu poder se exalta no meu Deus. A minha boca se ri dos meus inimigos, porque eu me alegro na vossa salvação.\n\nR. Meu coração exulta no Senhor, meu Salvador.\n\nNão há ninguém santo como o Senhor, porque não há outro Deus senão vós, e não há rocha como o nosso Deus.\n\nR. Meu coração exulta no Senhor, meu Salvador.', refrao: 'Meu coração exulta no Senhor, meu Salvador.' },
    evangelho: {
      title: 'Evangelho',
      reference: 'Marcos 1, 21-28',
      content: 'Entraram em Cafarnaum e, logo no sábado, Jesus entrou na sinagoga e começou a ensinar. E os admiraram do seu ensino, porque os ensinava como quem tem autoridade, e não como os escribas. E havia na sinagoga um homem com um espírito imundo, que clamou: “Que temos nós contigo, Jesus de Nazaré? Vieste para nos destruir? Eu sei quem tu és: o Santo de Deus!” Jesus o repreendeu, dizendo: “Calai-vos e sai deste homem!” O espírito imundo, fazendo-o convulsar e dando um grande grito, saiu dele. Todos ficaram tão admirados que perguntavam uns aos outros: “Que é isto? Um ensino novo, dado com autoridade! Ele manda até aos espíritos imundos e eles lhe obedecem!” E a sua fama se espalhou rapidamente por toda a região da Galileia.',
    },
  },
});
add({
  date: '2026-02-17', celebration: 'Quarta-Feira de Cinzas', color: 'Roxo', season: 'Quaresma',
  liturgicalYear: 'C',
  leituras: {
    primeiraLeitura: {
      title: 'Primeira Leitura',
      reference: 'Joel 2, 12-18',
      content: 'Agora, pois — diz o Senhor — convertei-vos a mim de todo o vosso coração, com jejuns, com choro e com lamento. Rasgai os vossos corações, e não os vossos vestidos; convertei-vos ao Senhor, vosso Deus, porque ele é clemente e misericordioso, lento à ira e grande em clemência, e se arrepende do castigo. Quem sabe se ele não se arrepende e se compadece, e deixa depois dele uma bênção, oblações e libações para o Senhor, vosso Deus? Tocai a trombeta em Sião; proclamai um jejum solene; convocai uma assembléia; reuni o povo; santificai a congregação; ajuncid os anciãos; reuni os meninos e as crianças de peito; saia o noivo do seu quarto e a noiva da sua alcova. Entre o alpendre e o altar, chorem os sacerdotes, ministros do Senhor, e digam: “Poupa, Senhor, o teu povo, e não dês a tua herança à vergonha, para que as nações não dominem sobre eles. Por que diriam entre os povos: ‘Onde está o seu Deus?’” Então o Senhor se compadeceu do seu povo e disse ao seu povo: “Eis que eu vos envio o trigo, o vinho e o azeite, e sereis por eles saciados; nunca mais vos entregarei ao opróbrio entre as nações.”',
    },
    salmo: { title: 'Salmo Responsorial', reference: 'Salmo 50 (51)', content: 'R. Tende piedade de nós, Senhor, pois pecamos.\n\nTende piedade de mim, ó Deus, segundo a vossa misericórdia; segundo a vossa grande compaixão, apagai a minha transgressão. Lavai-me completamente da minha iniquidade e purificai-me do meu pecado.\n\nR. Tende piedade de nós, Senhor, pois pecamos.\n\nPois eu reconheço as minhas transgressões, e o meu pecado está sempre diante de mim.\n\nR. Tende piedade de nós, Senhor, pois pecamos.', refrao: 'Tende piedade de nós, Senhor, pois pecamos.' },
    segundaLeitura: {
      title: 'Segunda Leitura',
      reference: '2 Coríntios 5, 20 — 6, 2',
      content: 'Irmãos: Somos embaixadores por Cristo, como se Deus exortasse por nosso intermédio. Rogamos-vos, em nome de Cristo: reconciliai-vos com Deus. Aquele que não conheceu pecado, Deus o fez pecado por nós, para que nele nos tornássemos justiça de Deus. Como colaboradores, também vos exortamos a não receberdes a graça de Deus em vão. Pois ele diz: “Num tempo favorável te ouvi, e no dia da salvação te ajudei.” Eis que agora é o tempo favorável, eis que agora é o dia da salvação.’',
    },
    evangelho: {
      title: 'Evangelho',
      reference: 'Mateus 6, 1-6.16-18',
      content: 'Disse Jesus aos seus discípulos: “Cuidado! Não pratiquem a sua justiça diante dos homens, para serem vistos por eles; caso contrário, não terão recompensa junto de vosso Pai, que está nos céus. Portanto, quando deres esmola, não toques a trombeta diante de ti, como fazem os hipócritas nas sinagogas e nas ruas, para serem louvados pelos homens. Em verdade vos digo que já receberam a sua recompensa. Quando tu deres esmola, não saiba a tua mão esquerda o que faz a tua mão direita, para que a tua esmola fique secreta; e teu Pai, que vê o que está secreto, te recompensará. E quando orardes, não sejais como os hipócritas, que gostam de orar em pé, nas sinagogas e nas esquinas das ruas, para serem vistos pelos homens. Em verdade vos digo que já receberam a sua recompensa. Quando orares, entra no teu quarto e, fechando a porta, ora ao teu Pai, que está no segredo; e teu Pai, que vê o que está secreto, te recompensará. E quando jejuardes, não fiqueis com aspecto sombrio, como os hipócritas, que desfiguram o rosto para mostrar aos homens que estão jejuando. Em verdade vos digo que já receberam a sua recompensa. Quando tu jejuares, unge a tua cabeça e lava o teu rosto, para que não mostres aos homens que estás jejuando, mas ao teu Pai, que está no segredo; e teu Pai, que vê o que está secreto, te recompensará.”',
    },
  },
});
add({
  date: '2026-04-05', celebration: 'Domingo da Ressurreição (Páscoa)', color: 'Branco', season: 'Páscoa',
  liturgicalYear: 'C',
  leituras: {
    primeiraLeitura: {
      title: 'Primeira Leitura',
      reference: 'Atos 10, 34a.37-43',
      content: 'Pedro tomou a palavra e disse: “Vós sabeis o que aconteceu por toda a Judeia, começando pela Galileia, depois do batismo que João proclamou: como Deus ungiu a Jesus de Nazaré com o Espírito Santo e com poder, e como ele andou por toda parte fazendo o bem e curando todos os que estavam oprimidos pelo Diabo, porque Deus estava com ele. E nós somos testemunhas de tudo o que ele fez na região dos judeus e em Jerusalém. Eles o mataram, suspendendo-o num madeiro; mas Deus o ressuscitou ao terceiro dia e concedeu que ele se manifestasse, não a todo o povo, mas às testemunhas que foram previamente escolhidas por Deus, a nós, que comemos e bebemos com ele depois de sua ressurreição dos mortos. E ele nos ordenou que pregássemos ao povo e testemunhássemos que ele é o que foi constituído por Deus como juiz dos vivos e dos mortos. A respeito dele, todos os profetas dão testemunho: todo aquele que nele crê recebe, por meio do seu nome, a remissão dos pecados.”',
    },
    salmo: { title: 'Salmo Responsorial', reference: 'Salmo 117 (118)', content: 'R. Este é o dia que o Senhor fez para nós: alegremo-nos e exultemos nele.\n\nDai graças ao Senhor, porque ele é bom, porque é eterna a sua misericórdia. Diga a casa de Israel: “Eterna é a sua misericórdia.”\n\nR. Este é o dia que o Senhor fez para nós: alegremo-nos e exultemos nele.\n\nA destra do Senhor fez maravilhas, a destra do Senhor me exaltou! Não morrerei, mas viveri, e anunciarei as obras do Senhor.\n\nR. Este é o dia que o Senhor fez para nós: alegremo-nos e exultemos nele.', refrao: 'Este é o dia que o Senhor fez para nós: alegremo-nos e exultemos nele.' },
    segundaLeitura: {
      title: 'Segunda Leitura',
      reference: 'Colossenses 3, 1-4',
      content: 'Irmãos: Se ressuscitastes com Cristo, buscai as coisas que são de cima, onde está Cristo, sentado à direita de Deus. Pensai nas coisas de cima, e não nas que são da terra. Porque morrestes, e a vossa vida está escondida com Cristo em Deus. Quando Cristo, a nossa vida, se manifestar, então também vos manifestareis com ele na glória.’',
    },
    evangelho: {
      title: 'Evangelho',
      reference: 'João 20, 1-9',
      content: 'No primeiro dia da semana, Maria Madalena foi ao sepulcro de madrugada, quando ainda estava escuro, e viu que a pedra tinha sido removida do sepulcro. Correu, então, e foi ter com Simão Pedro e com o outro discípulo, aquele que Jesus amava, e disse-lhes: “Tiraram o Senhor do sepulcro, e não sabemos onde o puseram.” Pedro saiu, com o outro discípulo, e foram ao sepulcro. Os dois corriam juntos, mas o outro discípulo correu mais depressa do que Pedro e chegou primeiro ao sepulcro. Dobrou-se e viu as envoltórias no chão, mas não entrou. Chegou, então, Simão Pedro, que o seguia, e entrou no sepulcro; viu as envoltórias no chão e o sudário que tinha estado sobre a cabeça de Jesus, não colocado com as envoltórias, mas enrolado num lugar à parte. Então entrou também o outro discípulo, que tinha chegado primeiro ao sepulcro; ele viu e creu. Porque ainda não compreendiam a Escritura, que ele devia ressuscitar dos mortos.',
    },
  },
});
add({
  date: '2026-05-24', celebration: 'Pentecostes', color: 'Vermelho', season: 'Páscoa',
  liturgicalYear: 'C',
  leituras: {
    primeiraLeitura: {
      title: 'Primeira Leitura',
      reference: 'Atos 2, 1-11',
      content: 'Quando se completou o dia de Pentecostes, estavam todos reunidos no mesmo lugar. De repente, veio do céu um ruído, como de um forte vento soprando, e encheu toda a casa onde estavam sentados. Apareceram-lhes línguas como de fogo, que se repartiam e pousaram sobre cada um deles. Todos ficaram cheios do Espírito Santo e começaram a falar em outras línguas, conforme o Espírito lhes concedia que falassem. Estavam em Jerusalém judeus piedosos, de todas as nações debaixo do céu. Ao ouvir esse ruído, a multidão reuniu-se e ficou perplexa, porque cada um os ouvia falar na sua própria língua. Estavam admirados e maravilhados, dizendo: “Não é verdade que todos estes que falam são galileus? E como é que cada um de nós os ouve falar na sua própria língua nativa? Partos, medas e elamitas; habitantes da Mesopotâmia, Judeia e Capadócia, do Ponto e da Ásia, da Frígia e da Panfília, do Egito e das regiões da Líbia, perto de Cirene; residentes de Roma, judeus e prosélitos, cretenses e árabes — todos os ouvimos anunciar nas nossas línguas as maravilhas de Deus.”',
    },
    salmo: { title: 'Salmo Responsorial', reference: 'Salmo 103 (104)', content: 'R. Enviai, Senhor, o vosso Espírito, e renovai a face da terra.\n\nBendize, ó minha alma, ao Senhor! Senhor, meu Deus, quão grande sois vós! Estais vestido de majestade e esplendor, vos cobrindo de luz como de um manto.\n\nR. Enviai, Senhor, o vosso Espírito, e renovai a face da terra.\n\nQuão numerosas são as vossas obras, ó Senhor! Todas as fizestes com sabedoria; a terra está cheia das vossas criaturas.\n\nR. Enviai, Senhor, o vosso Espírito, e renovai a face da terra.', refrao: 'Enviai, Senhor, o vosso Espírito, e renovai a face da terra.' },
    segundaLeitura: {
      title: 'Segunda Leitura',
      reference: '1 Coríntios 12, 3b-7.12-13',
      content: 'Irmãos: Ninguém pode dizer: “Jesus é o Senhor”, senão pelo Espírito Santo. Existem diversos dons, mas o mesmo Espírito; diferentes ministérios, mas o mesmo Senhor; diferentes operações, mas é o mesmo Deus que opera tudo em todos. A manifestação do Espírito é dada a cada um para o bem comum. Pois, assim como o corpo é um e tem muitos membros, e todos os membros, sendo muitos, formam um só corpo, assim também é com Cristo. Porque todos nós fomos batizados em um só Espírito para formarmos um só corpo, judeus ou gregos, escravos ou livres, e todos fomos regados de um só Espírito.',
    },
    evangelho: {
      title: 'Evangelho',
      reference: 'João 20, 19-23',
      content: 'Na tarde daquele mesmo dia, primeiro dia da semana, estando as portas fechadas, onde os discípulos estavam reunidos, por medo dos judeus, Jesus veio, apresentou-se no meio deles e disse: “A paz esteja convosco!” Depois de dizer isto, mostrou-lhes as mãos e o lado. E os discípulos alegraram-se ao verem o Senhor. Jesus disse-lhes novamente: “A paz esteja convosco! Assim como o Pai me enviou, também eu vos envio.” Depois de dizer isto, soprou sobre eles e disse: “Recebei o Espírito Santo. Àqueles a quem perdoardes os pecados, serão perdoados; àqueles a quem retiverdes os pecados, serão retidos.”',
    },
  },
});
add({
  date: '2026-06-07', celebration: 'Ss. Trindade', color: 'Branco', season: 'Tempo Comum',
  liturgicalYear: 'C',
  leituras: {
    primeiraLeitura: {
      title: 'Primeira Leitura',
      reference: 'Provérbios 8, 22-31',
      content: 'O Senhor me possuiu no princípio das suas obras, antes de tudo, desde o princípio. Desde a eternidade fui constituída, desde o começo, antes da existência da terra. Quando não havia abismos, eu já havia sido gerada; quando não havia fontes abundantes de águas. Antes que os montes fossem estabelecidos, antes das colinas, eu já havia sido gerada; ainda não tinha feito a terra, nem os campos, nem o primeiro pó do mundo. Quando ele estabeleceu os céus, eu estava lá; quando traçou um círculo sobre a face do abismo, quando firmou os céus em cima, quando fixou as fontes do abismo, quando assignou ao mar o seu limite, para que as águas não transpassassem o seu mandamento, quando marcou os fundamentos da terra, eu estava ao seu lado como arquiteto; eu era a sua delícia de cada dia, brincando diante dele a todo tempo, brincando sobre a sua terra, e achando o meu deleite entre os filhos dos homens.',
    },
    salmo: { title: 'Salmo Responsorial', reference: 'Salmo 8 (8)', content: 'R. Quão grande é o vosso nome, Senhor, nosso Deus, em toda a terra!\n\nQuando vejo os vossos céus, obra dos vossos dedos, a lua e as estrelas que criastes, pergunto: “Que é o homem para que vos lembreis dele, e o filho do homem para que vos importeis com ele?”\n\nR. Quão grande é o vosso nome, Senhor, nosso Deus, em toda a terra!\n\nFizestes dele um pouco menor que os anjos, coroando-o de glória e de honra.\n\nR. Quão grande é o vosso nome, Senhor, nosso Deus, em toda a terra.', refrao: 'Quão grande é o vosso nome, Senhor, nosso Deus, em toda a terra.' },
    segundaLeitura: {
      title: 'Segunda Leitura',
      reference: 'Romanos 5, 1-5',
      content: 'Irmãos: Justificados, portanto, pela fé, temos paz com Deus por meio de nosso Senhor Jesus Cristo, por quem também tivemos acesso pela fé a esta graça na qual estamos firmes, e nos gloriamos na esperança da glória de Deus. Não somente isso, mas também nos gloriamos nas tribulações, sabendo que a tribulação produz a paciência; a paciência, a provação aprovada; a provação aprovada, a esperança. E a esperança não decepciona, porque o amor de Deus foi derramado em nossos corações pelo Espírito Santo que nos foi dado.’',
    },
    evangelho: {
      title: 'Evangelho',
      reference: 'João 16, 12-15',
      content: 'Disse Jesus aos seus discípulos: “Ainda tenho muitas coisas para vos dizer, mas vós não podeis suportá-las agora. Quando, porém, vier o Espírito da verdade, ele vos guiará a toda a verdade, porque não falará por conta própria, mas dirá tudo o que tiver ouvido; e vos anunciará as coisas que hão de vir. Ele me glorificará, porque receberá do que é meu e vo-lo anunciará. Tudo o que o Pai tem é meu; por isso eu disse que ele receberá do que é meu e vo-lo anunciará.”',
    },
  },
});
add({
  date: '2026-06-14', celebration: 'Ssmo. Corpo e Sangue de Cristo (Corpo de Deus)', color: 'Branco', season: 'Tempo Comum',
  liturgicalYear: 'C',
  leituras: {
    primeiraLeitura: {
      title: 'Primeira Leitura',
      reference: 'Gênesis 14, 18-20',
      content: 'Melquisedeque, rei de Salem, trouxe pão e vinho; era sacerdote do Deus Altíssimo. E abençoou Abrão, dizendo: “Bem-aventurado seja Abrão pelo Deus Altíssimo, Criador do céu e da terra; e bendito seja o Deus Altíssimo, que entregou os teus inimigos em tuas mãos.” E Abrão lhe deu o dízimo de tudo.',
    },
    salmo: { title: 'Salmo Responsorial', reference: 'Salmo 109 (110)', content: 'R. Tu és sacerdote para sempre, à maneira de Melquisedeque.\n\nDisse o Senhor ao meu Senhor: “Assenta-te à minha direita, até que eu ponha os teus inimigos debaixo dos teus pés.”\n\nR. Tu és sacerdote para sempre, à maneira de Melquisedeque.\n\nO Senhor enviará de Sião o cetro do teu poder; domina no meio dos teus inimigos.\n\nR. Tu és sacerdote para sempre, à maneira de Melquisedeque.', refrao: 'Tu és sacerdote para sempre, à maneira de Melquisedeque.' },
    segundaLeitura: {
      title: 'Segunda Leitura',
      reference: '1 Coríntios 11, 23-26',
      content: 'Irmãos: Eu recebi do Senhor o que também vos transmiti: que o Senhor Jesus, na noite em que foi entregue, tomou o pão e, tendo dado graças, o partiu e disse: “Isto é o meu corpo, que é dado por vós; fazei isto em memória de mim.” Do mesmo modo, depois da ceia, tomou o cálice, dizendo: “Este cálice é a nova aliança no meu sangue; fazei isto, todas as vezes que beberdes, em memória de mim.” Porque todas as vezes que comerdes este pão e beberdes deste cálice, anunciais a morte do Senhor, até que ele venha.',
    },
    evangelho: {
      title: 'Evangelho',
      reference: 'Lucas 9, 11b-17',
      content: 'Jesus falava às multidões sobre o reino de Deus e curava aqueles que precisavam de cura. Quando o dia estava terminando, os doze aproximaram-se dele e disseram: “Despeda a multidão, para que vão às aldeias e campos da redondeza e procurem pousada e comida, porque estamos aqui em um lugar deserto.” Jesus respondeu: “Dai-lhes vós mesmos de comer.” Eles disseram: “Não temos aqui senão cinco pães e dois peixes; a menos que vamos comprar comida para todo este povo.” (Havia ali cerca de cinco mil homens.) Jesus disse aos seus discípulos: “Fazei-os sentar em grupos de cinquenta.” Eles fizeram isso e fizeram todos se sentarem. Então, tomando os cinco pães e os dois peixes, Jesus olhou para o céu, abençoou-os, partiu-os e os deu aos discípulos para que os colocassem diante da multidão. E todos comeram e ficaram saciados. E levantaram do que sobrou doze cestos de pedaços.',
    },
  },
});

/* -------------------- Domingo do Tempo Comum (Ano C - seleção) -------------------- */
add({
  date: '2026-06-21', celebration: '12º Domingo do Tempo Comum', color: 'Verde', season: 'Tempo Comum',
  liturgicalYear: 'C',
  leituras: {
    primeiraLeitura: {
      title: 'Primeira Leitura',
      reference: 'Jeremias 20, 10-13',
      content: 'Ouço os murmúrios de muitos: “Terror de todos os lados! Denunciai-o! Sim, denunciai-o!” Todos os meus conhecidos estão à espreita da minha queda: “Será que ele se deixa enganar? Será que podemos prevalecer sobre ele e vingar-nos dele?” Mas o Senhor está ao meu lado como um guerreiro poderoso; por isso, meus perseguidores tropeçarão e não prevalecerão; eles falharão gravemente, porque não agiram com sabedoria, e a sua desgraça jamais será esquecida. Senhor dos Exércitos, que provas o justo e vês o coração e a mente, faça com que eu veja a tua vingança sobre eles, porque a ti confiei a minha causa. Cantai ao Senhor; louvai o Senhor, porque ele livrou a vida do necessitado das mãos dos malvados.',
    },
    salmo: { title: 'Salmo Responsorial', reference: 'Salmo 68 (69)', content: 'R. Senhor, na vossa imensa misericórdia, respondei-me.\n\nÉ por causa de vós que sofro insultos, e a vergonha cobre o meu rosto. Sou um estranho para os meus irmãos, um desconhecido para os filhos da minha mãe, porque o zelo pela vossa casa me consome, e os insultos daqueles que vos insultam caem sobre mim.\n\nR. Senhor, na vossa imensa misericórdia, respondei-me.\n\nMas eu oro a vós, ó Senhor, no tempo favorável; ó Deus, na vossa grande misericórdia, respondei-me com a vossa verdadeira salvação.\n\nR. Senhor, na vossa imensa misericórdia, respondei-me.', refrao: 'Senhor, na vossa imensa misericórdia, respondei-me.' },
    segundaLeitura: {
      title: 'Segunda Leitura',
      reference: 'Romanos 5, 12-15',
      content: 'Irmãos: Assim como por um só homem o pecado entrou no mundo, e pelo pecado a morte, e assim a morte se espalhou a todos os homens, porque todos pecaram — pois até a lei havia pecado no mundo, embora o pecado não seja imputado quando não há lei — contudo, a morte reinou desde Adão até Moisés, mesmo sobre aqueles que não pecaram à semelhança da transgressão de Adão, que é a figura daquele que havia de vir. Mas o dom não é como a transgressão. Porque se pela transgressão de um só muitos morreram, muito mais a graça de Deus e o dom pela graça do único homem, Jesus Cristo, abundaram para muitos.',
    },
    evangelho: {
      title: 'Evangelho',
      reference: 'Mateus 10, 26-33',
      content: 'Disse Jesus aos Apóstolos: “Não temais, portanto, ninguém, porque nada há encoberto que não venha a ser revelado, nem oculto que não venha a ser conhecido. O que vos digo nas trevas, dizei-o na luz; e o que ouvidos ao ouvido, pregai-o sobre os telhados. E não temais aqueles que matam o corpo, mas não podem matar a alma; temei antes aquele que pode fazer perecer a alma e o corpo no inferno. Não se vendem dois pardais por um dinheiro? E, no entanto, nenhum deles cai em terra sem o vosso Pai. Quanto a vós, até os cabelos da vossa cabeça estão todos contados. Não temais, pois; valeis mais do que muitos pardais. Portanto, todo aquele que me confessar diante dos homens, eu também o confessarei diante de meu Pai, que está nos céus; mas aquele que me negar diante dos homens, eu também o negarei diante de meu Pai, que está nos céus.”',
    },
  },
});

/* -------------------- Busca para qualquer data -------------------- */

/**
 * Retorna a celebração litúrgica para uma determinada data (YYYY-MM-DD).
 * Prioriza:
 *  1. Celebrações fixas específicas (Natal, Epifania, etc.)
 *  2. Cálculo sazonal (Advento, Quaresma, Páscoa, Tempo Comum)
 *  3. Leitura genérica do Tempo Comum como fallback
 */
export function getLiturgyForDate(dateStr: string): LiturgyDay {
  const date = new Date(dateStr + 'T00:00:00');
  const year = date.getFullYear();
  const easter = easterSunday(year);

  // 1. Celebração fixa específica para esta data exata
  const fixed = READINGS[dateStr];
  if (fixed && fixed.length > 0) {
    return fixed[0];
  }

  // 2. Domingos sazonais (Advento, Quaresma, Páscoa)
  const adv = adventSundayNumber(date, easter);
  if (adv) {
    const adventReadings: Record<number, LiturgyDay> = {
      1: READINGS['2025-12-01'][0],
      2: READINGS['2025-12-08'][0],
      3: READINGS['2025-12-15'][0],
      4: READINGS['2025-12-22'][0],
    };
    return { ...adventReadings[adv], date: dateStr, liturgicalYear: liturgicalYearFor(date) };
  }

  const lent = lentInfo(date, easter);
  if (lent) {
    if (lent.kind === 'palm') {
      return {
        date: dateStr,
        celebration: 'Domingo de Ramos da Paixão do Senhor',
        color: 'Vermelho',
        season: 'Quaresma',
        liturgicalYear: liturgicalYearFor(date),
        leituras: {
          primeiraLeitura: {
            title: 'Primeira Leitura',
            reference: 'Isaías 50, 4-7',
            content: 'O Senhor Deus me deu uma língua de discípulo, para que eu saiba dirigir uma palavra ao desanimado. Cada manhã ele desperta o meu ouvido para que eu escute como um discípulo. O Senhor Deus abriu o meu ouvido, e eu não me recusei, não voltei as costas. Ofereci as minhas costas aos que me batiam, e as minhas faces aos que me arrancavam a barba; não ocultei o meu rosto às injúrias e ao cuspe. O Senhor Deus é meu auxílio, por isso não fico envergonhado; por isso endureço o meu rosto como pedra, sabendo que não serei confundido. Ele está perto que me justifica; quem contenderá comigo? Apresentemo-nos juntos. Quem é o meu adversário? Que se aproxime de mim. Eis que o Senhor Deus me auxilia; quem me condenará? Eis que eles se desgastarão como uma roupa, a traça os comerá.',
          },
          salmo: { title: 'Salmo Responsorial', reference: 'Salmo 21 (22)', content: 'R. Deus meu, Deus meu, por que me abandonastes?\n\nTodos os que me veem zombam de mim; fazem caretas, balançam a cabeça:\n\n"Ele confiou no Senhor, que o livre, que o salve, pois se nele compraz."\n\nR. Deus meu, Deus meu, por que me abandonastes?\n\nCercam-me muitos touros; touros fortes de Basã me cercam;\n\nabrem contra mim a sua boca, como leão que ruge e despedaça.\n\nR. Deus meu, Deus meu, por que me abandonastes?', refrao: 'Deus meu, Deus meu, por que me abandonastes?' },
          evangelho: {
            title: 'Evangelho',
            reference: 'Lucas 22, 14 — 23, 56',
            content: 'Quando chegou a hora, Jesus sentou-se à mesa, e os apóstolos com ele. E disse-lhes: “Desejei ardentemente comer esta páscoa convosco antes de sofrer; porque vos digo que não a comerei mais até que se cumpra no Reino de Deus.” Tomando um cálice, deu graças e disse: “Tomai isto e reparti-vos uns aos outros, porque vos digo que d’ora em diante não beberei do fruto da videira até que venha o Reino de Deus.” Tomando o pão, deu graças, partiu-o e deu-lho, dizendo: “Isto é o meu corpo, que é dado por vós; fazei isto em memória de mim.” Do mesmo modo, depois da ceia, tomou o cálice, dizendo: “Este cálice é a nova aliança no meu sangue, que é derramado por vós.” Mas eis que a mão daquele que me trai está comigo à mesa. Pois o Filho do Homem parte como está determinado, mas ai daquele por quem é traído!” E começaram a discutir entre si qual deles era o que ia fazer isso. Também surgiu entre eles uma discussão sobre quem deles era considerado o maior. Jesus disse-lhes: “Os reis das nações dominam sobre elas, e aqueles que têm autoridade sobre elas são chamados benfeitores. Mas não deve ser assim entre vós; antes, o maior entre vós seja como o menor, e o que governa como o que serve. Porque quem é maior: o que está à mesa ou o que serve? Não é o que está à mesa? No entanto, eu estou no meio de vós como aquele que serve. Vós sois os que permanecestes comigo nas minhas provações; e eu vos concedo um reino, como meu Pai me concedeu, para que comais e bebais à minha mesa no meu Reino, e vos senteis em tronos julgando as doze tribos de Israel.”',
          },
        },
      };
    }
    const lentReadings: Record<number, LiturgyDay> = {
      1: READINGS['2026-02-22']?.[0] || { date: dateStr, celebration: '1º Domingo da Quaresma', color: 'Roxo', season: 'Quaresma', liturgicalYear: 'C', leituras: {} },
      2: READINGS['2026-03-01']?.[0] || { date: dateStr, celebration: '2º Domingo da Quaresma', color: 'Roxo', season: 'Quaresma', liturgicalYear: 'C', leituras: {} },
      3: READINGS['2026-03-08']?.[0] || { date: dateStr, celebration: '3º Domingo da Quaresma', color: 'Roxo', season: 'Quaresma', liturgicalYear: 'C', leituras: {} },
      4: READINGS['2026-03-15']?.[0] || { date: dateStr, celebration: '4º Domingo da Quaresma', color: 'Roxo', season: 'Quaresma', liturgicalYear: 'C', leituras: {} },
      5: READINGS['2026-03-22']?.[0] || { date: dateStr, celebration: '5º Domingo da Quaresma', color: 'Roxo', season: 'Quaresma', liturgicalYear: 'C', leituras: {} },
    };
    return { ...lentReadings[lent.week], date: dateStr, liturgicalYear: liturgicalYearFor(date) };
  }

  const east = easterSeasonWeek(date, easter);
  if (east) {
    const easterReadings: Record<number, LiturgyDay> = {
      1: READINGS['2026-04-05'][0],
      2: READINGS['2026-04-12']?.[0] || { date: dateStr, celebration: '2º Domingo da Páscoa', color: 'Branco', season: 'Páscoa', liturgicalYear: 'C', leituras: {} },
      3: READINGS['2026-04-19']?.[0] || { date: dateStr, celebration: '3º Domingo da Páscoa', color: 'Branco', season: 'Páscoa', liturgicalYear: 'C', leituras: {} },
      4: READINGS['2026-04-26']?.[0] || { date: dateStr, celebration: '4º Domingo da Páscoa', color: 'Branco', season: 'Páscoa', liturgicalYear: 'C', leituras: {} },
      5: READINGS['2026-05-03']?.[0] || { date: dateStr, celebration: '5º Domingo da Páscoa', color: 'Branco', season: 'Páscoa', liturgicalYear: 'C', leituras: {} },
      6: READINGS['2026-05-10']?.[0] || { date: dateStr, celebration: '6º Domingo da Páscoa', color: 'Branco', season: 'Páscoa', liturgicalYear: 'C', leituras: {} },
      7: READINGS['2026-05-17']?.[0] || { date: dateStr, celebration: '7º Domingo da Páscoa', color: 'Branco', season: 'Páscoa', liturgicalYear: 'C', leituras: {} },
    };
    return { ...easterReadings[east], date: dateStr, liturgicalYear: liturgicalYearFor(date) };
  }

  // 3. Domingo de Pentecostes
  const pentecost = addDays(easter, 49);
  if (toISO(date) === toISO(pentecost)) {
    return { ...READINGS['2026-05-24'][0], date: dateStr, liturgicalYear: liturgicalYearFor(date) };
  }

  // 4. Ss. Trindade (domingo depois de Pentecostes)
  const trinity = addDays(pentecost, 7);
  if (toISO(date) === toISO(trinity)) {
    return { ...READINGS['2026-06-07'][0], date: dateStr, liturgicalYear: liturgicalYearFor(date) };
  }

  // 5. Corpo de Deus (domingo depois da Trindade)
  const corpus = addDays(trinity, 7);
  if (toISO(date) === toISO(corpus)) {
    return { ...READINGS['2026-06-14'][0], date: dateStr, liturgicalYear: liturgicalYearFor(date) };
  }

  // 6. Tempo Comum genérico (fallback)
  const ly = liturgicalYearFor(date);
  return {
    date: dateStr,
    celebration: `${getWeekdayName(date)} do Tempo Comum`,
    color: 'Verde',
    season: 'Tempo Comum',
    liturgicalYear: ly,
    leituras: {
      primeiraLeitura: {
        title: 'Primeira Leitura',
        reference: 'Eclesiástico (Sirácida) 2, 1-11',
        content: 'Filho, quando você vier para servir ao Senhor, prepare-se para a tentação. Seja sincero de coração e firme, e não se apresse no tempo de aflição. Apegue-se a ele e não se afaste, para que você seja exaltado no seu fim. Aceite o que acontece com você e seja paciente nas mudanças de humilhação, porque o ouro é testado no fogo, e os homens aceitáveis no forno da humilhação. Confie nele, e ele o ajudará; endireite seus caminhos e nele espere. Vós que temeis o Senhor, esperai na sua misericórdia; não vos afasteis, para não cairdes. Vós que temeis o Senhor, crede nele, e o vosso galardão não faltará. Vós que temeis o Senhor, esperai no bem, na alegria eterna e na misericórdia. Olhai para as gerações antigas e vede: quem confiou no Senhor e ficou envergonhado? Ou quem perseverou no temor dele e foi abandonado? Ou quem o invocou e foi desprezado? Porque o Senhor é compassivo e misericordioso, perdoa os pecados e salva na hora da tribulação.',
      },
      salmo: { title: 'Salmo Responsorial', reference: 'Salmo 36 (37)', content: 'R. Confiai no Senhor e fazei o bem.\n\nConfiai no Senhor e fazei o bem; habitai na terra e apascentai-vos na sua fidelidade. Deleitar-vos-ei no Senhor, e ele vos concederá os desejos do vosso coração.\n\nR. Confiai no Senhor e fazei o bem.\n\nEntregai o vosso caminho ao Senhor; confiai nele, e ele agirá.\n\nR. Confiai no Senhor e fazei o bem.', refrao: 'Confiai no Senhor e fazei o bem.' },
      evangelho: {
        title: 'Evangelho',
        reference: 'Marcos 10, 17-27',
        content: 'Quando Jesus estava saindo para seguir viagem, um homem correu, ajoelhou-se diante dele e perguntou: “Bom Mestre, o que hei de fazer para herdar a vida eterna?” Jesus respondeu: “Por que me chamas de bom? Ninguém é bom, senão um só: Deus. Tu conheces os mandamentos: ‘Não mates, não cometas adultério, não roubes, não testemunhes falsamente, não defraudes, honra teu pai e tua mãe.’” Ele respondeu: “Mestre, tudo isso tenho observado desde a minha juventude.” Jesus olhou para ele com amor e disse: “Uma coisa te falta: vai, vende tudo o que tens, dá-o aos pobres, e terás um tesouro no céu; depois vem e segue-me.” Ele ficou triste com estas palavras e se foi triste, porque tinha muitos bens. Jesus olhou ao redor e disse aos seus discípulos: “Quão difícil é para os que têm riquezas entrarem no Reino de Deus!” Os discípulos ficaram perplexos com estas palavras. Mas Jesus disse-lhes novamente: “Filhos, quão difícil é entrar no Reino de Deus! É mais fácil um camelo passar pelo fundo de uma agulha do que um rico entrar no Reino de Deus.” Eles ficaram ainda mais espantados e diziam uns aos outros: “Então, quem pode ser salvo?” Jesus olhou para eles e disse: “Para os homens é impossível, mas não para Deus, porque para Deus tudo é possível.”',
      },
    },
  };
}

function getWeekdayName(date: Date): string {
  const n = date.getDate();
  const ordinal = (n: number) => {
    const s = ['º', 'ª'];
    const special = [11, 12, 13];
    const rem = n % 100;
    if (special.includes(rem)) return `${n}${s[1]}`;
    switch (n % 10) {
      case 1: return `${n}${s[0]}`;
      case 2: return `${n}${s[0]}`;
      case 3: return `${n}${s[0]}`;
      default: return `${n}${s[1]}`;
    }
  };
  return `${ordinal(n)} dia`;
}
