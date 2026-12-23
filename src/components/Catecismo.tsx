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
  const readingCardRef = useRef<HTMLDivElement>(null)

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
    transition: 'background-color 0.3s, color 0.3s, border-color 0.3s, box-shadow 0.3s',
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

  function normalizeText(value: string): string {
    return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  }

  function formatParteLabel(parteIndex: number, parte?: ParteCatecismoCIC): string {
    const ordinals = ['1ª', '2ª', '3ª', '4ª', '5ª']
    return `${ordinals[parteIndex] || `${parteIndex + 1}ª`} Parte${parte?.titulo ? ` — ${parte.titulo.replace(/^(Primeira|Segunda|Terceira|Quarta|Quinta) Parte\s*[—-]\s*/i, '')}` : ''}`
  }

  const numericQuery = useMemo(() => {
    const match = /^§?\s*(\d+)\s*$/.exec(searchQuery.trim())
    return match ? parseInt(match[1], 10) : null
  }, [searchQuery])

  const numericSearchResult = useMemo(() => {
    if (numericQuery === null) return null
    const found = findParagrafoByNumber(numericQuery)
    if (!found) return null
    const parte = partes[found.parteIndex]
    const capitulos = Array.isArray(parte?.capitulos) ? parte.capitulos : []
    const capitulo = capitulos[found.chapterIndex]
    return parte && capitulo ? { ...found, parte, capitulo } : null
  }, [numericQuery, partes])

  const searchResults = useMemo(() => {
    const q = normalizeText(searchQuery.trim())
    if (numericQuery !== null || q.length < 2) return []

    const results: Array<{ parteIndex: number; chapterIndex: number; paragrafo: ParagrafoCatecismoCIC; parte: ParteCatecismoCIC; capitulo: CapituloCatecismoCIC }> = []
    partes.forEach((parte, pi) => {
      const capitulos = Array.isArray(parte?.capitulos) ? parte.capitulos : []
      capitulos.forEach((cap, ci) => {
        const paragrafos = Array.isArray(cap?.paragrafos) ? cap.paragrafos : []
        paragrafos.forEach((par) => {
          if (normalizeText(par.texto).includes(q)) {
            results.push({ parteIndex: pi, chapterIndex: ci, paragrafo: par, parte, capitulo: cap })
          }
        })
      })
    })
    return results
  }, [searchQuery, numericQuery, partes])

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
    const found = findParagrafoByNumber(selectedParagrafo.numero)
    if (found) {
      const element = document.getElementById(`paragraph-${found.paragrafo.numero}`)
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

  const safeParteIndex = partes[activeParteIndex] ? activeParteIndex : 0
  const currentParte: ParteCatecismoCIC | undefined = partes[safeParteIndex]
  const currentCapitulos = Array.isArray(currentParte?.capitulos) ? currentParte.capitulos : []
  const currentChapter: CapituloCatecismoCIC | undefined = currentCapitulos[activeChapterIndex] || currentCapitulos[0]
  const currentParagrafos: ParagrafoCatecismoCIC[] = Array.isArray(currentChapter?.paragrafos) ? currentChapter.paragrafos : []

  const handlePrevChapter = useCallback(() => {
    const prev = allChapters[currentFlatIndex - 1]
    if (!prev) return
    setActiveParteIndex(prev.parteIndex)
    setActiveChapterIndex(prev.chapterIndex)
    setSelectedParagrafo(null)
    setParteDropdownOpen(false)
    setChapterDropdownOpen(false)
    setSearchQuery('')
  }, [allChapters, currentFlatIndex])

  const handleNextChapter = useCallback(() => {
    const next = allChapters[currentFlatIndex + 1]
    if (!next) return
    setActiveParteIndex(next.parteIndex)
    setActiveChapterIndex(next.chapterIndex)
    setSelectedParagrafo(null)
    setParteDropdownOpen(false)
    setChapterDropdownOpen(false)
    setSearchQuery('')
  }, [allChapters, currentFlatIndex])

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

  useEffect(() => {
    if (readingCardRef.current) {
      readingCardRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [activeParteIndex, activeChapterIndex, searchQuery])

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
            style={{ appearance: 'none', border: 'none', borderRadius: '9999px', padding: '10px 18px', minHeight: '40px', backgroundColor: ACCENT_GRADIENT, color: '#FFFFFF', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer' }}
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
    padding: '10px 18px',
    minHeight: '40px',
    fontSize: '0.9rem',
    fontWeight: 600,
    backgroundColor: isDarkMode ? '#1C1A18' : '#F2EFE9',
    color: isDarkMode ? '#EAE6DF' : '#2C2621',
    cursor: 'pointer',
  }

  const copyButtonStyle: React.CSSProperties = {
    appearance: 'none',
    border: 'none',
    borderRadius: '9999px',
    padding: '10px 14px',
    minHeight: '40px',
    fontSize: '0.85rem',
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
          placeholder="Buscar por número de parágrafo ou palavra-chave…"
          aria-label="Buscar por número de parágrafo ou palavra-chave"
          inputMode="search"
          autoComplete="off"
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
          <button type="button" onClick={handlePrevChapter} disabled={currentFlatIndex <= 0} style={{ ...navButtonStyle, opacity: currentFlatIndex <= 0 ? 0.45 : 1, cursor: currentFlatIndex <= 0 ? 'not-allowed' : 'pointer' }}>
            ← Anterior
          </button>
          <button type="button" onClick={handleNextChapter} disabled={currentFlatIndex >= allChapters.length - 1} style={{ ...navButtonStyle, opacity: currentFlatIndex >= allChapters.length - 1 ? 0.45 : 1, cursor: currentFlatIndex >= allChapters.length - 1 ? 'not-allowed' : 'pointer' }}>
            Próximo →
          </button>
        </div>

        {searchQuery.trim() && numericQuery !== null && (
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', marginBottom: '14px' }}>
              <p style={{ fontSize: '12px', fontWeight: 700, color: isDarkMode ? '#E0B866' : '#7A5E2E', margin: 0 }}>
                {numericSearchResult
                  ? `${formatParteLabel(numericSearchResult.parteIndex, numericSearchResult.parte)} › ${numericSearchResult.capitulo?.titulo || numericSearchResult.capitulo?.nome || `Capítulo ${numericSearchResult.chapterIndex + 1}`}`
                  : `Nenhum parágrafo § ${numericQuery} encontrado`}
              </p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {numericSearchResult && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveParteIndex(numericSearchResult.parteIndex)
                      setActiveChapterIndex(numericSearchResult.chapterIndex)
                      setSelectedParagrafo(null)
                      setSearchQuery('')
                    }}
                    style={copyButtonStyle}
                  >
                    Abrir capítulo completo
                  </button>
                )}
                <button type="button" onClick={() => setSearchQuery('')} style={navButtonStyle}>
                  Limpar filtro (×)
                </button>
              </div>
            </div>
            {numericSearchResult ? (
              <div ref={readingCardRef} style={readingCardStyle}>
                {renderParagrafo(numericSearchResult.paragrafo, `numeric-${numericSearchResult.paragrafo.numero}`)}
              </div>
            ) : (
              <div style={readingCardStyle}>
                <p style={{ fontSize: '14px', color: textSecondary, margin: 0 }}>
                  Nenhum parágrafo encontrado para "{searchQuery}".
                </p>
              </div>
            )}
          </div>
        )}

        {searchQuery.trim() && numericQuery === null && (
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', marginBottom: '14px' }}>
              <h3 style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: '1.1rem', fontWeight: 700, color: textColor, margin: 0 }}>
                {searchQuery.trim().length < 2
                  ? 'Digite pelo menos 2 caracteres ou um número de parágrafo'
                  : `${searchResults.length} ${searchResults.length === 1 ? 'parágrafo encontrado' : 'parágrafos encontrados'} para '${searchQuery.trim()}'`}
              </h3>
              <button type="button" onClick={() => setSearchQuery('')} style={navButtonStyle}>
                Limpar filtro (×)
              </button>
            </div>
            {searchQuery.trim().length >= 2 && (
              <div ref={readingCardRef} style={readingCardStyle}>
                {searchResults.length === 0 ? (
                  <p style={{ fontSize: '14px', color: textSecondary, margin: 0 }}>
                    Nenhum parágrafo encontrado para "{searchQuery}".
                  </p>
                ) : (
                  searchResults.map((result, index) => (
                    <div key={`${result.parteIndex}-${result.chapterIndex}-${result.paragrafo.numero}-${index}`}>
                      <p style={{ fontSize: '12px', fontWeight: 600, color: textSecondary, margin: '0 0 6px' }}>
                        {formatParteLabel(result.parteIndex, result.parte)} › {result.capitulo?.titulo || result.capitulo?.nome || `Capítulo ${result.chapterIndex + 1}`}
                      </p>
                      {renderParagrafo(result.paragrafo, `search-${index}`)}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}

        {!searchQuery.trim() && (
          <section style={{ marginBottom: '28px' }}>
            <div ref={readingCardRef} style={readingCardStyle}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', paddingBottom: '14px', marginBottom: '18px', borderBottom: '1px solid rgba(156, 123, 67, 0.18)' }}>
                <h3 style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: '1.1rem', fontWeight: 700, color: textColor, margin: 0 }}>
                  {currentChapter?.titulo || currentChapter?.nome || `Capítulo ${activeChapterIndex + 1}`}
                </h3>
                <span style={{ display: 'inline-flex', alignItems: 'center', borderRadius: '9999px', padding: '4px 12px', backgroundColor: 'rgba(156, 123, 67, 0.15)', color: isDarkMode ? '#E0B866' : '#7A5E2E', fontSize: '12px', fontWeight: 600 }}>
                  {currentParagrafos.length > 0
                    ? `§§ ${currentParagrafos[0].numero} a ${currentParagrafos[currentParagrafos.length - 1].numero} • ${currentParagrafos.length} ${currentParagrafos.length === 1 ? 'parágrafo' : 'parágrafos'}`
                    : 'Nenhum parágrafo'}
                </span>
              </div>
              {currentParagrafos.map((paragrafo, parIndex) => renderParagrafo(paragrafo, `${safeParteIndex}-${activeChapterIndex}-${parIndex}`))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
