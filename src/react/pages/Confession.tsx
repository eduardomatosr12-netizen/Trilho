import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { updateCloudPreferences, PREFERENCES_EVENT, type CloudSettings } from '@/lib/cloudData';

interface Topic {
  id: string;
  title: string;
  items: string[];
}

const TOPICS: Topic[] = [
  {
    id: 'relacao-deus',
    title: 'Relação com Deus',
    items: [
      'Rezei diariamente e dediquei tempo à oração?',
      'Duvidei da fé ou negligentei os deveres religiosos?',
      'Uso o nome de Deus ou de Jesus de forma irreverente?',
      'Descuido de participar da Missa aos domingos e dias santos?',
    ],
  },
  {
    id: 'relacao-proximo',
    title: 'Relação com o Próximo',
    items: [
      'Fui paciente, caridoso e perdoei quem me ofendeu?',
      'Falei mal dos outros (fofoca, calúnia, difamação)?',
      'Fui justo e honesto no trabalho e nos negócios?',
      'Ajudei os necessitados e pratiquei a esmola?',
    ],
  },
  {
    id: 'mandamentos',
    title: 'Mandamentos da Lei de Deus',
    items: [
      'Respeitei e honrei meus pais e autoridades?',
      'Fui pura em pensamentos, palavras e ações (sexto e nono mandamentos)?',
      'Roubei ou daniei bens alheios? Restitui o que tomei?',
      'Mentiri ou falseei a verdade para prejudicar alguém?',
    ],
  },
  {
    id: 'vida-interior',
    title: 'Vida Interior e Virtudes',
    items: [
      'Cedi ao orgulho, à vaidade ou à ira?',
      'Fui preguiçoso ou desperdicei os talentos que Deus me deu?',
      'Senti inveja ou ciúme do bem dos outros?',
      'Cuidar da minha saúde do corpo e da alma com temperança?',
    ],
  },
];

const ACTO_CONTRICAO = `Meu Deus, arrependo-me de todo o coração de todos os meus pecados, porque vos ofendo a Vós, que sois sumamente bom e merecedor de todo o meu amor. Propósito firme, com a vossa santa graça, não pecar mais e evitar as ocasiões próximas de pecado. Amém.`;

const ABSOLUTION = `Deus, Pai de misericórdias, que reconciliou o mundo consigo por meio da morte e ressurreição de seu Filho e enviou o Espírito Santo para a remissão dos pecados, por meio do ministério da Igreja vos conceda o perdão e a paz. E eu, por ministério deste mesmo Senhor, vos absolvo dos vossos pecados, em nome do Pai, e do Filho, e do Espírito Santo. Amém.`;

