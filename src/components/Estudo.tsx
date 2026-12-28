import React, { useState, useMemo, useCallback, useEffect } from 'react'
import Catecismo from './Catecismo'
import { DOCUMENTOS_PAPAIS, type DocumentoPapal, type SecaoDocumento, type TipoDocumentoPapal } from '@/data/documentos-papais'
import { DOGMAS_DA_IGREJA } from '@/data/dogmas'

const DOCUMENTOS_LIST: DocumentoPapal[] = Array.isArray(DOCUMENTOS_PAPAIS) ? DOCUMENTOS_PAPAIS : []

const DOC_TITLE = 'Estudo'
const DOC_SUBTITLE = 'Formação católica: Catecismo da Igreja Católica (CIC), Documentos e Bulas Papais e Dogmas da Igreja'
const ACCENT_START = '#9C7B43'
const ACCENT_END = '#C89D4C'
const ACCENT_GRADIENT = `linear-gradient(135deg, ${ACCENT_START}, ${ACCENT_END})`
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
  const isDarkMode =
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  const textColor = isDarkMode ? 'var(--text)' : 'var(--text-secondary)'
  const cardBg = isDarkMode ? 'var(--card-bg)' : 'var(--bg)'
  const borderColor = isDarkMode ? 'var(--border)' : 'var(--border)'

  /* ============ ABAS INTERNAS ============ */
  const [activeTab, setActiveTab] = useState<'catecismo' | 'documentos' | 'dogmas'>('catecismo')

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

  /* ============ FILTRO E BUSCA DOS DOCUMENTOS PAPAIS ============ */
  const filteredDocs = useMemo(() => {
    const q = docSearchQuery.trim().toLowerCase()
    const docs = Array.isArray(DOCUMENTOS_LIST) ? DOCUMENTOS_LIST : []
    return docs.filter((doc) => {
      if (docTypeFilter !== 'Todos' && doc.tipo !== docTypeFilter) return false
      if (!q) return true
      const haystack = `${doc.tituloLatim} ${doc.tituloPortugues} ${doc.papa} ${doc.ano} ${doc.temaCentral}`.toLowerCase()
      return haystack.includes(q)
    }).sort((a, b) => a.ano - b.ano)
  }, [docSearchQuery, docTypeFilter])

  const selectedDoc: DocumentoPapal | null = selectedDocId
    ? (Array.isArray(DOCUMENTOS_LIST) ? DOCUMENTOS_LIST.find((d) => d.id === selectedDocId) || null : null)
    : null

  const handleCopyCitation = useCallback((doc: DocumentoPapal, secao: SecaoDocumento) => {
    const tipoReferencia = doc.tipo === 'Bula Papal' ? 'Bula' : doc.tipo
    const referencia = `${doc.papa}, ${tipoReferencia} ${doc.tituloLatim} (${doc.dataPromulgacao})`
    const content = `${referencia}\n\n${secao.texto}`
    navigator.clipboard.writeText(content).catch(() => {
      // falha silenciosa
    })
  }, [])

  
  const lineHeight = 1.85

  const fontLabel = fontSizePx <= 16 ? 'Pequena' : fontSizePx <= 20 ? 'Normal' : 'Grande'
  const canDecrease = fontSizePx > FONT_MIN
  const canIncrease = fontSizePx < FONT_MAX

  const pillBaseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 18px',
    minHeight: '40px',
    borderRadius: '9999px',
    fontFamily: 'inherit',
    fontSize: '0.9rem',
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
    transition: 'background-color 0.3s, color 0.3s, box-shadow 0.3s',
  }

  const copyBtnStyle: React.CSSProperties = {
    appearance: 'none',
    border: 'none',
    borderRadius: '9999px',
    padding: '10px 14px',
    minHeight: '40px',
    fontSize: '0.85rem',
    fontWeight: '700',
    backgroundColor: 'var(--card-bg)',
    color: 'var(--accent-start)',
    cursor: 'pointer',
    marginTop: '6px',
  }

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(FONT_SIZE_KEY, String(fontSizePx))
    }
  }, [fontSizePx])

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '24px',
        minHeight: '100dvh',
        backgroundColor: 'var(--bg)',
        color: 'var(--text)',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* ============ CABEÇALHO FIXO: TÍTULO, FONTE E ABAS ============ */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 30,
          backgroundColor: 'var(--bg)',
          paddingBottom: '16px',
          borderBottom: `1px solid var(--border)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap',
            marginBottom: '14px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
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
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', margin: 0 }}>
              {DOC_SUBTITLE}
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '10px' }}>
            <button
              type="button"
              onClick={() => setFontSizePx((s) => Math.max(FONT_MIN, s - FONT_STEP))}
              disabled={!canDecrease}
              aria-label="Diminuir tamanho da fonte"
              style={{
                width: '2.25rem',
                height: '2.25rem',
                minWidth: '2.25rem',
                appearance: 'none',
                borderRadius: '9999px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
                backgroundColor: 'var(--card-bg)',
                border: `1px solid var(--border)`,
                color: 'var(--text)',
                fontFamily: 'inherit',
                fontSize: '1rem',
                fontWeight: 700,
                cursor: canDecrease ? 'pointer' : 'not-allowed',
                opacity: canDecrease ? 1 : 0.4,
              }}
            >
              A-
            </button>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', minWidth: '64px', textAlign: 'center', whiteSpace: 'nowrap' }}>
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
                appearance: 'none',
                borderRadius: '9999px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
                backgroundColor: 'var(--card-bg)',
                border: `1px solid var(--border)`,
                color: 'var(--text)',
                fontFamily: 'inherit',
                fontSize: '1rem',
                fontWeight: 700,
                cursor: canIncrease ? 'pointer' : 'not-allowed',
                opacity: canIncrease ? 1 : 0.4,
              }}
            >
              A+
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {(
            [
              { id: 'catecismo', label: 'Catecismo (CIC)' },
              { id: 'documentos', label: 'Documentos e Bulas Papais' },
              { id: 'dogmas', label: 'Dogmas da Igreja' },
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
                  backgroundColor: isActive ? 'var(--accent-start)' : 'var(--card-bg)',
                  color: isActive ? '#FFFFFF' : 'var(--text)',
                  border: isActive ? 'none' : `1px solid var(--border)`,
                  boxShadow: isActive ? '0 4px 12px var(--accent-glow)' : 'none',
                }}
              >
                {aba.label}
              </button>
            )
          })}
        </div>
      </div>

      {activeTab === 'catecismo' && (
        <Catecismo />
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
                  color: 'var(--text-secondary)',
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
                    color: 'var(--text-secondary)',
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
                    color: 'var(--text-secondary)',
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
              <span style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>🔍</span>
              <input
                type="text"
                aria-label="Buscar documento"
                inputMode="search"
                autoComplete="off"
                value={docSearchQuery}
                onChange={(e) => setDocSearchQuery(e.target.value)}
                placeholder="Buscar por documento (ex: Ineffabilis Deus), Papa (ex: Pio IX), ano ou tema..."
                style={{
                  flex: 1,
                  border: 'none',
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
                  aria-label="Limpar busca"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-secondary)',
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    padding: '8px 12px',
                    minWidth: '40px',
                    minHeight: '40px',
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
                        background: isActive ? ACCENT_GRADIENT : 'var(--card-bg)',
                        border: `1px solid ${isActive ? 'var(--accent-end)' : 'var(--border)'}`,
                        color: isActive ? '#FFFFFF' : 'var(--text)',
                        boxShadow: isActive ? '0 4px 12px var(--accent-glow)' : 'inset 0 2px 4px var(--shadow-inset)',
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
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0 }}>
                  Nenhum documento encontrado para "{docSearchQuery}".
                </p>
              </div>
            ) : (
              filteredDocs.map((doc) => (
                <div
                  key={doc.id}
                  role="button"
                  tabIndex={0}
                  aria-label={doc.tituloLatim}
                  onClick={() => setSelectedDocId(doc.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSelectedDocId(doc.id)
                    }
                  }}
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
                        color: 'var(--text-secondary)',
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
                      color: 'var(--text-secondary)',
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
                        color: 'var(--text-secondary)',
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
                        color: 'var(--text-secondary)',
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

      {activeTab === 'dogmas' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {(Array.isArray(DOGMAS_DA_IGREJA) ? DOGMAS_DA_IGREJA : []).map((dogma, idx) => (
            <div
              key={`${dogma.titulo}-${idx}`}
              style={{
                background: cardBg,
                border: `1px solid ${borderColor}`,
                borderRadius: '24px',
                padding: '24px',
                boxShadow: '0 10px 30px rgba(44, 38, 33, 0.06), inset 0 2px 4px rgba(44, 38, 33, 0.04)',
              }}
            >
              <h3 style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: '1.2rem', fontWeight: 700, color: textColor, margin: '0 0 10px' }}>
                {dogma.titulo}
              </h3>
              <p style={{ fontSize: `${fontSizePx}px`, lineHeight, color: textColor, margin: 0 }}>
                {dogma.descricao}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}