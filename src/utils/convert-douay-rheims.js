// Script para converter o Douay-Rheims para o formato JSON do projeto
const fs = require('fs');
const path = require('path');

// Mapeamento dos 73 livros católicos
// Key: nome como está no JSON do Douay-Rheims
// Nota: O Douay-Rheims usa uma codificação histórica diferente:
// - 1-2 Kings = 1-2 Samuel
// - 3-4 Kings = 1-2 Reis
// - 1 Esdras = Esdras + Neemias (unidos)
// - 2 Esdras = outro livro
const BOOK_MAPPING = {
  // Antigo Testamento
  'Genesis': 'genesis',
  'Exodus': 'exodo',
  'Leviticus': 'levitico',
  'Numbers': 'numeros',
  'Deuteronomy': 'deuteronomio',
  'Josue': 'josue',
  'Judges': 'juizes',
  'Ruth': 'rute',
  '1 Kings': '1-samuel',    // DR: 1 Kings = 1 Samuel
  '2 Kings': '2-samuel',    // DR: 2 Kings = 2 Samuel
  '3 Kings': '1-reis',      // DR: 3 Kings = 1 Reis
  '4 Kings': '2-reis',      // DR: 4 Kings = 2 Reis
  '1 Paralipomenon': '1-cronicas',
  '2 Paralipomenon': '2-cronicas',
  '1 Esdras': 'esdras',     // DR: 1 Esdras = Esdras (Neemias está em outro lugar)
  '2 Esdras': 'esdras',     // DR: 2 Esdras
  'Tobias': 'tobias',
  'Judith': 'judite',
  'Esther': 'ester',
  'Job': 'jo',
  'Psalms': 'salmos',
  'Proverbs': 'proverbios',
  'Ecclesiastes': 'eclesiastes',
  'Canticles': 'cantares',
  'Wisdom': 'sabedoria',
  'Ecclesiasticus': 'eclesiastico',
  'Isaias': 'isaias',
  'Jeremias': 'jeremias',
  'Lamentations': 'lamentacoes',
  'Baruch': 'baruc',
  'Ezechiel': 'ezequiel',
  'Daniel': 'daniel',
  'Osee': 'oseias',
  'Joel': 'joel',
  'Amos': 'amos',
  'Abdias': 'obadias',
  'Jonas': 'jonas',
  'Micheas': 'miqueias',
  'Nahum': 'naum',
  'Habacuc': 'habacuque',
  'Sophonias': 'sofonias',
  'Aggeus': 'ageu',
  'Zacharias': 'zacarias',
  'Malachias': 'malaquias',
  '1 Machabees': '1-macabeus',
  '2 Machabees': '2-macabeus',

  // Novo Testamento
  'Matthew': 'mateus',
  'Mark': 'marcos',
  'Luke': 'lucas',
  'John': 'joao',
  'Acts': 'atos',
  'Romans': 'romanos',
  '1 Corinthians': '1-corintios',
  '2 Corinthians': '2-corintios',
  'Galatians': 'galatas',
  'Ephesians': 'efesios',
  'Philippians': 'filipenses',
  'Colossians': 'colossenses',
  '1 Thessalonians': '1-tessalonicenses',
  '2 Thessalonians': '2-tessalonicenses',
  '1 Timothy': '1-timo',
  '2 Timothy': '2-timo',
  'Titus': 'tito',
  'Philemon': 'filemon',
  'Hebrews': 'hebreus',
  'James': 'tiago',
  '1 Peter': '1-pedro',
  '2 Peter': '2-pedro',
  '1 John': '1-joao',
  '2 John': '2-joao',
  '3 John': '3-joao',
  'Jude': 'judas',
  'Apocalypse': 'apocalipse',
};

