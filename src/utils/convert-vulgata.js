// Script para converter a Vulgata da TSV para o formato JSON do projeto
const fs = require('fs')
const path = require('path')

const DATA_DIR = path.join(process.cwd(), 'src', 'data')

const BOOK_NAMES_PT = {
  genesis: 'Gênesis', exodo: 'Êxodo', levitico: 'Levítico', numeros: 'Números',
  deuteronomio: 'Deuteronômio', josue: 'Josué', juizes: 'Juízes', rute: 'Rute',
  '1-samuel': '1 Samuel', '2-samuel': '2 Samuel',
  '1-reis': '1 Reis', '2-reis': '2 Reis',
  '1-cronicas': '1 Crônicas', '2-cronicas': '2 Crônicas',
  esdras: 'Esdras', neemias: 'Neemias', tobias: 'Tobias', judite: 'Judite',
  ester: 'Ester', '1-macabeus': '1 Macabeus', '2-macabeus': '2 Macabeus',
  jo: 'Jó', salmos: 'Salmos', proverbios: 'Provérbios', eclesiastes: 'Eclesiastes',
  cantares: 'Cantares', sabedoria: 'Sabedoria', eclesiastico: 'Eclesiástico',
  isaias: 'Isaías', jeremias: 'Jeremias', lamentacoes: 'Lamentações',
  baruc: 'Baruc', ezequiel: 'Ezequiel', daniel: 'Daniel', oseias: 'Oseias',
  joel: 'Joel', amos: 'Amós', obadias: 'Obadias', jonas: 'Jonas',
  miqueias: 'Miqueias', naum: 'Naum', habacuque: 'Habacuque',
  sofonias: 'Sofonias', ageu: 'Ageu', zacarias: 'Zacarias', malaquias: 'Malaquias',
  mateus: 'Mateus', marcos: 'Marcos', lucas: 'Lucas', joao: 'João',
  atos: 'Atos dos Apóstolos', romanos: 'Romanos',
  '1-corintios': '1 Coríntios', '2-corintios': '2 Coríntios',
  galatas: 'Gálatas', efesios: 'Efésios', filipenses: 'Filipenses',
  colossenses: 'Colossenses',
  '1-tessalonicenses': '1 Tessalonicenses', '2-tessalonicenses': '2 Tessalonicenses',
  '1-timo': '1 Timóteo', '2-timo': '2 Timóteo', tito: 'Tito', filemon: 'Filemom',
  hebreus: 'Hebreus', tiago: 'Tiago', '1-pedro': '1 Pedro', '2-pedro': '2 Pedro',
  '1-joao': '1 João', '2-joao': '2 João', '3-joao': '3 João',
  judas: 'Judas', apocalipse: 'Apocalipse',
}

const NEW_TESTAMENT_IDS = new Set([
  'mateus','marcos','lucas','joao','atos','romanos','1-corintios','2-corintios','galatas','efesios','filipenses','colossenses','1-tessalonicenses','2-tessalonicenses','1-timo','2-timo','tito','filemon','hebreus','tiago','1-pedro','2-pedro','1-joao','2-joao','3-joao','judas','apocalipse'
])

