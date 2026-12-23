import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { useSupabaseAuth } from '@/context/SupabaseAuthContext'
import {
  getAllHighlights,
  removeHighlight as removeHighlightCloud,
  HIGHLIGHTS_EVENT,
  type CloudHighlight,
} from '@/lib/cloudData'

type BibleBook = {
  id: string
  name: string
  testament: 'AT' | 'NT'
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

const HIGHLIGHT_COLORS = [
  { value: '#FFF9C4', label: 'Amarelo' },
  { value: '#DCEDC8', label: 'Verde' },
  { value: '#BBDEFB', label: 'Azul' },
  { value: '#F8BBD0', label: 'Rosa' },
  { value: '#E1BEE7', label: 'Roxo' },
  { value: '#FFCCBC', label: 'Laranja' },
]

const COLOR_LABEL = Object.fromEntries(
  HIGHLIGHT_COLORS.map((c) => [c.value, c.label])
)

async function loadBibleJson(): Promise<Record<string, any>> {
  const mod = await fetch('/data/biblia-catolica.json').then(r => r.json())
  return (mod as any).default || mod
}

/* Constrói um índice texto[book_id][chapter][verse] = text a partir do JSON */
async function buildVerseIndex(): Promise<Map<string, Map<number, Map<number, string>>>> {
  const bible = await loadBibleJson()
  const index = new Map<string, Map<number, Map<number, string>>>()
  for (const [bookId, bookData] of Object.entries(bible)) {
    if (!bookData || !bookData.chapters_data) continue
    const chapters = new Map<number, Map<number, string>>()
    for (const [chapterKey, verses] of Object.entries(bookData.chapters_data)) {
      if (!Array.isArray(verses)) continue
      const versesMap = new Map<number, string>()
      for (const v of verses) {
        if (v && typeof v.verse === 'number') {
          versesMap.set(v.verse, v.text || '')
        }
      }
      chapters.set(parseInt(chapterKey, 10), versesMap)
    }
    index.set(bookId, chapters)
  }
  return index
}

export default function Highlights() {
  const { user } = useSupabaseAuth()
  const [highlights, setHighlights] = useState<CloudHighlight[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [verseIndex, setVerseIndex] = useState<
    Map<string, Map<number, Map<number, string>>> | null
  >(null)

  /* Filtros */
  const [bookFilter, setBookFilter] = useState<'todos' | string>('todos')
  const [colorFilter, setColorFilter] = useState<'todos' | string>('todos')
  const [searchText, setSearchText] = useState('')

  useEffect(() => {
    let mounted = true
    async function init() {
      try {
        setLoading(true)
        const rows = await getAllHighlights(user?.id ?? null)
        if (mounted) {
          setHighlights(rows)
          setError(false)
        }
      } catch {
        if (mounted) setError(true)
      } finally {
        if (mounted) setLoading(false)
      }

      try {
        const index = await buildVerseIndex()
        if (mounted) setVerseIndex(index)
      } catch {
        /* índice opcional: sem ele, os destaques aparecem sem o texto do versículo */
      }
    }
    init()
    return () => {
      mounted = false
    }
  }, [user?.id])

  useEffect(() => {
    const onHighlightsChanged = (event: Event) => {
      setHighlights((event as CustomEvent<CloudHighlight[]>).detail || [])
    }
    window.addEventListener(HIGHLIGHTS_EVENT, onHighlightsChanged)
    return () => window.removeEventListener(HIGHLIGHTS_EVENT, onHighlightsChanged)
  }, [])

  const bookNames = useMemo(() => {
    return CATHOLIC_BOOKS.map((b) => ({ id: b.id, name: b.name }))
  }, [])

  const uniqueColors = useMemo(() => {
    const found = new Set(highlights.map((h) => h.color))
    return HIGHLIGHT_COLORS.filter((c) => found.has(c.value))
  }, [highlights])

  const filtered = useMemo(() => {
    const q = searchText.toLowerCase().trim()
    return highlights.filter((h) => {
      if (bookFilter !== 'todos' && h.book_id !== bookFilter) return false
      if (colorFilter !== 'todos' && h.color !== colorFilter) return false
      if (q) {
        const verseText = verseIndex
          ?.get(h.book_id)
          ?.get(h.chapter)
          ?.get(h.verse_start)
        if (!verseText || !verseText.toLowerCase().includes(q)) return false
      }
      return true
    })
  }, [highlights, bookFilter, colorFilter, searchText, verseIndex])

  const removeHighlight = async (id: number) => {
    if (!window.confirm('Remover este destaque?')) return
    try {
      await removeHighlightCloud(id, user?.id ?? null)
      setHighlights((prev) => prev.filter((h) => h.id !== id))
    } catch {
      window.alert('Erro ao remover destaque.')
    }
  }

  const verseLabel = (h: CloudHighlight) => {
    if (h.verse_start === h.verse_end) return `v. ${h.verse_start}`
    return `vv. ${h.verse_start}–${h.verse_end}`
  }

  const verseText = (h: CloudHighlight): string => {
    return (
      verseIndex?.get(h.book_id)?.get(h.chapter)?.get(h.verse_start) ||
      (h.verse_start !== h.verse_end
        ? verseIndex?.get(h.book_id)?.get(h.chapter)?.get(h.verse_end)
        : '') ||
      ''
    )
  }

  if (loading && highlights.length === 0) {
    return (
      <section className="page-content">
        <div className="page-header">
          <div className="header-row">
            <div className="title-block">
              <h1 className="page-title">Meus Destaques</h1>
              <p className="page-subtitle">
                Seus versículos marcados na Bíblia, organizados por cor e livro.
              </p>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem 0', color: 'var(--text-muted)', fontStyle: 'italic' }}>
          Carregando destaques…
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="page-content">
        <div className="page-header">
          <div className="header-row">
            <div className="title-block">
              <h1 className="page-title">Meus Destaques</h1>
              <p className="page-subtitle">Não foi possível carregar os destaques.</p>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem 0' }}>
          <button onClick={() => window.location.reload()} className="btn-primary">
            Tentar novamente
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="page-content">
      <div className="page-header">
        <div className="header-row">
          <div className="title-block">
            <h1 className="page-title">Meus Destaques</h1>
            <p className="page-subtitle">
              {filtered.length} destaque{filtered.length !== 1 ? 's' : ''} salvos. Toque em um item para abrir o capítulo na Bíblia.
            </p>
          </div>
        </div>
      </div>

      <div className="card filters-card">
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Livro</span>
          <select
            aria-label="Filtrar por livro"
            value={bookFilter}
            onChange={(e) => setBookFilter(e.target.value)}
            style={{ padding: '8px 12px', fontSize: '0.9rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)' }}
          >
            <option value="todos">Todos os livros</option>
            {bookNames.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Cor</span>
          <button
            onClick={() => setColorFilter('todos')}
            className={`pill-btn ${colorFilter === 'todos' ? 'active' : ''}`}
            style={{ padding: '10px 14px', fontSize: '0.85rem', minHeight: '40px' }}
          >
            Todas
          </button>
          {uniqueColors.map((c) => (
            <button
              key={c.value}
              onClick={() => setColorFilter(c.value)}
              className={`pill-btn ${colorFilter === c.value ? 'active' : ''}`}
              style={{
                padding: '10px 14px',
                minHeight: '40px',
                fontSize: '0.85rem',
                background: c.value,
                color: c.value === '#FFF9C4' ? '#666' : '#333',
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div style={{ marginTop: '10px' }}>
          <input
            type="text"
            aria-label="Pesquisar trecho do versículo"
            inputMode="search"
            autoComplete="off"
            placeholder="Pesquisar trecho do versículo…"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: '100%', padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)' }}
          />
        </div>
      </div>

      {filtered.length === 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
          <p style={{ margin: 0, fontSize: '0.95rem' }}>
            Nenhum destaque encontrado.
          </p>
          <button
            onClick={() => {
              setBookFilter('todos')
              setColorFilter('todos')
              setSearchText('')
            }}
            className="btn-primary"
          >
            Limpar filtros
          </button>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: '16px', padding: '0 1rem 2rem', width: '100%', boxSizing: 'border-box' }}>
        {filtered.map((h) => {
          const book = BOOKS_BY_ID.get(h.book_id)
          const bookName = book?.name || h.book_id
          const testament = book?.testament || 'AT'
          const text = verseText(h)
          const colorRgb = h.color
          const label = `${bookName} Cap. ${h.chapter} ${verseLabel(h)}`
          return (
            <div
              key={h.id}
              className="highlight-card"
              role="button"
              tabIndex={0}
              aria-label={label}
              style={{
                borderLeft: `4px solid ${colorRgb}`,
                background: colorRgb + '1a',
                padding: '14px 16px',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--border)',
                cursor: 'pointer',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = 'var(--shadow-md)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
              onTouchStart={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)'
                e.currentTarget.style.boxShadow = 'var(--shadow-md)'
              }}
              onTouchEnd={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
              onClick={() => {
                // Navega para o capítulo na Bíblia (mesma janela, evento DOM)
                window.dispatchEvent(
                  new CustomEvent('trilho:open-bible', {
                    detail: { book_id: h.book_id, chapter: h.chapter },
                  })
                )
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  window.dispatchEvent(
                    new CustomEvent('trilho:open-bible', {
                      detail: { book_id: h.book_id, chapter: h.chapter },
                    })
                  )
                }
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '8px' }}>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: colorRgb,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-md)',
                    background: colorRgb + '33',
                    border: `1px solid ${colorRgb}66`,
                  }}
                >
                  {COLOR_LABEL[h.color] || h.color}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {bookName} {testament === 'NT' ? '· NT' : '· AT'}
                </span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '4px' }}>
                Cap. {h.chapter} · {verseLabel(h)}
              </div>
              {text ? (
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: '3', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  “{text}”
                </div>
              ) : (
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                  Texto do versículo não disponível offline.
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '8px' }}>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    window.dispatchEvent(
                      new CustomEvent('trilho:open-bible', {
                        detail: { book_id: h.book_id, chapter: h.chapter },
                      })
                    )
                  }}
                  className="pill-btn"
                  style={{ padding: '10px 14px', fontSize: '0.85rem', background: 'var(--accent-start)', color: '#fff', border: 'none' }}
                >
                  Abrir capítulo
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    removeHighlight(h.id)
                  }}
                  className="pill-btn"
                  style={{ padding: '10px 14px', fontSize: '0.85rem', background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border)' }}
                >
                  Remover
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