export default function Confession() {
  const [checked, setChecked] = useState<Record<string, number[]>>({});
  const [showAbsolution, setShowAbsolution] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [fontSize, setFontSize] = useState(1);
  const skipCloudWriteRef = useRef(true);

  const px = 16 + (fontSize - 1) * 4;

  // Carrega estado salvo no localStorage com validação defensiva
  useEffect(() => {
    try {
      const raw = localStorage.getItem('trilho_confession');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          const safe: Record<string, number[]> = {};
          for (const [key, value] of Object.entries(parsed)) {
            safe[key] = Array.isArray(value) ? value : [];
          }
          setChecked(safe);
        }
      }
    } catch {
      // Ignora dados corrompidos e inicia vazio
    }
  }, []);

  useEffect(() => {
    const handlePreferences = (event: Event) => {
      const settings = (event as CustomEvent<CloudSettings>).detail || {};
      const value = settings.confession;
      if (!value || typeof value !== 'object' || Array.isArray(value)) return;
      const next: Record<string, number[]> = {};
      for (const [key, item] of Object.entries(value)) {
        next[key] = Array.isArray(item) ? item : [];
      }
      setChecked((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    };
    window.addEventListener(PREFERENCES_EVENT, handlePreferences);
    return () => window.removeEventListener(PREFERENCES_EVENT, handlePreferences);
  }, []);

  // Persiste alterações no localStorage
  useEffect(() => {
    try {
      localStorage.setItem('trilho_confession', JSON.stringify(checked));
    } catch {
      // Ignora falha de armazenamento
    }
    if (skipCloudWriteRef.current) {
      skipCloudWriteRef.current = false;
      return;
    }
    void updateCloudPreferences({ confession: checked });
  }, [checked]);

  const toggleItem = useCallback((topicId: string, itemIndex: number) => {
    setChecked((prev) => {
      const current = prev[topicId] || [];
      if (current.includes(itemIndex)) {
        return {
          ...prev,
          [topicId]: current.filter((idx) => idx !== itemIndex),
        };
      }
      return {
        ...prev,
        [topicId]: [...current, itemIndex],
      };
    });
  }, []);

  const isChecked = (topicId: string, itemIndex: number) => {
    return (checked[topicId] || []).includes(itemIndex);
  };

  const totalChecked = Object.values(checked).reduce((sum, arr) => sum + arr.length, 0);
  const totalItems = TOPICS.reduce((sum, t) => sum + t.items.length, 0);

  const visibleTopics = useMemo(() => {
    if (!activeCategory) return TOPICS;
    return TOPICS.filter((t) => t.id === activeCategory);
  }, [activeCategory]);

  const increaseFont = () => setFontSize((p) => Math.min(p + 1, 3));
  const decreaseFont = () => setFontSize((p) => Math.max(p - 1, 1));

  return (
    <section className="page-content">
      <div className="page-header">
        <h1 className="page-title">Guia da Confissão</h1>
        <p className="page-subtitle">
          Prepare-se para o sacramento da Penitência com este exame de consciência.
        </p>
      </div>

      <div style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
        {totalChecked}/{totalItems} itens assinalados
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
        {TOPICS.map((topic) => (
          <button
            key={topic.id}
            className={`pill-btn ${activeCategory === topic.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(activeCategory === topic.id ? null : topic.id)}
          >
            {topic.title}
          </button>
        ))}
      </div>

      {visibleTopics.map((topic) => (
        <div key={topic.id} className="card" style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)' }}>{topic.title}</span>
          </div>
          <div className="checkbox-list">
            {topic.items.map((item, i) => (
              <label key={i}>
                <input
                  type="checkbox"
                  checked={isChecked(topic.id, i)}
                  onChange={() => toggleItem(topic.id, i)}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>
      ))}

      <div className="card" style={{ background: 'var(--accent-glow)', borderColor: 'var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-start)' }}>Ato de Contrição</span>
        </div>
        <p style={{ whiteSpace: 'pre-line', lineHeight: 1.9, marginBottom: '14px', fontSize: `${px}px`, fontFamily: 'var(--font-serif)' }}>{ACTO_CONTRICAO}</p>
        <button
          onClick={() => setShowAbsolution((p) => !p)}
          className="btn-secondary"
        >
          {showAbsolution ? 'Ocultar absolvição' : 'Mostrar palavras do sacerdote'}
        </button>
        {showAbsolution && (
          <div style={{ marginTop: '14px', padding: '16px', background: 'var(--card-bg)', color: 'var(--text)', borderLeft: '4px solid var(--accent-start)', borderRadius: '0 var(--radius-xl) var(--radius-xl) 0' }}>
            <p style={{ margin: 0, whiteSpace: 'pre-line', fontStyle: 'italic', fontSize: `${px}px`, fontFamily: 'var(--font-serif)' }}>{ABSOLUTION}</p>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginTop: '1rem', flexWrap: 'wrap' }}>
        <button onClick={decreaseFont} className="font-btn">A−</button>
        <span className="font-size-value">{fontSize === 1 ? 'Normal' : fontSize === 2 ? 'Grande' : 'Muito grande'}</span>
        <button onClick={increaseFont} className="font-btn">A+</button>
      </div>

    </section>
  );
}
