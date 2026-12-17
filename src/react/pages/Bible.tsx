import React, { useState, useCallback, useMemo, useEffect } from 'react';

/* ==========================================================================
   73 Livros da Bíblia Católica (46 AT + 27 NT) com contagem exata de capítulos
   ========================================================================== */

type Testament = 'AT' | 'NT';

interface BibleBook {
  id: string;
  name: string;
  testament: Testament;
  chapters: number;
}

const CATHOLIC_BOOKS: BibleBook[] = [
  /* Antigo Testamento - 46 livros */
  { id: 'genesis', name: 'Gênesis', testament: 'AT', chapters: 50 },
  { id: 'exodo', name: 'Êxodo', testament: 'AT', chapters: 40 },
  { id: 'levitico', name: 'Levítico', testament: 'AT', chapters: 27 },
  { id: 'numeros', name: 'Números', testament: 'AT', chapters: 36 },
  { id: 'deuteronomio', name: 'Deuteronômio', testament: 'AT', chapters: 34 },
  { id: 'josue', name: 'Josué', testament: 'AT', chapters: 24 },
  { id: 'juizes', name: 'Juízes', testament: 'AT', chapters: 21 },
  { id: 'rute', name: 'Rute', testament: 'AT', chapters: 4 },
  { id: '1-samuel', name: '1 Samuel', testament: 'AT', chapters: 31 },
  { id: '2-samuel', name: '2 Samuel', testament: 'AT', chapters: 24 },
  { id: '1-reis', name: '1 Reis', testament: 'AT', chapters: 22 },
  { id: '2-reis', name: '2 Reis', testament: 'AT', chapters: 25 },
  { id: '1-cronicas', name: '1 Crônicas', testament: 'AT', chapters: 29 },
  { id: '2-cronicas', name: '2 Crônicas', testament: 'AT', chapters: 36 },
  { id: 'esdras', name: 'Esdras', testament: 'AT', chapters: 10 },
  { id: 'neemias', name: 'Neemias', testament: 'AT', chapters: 13 },
  { id: 'tobias', name: 'Tobias', testament: 'AT', chapters: 14 },
  { id: 'judite', name: 'Judite', testament: 'AT', chapters: 16 },
  { id: 'ester', name: 'Ester', testament: 'AT', chapters: 10 },
  { id: '1-macabeus', name: '1 Macabeus', testament: 'AT', chapters: 16 },
  { id: '2-macabeus', name: '2 Macabeus', testament: 'AT', chapters: 15 },
  { id: 'jo', name: 'Jó', testament: 'AT', chapters: 42 },
  { id: 'salmos', name: 'Salmos', testament: 'AT', chapters: 150 },
  { id: 'proverbios', name: 'Provérbios', testament: 'AT', chapters: 31 },
  { id: 'eclesiastes', name: 'Eclesiastes', testament: 'AT', chapters: 12 },
  { id: 'cantares', name: 'Cantares', testament: 'AT', chapters: 8 },
  { id: 'sabedoria', name: 'Sabedoria', testament: 'AT', chapters: 19 },
  { id: 'eclesiastico', name: 'Eclesiástico', testament: 'AT', chapters: 51 },
  { id: 'isaias', name: 'Isaías', testament: 'AT', chapters: 66 },
  { id: 'jeremias', name: 'Jeremias', testament: 'AT', chapters: 52 },
  { id: 'lamentacoes', name: 'Lamentações', testament: 'AT', chapters: 5 },
  { id: 'baruc', name: 'Baruc', testament: 'AT', chapters: 6 },
  { id: 'ezequiel', name: 'Ezequiel', testament: 'AT', chapters: 48 },
  { id: 'oseias', name: 'Oseias', testament: 'AT', chapters: 14 },
  { id: 'joel', name: 'Joel', testament: 'AT', chapters: 3 },
  { id: 'amos', name: 'Amós', testament: 'AT', chapters: 9 },
  { id: 'obadias', name: 'Obadias', testament: 'AT', chapters: 1 },
  { id: 'jonas', name: 'Jonas', testament: 'AT', chapters: 4 },
  { id: 'miqueias', name: 'Miqueias', testament: 'AT', chapters: 7 },
  { id: 'naum', name: 'Naum', testament: 'AT', chapters: 3 },
  { id: 'habacuque', name: 'Habacuque', testament: 'AT', chapters: 3 },
  { id: 'sofonias', name: 'Sofonias', testament: 'AT', chapters: 3 },
  { id: 'ageu', name: 'Ageu', testament: 'AT', chapters: 2 },
  { id: 'zacarias', name: 'Zacarias', testament: 'AT', chapters: 14 },
  { id: 'malaquias', name: 'Malaquias', testament: 'AT', chapters: 3 },

  /* Novo Testamento - 27 livros */
  { id: 'mateus', name: 'Mateus', testament: 'NT', chapters: 28 },
  { id: 'marcos', name: 'Marcos', testament: 'NT', chapters: 16 },
  { id: 'lucas', name: 'Lucas', testament: 'NT', chapters: 24 },
  { id: 'joao', name: 'João', testament: 'NT', chapters: 21 },
  { id: 'atos', name: 'Atos dos Apóstolos', testament: 'NT', chapters: 28 },
  { id: 'romanos', name: 'Romanos', testament: 'NT', chapters: 16 },
  { id: '1-corintios', name: '1 Coríntios', testament: 'NT', chapters: 16 },
  { id: '2-corintios', name: '2 Coríntios', testament: 'NT', chapters: 13 },
  { id: 'galatas', name: 'Gálatas', testament: 'NT', chapters: 6 },
  { id: 'efesios', name: 'Efésios', testament: 'NT', chapters: 6 },
  { id: 'filipenses', name: 'Filipenses', testament: 'NT', chapters: 4 },
  { id: 'colossenses', name: 'Colossenses', testament: 'NT', chapters: 4 },
  { id: '1-tessalonicenses', name: '1 Tessalonicenses', testament: 'NT', chapters: 5 },
  { id: '2-tessalonicenses', name: '2 Tessalonicenses', testament: 'NT', chapters: 3 },
  { id: '1-timoteo', name: '1 Timóteo', testament: 'NT', chapters: 6 },
  { id: '2-timoteo', name: '2 Timóteo', testament: 'NT', chapters: 4 },
  { id: 'tito', name: 'Tito', testament: 'NT', chapters: 3 },
  { id: 'filemon', name: 'Filemom', testament: 'NT', chapters: 1 },
  { id: 'hebreus', name: 'Hebreus', testament: 'NT', chapters: 13 },
  { id: 'tiago', name: 'Tiago', testament: 'NT', chapters: 5 },
  { id: '1-pedro', name: '1 Pedro', testament: 'NT', chapters: 5 },
  { id: '2-pedro', name: '2 Pedro', testament: 'NT', chapters: 3 },
  { id: '1-joao', name: '1 João', testament: 'NT', chapters: 5 },
  { id: '2-joao', name: '2 João', testament: 'NT', chapters: 1 },
  { id: '3-joao', name: '3 João', testament: 'NT', chapters: 1 },
  { id: 'judas', name: 'Judas', testament: 'NT', chapters: 1 },
  { id: 'apocalipse', name: 'Apocalipse', testament: 'NT', chapters: 22 },
];