function convertDouayRheims() {
  const inputPath = './src/data/EntireBible-DR.json';
  const outputPath = './src/data/biblia-douay-rheims.json';

  const input = JSON.parse(fs.readFileSync(inputPath, 'utf-8'));

  const books = {};

  Object.keys(input).forEach(drName => {
    const bookId = BOOK_MAPPING[drName];
    if (!bookId) {
      console.warn(`Livro não encontrado no mapeamento: ${drName}`);
      return;
    }

    const bookData = input[drName];
    const chaptersData = {};

    Object.keys(bookData).forEach(chapterNum => {
      const chapterContent = bookData[chapterNum];
      const verses = [];

      if (typeof chapterContent === 'object' && !Array.isArray(chapterContent)) {
        // Formato: {"1": "text...", "2": "text..."}
        Object.keys(chapterContent).forEach(verseNum => {
          verses.push({
            verse: parseInt(verseNum, 10),
            text: chapterContent[verseNum] || '',
          });
        });
      } else if (Array.isArray(chapterContent)) {
        // Formato: [{verse: 1, text: "..."}]
        chapterContent.forEach(v => {
          verses.push({
            verse: v.verse || 0,
            text: v.text || '',
          });
        });
      }
      verses.sort((a, b) => a.verse - b.verse);
      chaptersData[chapterNum] = verses;
    });

    books[bookId] = {
      id: bookId,
      name: null, // Será preenchido depois com o nome em português
      testament: ['josue','mateus','marcos','lucas','joao','atos','romanos','1-corintios','2-corintios','galatas','efesios','filipenses','colossenses','1-tessalonicenses','2-tessalonicenses','1-timo','2-timo','tito','filemon','hebreus','tiago','1-pedro','2-pedro','1-joao','2-joao','3-joao','judas','apocalipse'].includes(bookId) ? 'NT' : 'AT',
      chapters: Object.keys(chaptersData).length,
      chapters_data: chaptersData
    };
  });

  // Nomes em português dos livros (para exibição na interface)
  const BOOK_NAMES_PT = {
    genesis: 'Gênesis',
    exodo: 'Êxodo',
    levitico: 'Levítico',
    numeros: 'Números',
    deuteronomio: 'Deuteronômio',
    josue: 'Josué',
    juizes: 'Juízes',
    rute: 'Rute',
    '1-samuel': '1 Samuel',
    '2-samuel': '2 Samuel',
    '1-reis': '1 Reis',
    '2-reis': '2 Reis',
    '1-cronicas': '1 Crônicas',
    '2-cronicas': '2 Crônicas',
    esdras: 'Esdras',
    neemias: 'Neemias',
    tobias: 'Tobias',
    judite: 'Judite',
    ester: 'Ester',
    jo: 'Jó',
    salmos: 'Salmos',
    proverbios: 'Provérbios',
    eclesiastes: 'Eclesiastes',
    cantares: 'Cantares',
    sabedoria: 'Sabedoria',
    eclesiastico: 'Eclesiástico',
    isaias: 'Isaías',
    jeremias: 'Jeremias',
    lamentacoes: 'Lamentações',
    baruc: 'Baruc',
    ezequiel: 'Ezequiel',
    daniel: 'Daniel',
    oseias: 'Oseias',
    joel: 'Joel',
    amos: 'Amós',
    obadias: 'Obadias',
    jonas: 'Jonas',
    miqueias: 'Miqueias',
    naum: 'Naum',
    habacuque: 'Habacuque',
    sofonias: 'Sofonias',
    ageu: 'Ageu',
    zacarias: 'Zacarias',
    malaquias: 'Malaquias',
    '1-macabeus': '1 Macabeus',
    '2-macabeus': '2 Macabeus',
    mateus: 'Mateus',
    marcos: 'Marcos',
    lucas: 'Lucas',
    joao: 'João',
    atos: 'Atos dos Apóstolos',
    romanos: 'Romanos',
    '1-corintios': '1 Coríntios',
    '2-corintios': '2 Coríntios',
    galatas: 'Gálatas',
    efesios: 'Efésios',
    filipenses: 'Filipenses',
    colossenses: 'Colossenses',
    '1-tessalonicenses': '1 Tessalonicenses',
    '2-tessalonicenses': '2 Tessalonicenses',
    '1-timo': '1 Timóteo',
    '2-timo': '2 Timóteo',
    tito: 'Tito',
    filemon: 'Filemom',
    hebreus: 'Hebreus',
    tiago: 'Tiago',
    '1-pedro': '1 Pedro',
    '2-pedro': '2 Pedro',
    '1-joao': '1 João',
    '2-joao': '2 João',
    '3-joao': '3 João',
    judas: 'Judas',
    apocalipse: 'Apocalipse',
  };

  // Atribuir nomes em português
  Object.keys(books).forEach(bookId => {
    books[bookId].name = BOOK_NAMES_PT[bookId] || bookId;
  });

  fs.writeFileSync(outputPath, JSON.stringify(books, null, 2), 'utf-8');
  console.log(`Convertido com sucesso para: ${outputPath}`);
}

convertDouayRheims();