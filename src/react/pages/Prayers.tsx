import React, { useState, useMemo } from 'react';
import { useReadingSettings, type FontSize } from '@/context/ReadingSettingsContext';

interface Prayer {
  id: string;
  title: string;
  category: string;
  content: string;
}

const PRAYERS: Prayer[] = [
  {
    id: 'pai-nosso',
    title: 'Pai Nosso',
    category: 'Oração do Senhor',
    content: `Pai nosso, que estais nos céus,
santificado seja o vosso nome;
venha a nós o vosso reino;
seja feita a vossa vontade,
assim na terra como no céu.
O pão nosso de cada dia dai-nos hoje;
perdoai-nos as nossas ofensas,
assim como nós perdoamos
a quem nos tem ofendido;
e não nos deixeis cair em tentação;
mas livrai-nos do mal.
Amém.`,
  },
  {
    id: 'ave-maria',
    title: 'Ave Maria',
    category: 'Nossa Senhora',
    content: `Ave, Maria, cheia de graça,
o Senhor é convosco;
bendita sois vós entre as mulheres,
e bendito é o fruto do vosso ventre, Jesus.
Santa Maria, Mãe de Deus,
orai por nós, pecadores,
agora e na hora da nossa morte.
Amém.`,
  },
  {
    id: 'creio',
    title: 'Creio (Credo)',
    category: 'Profissão de Fé',
    content: `Creio em Deus, Pai Todo-Poderoso,
Criador do céu e da terra.
E em Jesus Cristo, seu único Filho, nosso Senhor,
que foi concebido pelo poder do Espírito Santo,
nasceu da Virgem Maria,
padeceu sob Pôncio Pilatos,
foi crucificado, morto e sepultado,
descendeu aos infernos,
ressuscitou ao terceiro dia,
subiu aos céus,
está sentado à direita de Deus Pai Todo-Poderoso,
onde há de vir para julgar os vivos e os mortos.
Creio no Espírito Santo,
a santa Igreja Católica,
a comunhão dos santos,
a remissão dos pecados,
a ressurreição da carne,
e a vida eterna.
Amém.`,
  },
  {
    id: 'salve-rainha',
    title: 'Salve Rainha',
    category: 'Nossa Senhora',
    content: `Salve, Rainha, Mãe de misericórdia,
vida, doçura e esperança nossa, salve!
A vós clamamos, desterrados filhos de Eva;
a vós suspiramos, gemendo e chorando neste vale de lágrimas.
Eia, pois, advogada nossa,
esses vossos olhos misericordiosos a nós volvei;
e depois deste destierro, mostrai-nos Jesus,
bendito fruto do vosso ventre.
Ó clemente, ó piedosa,
ó doce Virgem Maria.
Amém.`,
  },
  {
    id: 'sao-miguel',
    title: 'Oração a São Miguel Arcanjo',
    category: 'Proteção',
    content: `São Miguel Arcanjo,
defendei-nos na batalha;
sede nosso refúgio contra as maldades
e ciladas do Demônio. Ordene-lhe Deus, instantemente, suplicamos;
e tu, Príncipe da Milícia Celeste,
com o poder divino, precipitai ao inferno
a Satanás e aos outros espíritos malignos
que andam pelo mundo para perder as almas.
Amém.`,
  },
  {
    id: 'anjo-da-guarda',
    title: 'Anjo da Guarda',
    category: 'Proteção',
    content: `Anjo do Senhor, meu guardador santo,
a quem a Divina Misericórdia me confiou;
hoje esteja sempre a meu lado,
iluminai, guardai, regei e guardai.
Amém.`,
  },
];

const CATEGORIES = ['Todas', ...Array.from(new Set(PRAYERS.map((p) => p.category)))];

export default function Prayers() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todas');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { fontSize, lineSpacing, fontSizePx, lineHeight, setFontSize } =
    useReadingSettings();

  const filtered = useMemo(() => {
    return PRAYERS.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.content.toLowerCase().includes(search.toLowerCase());
      const matchesCat = category === 'Todas' || p.category === category;
      return matchesSearch && matchesCat;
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

      {/* Search bar: own full-width row, separated from category pills */}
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
          placeholder="Buscar oração..."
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
              padding: '0 4px',
            }}
          >
            ×
          </button>
        )}
      </div>

      {/* Category filter pills: separate flex container with clean spacing */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`pill-btn ${category === c ? 'active' : ''}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)' }}>Nenhuma oração encontrada.</p>
      ) : (
        <div className="prayer-list">
          {filtered.map((p) => {
            const isExpanded = expandedId === p.id;
            return (
              <div key={p.id} className={`prayer-item ${isExpanded ? 'expanded' : ''}`} onClick={() => toggle(p.id)}>
                <div className="prayer-head">
                  <h4>{p.title}</h4>
                  <span className="prayer-category">{p.category}</span>
                </div>
                <button className="prayer-toggle" onClick={(e) => { e.stopPropagation(); toggle(p.id); }} aria-label={isExpanded ? 'Ocultar' : 'Ler oração'}>
                  {isExpanded ? '▲' : '▼'}
                </button>
                {isExpanded && (
                  <div className="reading-card" style={{ lineHeight, marginTop: '10px', padding: '24px 26px' }}>
                    <p style={{ fontSize: `${fontSizePx}px`, lineHeight, margin: `0 0 ${lineSpacing === 'compact' ? '0.6rem' : '1.2rem'} 0`, whiteSpace: 'pre-line' }}>{p.content}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <p className="page-footer-note">
        Total: {filtered.length} oração(ões)
      </p>
    </section>
  );
}
