import React, { useState, useMemo } from 'react';
import { useReadingSettings, type FontSize } from '@/context/ReadingSettingsContext';
import { ORACOES_CATEGORIAS } from '@/data/oracoes';
import Terco from '@/components/Terco';

export default function Prayers() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'terço' | 'comuns' | 'nossa_senhora' | 'santos' | 'anjos' | 'novenas' | 'eucaristicas' | 'ladainhas'>('terço');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { fontSize, lineSpacing, fontSizePx, lineHeight, setFontSize } = useReadingSettings();

  const isTerçoCategory =
    category !== 'Todas' && typeof category === 'string' && category === 'terço';

  const filtered = useMemo(() => {
    if (isTerçoCategory) {
      return [];
    }

    const normalizar = (item: any) => ({
      ...item,
      texto: typeof item.texto === 'string' ? item.texto : (item.oracaoInicial || ''),
    });

    const cat = ORACOES_CATEGORIAS.find((c) => c.id === category);
    if (!cat || category === 'Todas') {
      const allItems: any[] = [];
      ORACOES_CATEGORIAS.forEach((c) => {
        if (c.id !== 'terço') {
          allItems.push(...c.itens);
        }
      });
      return allItems.map(normalizar);
    }

    return cat.itens.map(normalizar).filter((p) => {
      const matchesSearch =
        p.titulo.toLowerCase().includes(search.toLowerCase()) ||
        p.texto.toLowerCase().includes(search.toLowerCase());
      return matchesSearch;
    });
  }, [search, category]);

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const FONT_ORDER: readonly FontSize[] = ['small', 'medium', 'large'];

  const increaseFont = () => {
    const i = FONT_ORDER.indexOf(fontSize);
    setFontSize(FONT_ORDER[Math.min(i + 1, FONT_ORDER.length - 1)]);
  };

  const decreaseFont = () => {
    const i = FONT_ORDER.indexOf(fontSize);
    setFontSize(FONT_ORDER[Math.max(i - 1, 0)]);
  };

  return (
    <section className="page-content">
      <div className="page-header">
        <div className="header-row">
          <div className="title-block">
            <h1 className="page-title">Orações Católicas</h1>
            <p className="page-subtitle">
              Oração tradicional da Igreja para rezar em qualquer momento.
            </p>
          </div>
          <div className="font-row">
            <button onClick={decreaseFont} className="font-btn" title="Diminuir fonte">A−</button>
            <span className="font-size-value">
              {fontSize === 'small' ? 'Normal' : fontSize === 'medium' ? 'Grande' : 'Muito grande'}
            </span>
            <button onClick={increaseFont} className="font-btn" title="Aumentar fonte">A+</button>
          </div>
        </div>
      </div>

      {/* Search bar - oculto quando a aba Terço está ativa */}
      {!isTerçoCategory && (
        <div
          style={{
            position: 'relative',
            width: '100%',
            marginBottom: '1rem',
          }}
        >
          <svg
            className="search-icon"
            viewBox="0 0 24 24"
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '18px',
              height: '18px',
              color: 'var(--text-secondary)',
              pointerEvents: 'none',
            }}
          >
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            aria-label="Buscar oração"
            inputMode="search"
            autoComplete="off"
            placeholder="Buscar oração…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="prayer-search"
            style={{
              width: '100%',
              padding: '10px 14px 10px 44px',
              fontSize: '0.95rem',
              borderRadius: 'var(--radius-2xl)',
              border: '1px solid var(--border)',
              background: 'var(--card-bg)',
              color: 'var(--text)',
              boxSizing: 'border-box',
            }}
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Limpar busca"
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-secondary)',
                fontSize: '1.1rem',
                lineHeight: 1,
                cursor: 'pointer',
                padding: '10px',
                minWidth: '40px',
                minHeight: '40px',
              }}
            >
              ×
            </button>
          )}
        </div>
      )}

      {/* Category filter pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', marginBottom: '1.5rem' }}>
        {['terço', 'comuns', 'nossa_senhora', 'santos', 'anjos', 'novenas', 'eucaristicas', 'ladainhas'].map((catId) => (
          <button
            key={catId}
            className={`pill-btn ${category === catId ? 'active' : ''}`}
            onClick={() => setCategory(catId)}
          >
            {catId === 'terço' ? 'Terço' : catId === 'comuns' ? 'Comuns' : catId === 'nossa_senhora' ? 'Nossa Senhora' : catId === 'santos' ? 'Santos' : catId === 'anjos' ? 'Anjos' : catId === 'novenas' ? 'Novenas' : catId === 'eucaristicas' ? 'Eucarísticas' : catId === 'ladainhas' ? 'Ladainhas' : catId}
          </button>
        ))}
      </div>

      {/* Terço component - renderizado quando a aba Terço estiver selecionada */}
      {isTerçoCategory && <Terco onVoltar={() => setCategory('comuns')} />}

      {/* Lista de orações - para todas as outras categorias */}
      {!isTerçoCategory && filtered.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)' }}>Nenhuma oração encontrada.</p>
      ) : !isTerçoCategory && filtered.length > 0 ? (
        <div className="prayer-list">
          {filtered.map((p) => {
            const isExpanded = expandedId === p.id;
            return (
              <div
                key={p.id}
                className={`prayer-item ${isExpanded ? 'expanded' : ''}`}
                role="button"
                tabIndex={0}
                aria-label={p.titulo}
                aria-expanded={isExpanded}
                onClick={() => toggle(p.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggle(p.id)
                  }
                }}
              >
                <div className="prayer-head" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <h4>{p.titulo}</h4>
                  <button
                    className="prayer-toggle"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggle(p.id);
                    }}
                    aria-label={isExpanded ? 'Ocultar' : 'Ler oração'}
                  >
                    {isExpanded ? '▲' : '▼'}
                  </button>
                </div>
                {isExpanded && (
                  <div className="reading-card" style={{ lineHeight, marginTop: '10px', padding: '24px 26px' }}>
                    <p style={{ fontSize: `${fontSizePx}px`, lineHeight, margin: `0 0 ${lineSpacing === 'compact' ? '0.6rem' : '1.2rem'} 0`, whiteSpace: 'pre-line' }}>{p.texto}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}