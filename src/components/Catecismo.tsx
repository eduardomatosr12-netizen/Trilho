import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react'
import { useReadingSettings } from '@/context/ReadingSettingsContext'

const ACCENT_START = '#9C7B43'
const ACCENT_END = '#C89D4C'
const ACCENT_GRADIENT = `linear-gradient(135deg, ${ACCENT_START}, ${ACCENT_END})`
const CARD_BG_LIGHT = '#F2EFE9'
const CARD_BG_DARK = '#1C1A18'
const TEXT_LIGHT = '#2C2621'
const TEXT_DARK = '#EAE6DF'
const TEXT_SECONDARY_LIGHT = '#7A7067'
const TEXT_SECONDARY_DARK = '#8E877E'
const BORDER_LIGHT = '#E7E2DA'
const BORDER_DARK = '#2A2824'

interface ParagrafoCatecismoCIC {
  numero: number
  texto: string
}
interface CapituloCatecismoCIC {
  titulo?: string
  nome?: string
  paragrafos: ParagrafoCatecismoCIC[]
}
interface ParteCatecismoCIC {
  numero?: number
  titulo?: string
  nome?: string
  capitulos: CapituloCatecismoCIC[]
}
interface CatecismoCompletoData {
  titulo?: string
  subtitulo?: string
  fonte?: string
  totalParagrafos?: number
  partes: ParteCatecismoCIC[]
}

interface FlatChapter {
  parteIndex: number
  chapterIndex: number
  chapter: CapituloCatecismoCIC
}

const EMPTY_CATECISMO: CatecismoCompletoData = { partes: [] }

function normalizeCatecismo(raw: unknown): CatecismoCompletoData {
  const mod = raw as any
  const data = mod?.default ?? mod
  const partesRaw = Array.isArray(data) ? data : (Array.isArray(data?.partes) ? data.partes : [])
  const partes: ParteCatecismoCIC[] = partesRaw.map((p: any) => {
    const capitulosRaw = Array.isArray(p?.capitulos) ? p.capitulos : []
    const capitulos: CapituloCatecismoCIC[] = capitulosRaw.map((c: any) => {
      const paragrafosRaw = Array.isArray(c?.paragrafos) ? c.paragrafos : []
      const paragrafos: ParagrafoCatecismoCIC[] = paragrafosRaw
        .map((par: any) => ({
          numero: typeof par?.numero === 'number' ? par.numero : Number(par?.numero) || 0,
          texto: typeof par?.texto === 'string' ? par.texto : String(par?.texto ?? ''),
        }))
        .filter((par: ParagrafoCatecismoCIC) => par.numero > 0 || par.texto.length > 0)
      return { ...c, paragrafos }
    })
    return { ...p, capitulos }
  })
  return { ...(typeof data === 'object' && data ? data : {}), partes }
}