const BOOKS_BY_ID = new Map(CATHOLIC_BOOKS.map((b) => [b.id, b]));

type Verse = {
  verse: number;
  text: string;
};

type ChapterData = {
  book_id: string;
  chapter: number;
  verses: Verse[];
};

const CACHE_PREFIX = 'trilho_bible_';
const BIBLE_FONT_KEY = 'trilho_bible_font_size';
const BIBLE_SPACING_KEY = 'trilho_bible_line_spacing';
const BIBLE_VERSE_NUMBERS_KEY = 'trilho_bible_verse_numbers';

function fontLevelFromPx(px: string | null): number {
  if (px === '16') return 1;
  if (px === '24') return 3;
  return 2;
}

function pxFromFontLevel(level: number): string {
  return level === 1 ? '16' : level === 3 ? '24' : '20';
}

function cacheKey(bookId: string, chapter: number): string {
  return `${CACHE_PREFIX}${bookId}_${chapter}`;
}

function getCachedChapter(bookId: string, chapter: number): ChapterData | null {
  try {
    const raw = localStorage.getItem(cacheKey(bookId, chapter));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.book_id && parsed.chapter && Array.isArray(parsed.verses)) {
      return parsed as ChapterData;
    }
    return null;
  } catch {
    return null;
  }
}

