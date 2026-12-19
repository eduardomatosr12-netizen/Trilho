import React, { useState, useCallback, useMemo, useEffect } from 'react'
import { useReadingSettings, type FontSize } from '@/context/ReadingSettingsContext'
import { useSupabaseAuth } from '@/context/SupabaseAuthContext'
import {
  getAllHighlights,
  getChapterHighlights,
  saveHighlight as saveHighlightCloud,
  removeHighlight as removeHighlightCloud,
  HIGHLIGHTS_EVENT,
  type CloudHighlight,
} from '@/lib/cloudData'

/* ==========================================================================
   73 Livros da Bíblia Católica (46 AT + 27 NT) com contagem exata de capítulos
   ========================================================================== */

type Testament = 'AT' | 'NT'

interface BibleBook {
  id: string
  name: string
  testament: Testament
  chapters: number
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
  { id: 'daniel', name: 'Daniel', testament: 'AT', chapters: 14 },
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
]

const BOOKS_BY_ID = new Map(CATHOLIC_BOOKS.map((b) => [b.id, b]))

type Verse = {
  verse: number
  text: string
}

type ChapterData = {
  book_id: string
  chapter: number
  verses: Verse[]
}

const CACHE_PREFIX = 'trilho_bible_'
const BIBLE_VERSE_NUMBERS_KEY = 'trilho_bible_verse_numbers'

function cacheKey(bookId: string, chapter: number): string {
  return `${CACHE_PREFIX}${bookId}_${chapter}`
}

function getCachedChapter(bookId: string, chapter: number): ChapterData | null {
  try {
    const raw = localStorage.getItem(cacheKey(bookId, chapter))
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed && parsed.book_id && parsed.chapter && Array.isArray(parsed.verses)) {
      return parsed as ChapterData
    }
    return null
  } catch {
    return null
  }
}

function setCachedChapter(bookId: string, chapter: number, data: ChapterData): void {
  try {
    localStorage.setItem(cacheKey(bookId, chapter), JSON.stringify(data))
  } catch {
    // ignore storage errors
  }
}

async function loadBibleJson(): Promise<Record<string, any>> {
  /* Import literal: o Vite/Rollup só resolve o caminho quando é string fixa,
     caso contrário o navegador tenta buscar "@/data/..." como URL e falha. */
  const mod = await import('@/data/biblia-catolica.json')
  return (mod as any).default || mod
}

async function getChapterFromJson(bookId: string, chapter: number): Promise<ChapterData | null> {
  try {
    const bible = await loadBibleJson()
    const bookData = bible[bookId]
    if (!bookData || !bookData.chapters_data) return null

    const chapterKey = String(chapter)
    const versesRaw = bookData.chapters_data[chapterKey]
    if (!versesRaw || !Array.isArray(versesRaw)) return null

    const verses: Verse[] = versesRaw.map((v: any) => ({
      verse: v.verse || 0,
      text: v.text || '',
    }))

    return { book_id: bookId, chapter, verses }
  } catch {
    return null
  }
}

/* ==========================================================================
   Paleta de cores para marca-texto (discreta, boa legibilidade)
   ========================================================================== */

const HIGHLIGHT_COLORS = [
  { value: '#FFF9C4', label: 'Amarelo' },
  { value: '#DCEDC8', label: 'Verde' },
  { value: '#BBDEFB', label: 'Azul' },
  { value: '#F8BBD0', label: 'Rosa' },
  { value: '#E1BEE7', label: 'Roxo' },
  { value: '#FFCCBC', label: 'Laranja' },
]