export default function Catecismo() {
  const [catecismo, setCatecismo] = useState<CatecismoCompletoData>(EMPTY_CATECISMO)
  const [activeParteIndex, setActiveParteIndex] = useState(0)
  const [activeChapterIndex, setActiveChapterIndex] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedParagrafo, setSelectedParagrafo] = useState<{ parteIndex: number; chapterIndex: number; numero: number } | null>(null)
  const [parteDropdownOpen, setParteDropdownOpen] = useState(false)
  const [chapterDropdownOpen, setChapterDropdownOpen] = useState(false)
  const [chapterQuery, setChapterQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const { fontSizePx, lineHeight, lineSpacing, fontSize } = useReadingSettings()
  const parteDropdownRef = useRef<HTMLDivElement>(null)
  const chapterDropdownRef = useRef<HTMLDivElement>(null)

  const partes: ParteCatecismoCIC[] = Array.isArray(catecismo.partes) ? catecismo.partes : []

  const isDarkMode = typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  const cardBg = isDarkMode ? CARD_BG_DARK : CARD_BG_LIGHT
  const textColor = isDarkMode ? TEXT_DARK : TEXT_LIGHT
  const textSecondary = isDarkMode ? TEXT_SECONDARY_DARK : TEXT_SECONDARY_LIGHT
  const borderColor = isDarkMode ? BORDER_DARK : BORDER_LIGHT

  const pillBaseStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 20px',
    borderRadius: '32px',
    fontFamily: 'inherit',
    fontSize: '0.9rem',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'background-color 0.3s, color 0.3s, border-color: 0.3s, box-shadow: 0.3s',
  }

  const handleParteChange = useCallback((newParteIndex: number) => {
    setActiveParteIndex(newParteIndex)
    setActiveChapterIndex(0)
    setSelectedParagrafo(null)
    setParteDropdownOpen(false)
    setChapterDropdownOpen(false)
    setSearchQuery('')
  }, [])

  const handleChapterChange = useCallback((newChapterIndex: number) => {
    setActiveChapterIndex(newChapterIndex)
    setSelectedParagrafo(null)
    setChapterDropdownOpen(false)
    setSearchQuery('')
  }, [])

  const handlePrevChapter = useCallback(() => {
    if (activeParteIndex > 0) {
      setActiveParteIndex((i) => i - 1)
      setActiveChapterIndex(0)
      setSelectedParagrafo(null)
      setParteDropdownOpen(false)
      setChapterDropdownOpen(false)
      setSearchQuery('')
    }
  }, [activeParteIndex])

  const handleNextChapter = useCallback(() => {
    if (activeParteIndex < partes.length - 1) {
      setActiveParteIndex((i) => i + 1)
      setActiveChapterIndex(0)
      setSelectedParagrafo(null)
      setParteDropdownOpen(false)
      setChapterDropdownOpen(false)
      setSearchQuery('')
    }
  }, [activeParteIndex, partes.length])

  const findParagrafoByNumber = (numero: number) => {
    for (let pi = 0; pi < partes.length; pi++) {
      const parte = partes[pi]
      const capitulos = Array.isArray(parte?.capitulos) ? parte.capitulos : []
      for (let ci = 0; ci < capitulos.length; ci++) {
        const cap = capitulos[ci]
        const paragrafos = Array.isArray(cap?.paragrafos) ? cap.paragrafos : []
        const p = paragrafos.find((par) => par.numero === numero)
        if (p) {
          return { parteIndex: pi, chapterIndex: ci, paragrafo: p }
        }
      }
    }
    return null
  }

  const searchResults = useMemo(() => {
    const q = searchQuery.trim()
    if (!q) return []

    const qLower = q.toLowerCase()
    const results: Array<{ parteIndex: number; chapterIndex: number; paragrafo: ParagrafoCatecismoCIC; parte: ParteCatecismoCIC; capitulo: CapituloCatecismoCIC }> = []
    partes.forEach((parte, pi) => {
      const capitulos = Array.isArray(parte?.capitulos) ? parte.capitulos : []
      capitulos.forEach((cap, ci) => {
        const paragrafos = Array.isArray(cap?.paragrafos) ? cap.paragrafos : []
        paragrafos.forEach((par) => {
          const haystack = `${par.texto}`.toLowerCase()
          if (haystack.includes(qLower)) {
            results.push({ parteIndex: pi, chapterIndex: ci, paragrafo: par, parte, capitulo: cap })
          }
        })
      })
    })
    return results
  }, [searchQuery, partes])

  const numericSearchResult = useMemo(() => {
    const q = searchQuery.trim()
    if (!q) return null
    const asNumber = parseInt(q, 10)
    if (isNaN(asNumber)) return null
    const found = findParagrafoByNumber(asNumber)
    if (!found) return null
    const parte = partes[found.parteIndex]
    const capitulos = Array.isArray(parte?.capitulos) ? parte.capitulos : []
    const capitulo = capitulos[found.chapterIndex]
    return parte && capitulo ? { ...found, parte, capitulo } : null
  }, [searchQuery, partes])

  const handleCopyParagraph = useCallback((paragrafo: ParagrafoCatecismoCIC) => {
    const reference = `Catecismo da Igreja Católica, § ${paragrafo.numero}`
    const content = `${reference}\n\n${paragrafo.texto}`
    navigator.clipboard.writeText(content).catch(() => {})
  }, [])

  const handleMouseDown = (e: MouseEvent) => {
    if (parteDropdownRef.current && !parteDropdownRef.current.contains(e.target as Node)) {
      setParteDropdownOpen(false)
    }
    if (chapterDropdownRef.current && !chapterDropdownRef.current.contains(e.target as Node)) {
      setChapterDropdownOpen(false)
    }
  }

  const handleScrollToSelectedParagraph = () => {
    if (selectedParagrafo === null) return
    const parte = partes[selectedParagrafo.parteIndex]
    const capitulos = Array.isArray(parte?.capitulos) ? parte.capitulos : []
    const capitulo = capitulos[selectedParagrafo.chapterIndex]
    const paragrafos = Array.isArray(capitulo?.paragrafos) ? capitulo.paragrafos : []
    const paragrafo = paragrafos.find(p => p.numero === selectedParagrafo.numero)
    if (paragrafo) {
      const element = document.getElementById(`paragraph-${paragrafo.numero}`)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }

  const allChapters = useMemo<FlatChapter[]>(() => {
    const list: FlatChapter[] = []
    partes.forEach((parte, pi) => {
      const capitulos = Array.isArray(parte?.capitulos) ? parte.capitulos : []
      capitulos.forEach((cap, ci) => {
        list.push({ parteIndex: pi, chapterIndex: ci, chapter: cap })
      })
    })
    return list
  }, [partes])

  const currentFlatIndex = useMemo(() => {
    const idx = allChapters.findIndex(c => c.parteIndex === activeParteIndex && c.chapterIndex === activeChapterIndex)
    return idx >= 0 ? idx : 0
  }, [allChapters, activeParteIndex, activeChapterIndex])

  const flatChaptersOfParte = useMemo(() => allChapters.filter(c => c.parteIndex === activeParteIndex), [allChapters, activeParteIndex])

  const currentFlatChapter = allChapters[currentFlatIndex]
  const safeParteIndex = partes[activeParteIndex] ? activeParteIndex : 0
  const currentParte: ParteCatecismoCIC | undefined = partes[safeParteIndex]
  const currentCapitulos = Array.isArray(currentParte?.capitulos) ? currentParte.capitulos : []
  const currentChapter: CapituloCatecismoCIC | undefined = currentCapitulos[activeChapterIndex] || currentCapitulos[0]

  useEffect(() => {
    let mounted = true
    import('../data/catecismo-completo.json')
      .then((mod) => {
        if (!mounted) return
        const normalized = normalizeCatecismo(mod?.default ?? mod)
        setCatecismo(normalized)
        const firstWithChapters = normalized.partes.findIndex((p) => Array.isArray(p.capitulos) && p.capitulos.length > 0)
        setActiveParteIndex(firstWithChapters >= 0 ? firstWithChapters : 0)
        setActiveChapterIndex(0)
        setLoading(false)
      })
      .catch((err) => {
        if (!mounted) return
        setError('Erro ao carregar o Catecismo: ' + (err?.message || String(err)))
        setLoading(false)
      })
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    document.addEventListener('mousedown', handleMouseDown)
    return () => document.removeEventListener('mousedown', handleMouseDown)
  }, [])

  useEffect(() => {
    handleScrollToSelectedParagraph()
  }, [selectedParagrafo])

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: isDarkMode ? '#121110' : '#FAF8F5', color: textColor }}>
        <div style={{ textAlign: 'center', padding: '32px', backgroundColor: cardBg, borderRadius: '20px', border: `1px solid ${borderColor}` }}>
          <p style={{ fontSize: '15px', fontWeight: 600, color: textSecondary, margin: 0 }}>Carregando o Catecismo...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: isDarkMode ? '#121110' : '#FAF8F5', color: textColor }}>
        <div style={{ textAlign: 'center', padding: '32px', backgroundColor: cardBg, borderRadius: '20px', border: `1px solid ${borderColor}` }}>
          <h1 style={{ fontSize: '18px', fontWeight: 700, color: '#BE123C', margin: '0 0 10px' }}>Erro</h1>
          <p style={{ color: textSecondary, margin: '0 0 16px' }}>{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{ appearance: 'none', border: 'none', borderRadius: '9999px', padding: '8px 18px', backgroundColor: ACCENT_GRADIENT, color: '#FFFFFF', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}
          >
            Recarregar
          </button>
        </div>
      </div>
    )
  }

  const searchInputStyle: React.CSSProperties = {
    width: '100%',
    boxSizing: 'border-box',
    padding: '12px 16px',
    borderRadius: '14px',
    border: '1px solid rgba(156, 123, 67, 0.35)',
    backgroundColor: isDarkMode ? '#1C1A18' : '#F2EFE9',
    color: isDarkMode ? '#EAE6DF' : '#2C2621',
    fontSize: '14px',
    marginBottom: '12px',
    outline: 'none',
  }

  const selectStyle: React.CSSProperties = {
    padding: '9px 14px',
    borderRadius: '12px',
    border: '1px solid rgba(156, 123, 67, 0.35)',
    backgroundColor: isDarkMode ? '#1C1A18' : '#F2EFE9',
    color: isDarkMode ? '#EAE6DF' : '#2C2621',
    fontSize: '14px',
    fontWeight: 500,
    cursor: 'pointer',
    maxWidth: '100%',
  }

  const navButtonStyle: React.CSSProperties = {
    appearance: 'none',
    border: '1px solid rgba(156, 123, 67, 0.35)',
    borderRadius: '9999px',
    padding: '8px 18px',
    fontSize: '13px',
    fontWeight: 600,
    backgroundColor: isDarkMode ? '#1C1A18' : '#F2EFE9',
    color: isDarkMode ? '#EAE6DF' : '#2C2621',
    cursor: 'pointer',
  }

  const copyButtonStyle: React.CSSProperties = {
    appearance: 'none',
    border: 'none',
    borderRadius: '9999px',
    padding: '4px 12px',
    fontSize: '12px',
    fontWeight: 600,
    backgroundColor: 'rgba(156, 123, 67, 0.16)',
    color: isDarkMode ? '#E0B866' : '#7A5E2E',
    cursor: 'pointer',
  }

  const badgeStyle: React.CSSProperties = {
    color: '#9C7B43',
    fontSize: '14px',
    fontWeight: 700,
  }

  const readingCardStyle: React.CSSProperties = {
    backgroundColor: isDarkMode ? '#1C1A18' : '#F2EFE9',
    borderRadius: '20px',
    padding: '24px',
    border: '1px solid rgba(156, 123, 67, 0.18)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.05)',
  }

  const renderParagrafo = (paragrafo: ParagrafoCatecismoCIC, key: string | number) => {
    const notas = typeof (paragrafo as any).notas === 'string' ? (paragrafo as any).notas.trim() : ''
    return (
      <div
        key={key}
        id={`paragraph-${paragrafo.numero}`}
        style={{
          borderBottom: '1px solid rgba(156, 123, 67, 0.12)',
          paddingBottom: '18px',
          marginBottom: '18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={badgeStyle}>§ {paragrafo.numero}</span>
          <button type="button" onClick={() => handleCopyParagraph(paragrafo)} style={copyButtonStyle}>
            Copiar
          </button>
        </div>
        <p style={{ fontSize: `${fontSizePx || 18}px`, lineHeight: lineHeight || 1.85, color: textColor, margin: 0, whiteSpace: 'pre-wrap' }}>
          {paragrafo.texto}
        </p>
        {notas && (
          <details style={{ marginTop: '14px', paddingTop: '10px', borderTop: '1px solid rgba(156, 123, 67, 0.12)' }}>
            <summary style={{ cursor: 'pointer', fontSize: '12px', fontWeight: 600, color: isDarkMode ? '#E0B866' : '#7A5E2E' }}>
              Notas e Referências
            </summary>
            <p style={{ fontSize: '12px', lineHeight: 1.7, color: textSecondary, margin: '10px 0 0' }}>
              {notas}
            </p>
          </details>
        )}
      </div>
    )
  }

  return (
    <div style={{ backgroundColor: isDarkMode ? '#121110' : '#FAF8F5', color: textColor, padding: '24px 16px 48px', fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
          <h2 style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: '1.5rem', fontWeight: 700, color: textColor, margin: 0 }}>
            Catecismo da Igreja Católica
          </h2>
          <span style={{ fontSize: '12px', fontWeight: 600, color: textSecondary }}>
            {partes.length} partes • {catecismo.totalParagrafos || 2865} parágrafos
          </span>
        </div>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar por número de parágrafo ou palavra-chave..."
          aria-label="Buscar por número de parágrafo ou palavra-chave"
          style={searchInputStyle}
        />

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <select
            value={activeParteIndex}
            onChange={(e) => handleParteChange(Number(e.target.value))}
            aria-label="Selecionar parte"
            style={selectStyle}
          >
            {partes.map((parte, index) => (
              <option key={index} value={index}>
                {parte.titulo || parte.nome || `Parte ${index + 1}`}
              </option>
            ))}
          </select>
          <select
            value={activeChapterIndex}
            onChange={(e) => handleChapterChange(Number(e.target.value))}
            aria-label="Selecionar capítulo"
            style={selectStyle}
          >
            {(Array.isArray(partes[activeParteIndex]?.capitulos) ? partes[activeParteIndex]!.capitulos : []).map((cap, index) => (
              <option key={index} value={index}>
                {cap.titulo || cap.nome || `Capítulo ${index + 1}`}
              </option>
            ))}
          </select>
          <button type="button" onClick={handlePrevChapter} disabled={activeParteIndex <= 0} style={{ ...navButtonStyle, opacity: activeParteIndex <= 0 ? 0.45 : 1, cursor: activeParteIndex <= 0 ? 'not-allowed' : 'pointer' }}>
            ← Anterior
          </button>
          <button type="button" onClick={handleNextChapter} disabled={activeParteIndex >= partes.length - 1} style={{ ...navButtonStyle, opacity: activeParteIndex >= partes.length - 1 ? 0.45 : 1, cursor: activeParteIndex >= partes.length - 1 ? 'not-allowed' : 'pointer' }}>
            Próximo →
          </button>
        </div>

        {searchQuery.trim() && (
          <div style={{ marginBottom: '24px' }}>
            {numericSearchResult && (
              <div style={{ marginBottom: '16px' }}>
                <p style={{ fontSize: '12px', fontWeight: 700, color: isDarkMode ? '#E0B866' : '#7A5E2E', margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Parágrafo § {numericSearchResult.paragrafo.numero}
                </p>
                <div style={readingCardStyle}>
                  {renderParagrafo(numericSearchResult.paragrafo, `numeric-${numericSearchResult.paragrafo.numero}`)}
                </div>
              </div>
            )}
            <h3 style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: '1.1rem', fontWeight: 700, color: textColor, margin: '0 0 12px' }}>
              Resultados da Busca ({searchResults.length})
            </h3>
            {searchResults.length === 0 && !numericSearchResult && (
              <p style={{ fontSize: '14px', color: textSecondary, margin: 0 }}>
                Nenhum parágrafo encontrado para "{searchQuery}".
              </p>
            )}
            <div style={readingCardStyle}>
              {searchResults.slice(0, 60).map((result, index) => (
                <div key={`${result.parteIndex}-${result.chapterIndex}-${result.paragrafo.numero}-${index}`}>
                  <p style={{ fontSize: '12px', fontWeight: 600, color: textSecondary, margin: '0 0 6px' }}>
                    {result.parte?.titulo || `Parte ${result.parteIndex + 1}`} • {result.capitulo?.titulo || result.capitulo?.nome || `Capítulo ${result.chapterIndex + 1}`}
                  </p>
                  {renderParagrafo(result.paragrafo, `search-${index}`)}
                </div>
              ))}
            </div>
            {searchResults.length > 60 && (
              <p style={{ fontSize: '12px', color: textSecondary, textAlign: 'center' }}>
                Mostrando os primeiros 60 resultados. Refine a busca para ver mais.
              </p>
            )}
          </div>
        )}

        {!searchQuery.trim() && flatChaptersOfParte.map((flatChapter, flatIndex) => {
          const parte = partes[flatChapter.parteIndex]
          const capitulos = Array.isArray(parte?.capitulos) ? parte.capitulos : []
          const capitulo = capitulos[flatChapter.chapterIndex]
          const paragrafos = Array.isArray(capitulo?.paragrafos) ? capitulo.paragrafos : []
          return (
            <section key={`${flatChapter.parteIndex}-${flatChapter.chapterIndex}-${flatIndex}`} style={{ marginBottom: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', paddingBottom: '12px', marginBottom: '16px', borderBottom: `1px solid ${borderColor}` }}>
                <h3 style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: '1.1rem', fontWeight: 700, color: textColor, margin: 0 }}>
                  {capitulo?.titulo || capitulo?.nome || `Capítulo ${flatChapter.chapterIndex + 1}`}
                </h3>
                <span style={{ fontSize: '12px', fontWeight: 600, color: textSecondary }}>
                  {parte?.titulo || `Parte ${flatChapter.parteIndex + 1}`}
                </span>
              </div>
              <div style={readingCardStyle}>
                {paragrafos.map((paragrafo, parIndex) => renderParagrafo(paragrafo, `${flatChapter.parteIndex}-${flatChapter.chapterIndex}-${parIndex}`))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