function setCachedChapter(bookId: string, chapter: number, data: ChapterData): void {
  try {
    localStorage.setItem(cacheKey(bookId, chapter), JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}

async function loadBibleJson(): Promise<Record<string, any>> {
  /* Import literal: o Vite/Rollup só resolve o caminho quando é string fixa,
     caso contrário o navegador tenta buscar "@/data/..." como URL e falha. */
  const mod = await import('@/data/biblia-catolica.json');
  return (mod as any).default || mod;
}

async function getChapterFromJson(bookId: string, chapter: number): Promise<ChapterData | null> {
  try {
    const bible = await loadBibleJson();
    const bookData = bible[bookId];
    if (!bookData || !bookData.chapters_data) return null;

    const chapterKey = String(chapter);
    const versesRaw = bookData.chapters_data[chapterKey];
    if (!versesRaw || !Array.isArray(versesRaw)) return null;

    const verses: Verse[] = versesRaw.map((v: any) => ({
      verse: v.verse || 0,
      text: v.text || '',
    }));

    return { book_id: bookId, chapter, verses };
  } catch {
    return null;
  }
}

export default function Bible() {
  const [book, setBook] = useState<BibleBook>(() => {
    const joao = CATHOLIC_BOOKS.find((b) => b.id === 'joao');
    return joao || CATHOLIC_BOOKS[0];
  });
  const [chapter, setChapter] = useState(1);
  const [fontSize, setFontSize] = useState(() => {
    try {
      return fontLevelFromPx(localStorage.getItem(BIBLE_FONT_KEY));
    } catch {
      return 2;
    }
  });
  const [lineSpacing, setLineSpacing] = useState<'compact' | 'comfortable'>(() => {
    try {
      return localStorage.getItem(BIBLE_SPACING_KEY) === 'compact' ? 'compact' : 'comfortable';
    } catch {
      return 'comfortable';
    }
  });
  /* Lido ao montar: a tela da Bíblia é remontada a cada navegação,
     então reflete a preferência salva no Perfil. */
  const [showVerseNumbers] = useState(() => {
    try {
      return localStorage.getItem(BIBLE_VERSE_NUMBERS_KEY) !== '0';
    } catch {
      return true;
    }
  });
  const [chapterData, setChapterData] = useState<ChapterData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadChapter = useCallback(async (b: BibleBook, ch: number) => {
    setLoading(true);
    setError(false);

    const cached = getCachedChapter(b.id, ch);
    if (cached) {
      setChapterData(cached);
      setLoading(false);
      return;
    }

    try {
      const data = await getChapterFromJson(b.id, ch);
      if (data && data.verses.length > 0) {
        setChapterData(data);
        setCachedChapter(b.id, ch, data);
      } else {
        throw new Error('Capítulo não encontrado no JSON local');
      }
    } catch {
      setError(true);
      setChapterData({
        book_id: b.id,
        chapter: ch,
        verses: [
          {
            verse: 1,
            text: `Texto de exemplo — ${b.name}, capítulo ${ch}.

Este capítulo não pôde ser carregado do arquivo local da Bíblia. Verifique se o arquivo src/data/biblia-catolica.json está presente e contém este livro e capítulo.`,
          },
        ],
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadChapter(book, chapter);
  }, [book, chapter, loadChapter]);

  const applyFontSize = useCallback((level: number) => {
    setFontSize(level);
    try {
      localStorage.setItem(BIBLE_FONT_KEY, pxFromFontLevel(level));
    } catch {
      // ignore storage errors
    }
  }, []);

  const increaseFont = () => applyFontSize(Math.min(fontSize + 1, 3));
  const decreaseFont = () => applyFontSize(Math.max(fontSize - 1, 1));
  const px = 16 + (fontSize - 1) * 4;
  const lineHeight = lineSpacing === 'compact' ? 1.6 : 1.9;

  const testamentFilter = useCallback((t: Testament) => {
    const books = CATHOLIC_BOOKS.filter((b) => b.testament === t);
    setBook(books[0]);
    setChapter(1);
  }, []);

  const goToChapter = (ch: number) => {
    setChapter(Math.max(1, Math.min(ch, book.chapters)));
  };

  const chaptersRange = useMemo(() => {
    return Array.from({ length: book.chapters }, (_, i) => i + 1);
  }, [book.chapters]);

  /* Livros do dropdown filtrados pelo testamento ativo */
  const filteredBooks = useMemo(() => {
    return CATHOLIC_BOOKS.filter((b) => b.testament === book.testament);
  }, [book.testament]);

  return (
    <section className="page-content">
      <div className="page-header">
        <h1 className="page-title">Bíblia Católica</h1>
        <p className="page-subtitle">
          73 livros (46 Antigo Testamento + 27 Novo Testamento) — leitura por capítulo e versículo. Offline.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '6px', alignItems: 'center' }}>
          <button onClick={decreaseFont} className="font-btn" title="Diminuir fonte">A−</button>
          <span className="font-size-value">
            {fontSize === 1 ? 'Normal' : fontSize === 2 ? 'Grande' : 'Muito grande'}
          </span>
          <button onClick={increaseFont} className="font-btn" title="Aumentar fonte">A+</button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
              Testamento
            </span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                onClick={() => testamentFilter('AT')}
                className={`pill-btn ${book.testament === 'AT' ? 'active' : ''}`}
              >
                Antigo Testamento
              </button>
              <button
                onClick={() => testamentFilter('NT')}
                className={`pill-btn ${book.testament === 'NT' ? 'active' : ''}`}
              >
                Novo Testamento
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginLeft: 'auto' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
              Livro
            </span>
            <select
              value={book.id}
              onChange={(e) => {
                const b = BOOKS_BY_ID.get(e.target.value);
                if (b) {
                  setBook(b);
                  setChapter(1);
                }
              }}
              style={{ padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)' }}
            >
              {filteredBooks.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
            Capítulo
          </span>

          <select
            value={chapter}
            onChange={(e) => goToChapter(parseInt(e.target.value, 10))}
            style={{ padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)', minWidth: '80px' }}
          >
            {chaptersRange.map((ch) => (
              <option key={ch} value={ch}>
                {ch}
              </option>
            ))}
          </select>

          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={() => goToChapter(chapter - 1)}
              disabled={chapter <= 1}
              style={{ padding: '10px 16px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)' }}
            >
              Anterior
            </button>
            <span style={{ fontWeight: 700, color: 'var(--accent-start)', fontSize: '1.1rem', minWidth: '34px', textAlign: 'center', display: 'inline-block' }}>
              {chapter}
            </span>
            <button
              onClick={() => goToChapter(chapter + 1)}
              disabled={chapter >= book.chapters}
              style={{ padding: '10px 16px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)' }}
            >
              Próximo
            </button>
          </div>
        </div>
      </div>

      {error && !chapterData && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
          <p style={{ margin: 0, fontSize: '0.95rem' }}>
            Não foi possível carregar este capítulo do arquivo local da Bíblia.
          </p>
          <button
            onClick={() => loadChapter(book, chapter)}
            className="btn-primary"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {loading && !chapterData && !error && (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem 0', color: 'var(--text-muted)', fontStyle: 'italic' }}>
          Carregando capítulo…
        </div>
      )}

      {chapterData && (
        <div className="reading-column">
          <div className="reading-card" style={{ fontSize: `${px}px`, lineHeight }}>
            {chapterData.verses.map((v) => (
              <p key={`${chapterData.book_id}_${chapterData.chapter}_${v.verse}`} style={{ margin: lineSpacing === 'compact' ? '0 0 0.9rem 0' : '0 0 1.4rem 0', whiteSpace: 'pre-wrap' }}>
                {showVerseNumbers && (
                  <span
                    style={{
                      color: 'var(--accent-start)',
                      fontWeight: 700,
                      marginRight: '8px',
                      fontSize: '0.9em',
                      verticalAlign: 'top',
                      display: 'inline-block',
                      minWidth: '24px',
                    }}
                  >
                    {v.verse}
                  </span>
                )}
                {v.text}
              </p>
            ))}
          </div>
        </div>
      )}

      <p className="page-footer-note">
        Fonte: arquivo local src/data/biblia-catolica.json (100% offline). Textos de exemplo usados como fallback.
      </p>
    </section>
  );
}
