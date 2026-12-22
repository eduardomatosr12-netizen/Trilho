// Script para converter a Vulgata da TSV para o formato JSON do projeto
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(process.cwd(), 'src', 'data');

const BOOK_MAPPING = {
  // AT - nomes em latim/inglês
  'Genesis': 'genesis', 'Gn': 'genesis', 'Gensis': 'genesis',
  'Exodus': 'exodo', 'Ex': 'exodo',
  'Leviticus': 'levitico', 'Lv': 'levitico',
  'Numbers': 'numeros', 'Nm': 'numeros',
  'Deuteronomy': 'deuteronomio', 'Dt': 'deuteronomio', 'Deuteronomium': 'deuteronomio',
  'Joshua': 'josue', 'Josue': 'josue',
  'Judges': 'juizes', 'Jud': 'juizes', 'Judicum': 'juizes', 'Jdc': 'juizes',
  'Ruth': 'rute', 'Rt': 'rute',
  '1 Samuel': '1-samuel', '1 Kgs': '1-samuel', '1Rg': '1-samuel', 'Regum I': '1-samuel',
  '2 Samuel': '2-samuel', '2 Kgs': '2-samuel', '2Rg': '2-samuel', 'Regum II': '2-samuel',
  '1 Kings': '1-reis', '2 Kings': '2-reis',
  '1 Chronicles': '1-cronicas', '1 Par': '1-cronicas', '1Par': '1-cronicas',
  '2 Chronicles': '2-cronicas', '2 Par': '2-cronicas', '2Par': '2-cronicas',
  '1 Esdras': 'esdras', '2 Esdras': 'esdras', 'Esdrae': 'esdras', 'Esr': 'esdras',
  'Nehemiah': 'neemias', 'Nehemiae': 'neemias', 'Neh': 'neemias',
  'Tobit': 'tobias', 'Tobiae': 'tobias', 'Tob': 'tobias',
  'Judith': 'judite', 'Jdt': 'judite',
  'Esther': 'ester', 'Est': 'ester',
  '1 Maccabees': '1-macabeus', '2 Maccabees': '2-macabeus',
  'Machabaeorum I': '1-macabeus', '1Mcc': '1-macabeus',
  'Machabaeorum II': '2-macabeus', '2Mcc': '2-macabeus',
  'Job': 'jo',
  'Psalms': 'salmos', 'Ps': 'salmos', 'Psalmi': 'salmos',
  'Proverbs': 'proverbios', 'Prov': 'proverbios', 'Proverbia': 'proverbios', 'Pr': 'proverbios',
  'Ecclesiastes': 'eclesiastes', 'Eccl': 'eclesiastes',
  'Song of Songs': 'cantares', 'Cant': 'cantares', 'Canticum Canticorum': 'cantares', 'Ct': 'cantares',
  'Wisdom': 'sabedoria', 'Sap': 'sabedoria', 'Sapientia': 'sabedoria', 'Sapientia Salomonis': 'sabedoria',
  'Isaiah': 'isaias', 'Isa': 'isaias', 'Isaias': 'isaias',
  'Jeremiah': 'jeremias', 'Jer': 'jeremias', 'Jeremias': 'jeremias',
  'Lamentations': 'lamentacoes', 'Lam': 'lamentacoes', 'Lamentationes': 'lamentacoes',
  'Baruch': 'baruc', 'Bar': 'baruc',
  'Ezekiel': 'ezequiel', 'Eze': 'ezequiel', 'Ezechiel': 'ezequiel',
  'Daniel': 'daniel', 'Dan': 'daniel',
  'Hosea': 'oseias', 'Osee': 'oseias', 'Os': 'oseias',
  'Joel': 'joel', 'Jl': 'joel', 'Joael': 'joel',
  'Amos': 'amos', 'Am': 'amos',
  'Obadiah': 'obadias', 'Abdias': 'obadias', 'Abdeas': 'obadias', 'Ob': 'obadias', 'Judae': 'obadias',
  'Jonah': 'jonas', 'Jon': 'jonas',
  'Micah': 'miqueias', 'Mi': 'miqueias', 'Michaea': 'miqueias',
  'Nahum': 'naum', 'Nah': 'naum',
  'Habakkuk': 'habacuque', 'Hab': 'habacuque', 'Habacuc': 'habacuque',
  'Zephaniah': 'sofonias', 'Soph': 'sofonias', 'Sophonias': 'sofonias',
  'Haggai': 'ageu', 'Agg': 'ageu', 'Aggaeus': 'ageu',
  'Zechariah': 'zacarias', 'Zach': 'zacarias', 'Zacharias': 'zacarias',
  'Malachi': 'malaquias', 'Mal': 'malaquias', 'Malachias': 'malaquias',

  // NT - nomes em inglês e latim
  'Matthew': 'mateus', 'Matt': 'mateus', 'Mt': 'mateus', 'Matthaeus': 'mateus',
  'Mark': 'marcos', 'Mk': 'marcos', 'Marcus': 'marcos', 'Mc': 'marcos',
  'Luke': 'lucas', 'Lk': 'lucas', 'Lucas': 'lucas', 'Lc': 'lucas',
  'John': 'joao', 'Jn': 'joao', 'Jo': 'joao',
  'Joannes': 'joao', 'Joannis I': '1-joao', '1Jo': '1-joao', 'Joannis II': '2-joao', '2Jo': '2-joao', 'Joannis III': '3-joao', '3Jo': '3-joao',
  'Acts': 'atos', 'Act': 'atos', 'Actus Apostolorum': 'atos',
  'Romans': 'romanos', 'Rom': 'romanos', 'Romanorum': 'romanos', 'Romani': 'romanos',
  '1 Corinthians': '1-corintios', '1 Cor': '1-corintios', '1 Co': '1-corintios', 'ad Corinthios I': '1-corintios', '1Cor': '1-corintios',
  '2 Corinthians': '2-corintios', '2 Cor': '2-corintios', '2 Co': '2-corintios', 'ad Corinthios II': '2-corintios', '2Cor': '2-corintios',
  'Galatians': 'galatas', 'Gal': 'galatas', 'ad Galatas': 'galatas', 'Galatas': 'galatas',
  'Ephesians': 'efesios', 'Eph': 'efesios', 'ad Ephesios': 'efesios', 'Ephesios': 'efesios',
  'Philippians': 'filipenses', 'Phil': 'filipenses', 'ad Philippenses': 'filipenses', 'Phlp': 'filipenses', 'Philippenses': 'filipenses',
  'Colossians': 'colossenses', 'Col': 'colossenses', 'ad Colossenses': 'colossenses',
  '1 Thessalonians': '1-tessalonicenses', '2 Thessalonians': '2-tessalonicenses',
  'ad Thessalonicenses I': '1-tessalonicenses', 'ad Thessalonicenses II': '2-tessalonicenses',
  '1 Timothy': '1-timo', '2 Timothy': '2-timo',
  'ad Timotheum I': '1-timo', 'ad Timotheum II': '2-timo',
  'Titus': 'tito', 'ad Titum': 'tito',
  'Philemon': 'filemon', 'ad Philemonem': 'filemon', 'Phlm': 'filemon',
  'Hebrews': 'hebreus', 'Heb': 'hebreus', 'ad Hebraeos': 'hebreus', 'Hbr': 'hebreus',
  'James': 'tiago', 'Jac': 'tiago', 'Jacobi': 'tiago',
  '1 Peter': '1-pedro', '2 Peter': '2-pedro',
  'Petri I': '1-pedro', '1Ptr': '1-pedro', 'Petri II': '2-pedro', '2Ptr': '2-pedro',
  'Jude': 'judas', 'Judae': 'judas',
  'Revelation': 'apocalipse', 'Apocalypse': 'apocalipse', 'Apc': 'apocalipse', 'Apocalypsis': 'apocalipse',
};

