/**
 * Script para baixar e converter as traduções bíblicas católicas
 * Para usar: npm run convert-bibles
 */
import { execSync } from 'child_process'
import * as fs from 'fs'
import * as path from 'path'

const DATA_DIR = path.join(process.cwd(), 'src', 'data')

async function downloadFile(url: string, outputPath: string) {
  console.log(`Baixando de ${url}...`)
  execSync(`curl -L -o "${outputPath}" "${url}"`, { stdio: 'inherit' })
}

async function convertDouayRheims() {
  const inputPath = path.join(DATA_DIR, 'EntireBible-DR.json')
  const outputPath = path.join(DATA_DIR, 'biblia-douay-rheims.json')

  if (!fs.existsSync(inputPath)) {
    await downloadFile(
      'https://raw.githubusercontent.com/xxruyle/Bible-DouayRheims/main/EntireBible-DR.json',
      inputPath
    )
  }

  const input = JSON.parse(fs.readFileSync(inputPath, 'utf-8'))

  // Mapeamento dos livros do Douay-Rheims para os IDs do projeto
  const BOOK_MAPPING: Record<string, string> = {
    'Genesis': 'genesis',
    'Exodus': 'exodo',
    'Leviticus': 'levitico',
    'Numbers': 'numeros',
    'Deuteronomy': 'deuteronomio',
    'Joshua': 'josue',
    'Judges': 'juizes',
    'Ruth': 'rute',
    '1 Kings': '1-reis',
    '2 Kings': '2-reis',
    '1 Chronicles': '1-cronicas',
    '2 Chronicles': '2-cronicas',
    'Ezra': 'esdras',
    'Nehemiah': 'neemias',
    'Tobit': 'tobias',
    'Judith': 'judite',
    'Esther': 'ester',
    '1 Maccabees': '1-macabeus',
    '2 Maccabees': '2-macabeus',
    'Job': 'jo',
    'Psalms': 'salmos',
    'Proverbs': 'proverbios',
    'Ecclesiastes': 'eclesiastes',
    'Song of Songs': 'cantares',
    'Wisdom': 'sabedoria',
    'Sirach': 'eclesiastico',
    'Isaiah': 'isaias',
    'Jeremiah': 'jeremias',
    'Lamentations': 'lamentacoes',
    'Baruch': 'baruc',
    'Ezekiel': 'ezequiel',
    'Daniel': 'daniel',
    'Hosea': 'oseias',
    'Joel': 'joel',
    'Amos': 'amos',
    'Obadiah': 'obadias',
    'Jonah': 'jonas',
    'Micah': 'miqueias',
    'Nahum': 'naum',
    'Habakkuk': 'habacuque',
    'Zephaniah': 'sofonias',
    'Haggai': 'ageu',
    'Zechariah': 'zacarias',
    'Malachi': 'malaquias',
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
    'Revelation': 'apocalipse',
  }

  const books: Record<string, any> = {}

  Object.keys(input).forEach(drName => {
    const bookId = BOOK_MAPPING[drName]
    if (!bookId) {
      console.warn(`Livro não encontrado no mapeamento: ${drName}`)
      return
    }

    const bookData = input[drName]
    const chaptersData: Record<string, any> = {}

    Object.keys(bookData).forEach(chapterNum => {
      const verses = (bookData[chapterNum] as any[]).map(v => ({
        verse: v.verse || 0,
        text: v.text || '',
      }))
      verses.sort((a, b) => a.verse - b.verse)
      chaptersData[chapterNum] = verses
    })

    books[bookId] = {
      id: bookId,
      name: null, // Será preenchido depois
      testament: bookId === 'josue' ||
                 ['mateus','marcos','lucas','joao','atos','romanos','1-corintios','2-corintios','galatas','efesios','filipenses','colossenses','1-tessalonicenses','2-tessalonicenses','1-timo','2-timo','tito','filemon','hebreus','tiago','1-pedro','2-pedro','1-joao','2-joao','3-joao','judas','apocalipse'].includes(bookId) ? 'NT' : 'AT',
      chapters: Object.keys(chaptersData).length,
      chapters_data: chaptersData
    }
  })

  // Nomes em português
  const BOOK_NAMES_PT: Record<string, string> = {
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

  Object.keys(books).forEach(bookId => {
    books[bookId].name = BOOK_NAMES_PT[bookId] || bookId
  })

  fs.writeFileSync(outputPath, JSON.stringify(books, null, 2), 'utf-8')
  console.log(`Convertido: ${outputPath}`)
}

async function convertVulgata() {
  const inputPath = path.join(DATA_DIR, 'vul.tsv')
  const outputPath = path.join(DATA_DIR, 'biblia-vulgata-latim.json')

  if (!fs.existsSync(inputPath)) {
    await downloadFile(
      'https://raw.githubusercontent.com/theunpleasantowl/vul-complete/main/vul.tsv',
      inputPath
    )
  }

  const tsvContent = fs.readFileSync(inputPath, 'utf-8')
  const lines = tsvContent.trim().split('\n')

  const BOOK_MAPPING: Record<string, string> = {
    // AT - nomes em inglês e latim
    'Genesis': 'genesis', 'Gn': 'genesis',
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
    'Romans': 'romanos', 'Rom': 'romanos', 'Romans': 'romanos', 'Romanorum': 'romanos', 'Romani': 'romanos', 'ad Romanos': 'romanos',
    '1 Corinthians': '1-corintios', '1 Cor': '1-corintios', '1 Co': '1-corintios', 'ad Corinthios I': '1-corintios', '1Cor': '1-corintios', 'Corinthiorum I': '1-corintios',
    '2 Corinthians': '2-corintios', '2 Cor': '2-corintios', '2 Co': '2-corintios', 'ad Corinthios II': '2-corintios', '2Cor': '2-corintios', 'Corinthiorum II': '2-corintios',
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

  const books: Record<string, any> = {}

  lines.forEach(line => {
    const parts = line.split('\t')
    if (parts.length < 5) return

    const bookName = parts[0].trim()
    const bookAbbr = parts[1] ? parts[1].trim() : ''
    const chapter = parseInt(parts[2], 10)
    const verse = parseInt(parts[3], 10)
    const text = parts.slice(4).join('\t').trim()

    if (!chapter || !verse || !text) return

    const bookId = BOOK_MAPPING[bookName] || BOOK_MAPPING[bookAbbr]
    if (!bookId) {
      console.warn(`Livro não encontrado no mapeamento: ${bookName} (${bookAbbr})`)
      return
    }

    if (!books[bookId]) {
      books[bookId] = {
        id: bookId,
        name: null,
        testament: ['josue','mateus','marcos','lucas','joao','atos','romanos','1-corintios','2-corintios','galatas','efesios','filipenses','colossenses','1-tessalonicenses','2-tessalonicenses','1-timo','2-timo','tito','filemon','hebreus','tiago','1-pedro','2-pedro','1-joao','2-joao','3-joao','judas','apocalipse'].includes(bookId) ? 'NT' : 'AT',
        chapters: 0,
        chapters_data: {}
      }
    }

    if (!books[bookId].chapters_data[chapter]) {
      books[bookId].chapters_data[chapter] = []
    }

    books[bookId].chapters_data[chapter].push({
      verse: verse,
      text: text
    })
  })

  // Nomes em português
  const BOOK_NAMES_PT: Record<string, string> = {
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

  // Ordenar versículos e calcular capítulos
  Object.keys(books).forEach(bookId => {
    const book = books[bookId]
    Object.keys(book.chapters_data).forEach(ch => {
      book.chapters_data[ch].sort((a: any, b: any) => a.verse - b.verse)
    })
    const chapterKeys = Object.keys(book.chapters_data).map((k: any) => parseInt(k, 10))
    book.chapters = Math.max(...chapterKeys)
    book.name = BOOK_NAMES_PT[bookId] || bookId
  })

  fs.writeFileSync(outputPath, JSON.stringify(books, null, 2), 'utf-8')
  console.log(`Convertido: ${outputPath}`)
}

export async function convertAllBibles() {
  console.log('Convertendo todas as traduções bíblicas...')
  await convertDouayRheims()
  await convertVulgata()
  console.log('Concluído!')
}