import React, { useState, useMemo, useEffect } from 'react';
import { useReadingSettings, type FontFamily } from '@/context/ReadingSettingsContext';
import {
  ORACOES_CATEGORIAS,
  type CategoriaOracao,
  type Categoria,
  type Oracao,
  type Novena,
  NOVENAS_CATOLICAS
} from '@/data/oracoes';

/* ============================================================================
   CONFIGURAÇÕES DE CORES (Light/Dark)
   ============================================================================ */
const COLORS = {
  light: {
    bg: '#FAF8F5',
    card: '#F2EFE9',
    text: '#2C2621',
    textSecondary: '#7A7067',
    gold: '#9C7B43',
    goldBright: '#B89352',
    border: '#e0d8cd',
  },
  dark: {
    bg: '#121110',
    card: '#1C1A18',
    text: '#EAE6DF',
    textSecondary: '#8E877E',
    gold: '#C89D4C',
    goldBright: '#E0B866',
    border: '#3a3732',
  }
} as const;

type Theme = 'light' | 'dark';

/* ============================================================================
   COMPONENTE ORACOES
   ============================================================================ */
export default function Oracoes() {
  const [theme] = useState<Theme>(() => {
    const saved = localStorage.getItem('trilho_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const colors = COLORS[theme];
  const { fontSize, lineSpacing, fontSizePx, lineHeight } = useReadingSettings();

  const [selectedCategory, setSelectedCategory] = useState<CategoriaOracao | null>(null);
  const [selectedNovena, setSelectedNovena] = useState<Novena | null>(null);
  const [activeDia, setActiveDia] = useState<number>(1);
  const [copied, setCopied] = useState(false);
  const [search, setSearch] = useState('');

  /* Carregar progresso das novenas do localStorage */
  const [novenasProgress, setNovenasProgress] = useState<Record<string, number>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem('trilho_novenas_progress');
      if (saved) {
        setNovenasProgress(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const currentColors = {
    bg: colors.bg,
    card: colors.card,
    text: colors.text,
    textSecondary: colors.textSecondary,
    gold: colors.gold,
    goldBright: colors.goldBright,
  };

  /* Categoria selecionada e seus itens */
  const categoryData = useMemo(() => {
    if (!selectedCategory) return null;
    if (selectedCategory === 'novenas') {
      return {
        titulo: 'Novenas Católicas',
        descricao: '9 dias de oração devocional completa com Santa Teresinha',
        novenas: NOVENAS_CATOLICAS
      };
    }
    const cat = ORACOES_CATEGORIAS.find(c => c.id === selectedCategory);
    return cat;
  }, [selectedCategory]);

  /* Itens filtrados para a categoria atual */
  const filteredItems = useMemo(() => {
    if (!categoryData) return [];
    if (selectedCategory === 'novenas') return [];

    const itens = (categoryData as Categoria).itens;
    return itens.filter(item =>
      item.titulo.toLowerCase().includes(search.toLowerCase()) ||
      item.texto.toLowerCase().includes(search.toLowerCase())
    );
  }, [categoryData, search]);

  /* Progresso de uma novena específica */
  const getNovenaProgress = (novenaId: string): number => {
    return novenasProgress[novenaId] || 0;
  };

  /* Calcular porcentagem de conclusão da novena */
  const getCompletionPercent = (novenaId: string): number => {
    const completed = getNovenaProgress(novenaId);
    return (completed / 9) * 100;
  };

  /* Salvar progresso da novena */
  const markDiaConcluido = (novenaId: string, dia: number) => {
    const currentProgress = getNovenaProgress(novenaId);
    const newProgress = Math.max(currentProgress, dia);

    const newProgressMap = {
      ...novenasProgress,
      [novenaId]: newProgress
    };

    setNovenasProgress(newProgressMap);

    try {
      localStorage.setItem('trilho_novenas_progress', JSON.stringify(newProgressMap));
    } catch {
      // ignore storage errors
    }
  };

  /* Reiniciar novena */
  const reiniciarNovena = (novenaId: string) => {
    const newProgressMap = { ...novenasProgress };
    delete newProgressMap[novenaId];
    setNovenasProgress(newProgressMap);
    setSelectedNovena(null);
    setActiveDia(1);

    try {
      localStorage.setItem('trilho_novenas_progress', JSON.stringify(newProgressMap));
    } catch {
      // ignore storage errors
    }
  };

  /* Copiar texto para a área de transferência */
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  /* Estilo base para cards */
  const cardStyle: React.CSSProperties = {
    background: currentColors.card,
    borderRadius: '20px',
    padding: '16px',
    marginBottom: '12px',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease',
    border: `1px solid ${currentColors.border}`,
  };

  const headerStyle: React.CSSProperties = {
    color: currentColors.text,
    fontSize: '1rem',
    fontWeight: 600,
    margin: 0,
  };

  return (
    <section className="page-content" style={{ background: currentColors.bg, minHeight: '100vh' }}>
      <div className="page-header">
        <div className="header-row">
          <div className="title-block">
            <h1 className="page-title">Orações Católicas</h1>
            <p className="page-subtitle">
              Oração tradicional da Igreja para rezar em qualquer momento.
            </p>
          </div>
          <div className="font-row">
            <button
              onClick={() => {}}
              className="font-btn"
              title="Diminuir fonte"
              disabled
            >
              A−
            </button>
            <span className="font-size-value">
              {fontSize === 'small' ? 'Normal' : fontSize === 'medium' ? 'Grande' : 'Muito grande'}
            </span>
            <button
              onClick={() => {}}
              className="font-btn"
              title="Aumentar fonte"
              disabled
            >
              A+
            </button>
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      {selectedCategory === null && (
        /* Lista de categorias padrão (sem novenas) */
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '1.5rem' }}>
          {(ORACOES_CATEGORIAS.filter(c => c.id !== 'novenas')).map((cat) => (
            <button
              key={cat.id}
              className="pill-btn"
              onClick={() => {
                setSelectedCategory(cat.id);
                setSearch('');
              }}
            >
              {cat.titulo}
            </button>
          ))}
          {/* Botão especial para Novenas */}
          <button
            className="pill-btn"
            onClick={() => {
              setSelectedCategory('novenas');
              setSearch('');
            }}
          >
            Novenas
          </button>
        </div>
      )}

      {/* Visão quando categoria é selecionada */}
      {selectedCategory !== null && (
        <div>
          {/* Botão voltar */}
          <button
            onClick={() => setSelectedCategory(null)}
            style={{
              background: 'none',
              border: 'none',
              color: currentColors.gold,
              cursor: 'pointer',
              fontSize: '0.9rem',
              padding: '8px 12px',
              borderRadius: '12px',
              marginBottom: '16px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            ← Voltar às Categorias
          </button>

          {/* Título e descrição da categoria */}
          {categoryData && (
            <>
              <h2 style={{ color: currentColors.text, margin: '0 0 8px 0' }}>
                {categoryData.titulo}
              </h2>
              <p style={{ color: currentColors.textSecondary, margin: '0 0 16px 0' }}>
                {(categoryData as any).descricao || (categoryData as any).descricao}
              </p>
            </>
          )}

          {/* Barra de busca (quando não é novena) */}
          {selectedCategory !== 'novenas' && (
            <div style={{ marginBottom: '16px' }}>
              <input
                type="text"
                placeholder="Buscar oração..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  fontSize: '0.95rem',
                  borderRadius: '20px',
                  border: `1px solid ${currentColors.border}`,
                  background: currentColors.bg,
                  color: currentColors.text,
                  boxSizing: 'border-box',
                }}
              />
            </div>
          )}

          {/* Conteúdo por tipo de categoria */}
          {selectedCategory === 'novenas' && (
            /* LISTA DE NOVENAS */
            <div>
              {NOVENAS_CATOLICAS.map((novena) => {
                const progress = getNovenaProgress(novena.id);
                return (
                  <div
                    key={novena.id}
                    role="button"
                    tabIndex={0}
                    aria-label={novena.titulo}
                    style={cardStyle}
                    onClick={() => {
                      setSelectedNovena(novena);
                      setActiveDia(1);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelectedNovena(novena)
                        setActiveDia(1)
                      }
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '0 0 8px 0' }}>
                      <h3 style={{ margin: 0, fontSize: '1rem' }}>{novena.titulo}</h3>
                      <span style={{
                        color: currentColors.textSecondary,
                        fontSize: '0.85rem'
                      }}>
                        {progress} de 9 dias concluídos
                      </span>
                    </div>
                    <p style={{
                      color: currentColors.textSecondary,
                      margin: 0,
                      fontSize: '0.9rem'
                    }}>
                      {novena.subtitulo}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Tela interna de uma novena selecionada */}
          {selectedNovena && selectedCategory === 'novenas' && (
            <div>
              <button
                onClick={() => setSelectedNovena(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: currentColors.gold,
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  padding: '8px 12px',
                  borderRadius: '12px',
                  marginBottom: '16px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                ← Voltar às Novenas
              </button>

              <h2 style={{ color: currentColors.text, margin: '0 0 8px 0' }}>
                {selectedNovena.titulo}
              </h2>
              <p style={{ color: currentColors.textSecondary, margin: '0 0 16px 0' }}>
                {selectedNovena.subtitulo}
              </p>

              {/* Seletor horizontal de dias */}
              <div style={{
                display: 'flex',
                gap: '8px',
                marginBottom: '24px',
                flexWrap: 'wrap'
              }}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((dia) => {
                  const progress = getNovenaProgress(selectedNovena.id);
                  const isActive = dia === activeDia;
                  const isCompleted = dia <= progress;
                  return (
                    <button
                      key={dia}
                      onClick={() => setActiveDia(dia)}
                      style={{
                        flex: '1',
                        minWidth: '50px',
                        padding: '8px',
                        borderRadius: '12px',
                        border: isActive
                          ? `2px solid ${currentColors.gold}`
                          : `1px solid ${currentColors.border}`,
                        background: isActive ? currentColors.card : currentColors.bg,
                        color: isActive ? currentColors.gold : currentColors.text,
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        fontWeight: 'bold',
                      }}
                    >
                      {isCompleted && '✓'}
                      <span style={{ marginLeft: isCompleted ? '4px' : '0' }}>Dia {dia}</span>
                    </button>
                  );
                })}
              </div>

              {/* Card do dia atual */}
              {selectedNovena && (
                (() => {
                  const diaData = selectedNovena.dias.find(d => d.dia === activeDia);
                  if (!diaData) return null;

                  const progress = getNovenaProgress(selectedNovena.id);
                  const isCompleted = activeDia <= progress;

                  return (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      {/* Oração Inicial */}
                      <div style={cardStyle}>
                        <h3 style={{ ...headerStyle, margin: '0 0 8px 0', fontSize: '1rem' }}>
                          Oração Inicial
                        </h3>
                        <p style={{
                          whiteSpace: 'pre-line',
                          fontSize: fontSizePx,
                          lineHeight,
                          margin: 0,
                          color: currentColors.text
                        }}>
                          {selectedNovena.oracaoInicial}
                        </p>
                      </div>

                      {/* Meditação do Dia */}
                      <div style={cardStyle}>
                        <h3 style={{ ...headerStyle, margin: '0 0 8px 0', fontSize: '1rem' }}>
                          {diaData.titulo}
                        </h3>
                        <p style={{
                          whiteSpace: 'pre-line',
                          fontSize: fontSizePx,
                          lineHeight,
                          margin: 0,
                          color: currentColors.text
                        }}>
                          {diaData.meditacao}
                        </p>
                      </div>

                      {/* Súplica do Dia */}
                      <div style={cardStyle}>
                        <h3 style={{ ...headerStyle, margin: '0 0 8px 0', fontSize: '1rem' }}>
                          Súplica
                        </h3>
                        <p style={{
                          whiteSpace: 'pre-line',
                          fontSize: fontSizePx,
                          lineHeight,
                          margin: 0,
                          color: currentColors.text
                        }}>
                          {diaData.suplica}
                        </p>
                      </div>

                      {/* Oração Final */}
                      <div style={cardStyle}>
                        <h3 style={{ ...headerStyle, margin: '0 0 8px 0', fontSize: '1rem' }}>
                          Oração Final
                        </h3>
                        <p style={{
                          whiteSpace: 'pre-line',
                          fontSize: fontSizePx,
                          lineHeight,
                          margin: 0,
                          color: currentColors.text
                        }}>
                          {selectedNovena.oracaoFinal}
                        </p>
                      </div>

                      {/* Botões de ação */}
                      <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                        {!isCompleted && (
                          <button
                            onClick={() => {
                              markDiaConcluido(selectedNovena.id, activeDia);
                              if (activeDia >= 9) {
                                setSelectedNovena(null);
                              } else {
                                setActiveDia(activeDia + 1);
                              }
                            }}
                            style={{
                              flex: 1,
                              padding: '12px 24px',
                              borderRadius: '20px',
                              border: 'none',
                              background: currentColors.gold,
                              color: '#fff',
                              fontSize: '1rem',
                              fontWeight: 600,
                              cursor: 'pointer',
                            }}
                          >
                            Concluir Dia {activeDia}
                          </button>
                        )}
                        <button
                          onClick={() => reiniciarNovena(selectedNovena.id)}
                          style={{
                            flex: 1,
                            padding: '12px 24px',
                            borderRadius: '20px',
                            border: `1px solid ${currentColors.gold}`,
                            background: 'transparent',
                            color: currentColors.gold,
                            fontSize: '1rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          Reiniciar Novena
                        </button>
                      </div>
                    </div>
                  );
                })()
              )}
            </div>
          )}

          {/* Lista de orações para categorias normais */}
          {selectedCategory !== 'novenas' && filteredItems.length > 0 && (
            <div className="prayer-list">
              {filteredItems.map((item: Oracao) => (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Copiar oração: ${item.titulo}`}
                  style={cardStyle}
                  onClick={(e) => {
                    e.stopPropagation();
                    copyToClipboard(item.texto);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      e.stopPropagation()
                      copyToClipboard(item.texto)
                    }
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', margin: '0 0 8px 0' }}>
                    <h4 style={{ margin: 0, fontSize: '1rem' }}>{item.titulo}</h4>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        copyToClipboard(item.texto);
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: currentColors.textSecondary,
                        cursor: 'pointer',
                        fontSize: '1.2rem',
                        padding: '4px',
                        lineHeight: 1,
                      }}
                      title="Copiar oração"
                    >
                      📋
                    </button>
                  </div>
                  <p style={{
                    color: currentColors.textSecondary,
                    margin: '0 0 8px 0',
                    fontSize: '0.9rem'
                  }}>
                    {item.titulo === 'Pai Nosso' || item.titulo === 'Ave Maria' ? 'Oração do Senhor' : 'Oração comum'}
                  </p>
                  {copied && (
                    <p style={{
                      color: currentColors.gold,
                      margin: '8px 0 0 0',
                      fontSize: '0.85rem'
                    }}>
                      Copiado!
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {selectedCategory !== 'novenas' && filteredItems.length === 0 && (
            <p style={{ color: currentColors.textSecondary }}>Nenhuma oração encontrada.</p>
          )}
        </div>
      )}
    </section>
  );
}