// Book name mappings from TSV (English/Latin) to our IDs
const BOOK_MAPPING = {
  // AT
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
  'Regum III': '1-reis', '3Rg': '1-reis',
  'Regum IV': '2-reis', '4Rg': '2-reis',
  '1 Esdras': 'esdras', '2 Esdras': 'esdras', 'Esdrae': 'esdras', 'Esr': 'esdras',
  'Nehemiah': 'neemias', 'Nehemiae': 'neemias', 'Neh': 'neemias',
  'Tobit': 'tobias', 'Tobiae': 'tobias', 'Tob': 'tobias',
  'Judith': 'judite', 'Jdt': 'judite',
  'Esther': 'ester', 'Est': 'ester',
  '1 Maccabees': '1-macabeus', '2 MacCabees': '2-macabeus',
  'Machabaeorum I': '1-macabeus', '1Mcc': '1-macabeus',
  'Machabaeorum II': '2-macabeus', '2Mcc': '2-macabeus',
  'Job': 'jo',
  'Psalms': 'salmos', 'Ps': 'salmos', 'Psalmi': 'salmos',
  'Proverbs': 'proverbios', 'Prov': 'proverbios', 'Proverbia': 'proverbios', 'Pr': 'proverbios',
  'Ecclesiastes': 'eclesiastes', 'Eccl': 'eclesiastes',
  'Song of Songs': 'cantares', 'Cant': 'cantares', 'Canticum Canticorum': 'cantares', 'Ct': 'cantares',
  'Wisdom': 'sabedoria', 'Sap': 'sabedoria', 'Sapientia': 'sabedoria', 'Sapientia Salomonis': 'sabedoria',
  'Ecclesiasticus': 'eclesiastico', 'Sir': 'eclesiastico',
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
  'Mark': 'marcos', 'Mk': 'marcos', 'Marcus': 'marcos', 'MC': 'marcos',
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
}

function convertVulgata() {
  const tsvPath = path.join(DATA_DIR, 'vul.tsv')
  const outputPath = path.join(DATA_DIR, 'biblia-vulgata-latim.json')

  console.log('Reading Vulgata TSV...')
  const tsvContent = fs.readFileSync(tsvPath, 'utf-8')
  const lines = tsvContent.trim().split('\n')

  const books = {}

  // Use a Set to track and deduplicate verses
  const seenVerses = new Set()

  lines.forEach(line => {
    const parts = line.split('\t')
    if (parts.length < 6) return

    const bookName = parts[0].trim()
    const bookAbbr = parts[1] ? parts[1].trim() : ''
    const chapter = parseInt(parts[3], 10)  // Column 4 is the actual chapter number
    const verseMarker = parseInt(parts[2], 10)  // Column 3 is a sequence counter
    const actualVerse = parseInt(parts[4], 10) // Actual verse number
    const text = parts.slice(5).join('\t').trim()

    if (!chapter || !actualVerse || !text) return

    const bookId = BOOK_MAPPING[bookName] || BOOK_MAPPING[bookAbbr]
    if (!bookId) {
      console.warn(`Livro não encontrado no mapeamento: ${bookName} (${bookAbbr})`)
      return
    }

    // Create a unique key for each verse (book-chapter-verse-texthash)
    const verseKey = `${bookId}_${chapter}_${actualVerse}_${text.substring(0, 50)}`
    if (seenVerses.has(verseKey)) return  // Skip duplicate
    seenVerses.add(verseKey)

    if (!books[bookId]) {
      books[bookId] = {
        id: bookId,
        name: BOOK_NAMES_PT[bookId] || bookId,
        testament: NEW_TESTAMENT_IDS.has(bookId) ? 'NT' : 'AT',
        chapters: 0,
        chapters_data: {}
      }
    }

    if (!books[bookId].chapters_data[chapter]) {
      books[bookId].chapters_data[chapter] = []
    }

    books[bookId].chapters_data[chapter].push({
      verse: actualVerse,
      text: text
    })
  })

  // Sort verses and count chapters
  Object.keys(books).forEach(bookId => {
    const book = books[bookId]
    Object.keys(book.chapters_data).forEach(ch => {
      book.chapters_data[ch].sort((a, b) => a.verse - b.verse)
    })
    const chapterKeys = Object.keys(book.chapters_data).map(k => parseInt(k, 10))
    book.chapters = Math.max(...chapterKeys)
  })

  fs.writeFileSync(outputPath, JSON.stringify(books, null, 2), 'utf-8')
  console.log(`Convertido: ${outputPath}`)
  console.log(`Livros: ${Object.keys(books).length}`)
  console.log(`Versos únicos processados: ${seenVerses.size}`)

  // Verify
  if (books.genesis && books.genesis.chapters_data['1']) {
    console.log(`Gênesis 1:1: ${books.genesis.chapters_data['1'][0].text}`)
    console.log(`Gênesis 1 total verses: ${books.genesis.chapters_data['1'].length}`)
  }
}

convertVulgata()