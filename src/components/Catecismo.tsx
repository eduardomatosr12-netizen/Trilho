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
    const reference = `Catecismo da Igreja Cat?lica, ? ${paragrafo.numero}`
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
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-800">
        <div className="text-center p-8 bg-white dark:bg-gray-700 rounded-lg shadow-md">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-500 dark:border-gray-300 mx-auto mb-4"></div>
          <p className="text-lg font-medium text-gray-700 dark:text-gray-300">Carregando o Catecismo...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-800">
        <div className="text-center p-8 bg-white dark:bg-gray-700 rounded-lg shadow-md">
          <h1 className="text-xl font-bold text-red-600 dark:text-red-400">Erro</h1>
          <p className="text-gray-600 dark:text-gray-300">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Recarregar
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen py-8 px-4 bg-${isDarkMode ? 'dark' : 'light'} card-bg-light rounded-lg shadow-lg`}>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Catecismo</h1>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevChapter}
                className="px-3 py-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md text-sm"
              >
                Anterior
              </button>
              <button
                onClick={handleNextChapter}
                className="px-3 py-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md text-sm"
              >
                Próximo
              </button>
            </div>
          </div>

          <div className="flex justify-between items-center mb-4">
            <div className="w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar parágrafo ou palavra-chave"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-700 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400"
                aria-label="Buscar parágrafo ou palavra-chave"
              />
            </div>
            <div className="flex items-center gap-2">
              <select
                value={activeParteIndex}
                onChange={(e) => handleParteChange(Number(e.target.value))}
                className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-700 dark:text-gray-200"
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
                className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-700 dark:text-gray-200"
              >
                {(Array.isArray(partes[activeParteIndex]?.capitulos) ? partes[activeParteIndex]!.capitulos : []).map((cap, index) => (
                  <option key={index} value={index}>
                    {cap.titulo || cap.nome || `Cap??tulo ${index + 1}`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {flatChaptersOfParte.map((flatChapter, flatIndex) => {
              const parte = partes[flatChapter.parteIndex]
              const capitulos = Array.isArray(parte?.capitulos) ? parte.capitulos : []
              const capitulo = capitulos[flatChapter.chapterIndex]

              return (
                <div
                  key={flatIndex}
                  className={`mb-4 rounded-lg overflow-hidden shadow-sm transition-all duration-300 ${
                    flatIndex === currentFlatIndex ? 'border-2 border-indigo-500 dark:border-indigo-300' : 'border-b-0'
                  }`}
                >
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {parte?.nome} • Capítulo {capitulo?.nome}
                      </h3>
                      <span className="inline-flex items-center px-2 py-1 border border-gray-200 dark:border-gray-700 text-xs font-medium rounded-full ${
                        flatIndex === currentFlatIndex ? 'bg-indigo-50 dark:bg-indigo-800 text-indigo-800 dark:text-indigo-200' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                      }">
                        {flatChapter.parteIndex + 1}
                      </span>
                    </div>

                    <div
                      id={`chapter-${flatChapter.parteIndex}-${flatChapter.chapterIndex}`}
                      className="mt-2 text-gray-700 dark:text-gray-300 line-height-relaxed"
                    >
                      {(Array.isArray(capitulo?.paragrafos) ? capitulo.paragrafos : []).map((paragrafo, parIndex) => (
                        <div
                          key={parIndex}
                          className={`mb-2 rounded-lg p-2 cursor-pointer ${
                            selectedParagrafo?.parteIndex === flatChapter.parteIndex &&
                            selectedParagrafo?.chapterIndex === flatChapter.chapterIndex &&
                            selectedParagrafo?.numero === paragrafo.numero ? 'bg-indigo-50 dark:bg-indigo-800 text-indigo-800 dark:text-indigo-200' : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                          }`}
                          onClick={() => setSelectedParagrafo({ parteIndex: flatChapter.parteIndex, chapterIndex: flatChapter.chapterIndex, numero: paragrafo.numero })}
                        >
                          <p className="text-gray-600 dark:text-gray-300 line-clamp-3">{paragrafo.texto}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs font-light text-gray-500 dark:text-gray-400">
                              § {paragrafo.numero}
                            </span>
                            <button
                              onClick={() => handleCopyParagraph(paragrafo)}
                              className="text-indigo-600 hover:text-indigo-800 text-xs"
                            >
                              Copiar
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}

            {searchResults.length > 0 && (
              <div className="mt-6">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Resultados da Busca</h2>
                <div className="mt-2">
                  {searchResults.map((result, index) => (
                    <div
                      key={index}
                      className={`mb-3 rounded-lg overflow-hidden shadow-sm transition-all duration-300 ${
                        index === 0 && numericSearchResult ? 'border-2 border-indigo-500 dark:border-indigo-300' : 'border-b-0'
                      }`}
                    >
                      <div className="p-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {result.parteIndex + 1} - Capítulo {result.capitulo?.nome}
                          </h4>
                          <span className="inline-flex items-center px-2 py-1 border border-gray-200 dark:border-gray-700 text-xs font-medium rounded-full ${
                            index === 0 && numericSearchResult ? 'bg-indigo-50 dark:bg-indigo-800 text-indigo-800 dark:text-indigo-200' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                          }">
                            {result.paragrafo.numero}
                          </span>
                        </div>
                        <p className="mt-2 text-gray-600 dark:text-gray-300 line-clamp-3">{result.paragrafo.texto}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs font-light text-gray-500 dark:text-gray-400">
                            {result.parteIndex + 1} - Capítulo {result.capitulo?.nome}
                          </span>
                          <button
                            onClick={() => setSelectedParagrafo({ parteIndex: result.parteIndex, chapterIndex: result.chapterIndex, numero: result.paragrafo.numero })}
                            className="text-indigo-600 hover:text-indigo-800 text-xs"
                          >
                            Selecionar
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}