function convertVulgata() {
  const tsvPath = path.join(DATA_DIR, 'vul.tsv');
  const outputPath = path.join(DATA_DIR, 'biblia-vulgata-latim.json');
  const templatePath = path.join(DATA_DIR, 'biblia-douay-rheims.json');

  // Carregar template do Douay-Rheims para preservar estrutura de capítulos
  let template;
  try {
    template = JSON.parse(fs.readFileSync(templatePath, 'utf-8'));
  } catch (e) {
    console.error('Template biblia-douay-rheims.json não encontrado ou inválido');
    return;
  }

  const tsvContent = fs.readFileSync(tsvPath, 'utf-8');
  const lines = tsvContent.trim().split('\n');

  const books = {};

  // Inicializar estrutura baseada no template
  Object.keys(template).forEach(bookId => {
    books[bookId] = {
      id: bookId,
      name: template[bookId].name,
      testament: template[bookId].testament,
      chapters: template[bookId].chapters,
      chapters_data: {}
    };
    // Inicializar chapters_data com estrutura vazia
    Object.keys(template[bookId].chapters_data).forEach(ch => {
      books[bookId].chapters_data[ch] = [];
    });
  });

  // Contadores para numerar versículos
  let lastVerseMarker = 0;

  lines.forEach(line => {
    const parts = line.split('\t');
    if (parts.length < 6) return;

    const bookName = parts[0].trim();
    const bookAbbr = parts[1] ? parts[1].trim() : '';
    const chapterFromTsv = parseInt(parts[2], 10);
    const verseMarker = parseInt(parts[3], 10);  // Marcador que muda a cada novo versículo
    const text = parts[5] ? parts[5].trim() : '';

    if (!text) return;

    const bookId = BOOK_MAPPING[bookName] || BOOK_MAPPING[bookAbbr];

    if (!bookId || !books[bookId]) {
      return;
    }

    // Encontrar o capítulo correto baseado no position no livro
    // Usar o template para saber qual capítulo este versículo pertence
    const bookTemplate = template[bookId];
    if (!bookTemplate) return;

    // Contar versículos acumulados até este ponto para determinar o capítulo
    const totalVersesSoFar = Object.values(books[bookId].chapters_data)
      .reduce((sum, verses) => sum + verses.length, 0);

    // Encontrar o capítulo correto baseado na posição
    let currentChapter = 1;
    let verseCount = 0;
    for (const ch of Object.keys(bookTemplate.chapters_data)) {
      verseCount += bookTemplate.chapters_data[ch].length;
      if (totalVersesSoFar < verseCount) {
        currentChapter = parseInt(ch, 10);
        break;
      }
    }

    // Incrementar contador quando o marcador de versículo muda
    if (verseMarker !== lastVerseMarker) {
      lastVerseMarker = verseMarker;
    }

    // Calcular número do versículo dentro do capítulo
    const chapterStartVerses = Object.keys(bookTemplate.chapters_data)
      .filter(ch => parseInt(ch, 10) < currentChapter)
      .reduce((sum, ch) => sum + bookTemplate.chapters_data[ch].length, 0);

    const verseInChapter = totalVersesSoFar - chapterStartVerses + 1;

    if (!books[bookId].chapters_data[currentChapter]) {
      books[bookId].chapters_data[currentChapter] = [];
    }

    books[bookId].chapters_data[currentChapter].push({
      verse: verseInChapter,
      text: text
    });
  });

  // Recalcular número de capítulos baseado nos dados reais
  Object.keys(books).forEach(bookId => {
    const chapterKeys = Object.keys(books[bookId].chapters_data).map(k => parseInt(k, 10));
    books[bookId].chapters = Math.max(...chapterKeys);

    // Ordenar versículos por número
    Object.keys(books[bookId].chapters_data).forEach(ch => {
      books[bookId].chapters_data[ch].sort((a, b) => a.verse - b.verse);
    });
  });

  fs.writeFileSync(outputPath, JSON.stringify(books, null, 2), 'utf-8');
  console.log(`Convertido com sucesso para: ${outputPath}`);
}

convertVulgata();