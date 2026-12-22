import React, { useState, useMemo, useCallback, useEffect } from 'react'
import { CATECISMO_PARTES, type ParteCatecismo, type CapituloCatecismo, type ParagrafoCatecismo } from '@/data/catecismo'
import { DOCUMENTOS_PAPAIS, type DocumentoPapal, type SecaoDocumento, type TipoDocumentoPapal } from '@/data/documentos-papais'

const DOC_TITLE = 'Estudo'
const DOC_SUBTITLE = 'Formação católica: Catecismo da Igreja Católica (CIC) e Documentos e Bulas Papais'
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

const FONT_SIZE_KEY = 'estudo_font_size'
const FONT_MIN = 14
const FONT_MAX = 24
const FONT_STEP = 2
const FONT_DEFAULT = 18

const TIPOS_FILTRO: Array<'Todos' | TipoDocumentoPapal> = [
  'Todos',
  'Bula Papal',
  'Constituição Apostólica',
  'Constituição Dogmática',
  'Carta Encíclica',
]

export default function Estudo() {
  /* ============ ABAS INTERNAS ============ */
  const [activeTab, setActiveTab] = useState<'catecismo' | 'documentos'>('catecismo')

  /* ============ ESTADO DO CATECISMO ============ */
  const [activeParteId, setActiveParteId] = useState<string>('parte1')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedVerseId, setSelectedVerseId] = useState<string | null>(null)

  /* ============ ESTADO DOS DOCUMENTOS PAPAIS ============ */
  const [docSearchQuery, setDocSearchQuery] = useState('')
  const [docTypeFilter, setDocTypeFilter] = useState<'Todos' | TipoDocumentoPapal>('Todos')
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null)

  /* ============ TAMANHO DA FONTE (A- / A+) ============ */
  const [fontSizePx, setFontSizePx] = useState<number>(() => {
    if (typeof window === 'undefined') return FONT_DEFAULT
    const saved = parseInt(window.localStorage.getItem(FONT_SIZE_KEY) || '', 10)
    return !isNaN(saved) && saved >= FONT_MIN && saved <= FONT_MAX ? saved : FONT_DEFAULT
  })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(FONT_SIZE_KEY, String(fontSizePx))
    }
  }, [fontSizePx])

  const activeParte = CATECISMO_PARTES.find((p) => p.id === activeParteId) || CATECISMO_PARTES[0]

  // Busca inteligente: filtra por número (§ 1324) ou por texto nos títulos e parágrafos
  const searchResults = useMemo(() => {
    const q = searchQuery.trim()
    if (!q) return []

    // Se for um número, buscar parágrafo específico
    const asNumber = parseInt(q, 10)
    if (!isNaN(asNumber)) {
      const found: { parte: ParteCatecismo; capitulo: CapituloCatecismo; paragrafo: ParagrafoCatecismo }[] = []
      for (const parte of CATECISMO_PARTES) {
        for (const cap of parte.capitulos) {
          const p = cap.paragrafos.find((par) => par.numero === asNumber)
          if (p) {
            found.push({ parte, capitulo: cap, paragrafo: p })
          }
        }
      }
      return found
    }

    // Busca por texto em títulos e textos
    const qLower = q.toLowerCase()
    const found2: { parte: ParteCatecismo; capitulo: CapituloCatecismo; paragrafo: ParagrafoCatecismo }[] = []
    for (const parte of CATECISMO_PARTES) {
      for (const cap of parte.capitulos) {
        for (const p of cap.paragrafos) {
          const haystack = `${p.titulo ?? ''} ${p.texto}`.toLowerCase()
          if (haystack.includes(qLower)) {
            found2.push({ parte, capitulo: cap, paragrafo: p })
          }
        }
      }
    }
    return found2
  }, [searchQuery])

  /* ============ FILTRO E BUSCA DOS DOCUMENTOS PAPAIS ============ */
  const filteredDocs = useMemo(() => {
    const q = docSearchQuery.trim().toLowerCase()
    return DOCUMENTOS_PAPAIS.filter((doc) => {
      if (docTypeFilter !== 'Todos' && doc.tipo !== docTypeFilter) return false
      if (!q) return true
      const haystack = `${doc.tituloLatim} ${doc.tituloPortugues} ${doc.papa} ${doc.ano} ${doc.temaCentral}`.toLowerCase()
      return haystack.includes(q)
    }).sort((a, b) => a.ano - b.ano)
  }, [docSearchQuery, docTypeFilter])

  const selectedDoc: DocumentoPapal | null = selectedDocId
    ? DOCUMENTOS_PAPAIS.find((d) => d.id === selectedDocId) || null
    : null

  const handleCopyParagraph = useCallback(
    (numero: number, texto: string, parteTitulo: string) => {
      const content = `(CIC § ${numero}) ${parteTitulo}\n\n${texto}`
      navigator.clipboard.writeText(content).catch(() => {
        // falha silenciosa
      })
    },
    []
  )

  const handleCopyCitation = useCallback((doc: DocumentoPapal, secao: SecaoDocumento) => {
    const tipoReferencia = doc.tipo === 'Bula Papal' ? 'Bula' : doc.tipo
    const referencia = `${doc.papa}, ${tipoReferencia} ${doc.tituloLatim} (${doc.dataPromulgacao})`
    const content = `${referencia}\n\n${secao.texto}`
    navigator.clipboard.writeText(content).catch(() => {
      // falha silenciosa
    })
  }, [])

  const isDarkMode =
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')

  const cardBg = isDarkMode ? CARD_BG_DARK : CARD_BG_LIGHT
  const textColor = isDarkMode ? TEXT_DARK : TEXT_LIGHT
  const textSecondary = isDarkMode ? TEXT_SECONDARY_DARK : TEXT_SECONDARY_LIGHT
  const borderColor = isDarkMode ? BORDER_DARK : BORDER_LIGHT

  const lineHeight = 1.85

  const fontLabel = fontSizePx <= 16 ? 'Pequena' : fontSizePx <= 20 ? 'Normal' : 'Grande'
  const canDecrease = fontSizePx > FONT_MIN
  const canIncrease = fontSizePx < FONT_MAX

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

  const copyBtnStyle: React.CSSProperties = {
    appearance: 'none',
    border: 'none',
    borderRadius: '9999px',
    padding: '6px 12px',
    fontSize: '11px',
    fontWeight: '700',
    backgroundColor: 'rgba(156, 123, 67, 0.14)',
    color: isDarkMode ? '#FDA4AF' : '#BE123C',
    cursor: 'pointer',
    marginTop: '6px',
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '24px',
        minHeight: '100vh',
        backgroundColor: isDarkMode ? '#121110' : '#FAF8F5',
        color: textColor,
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* ============ CABEÇALHO DA TELA ============ */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          marginBottom: '8px',
        }}
      >
        <h1
          style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: '2.25rem',
            fontWeight: '700',
            color: textColor,
            margin: 0,
            letterSpacing: '-0.01em',
          }}
        >
          {DOC_TITLE}
        </h1>
        <p
          style={{
            fontSize: '1rem',
            color: textSecondary,
            margin: 0,
          }}
        >
          {DOC_SUBTITLE}
        </p>
      </div>

      {/* Controles de fonte (A- / A+) alinhados à direita */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '24px',
          paddingTop: '16px',
          borderTop: `1px solid ${borderColor}`,
        }}
      >
        <button
          type="button"
          onClick={() => setFontSizePx((s) => Math.max(FONT_MIN, s - FONT_STEP))}
          disabled={!canDecrease}
          aria-label="Diminuir tamanho da fonte"
          style={{
            width: '2.25rem',
            height: '2.25rem',
            minWidth: '2.25rem',
            borderRadius: '9999px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 0,
            background: cardBg,
            border: `1px solid ${borderColor}`,
            color: textColor,
            fontFamily: 'inherit',
            fontSize: '1rem',
            fontWeight: '700',
            cursor: canDecrease ? 'pointer' : 'not-allowed',
            opacity: canDecrease ? 1 : 0.4,
            transition: 'background-color 0.3s, color 0.3s, border-color 0.3s, opacity 0.3s',
          }}
        >
          A-
        </button>
        <span
          style={{
            fontSize: '0.85rem',
            fontWeight: '700',
            color: textSecondary,
            minWidth: '64px',
            textAlign: 'center',
            whiteSpace: 'nowrap',
          }}
        >
          {fontLabel}
        </span>
        <button
          type="button"
          onClick={() => setFontSizePx((s) => Math.min(FONT_MAX, s + FONT_STEP))}
          disabled={!canIncrease}
          aria-label="Aumentar tamanho da fonte"
          style={{
            width: '2.25rem',
            height: '2.25rem',
            minWidth: '2.25rem',
            borderRadius: '9999px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 0,
            background: cardBg,
            border: `1px solid ${borderColor}`,
            color: textColor,
            fontFamily: 'inherit',
            fontSize: '1rem',
            fontWeight: '700',
            cursor: canIncrease ? 'pointer' : 'not-allowed',
            opacity: canIncrease ? 1 : 0.4,
            transition: 'background-color 0.3s, color 0.3s, border-color 0.3s, opacity 0.3s',
          }}
        >
          A+
        </button>
      </div>

      {/* ============ ABAS INTERNAS: CATECISMO / DOCUMENTOS PAPAIS ============ */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '8px',
        }}
      >
        {(
          [
            { id: 'catecismo', label: 'Catecismo (CIC)' },
            { id: 'documentos', label: 'Documentos e Bulas Papais' },
          ] as const
        ).map((aba) => {
          const isActive = activeTab === aba.id
          return (
            <button
              key={aba.id}
              type="button"
              onClick={() => setActiveTab(aba.id)}
              style={{
                ...pillBaseStyle,
                background: isActive ? ACCENT_GRADIENT : cardBg,
                border: `1px solid ${isActive ? ACCENT_END : borderColor}`,
                color: isActive ? '#fff' : textSecondary,
                boxShadow: isActive
                  ? '0 4px 12px rgba(156, 123, 67, 0.35)'
                  : 'inset 0 2px 4px rgba(44, 38, 33, 0.04)',
              }}
            >
              {aba.label}
            </button>
          )
        })}
      </div>

      {/* ====================================================================
          ABA: CATECISMO DA IGREJA CATÓLICA (conteúdo intacto)
         ==================================================================== */}
      {activeTab === 'catecismo' && (
        <>
          {/* ============ BARRA DE BUSCA INTELIGENTE ============ */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: cardBg,
              border: `1px solid ${borderColor}`,
              borderRadius: '16px',
              padding: '10px 14px',
              boxShadow: 'inset 0 2px 4px rgba(44, 38, 33, 0.04)',
              width: '100%',
              maxWidth: '700px',
              marginBottom: '24px',
            }}
          >
            <span style={{ fontSize: '1.2rem', color: textSecondary }}>🔍</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por tema (ex: Eucaristia, Confissão) ou número do parágrafo (ex: 1324)..."
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                background: 'transparent',
                color: textColor,
                fontSize: '0.95rem',
                fontFamily: 'inherit',
              }}
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: textSecondary,
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  padding: 0,
                  lineHeight: 1,
                }}
              >
                ×
              </button>
            )}
          </div>

          {/* Resultados da busca (quando há query) */}
          {searchQuery.trim() && (
            <div
              style={{
                background: cardBg,
                border: `1px solid ${borderColor}`,
                borderRadius: '24px',
                padding: '24px',
                boxShadow: '0 10px 30px rgba(44, 38, 33, 0.06), inset 0 2px 4px rgba(44, 38, 33, 0.04)',
                marginBottom: '24px',
              }}
            >
              <h2
                style={{
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: textColor,
                  margin: '0 0 16px',
                }}
              >
                Resultados da busca{searchResults.length > 0 ? ` (${searchResults.length})` : ''}
              </h2>
              {searchResults.length === 0 ? (
                <p style={{ color: textSecondary, fontSize: '0.95rem', margin: 0 }}>
                  Nenhum parágrafo encontrado para "{searchQuery}".
                </p>
              ) : (
                searchResults.map(({ parte, capitulo, paragrafo }) => (
                  <div
                    key={`${parte.id}-${capitulo.id}-${paragrafo.numero}`}
                    style={{
                      background: selectedVerseId === `${parte.id}-${paragrafo.numero}` ? '#E7E2DA' : 'transparent',
                      borderRadius: '12px',
                      padding: '12px 16px',
                      marginBottom: '10px',
                      cursor: 'pointer',
                      border: `1px solid ${borderColor}`,
                      transition: 'background-color 0.2s',
                    }}
                    onClick={() => {
                      setActiveParteId(parte.id)
                      setSelectedVerseId(`${parte.id}-${paragrafo.numero}`)
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        background: ACCENT_GRADIENT,
                        color: '#fff',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        padding: '2px 8px',
                        borderRadius: '999px',
                        marginBottom: '6px',
                      }}
                    >
                      § {paragrafo.numero}
                    </span>
                    <h3
                      style={{
                        fontFamily: 'Georgia, "Times New Roman", serif',
                        fontSize: '1.05rem',
                        fontWeight: '700',
                        color: textColor,
                        margin: '0 0 6px',
                      }}
                    >
                      {paragrafo.titulo || capitulo.titulo}
                    </h3>
                    <p style={{ fontSize: '0.95rem', lineHeight: lineHeight, color: textColor, margin: 0 }}>
                      {paragrafo.texto}
                    </p>
                    <small
                      style={{
                        color: textSecondary,
                        fontSize: '0.8rem',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        display: 'block',
                        marginTop: '6px',
                      }}
                    >
                      {parte.titulo} &gt; {capitulo.titulo}
                    </small>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ============ SELETOR DAS 4 PARTES ============ */}
          <div
            style={{
              display: 'flex',
              gap: '10px',
              flexWrap: 'wrap',
              marginBottom: '24px',
            }}
          >
            {CATECISMO_PARTES.map((parte) => {
              const isActive = activeParteId === parte.id
              return (
                <button
                  key={parte.id}
                  type="button"
                  onClick={() => {
                    setActiveParteId(parte.id)
                    setSelectedVerseId(null)
                  }}
                  style={{
                    ...pillBaseStyle,
                    background: isActive ? ACCENT_GRADIENT : cardBg,
                    border: `1px solid ${isActive ? ACCENT_END : borderColor}`,
                    color: isActive ? '#fff' : textSecondary,
                    boxShadow: isActive ? '0 4px 12px rgba(156, 123, 67, 0.35)' : 'inset 0 2px 4px rgba(44, 38, 33, 0.04)',
                  }}
                >
                  {parte.numero}
                </button>
              )
            })}
          </div>

          {/* ============ LEITURA DOS CAPÍTULOS E PARÁGRAFOS ============ */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            {activeParte.capitulos.map((capitulo) => {
              return (
                <div
                  key={capitulo.id}
                  style={{
                    background: cardBg,
                    border: `1px solid ${borderColor}`,
                    borderRadius: '24px',
                    padding: '24px',
                    boxShadow: '0 10px 30px rgba(44, 38, 33, 0.06), inset 0 2px 4px rgba(44, 38, 33, 0.04)',
                  }}
                >
                  <h2
                    style={{
                      fontFamily: 'Georgia, "Times New Roman", serif',
                      fontSize: '1.25rem',
                      fontWeight: '700',
                      color: textColor,
                      margin: '0 0 20px',
                      paddingBottom: '12px',
                      borderBottom: `1px solid ${borderColor}`,
                    }}
                  >
                    {capitulo.titulo}
                  </h2>
                  {capitulo.paragrafos.map((paragrafo) => {
                    const isSelected = selectedVerseId === `${activeParte.id}-${paragrafo.numero}`
                    return (
                      <div
                        key={paragrafo.numero}
                        style={{
                          background: isSelected ? '#E7E2DA' : 'transparent',
                          borderRadius: '12px',
                          padding: '14px 18px',
                          marginBottom: '12px',
                          cursor: 'pointer',
                          border: `1px solid ${borderColor}`,
                          transition: 'background-color 0.2s',
                        }}
                        onClick={() => setSelectedVerseId(`${activeParte.id}-${paragrafo.numero}`)}
                      >
                        <span
                          style={{
                            display: 'inline-block',
                            background: ACCENT_GRADIENT,
                            color: '#fff',
                            fontSize: '0.75rem',
                            fontWeight: '700',
                            padding: '2px 8px',
                            borderRadius: '999px',
                            marginBottom: '6px',
                          }}
                        >
                          § {paragrafo.numero}
                        </span>
                        {paragrafo.titulo && (
                          <h3
                            style={{
                              fontFamily: 'Georgia, "Times New Roman", serif',
                              fontSize: '1.05rem',
                              fontWeight: '700',
                              color: textColor,
                              margin: '0 0 8px',
                            }}
                          >
                            {paragrafo.titulo}
                          </h3>
                        )}
                        <p
                          style={{
                            fontSize: `${fontSizePx}px`,
                            lineHeight,
                            color: textColor,
                            margin: '0 0 10px',
                            fontFamily: 'Georgia, "Times New Roman", serif',
                          }}
                        >
                          {paragrafo.texto}
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleCopyParagraph(paragrafo.numero, paragrafo.texto, parte.titulo)
                          }}
                          style={copyBtnStyle}
                        >
                          Copiar
                        </button>
                      </div>
                    )
                  })}
                </div>
              )
            })}
          </div>
        </>
      )}

      {/* ====================================================================
          ABA: DOCUMENTOS E BULAS PAPAIS
         ==================================================================== */}
      {activeTab === 'documentos' && (
        selectedDoc ? (
          /* ============ VISÃO DE LEITURA DETALHADA ============ */
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            <div>
              <button
                type="button"
                onClick={() => setSelectedDocId(null)}
                style={{
                  appearance: 'none',
                  border: `1px solid ${borderColor}`,
                  borderRadius: '32px',
                  padding: '10px 18px',
                  background: cardBg,
                  color: textColor,
                  fontFamily: 'inherit',
                  fontSize: '0.9rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'background-color 0.3s, color 0.3s, border-color 0.3s',
                  boxShadow: 'inset 0 2px 4px rgba(44, 38, 33, 0.04)',
                }}
              >
                ← Voltar aos Documentos
              </button>
            </div>

            {/* Cabeçalho documental completo */}
            <div
              style={{
                background: cardBg,
                border: `1px solid ${borderColor}`,
                borderRadius: '24px',
                padding: '28px',
                boxShadow: '0 10px 30px rgba(44, 38, 33, 0.06), inset 0 2px 4px rgba(44, 38, 33, 0.04)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  flexWrap: 'wrap',
                  marginBottom: '16px',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    background: ACCENT_GRADIENT,
                    color: '#fff',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    padding: '4px 12px',
                    borderRadius: '999px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                  }}
                >
                  {selectedDoc.tipo}
                </span>
                <span
                  style={{
                    display: 'inline-block',
                    background: 'rgba(156, 123, 67, 0.12)',
                    color: ACCENT_START,
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    padding: '4px 12px',
                    borderRadius: '999px',
                  }}
                >
                  {selectedDoc.temaCentral}
                </span>
              </div>

              <h2
                style={{
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  fontSize: '1.9rem',
                  fontWeight: '700',
                  color: textColor,
                  margin: '0 0 6px',
                  letterSpacing: '-0.01em',
                }}
              >
                {selectedDoc.tituloLatim}
              </h2>
              <p
                style={{
                  fontSize: '1.05rem',
                  color: textSecondary,
                  margin: '0 0 18px',
                  fontStyle: 'italic',
                }}
              >
                {selectedDoc.tituloPortugues}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                  flexWrap: 'wrap',
                  paddingBottom: '18px',
                  borderBottom: `1px solid ${borderColor}`,
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.9rem',
                    color: textSecondary,
                    fontWeight: '600',
                  }}
                >
                  <span style={{ fontSize: '1rem' }}>👤</span> {selectedDoc.papa}
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.9rem',
                    color: textSecondary,
                    fontWeight: '600',
                  }}
                >
                  <span style={{ fontSize: '1rem' }}>📜</span> {selectedDoc.dataPromulgacao}
                </span>
              </div>

              <h3
                style={{
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  color: textColor,
                  margin: '20px 0 10px',
                }}
              >
                Contexto Histórico e Doutrinário
              </h3>
              <p
                style={{
                  fontSize: `${fontSizePx}px`,
                  lineHeight,
                  color: textColor,
                  margin: 0,
                }}
              >
                {selectedDoc.resumoContexto}
              </p>
            </div>

            {/* Trechos e seções de estudo */}
            {selectedDoc.secoesEstudo.map((secao, idx) => (
              <div
                key={`${selectedDoc.id}-${idx}`}
                style={{
                  background: cardBg,
                  border: `1px solid ${borderColor}`,
                  borderRadius: '24px',
                  padding: '24px',
                  boxShadow: '0 10px 30px rgba(44, 38, 33, 0.06), inset 0 2px 4px rgba(44, 38, 33, 0.04)',
                }}
              >
                <h3
                  style={{
                    fontFamily: 'Georgia, "Times New Roman", serif',
                    fontSize: '1.15rem',
                    fontWeight: '700',
                    color: textColor,
                    margin: '0 0 14px',
                    paddingBottom: '10px',
                    borderBottom: `1px solid ${borderColor}`,
                  }}
                >
                  {secao.numeroOuTitulo}
                </h3>
                <p
                  style={{
                    fontSize: `${fontSizePx}px`,
                    lineHeight,
                    color: textColor,
                    margin: '0 0 12px',
                    fontFamily: 'Georgia, "Times New Roman", serif',
                  }}
                >
                  {secao.texto}
                </p>
                <button
                  type="button"
                  onClick={() => handleCopyCitation(selectedDoc, secao)}
                  style={copyBtnStyle}
                >
                  Copiar Citação
                </button>
              </div>
            ))}
          </div>
        ) : (
          /* ============ LISTA DE DOCUMENTOS ============ */
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            {/* Barra de busca dos documentos */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: cardBg,
                border: `1px solid ${borderColor}`,
                borderRadius: '16px',
                padding: '10px 14px',
                boxShadow: 'inset 0 2px 4px rgba(44, 38, 33, 0.04)',
                width: '100%',
                maxWidth: '700px',
              }}
            >
              <span style={{ fontSize: '1.2rem', color: textSecondary }}>🔍</span>
              <input
                type="text"
                value={docSearchQuery}
                onChange={(e) => setDocSearchQuery(e.target.value)}
                placeholder="Buscar por documento (ex: Ineffabilis Deus), Papa (ex: Pio IX), ano ou tema..."
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  color: textColor,
                  fontSize: '0.95rem',
                  fontFamily: 'inherit',
                }}
              />
              {docSearchQuery.length > 0 && (
                <button
                  type="button"
                  onClick={() => setDocSearchQuery('')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: textSecondary,
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    padding: 0,
                    lineHeight: 1,
                  }}
                >
                  ×
                </button>
              )}
            </div>

            {/* Pílulas de filtro por tipo */}
            <div
              style={{
                display: 'flex',
                gap: '10px',
                flexWrap: 'wrap',
              }}
            >
              {TIPOS_FILTRO.map((tipo) => {
                const isActive = docTypeFilter === tipo
                return (
                  <button
                    key={tipo}
                    type="button"
                    onClick={() => setDocTypeFilter(tipo)}
                    style={{
                      ...pillBaseStyle,
                      padding: '10px 16px',
                      fontSize: '0.85rem',
                      background: isActive ? ACCENT_GRADIENT : cardBg,
                      border: `1px solid ${isActive ? ACCENT_END : borderColor}`,
                      color: isActive ? '#fff' : textSecondary,
                      boxShadow: isActive
                        ? '0 4px 12px rgba(156, 123, 67, 0.35)'
                        : 'inset 0 2px 4px rgba(44, 38, 33, 0.04)',
                    }}
                  >
                    {tipo}
                  </button>
                )
              })}
            </div>

            {/* Lista de cards de documentos */}
            {filteredDocs.length === 0 ? (
              <div
                style={{
                  background: cardBg,
                  border: `1px solid ${borderColor}`,
                  borderRadius: '24px',
                  padding: '32px',
                  textAlign: 'center',
                  boxShadow: '0 10px 30px rgba(44, 38, 33, 0.06), inset 0 2px 4px rgba(44, 38, 33, 0.04)',
                }}
              >
                <p style={{ color: textSecondary, fontSize: '0.95rem', margin: 0 }}>
                  Nenhum documento encontrado para "{docSearchQuery}".
                </p>
              </div>
            ) : (
              filteredDocs.map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => setSelectedDocId(doc.id)}
                  style={{
                    background: cardBg,
                    border: `1px solid ${borderColor}`,
                    borderRadius: '24px',
                    padding: '24px',
                    cursor: 'pointer',
                    boxShadow: '0 10px 30px rgba(44, 38, 33, 0.06), inset 0 2px 4px rgba(44, 38, 33, 0.04)',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                  }}
                >
                  {/* Selo superior: tipo + tema central */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      flexWrap: 'wrap',
                      marginBottom: '14px',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        background: ACCENT_GRADIENT,
                        color: '#fff',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        padding: '4px 12px',
                        borderRadius: '999px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                      }}
                    >
                      {doc.tipo}
                    </span>
                    <span
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: '700',
                        color: textSecondary,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                      }}
                    >
                      {doc.temaCentral}
                    </span>
                  </div>

                  {/* Título em latim + português */}
                  <h3
                    style={{
                      fontFamily: 'Georgia, "Times New Roman", serif',
                      fontSize: '1.4rem',
                      fontWeight: '700',
                      color: textColor,
                      margin: '0 0 4px',
                    }}
                  >
                    {doc.tituloLatim}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.95rem',
                      color: textSecondary,
                      margin: '0 0 14px',
                      fontStyle: 'italic',
                    }}
                  >
                    {doc.tituloPortugues}
                  </p>

                  {/* Linha de metadados históricos */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '18px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.85rem',
                        color: textSecondary,
                        fontWeight: '600',
                      }}
                    >
                      <span style={{ fontSize: '0.95rem' }}>👤</span> {doc.papa}
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.85rem',
                        color: textSecondary,
                        fontWeight: '600',
                      }}
                    >
                      <span style={{ fontSize: '0.95rem' }}>📜</span> {doc.dataPromulgacao}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )
      )}

      <p
        style={{
          fontSize: '0.85rem',
          color: textSecondary,
          fontStyle: 'italic',
          marginTop: '2rem',
          textAlign: 'center',
        }}
      >
        {activeTab === 'catecismo'
          ? 'Catecismo da Igreja Católica — conteúdo 100% offline'
          : 'Documentos e Bulas Papais — conteúdo 100% offline'}
      </p>
    </div>
  )
}