export default function Bible() {
  const { user } = useSupabaseAuth()
  const [showHighlights, setShowHighlights] = useState(false)
  const [book, setBook] = useState<BibleBook>(() => {
    const joao = CATHOLIC_BOOKS.find((b) => b.id === 'joao')
    return joao || CATHOLIC_BOOKS[0]
  })
  const [chapter, setChapter] = useState(1)
  const { fontSize, lineSpacing, fontSizePx, lineHeight, setFontSize } =
    useReadingSettings()
  const [showVerseNumbers] = useState(() => {
    try {
      return localStorage.getItem(BIBLE_VERSE_NUMBERS_KEY) !== '0'
    } catch {
      return true
    }
  })
  const [chapterData, setChapterData] = useState<ChapterData | null>(null)
  const [chapterHighlights, setChapterHighlights] = useState<CloudHighlight[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  /* Seleção de versículos para marcação */
  const [selectedVerses, setSelectedVerses] = useState<number[]>([])
  const [showPalette, setShowPalette] = useState(false)
  const [palettePosition, setPalettePosition] = useState({ x: 0, y: 0 })

  const loadHighlights = useCallback(
    async (b: BibleBook, ch: number) => {
      try {
        const all = await getAllHighlights(user?.id ?? null)
        setChapterHighlights(getChapterHighlights(all, b.id, ch))
      } catch {
        setChapterHighlights([])
      }
    },
    [user?.id]
  )

  const loadChapter = useCallback(
    async (b: BibleBook, ch: number) => {
      setLoading(true)
      setError(false)
      setSelectedVerses([])
      setShowPalette(false)

      const cached = getCachedChapter(b.id, ch)
      if (cached) {
        setChapterData(cached)
        setLoading(false)
        await loadHighlights(b, ch)
        return
      }

      try {
        const data = await getChapterFromJson(b.id, ch)
        if (data && data.verses.length > 0) {
          setChapterData(data)
          setCachedChapter(b.id, ch, data)
          await loadHighlights(b, ch)
        } else {
          throw new Error('Capítulo não encontrado no JSON local')
        }
      } catch {
        setError(true)
        setChapterData({
          book_id: b.id,
          chapter: ch,
          verses: [
            {
              verse: 1,
              text: `Texto de exemplo — ${b.name}, capítulo ${ch}.`,
            },
          ],
        })
      } finally {
        setLoading(false)
      }
    },
    [loadHighlights]
  )

  useEffect(() => {
    loadChapter(book, chapter)
  }, [book, chapter, loadChapter])

  /* Navegação vinda da página de Destaques (mesma janela, evento DOM) */
  useEffect(() => {
    const onOpenBible = (event: Event) => {
      const custom = event as CustomEvent<{ book_id: string; chapter: number }>
      const b = BOOKS_BY_ID.get(custom.detail.book_id)
      if (b) {
        setBook(b)
        setChapter(custom.detail.chapter)
      }
    }
    window.addEventListener('trilho:open-bible', onOpenBible)
    return () => {
      window.removeEventListener('trilho:open-bible', onOpenBible)
    }
  }, [])

  useEffect(() => {
    const onHighlightsChanged = (event: Event) => {
      const rows = (event as CustomEvent<CloudHighlight[]>).detail || []
      setChapterHighlights(getChapterHighlights(rows, book.id, chapter))
    }
    window.addEventListener(HIGHLIGHTS_EVENT, onHighlightsChanged)
    return () => window.removeEventListener(HIGHLIGHTS_EVENT, onHighlightsChanged)
  }, [book.id, chapter])

  /* Retorna a cor do destaque para um versículo, se houver */
  const getVerseHighlight = useCallback(
    (verseNum: number): CloudHighlight | undefined => {
      return chapterHighlights.find(
        (h) => verseNum >= h.verse_start && verseNum <= h.verse_end
      )
    },
    [chapterHighlights]
  )

  /* Verifica se um versículo está selecionado */
  const isVerseSelected = useCallback(
    (verseNum: number) => selectedVerses.includes(verseNum),
    [selectedVerses]
  )

  const FONT_ORDER: readonly FontSize[] = ['small', 'medium', 'large']

  const FILTER_LABEL_STYLE = {
    fontSize: '0.8rem',
    fontWeight: 700,
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
  }

  const increaseFont = () => {
    const i = FONT_ORDER.indexOf(fontSize)
    setFontSize(FONT_ORDER[Math.min(i + 1, FONT_ORDER.length - 1)])
  }

  const decreaseFont = () => {
    const i = FONT_ORDER.indexOf(fontSize)
    setFontSize(FONT_ORDER[Math.max(i - 1, 0)])
  }

  const testamentFilter = useCallback((t: Testament) => {
    const books = CATHOLIC_BOOKS.filter((b) => b.testament === t)
    setBook(books[0])
    setChapter(1)
  }, [])

  const goToChapter = (ch: number) => {
    setChapter(Math.max(1, Math.min(ch, book.chapters)))
  }

  const chaptersRange = useMemo(() => {
    return Array.from({ length: book.chapters }, (_, i) => i + 1)
  }, [book.chapters])

  const filteredBooks = useMemo(() => {
    return CATHOLIC_BOOKS.filter((b) => b.testament === book.testament)
  }, [book.testament])

  /* Seleciona/deseleciona um versículo individual */
  const toggleVerseSelection = (verseNum: number, shiftKey: boolean) => {
    if (shiftKey && selectedVerses.length > 0) {
      const lastSelected = Math.max(...selectedVerses)
      const start = Math.min(lastSelected, verseNum)
      const end = Math.max(lastSelected, verseNum)
      const range = Array.from({ length: end - start + 1 }, (_, i) => start + i)
      setSelectedVerses([...new Set([...selectedVerses, ...range])])
    } else {
      setSelectedVerses((prev) => {
        if (prev.includes(verseNum)) {
          return prev.filter((v) => v !== verseNum)
        }
        return [...prev, verseNum]
      })
    }
    setShowPalette(selectedVerses.length > 0)
    setPalettePosition({ x: 0, y: 0 }) // reposicionado no clique via ref se necessário
  }

  /* Limpa seleção */
  const clearSelection = () => {
    setSelectedVerses([])
    setShowPalette(false)
  }

  /* Aplica uma cor de destaque aos versículos selecionados */
  const applyHighlight = async (color: string) => {
    if (selectedVerses.length === 0) return
    const verseStart = Math.min(...selectedVerses)
    const verseEnd = Math.max(...selectedVerses)
    try {
      await saveHighlightCloud(
        book.id,
        chapter,
        verseStart,
        verseEnd,
        color,
        user?.id ?? null
      )
      await loadHighlights(book, chapter)
      clearSelection()
    } catch {
      // erro silencioso
    }
  }

  /* Remove um destaque existente */
  const removeHighlight = async (id: number) => {
    try {
      await removeHighlightCloud(id, user?.id ?? null)
      setChapterHighlights((prev) => prev.filter((h) => h.id !== id))
    } catch {
      // erro silencioso
    }
  }

  return (
    <section className="page-content">
      <div className="page-header">
        <div className="header-row">
          <div className="title-block">
            <h1 className="page-title">Bíblia Católica</h1>
            <p className="page-subtitle">
              73 livros (46 Antigo Testamento + 27 Novo Testamento) — leitura por capítulo e versículo.
            </p>
          </div>
          <div className="font-row">
            <button onClick={decreaseFont} className="font-btn" title="Diminuir fonte">A−</button>
            <span className="font-size-value">
              {fontSize === 'small' ? 'Normal' : fontSize === 'medium' ? 'Grande' : 'Muito grande'}
            </span>
            <button onClick={increaseFont} className="font-btn" title="Aumentar fonte">A+</button>
          </div>
          <div className="highlights-btn">
            <button
              onClick={() => setShowHighlights(!showHighlights)}
              style={{
                marginLeft: '12px',
                padding: '8px 14px',
                fontSize: '0.85rem',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--border)',
                background: 'var(--card-bg)',
                color: 'var(--text)',
                cursor: 'pointer',
              }}
            >
              {showHighlights ? 'Ler menos' : 'Meus Destaques'}
              <span style={{ marginLeft: '4px', fontSize: '0.7rem' }}>🔖</span>
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="controls-group">
          <div className="testament-row">
            <span style={FILTER_LABEL_STYLE}>Testamento</span>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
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

          <div className="book-row">
            <span style={FILTER_LABEL_STYLE}>Livro</span>
            <select
              value={book.id}
              onChange={(e) => {
                const b = BOOKS_BY_ID.get(e.target.value)
                if (b) {
                  setBook(b)
                  setChapter(1)
                }
              }}
              style={{ width: '100%', padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)' }}
            >
              {filteredBooks.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
          <div className="chapter-row">
            <span style={FILTER_LABEL_STYLE}>Capítulo</span>
            <div className="chapter-controls">
              <button
                onClick={() => goToChapter(chapter - 1)}
                disabled={chapter <= 1}
                className="bible-nav-btn"
              >
                Anterior
              </button>
              <select
                value={chapter}
                onChange={(e) => goToChapter(parseInt(e.target.value, 10))}
                className="bible-chapter-select"
              >
                {chaptersRange.map((ch) => (
                  <option key={ch} value={ch}>
                    {ch}
                  </option>
                ))}
              </select>
              <button
                onClick={() => goToChapter(chapter + 1)}
                disabled={chapter >= book.chapters}
                className="bible-nav-btn"
              >
                Próximo
              </button>
            </div>
          </div>
        </div>
      </div>

      {error && !chapterData && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
          <p style={{ margin: 0, fontSize: '0.95rem' }}>
            Não foi possível carregar este capítulo.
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
          <div className="reading-card">
            {chapterData.verses.map((v) => {
              const highlight = getVerseHighlight(v.verse)
              const isSelected = isVerseSelected(v.verse)
              const verseId = `${chapterData.book_id}_${chapterData.chapter}_${v.verse}`
              return (
                <p
                  key={verseId}
                  id={verseId}
                  onClick={(e) => toggleVerseSelection(v.verse, e.shiftKey)}
                  onMouseDown={(e) => {
                    // Reposiciona a paleta próxima ao versículo clicado
                    if (selectedVerses.length > 0 || !isSelected) {
                      setPalettePosition({ x: e.clientX, y: e.clientY })
                    }
                  }}
                  style={{
                    fontSize: `${fontSizePx}px`,
                    lineHeight,
                    margin: `0 0 ${lineSpacing === 'compact' ? '0.6rem' : '1.2rem'} 0`,
                    whiteSpace: 'pre-wrap',
                    position: 'relative',
                    cursor: 'pointer',
                    borderLeft: isSelected ? '3px solid var(--accent-start)' : '3px solid transparent',
                    backgroundColor: highlight ? highlight.color : 'transparent',
                    paddingLeft: '8px',
                    transition: 'background-color 0.2s ease, border-left-color 0.2s ease',
                    borderRadius: highlight ? 'var(--radius-xl)' : '0',
                    padding: highlight ? '4px 8px' : '0',
                    marginLeft: highlight ? '-8px' : '0',
                    marginRight: highlight ? '-8px' : '0',
                  }}
                >
                  {showVerseNumbers && (
                    <span
                      style={{
                        color: highlight ? 'var(--text-secondary)' : 'var(--accent-start)',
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
                  {isSelected && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '-6px',
                        right: '-6px',
                        fontSize: '0.7rem',
                        background: 'var(--accent-start)',
                        color: '#fff',
                        borderRadius: '50%',
                        padding: '1px 6px',
                        fontWeight: 700,
                      }}
                    >
                      ✓
                    </span>
                  )}
                </p>
              )
            })}

            {/* Paleta flutuante de cores */}
            {showPalette && selectedVerses.length > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: palettePosition.y,
                  left: palettePosition.x,
                  zIndex: 100,
                  background: 'var(--card-bg)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-2xl)',
                  padding: '12px',
                  boxShadow: 'var(--shadow-lg)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  minWidth: '200px',
                }}
              >
                <div style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: 'var(--text-secondary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: '4px',
                }}>
                  Marcar {selectedVerses.length === 1 ? 'versículo' : 'versículos'}
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {HIGHLIGHT_COLORS.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => applyHighlight(c.value)}
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        border: '2px solid var(--border)',
                        background: c.value,
                        cursor: 'pointer',
                        transition: 'transform 0.1s ease, border-color 0.2s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.15)'
                        e.currentTarget.style.borderColor = 'var(--accent-start)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)'
                        e.currentTarget.style.borderColor = 'var(--border)'
                      }}
                      title={c.label}
                    />
                  ))}
                </div>
                <button
                  onClick={clearSelection}
                  style={{
                    padding: '6px 12px',
                    fontSize: '0.85rem',
                    borderRadius: 'var(--radius-xl)',
                    border: '1px solid var(--border)',
                    background: 'transparent',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    marginTop: '4px',
                  }}
                >
                  Cancelar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
    {showHighlights && (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{
          background: 'var(--card-bg)',
          borderRadius: 'var(--radius-2xl)',
          padding: '24px',
          maxWidth: '90%',
          maxHeight: '90%',
          overflow: 'auto',
          border: '1px solid var(--border)',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '20px',
          }}>
            <h1 className="page-title" style={{ margin: 0, fontSize: '1.5rem' }}>Meus Destaques</h1>
            <button
              onClick={() => setShowHighlights(false)}
              style={{
                padding: '6px 12px',
                fontSize: '0.9rem',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--border)',
                background: 'transparent',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                margin: 0,
                float: 'right',
              }}
            >
              Fechar
            </button>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '16px',
            padding: '0 1rem 2rem',
          }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center' }}>
              Carregando destaques...
            </p>
          </div>
        </div>
      </div>
    )}
  )
}
