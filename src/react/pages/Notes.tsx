import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { useSupabaseAuth } from '@/context/SupabaseAuthContext'
import {
  getAllNotes,
  removeNote as removeNoteCloud,
  saveNote,
  HIGHLIGHTS_EVENT,
  type CloudNote,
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

export default function Notes() {
  const { user } = useSupabaseAuth()
  const [notes, setNotes] = useState<CloudNote[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [showNewNoteForm, setShowNewNoteForm] = useState(false)
  const [newNote, setNewNote] = useState({
    title: '',
    content: '',
    bookId: '' as string | null,
    chapter: null as number | null,
    verseStart: null as number | null,
    verseEnd: null as number | null,
    color: '#FFF9C4',
  })
  const [editingNote, setEditingNote] = useState<number | null>(null)
  const [editedNote, setEditedNote] = useState({
    id: 0 as unknown as number,
    title: '',
    content: '',
    bookId: '' as string | null,
    chapter: null as number | null,
    verseStart: null as number | null,
    verseEnd: null as number | null,
    color: '#FFF9C4',
  })
  const [saveTimeout, setSaveTimeout] = useState<NodeJS.Timeout | null>(null)

  const saveNoteDebounced = useCallback(() => {
    if (saveTimeout) {
      clearTimeout(saveTimeout)
    }
    const newTimeout = setTimeout(() => {
      saveNote(
        newNote.title,
        newNote.content,
        newNote.bookId,
        newNote.chapter,
        newNote.verseStart,
        newNote.verseEnd,
        newNote.color,
        user?.id ?? null
      ).then(() => {
        if (saveTimeout) clearTimeout(saveTimeout)
      })
    }, 1000)
    setSaveTimeout(newTimeout)
  }, [newNote.title, newNote.content, newNote.bookId, newNote.chapter, newNote.verseStart, newNote.verseEnd, newNote.color, saveTimeout, user?.id])

  useEffect(() => {
    let mounted = true
    async function init() {
      try {
        setLoading(true)
        const rows = await getAllNotes(user?.id ?? null)
        if (mounted) {
          setNotes(rows)
          setError(false)
        }
      } catch {
        if (mounted) setError(true)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    init()
    return () => {
      mounted = false
    }
  }, [user?.id])

  useEffect(() => {
    const onNotesChanged = (event: Event) => {
      setNotes((event as CustomEvent<CloudNote[]>).detail || [])
    }
    window.addEventListener('trilho:notes-changed', onNotesChanged)
    return () => window.removeEventListener('trilho:notes-changed', onNotesChanged)
  }, [])

  useEffect(() => {
    if (editingNote !== null) {
      const note = notes.find((n) => n.id === editingNote)
      if (note) {
        setEditedNote({
          id: note.id,
          title: note.title,
          content: note.content,
          bookId: note.book_id,
          chapter: note.chapter,
          verseStart: note.verse_start,
          verseEnd: note.verse_end,
          color: note.color,
        })
      }
    }
  }, [editingNote, notes])

  const handleSaveNote = async () => {
    if (!newNote.title.trim()) return
    await saveNote(
      newNote.title,
      newNote.content,
      newNote.bookId,
      newNote.chapter,
      newNote.verseStart,
      newNote.verseEnd,
      newNote.color,
      user?.id ?? null
    )
    setNewNote({
      title: '',
      content: '',
      bookId: '' as string | null,
      chapter: null as number | null,
      verseStart: null as number | null,
      verseEnd: null as number | null,
      color: '#FFF9C4',
    })
    setShowNewNoteForm(false)
  }

  const handleRemoveNote = async (id: number) => {
    if (!window.confirm('Remover esta anotação?')) return
    try {
      await removeNoteCloud(id, user?.id ?? null)
      setNotes((prev) => prev.filter((n) => n.id !== id))
    } catch {
      window.alert('Erro ao remover anotação.')
    }
  }

  const uniqueBooks = useMemo(() => {
    const books = new Set<string>()
    notes.forEach((n) => n.book_id && books.add(n.book_id))
    return Array.from(books)
  }, [notes])

  const filteredNotes = useMemo(() => {
    return notes.filter((n) => (n.title || '').toLowerCase().includes(''))
  }, [notes])

  if (loading && notes.length === 0) {
    return (
      <section className="page-content">
        <div className="page-header">
          <div className="page-header">
            <div className="header-row">
              <div className="title-block">
                <h1 className="page-title">Minhas Anotações</h1>
                <p className="page-subtitle">
                  Suas anotações livres e vinculadas às passagens bíblicas.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem 0', color: 'var(--text-muted)', fontStyle: 'italic' }}>
          Carregando anotações…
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
              <h1 className="page-title">Minhas Anotações</h1>
              <p className="page-subtitle">Não foi possível carregar as anotações.</p>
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
            <h1 className="page-title">Minhas Anotações</h1>
            <p className="page-subtitle">
              {notes.length} anotação{notes.length !== 1 ? 's' : ''} salva(s). Toque em um item para mais opções.
            </p>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
        <button
          onClick={() => setShowNewNoteForm(true)}
          style={{
            padding: '10px 16px',
            fontSize: '0.9rem',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--accent-start)',
            background: 'var(--accent-start)',
            color: '#fff',
            cursor: 'pointer',
          }}
        >
          + Nova anotação
        </button>
      </div>

      {showNewNoteForm && (
        <div style={{
          background: 'var(--card-bg)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-xl)',
          padding: '24px',
          maxWidth: '100%',
          marginBottom: '24px',
        }}>
          <h3 style={{ marginTop: 0, marginBottom: '20px', fontSize: '1.2rem' }}>
Nova Anotação
</h3>
          <div style={{ marginBottom: '16px' }}>
            <label htmlFor="note-title" style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem' }}>
              Título
            </label>
            <input
              id="note-title"
              name="title"
              autoComplete="off"
              value={newNote.title}
              onChange={(e) => {
                setNewNote((prev) => ({ ...prev, title: e.target.value }))
                saveNoteDebounced()
              }}
              style={{
                width: '100%',
                padding: '10px 14px',
                fontSize: '1rem',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--border)',
                background: 'var(--card-bg)',
                color: 'var(--text)',
                marginBottom: '12px',
              }}
            />
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label htmlFor="note-content" style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem' }}>
              Conteúdo
            </label>
            <textarea
              id="note-content"
              name="content"
              value={newNote.content}
              onChange={(e) => {
                setNewNote((prev) => ({ ...prev, content: e.target.value }))
                saveNoteDebounced()
              }}
              style={{
                width: '100%',
                padding: '10px 14px',
                fontSize: '1rem',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--border)',
                background: 'var(--card-bg)',
                color: 'var(--text)',
                height: '120px',
                resize: 'vertical',
              }}
            />
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label htmlFor="note-book" style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem' }}>
              Vincular à passagem
            </label>
            <select
              id="note-book"
              name="bookId"
              value={newNote.bookId || ''}
              onChange={(e) => setNewNote((prev) => ({ ...prev, bookId: e.target.value || '' as string | null }))}
              style={{
                width: '100%',
                padding: '10px 14px',
                fontSize: '0.95rem',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--border)',
                background: 'var(--card-bg)',
                color: 'var(--text)',
                marginBottom: '8px',
              }}
            >
              <option value="">Nenhum (anotação livre)</option>
              {CATHOLIC_BOOKS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
            {newNote.bookId && (
              <div style={{ marginTop: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
                <span>Capítulo</span>
                <input
                  type="number"
                  inputMode="numeric"
                  aria-label="Capítulo"
                  value={newNote.chapter ?? ''}
                  onChange={(e) =>
                    setNewNote((prev) => ({ ...prev, chapter: e.target.value ? Number(e.target.value) : null }))
                  }
                  style={{ width: '64px', padding: '8px', boxSizing: 'border-box' }}
                />
                <span>Versículo</span>
                <input
                  type="number"
                  inputMode="numeric"
                  aria-label="Versículo inicial"
                  value={newNote.verseStart ?? ''}
                  onChange={(e) =>
                    setNewNote((prev) => ({
                      ...prev,
                      verseStart: e.target.value ? Number(e.target.value) : null,
                      verseEnd: null,
                    }))
                  }
                  style={{ width: '64px', padding: '8px', boxSizing: 'border-box' }}
                />
                <span>a</span>
                <input
                  type="number"
                  inputMode="numeric"
                  aria-label="Versículo final"
                  value={newNote.verseEnd ?? ''}
                  onChange={(e) =>
                    setNewNote((prev) => ({
                      ...prev,
                      verseEnd: e.target.value ? Number(e.target.value) : null,
                    }))
                  }
                  style={{ width: '64px', padding: '8px', boxSizing: 'border-box' }}
                />
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={handleSaveNote}
              style={{
                flex: 1,
                padding: '10px 16px',
                minHeight: '40px',
                fontSize: '0.9rem',
                borderRadius: 'var(--radius-xl)',
                background: 'var(--accent-start)',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Salvar
            </button>
            <button
              onClick={() => setShowNewNoteForm(false)}
              style={{
                flex: 1,
                padding: '10px 16px',
                minHeight: '40px',
                fontSize: '0.9rem',
                borderRadius: 'var(--radius-xl)',
                background: 'transparent',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border)',
                cursor: 'pointer',
              }}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: '16px', padding: '0 1rem 2rem', width: '100%', boxSizing: 'border-box' }}>
        {filteredNotes.map((n) => {
          const book = BOOKS_BY_ID.get(n.book_id || '')
          const bookName = book?.name || 'Livre'
          const testament = book?.testament || 'livre'
          return (
            <div
              key={n.id}
              style={{
                borderLeft: '4px solid var(--accent-start)',
                background: 'var(--card-bg)',
                padding: '16px 20px',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--border)',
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
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '8px' }}>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--accent-start)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(156, 123, 67, 0.14)',
                    border: `1px solid var(--border)`,
                  }}
                >
                  {COLOR_LABEL[n.color] || n.color}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {bookName} {testament === 'NT' ? '· NT' : testament === 'AT' ? '· AT' : ''}
                </span>
              </div>

              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)' }}>
                {n.title}
              </div>

              {n.content ? (
                <div
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.4',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {n.content}
                </div>
              ) : (
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {n.book_id
                    ? `Anotação vinculada a ${bookName}${n.chapter ? ` capítulo ${n.chapter}` : ''}`
                    : 'Anotação livre'}
                </div>
              )}

              {editingNote === n.id ? (
                <div style={{ marginTop: '8px' }}>
                  <input
                    value={editedNote.title}
                    onChange={(e) => setEditedNote((prev) => ({ ...prev, title: e.target.value }))}
                    style={{
                      padding: '6px 10px',
                      fontSize: '0.9rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border)',
                      background: 'var(--card-bg)',
                      color: 'var(--text)',
                      width: '100%',
                      boxSizing: 'border-box',
                    }}
                  />
                  <textarea
                    value={editedNote.content}
                    onChange={(e) => setEditedNote({ ...editedNote, content: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '8px 10px',
                      fontSize: '0.9rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border)',
                      background: 'var(--card-bg)',
                      color: 'var(--text)',
                      height: '60px',
                      resize: 'vertical',
                      marginTop: '4px',
                      boxSizing: 'border-box',
                    }}
                  />
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button
                      onClick={() => setEditingNote(null)}
                      style={{
                        padding: '10px 14px',
                        minHeight: '40px',
                        fontSize: '0.9rem',
                        borderRadius: 'var(--radius-xl)',
                        background: 'transparent',
                        color: 'var(--text-secondary)',
                        border: '1px solid var(--border)',
                        cursor: 'pointer',
                      }}
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={() => {
                        saveNote(
                          editedNote.title,
                          editedNote.content,
                          editedNote.bookId,
                          editedNote.chapter,
                          editedNote.verseStart,
                          editedNote.verseEnd,
                          editedNote.color,
                          user?.id ?? null
                        )
                        setEditingNote(null)
                      }}
                      style={{
                        padding: '10px 14px',
                        minHeight: '40px',
                        fontSize: '0.9rem',
                        borderRadius: 'var(--radius-xl)',
                        background: 'var(--accent-start)',
                        color: '#fff',
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      Salvar
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '8px' }}>
                  <button
                    onClick={() => setEditingNote(n.id)}
                    className="pill-btn"
                    style={{
                      padding: '10px 14px',
                      fontSize: '0.85rem',
                      background: 'var(--accent-start)',
                      color: '#fff',
                      border: 'none',
                    }}
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleRemoveNote(n.id)}
                    className="pill-btn"
                    style={{
                      padding: '10px 14px',
                      fontSize: '0.85rem',
                      background: 'transparent',
                      color: 'var(--text-muted)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    Remover
                  </button>
                </div>
              )}
            </div>
          )
        })}
        {filteredNotes.length === 0 && !showNewNoteForm && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
            padding: '3rem 1rem',
            color: 'var(--text-muted)',
          }}>
            <p style={{ margin: 0, fontSize: '0.95rem' }}>
              Nenhuma anotação encontrada.
            </p>
            <button
              onClick={() => setShowNewNoteForm(true)}
              className="btn-primary"
            >
              + Criar primeira anotação
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
