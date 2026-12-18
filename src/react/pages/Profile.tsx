import React, { useState } from 'react';

/* Único texto bíblico disponível no aplicativo: o JSON local
   (src/data/biblia-catolica.json). As demais traduções (NVI, JFA,
   Revisão Valera) foram removidas por não estarem no projeto. */
const TRANSLATIONS = [
  { value: 'catolica', label: 'Bíblia Católica (texto local do aplicativo)' },
];

const FONT_SIZES = [
  { value: '16', label: 'Pequena (16px)' },
  { value: '20', label: 'Média (20px)' },
  { value: '24', label: 'Grande (24px)' },
];

const LINE_SPACING_OPTIONS = [
  { value: 'compact', label: 'Compacto' },
  { value: 'comfortable', label: 'Confortável' },
];

/* Chaves compartilhadas com a tela da Bíblia (localStorage) */
const BIBLE_FONT_KEY = 'trilho_bible_font_size';
const BIBLE_SPACING_KEY = 'trilho_bible_line_spacing';
const BIBLE_VERSE_NUMBERS_KEY = 'trilho_bible_verse_numbers';

export default function Profile() {
  const [translation, setTranslation] = useState(TRANSLATIONS[0].value);
  const [fontSize, setFontSize] = useState(() => {
    try {
      const saved = localStorage.getItem(BIBLE_FONT_KEY);
      return saved === '16' || saved === '24' ? saved : '20';
    } catch {
      return '20';
    }
  });
  const [lineSpacing, setLineSpacing] = useState(() => {
    try {
      return localStorage.getItem(BIBLE_SPACING_KEY) === 'compact' ? 'compact' : 'comfortable';
    } catch {
      return 'comfortable';
    }
  });
  const [showVerseNumbers, setShowVerseNumbers] = useState(() => {
    try {
      return localStorage.getItem(BIBLE_VERSE_NUMBERS_KEY) !== '0';
    } catch {
      return true;
    }
  });
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [reminderTime, setReminderTime] = useState('08:00');
  const [readingsHistory, setReadingsHistory] = useState<string[]>([
    'João 1 - 17/12/2026',
    'Salmos 23 - 16/12/2026',
    'Mateus 5 - 15/12/2026',
  ]);

  const changeFontSize = (value: string) => {
    setFontSize(value);
    try {
      localStorage.setItem(BIBLE_FONT_KEY, value);
    } catch {
      // ignore storage errors
    }
  };

  const changeLineSpacing = (value: string) => {
    setLineSpacing(value);
    try {
      localStorage.setItem(BIBLE_SPACING_KEY, value);
    } catch {
      // ignore storage errors
    }
  };

  const changeVerseNumbers = (value: boolean) => {
    setShowVerseNumbers(value);
    try {
      localStorage.setItem(BIBLE_VERSE_NUMBERS_KEY, value ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  };

  const addReading = () => {
    const today = new Date().toLocaleDateString('pt-BR');
    const entry = `Leitura do dia - ${today}`;
    if (!readingsHistory.includes(entry)) {
      setReadingsHistory([entry, ...readingsHistory].slice(0, 10));
    }
  };

  return (
    <section className="page-content">
      <div className="page-header">
        <h1 className="page-title">Perfil do Usuário</h1>
        <p className="page-subtitle">
          Preferências de leitura, lembretes e histórico do aplicativo.
        </p>
      </div>

      <div className="card" style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)' }}>Preferências de Leitura</span>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Tamanho da fonte de leitura
          </label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {FONT_SIZES.map((fs) => (
              <button
                key={fs.value}
                onClick={() => changeFontSize(fs.value)}
                className={`pill-btn ${fontSize === fs.value ? 'active' : ''}`}
              >
                {fs.label}
              </button>
            ))}
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
            Aplica-se à Bíblia e às orações.
          </p>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Espaçamento entre linhas
          </label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {LINE_SPACING_OPTIONS.map((ls) => (
              <button
                key={ls.value}
                onClick={() => changeLineSpacing(ls.value)}
                className={`pill-btn ${lineSpacing === ls.value ? 'active' : ''}`}
              >
                {ls.label}
              </button>
            ))}
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
            Aplica-se à leitura da Bíblia Católica.
          </p>
        </div>

      </div>

      <div className="card" style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)' }}>Tradução Bíblica Preferida</span>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Tradução carregada no aplicativo
          </label>
          <select
            value={translation}
            onChange={(e) => setTranslation(e.target.value)}
            style={{ padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)' }}
          >
            {TRANSLATIONS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px', marginBottom: 0 }}>
            Texto local carregado no aplicativo (src/data/biblia-catolica.json), com leitura 100% offline.
            Somente a tradução católica presente no projeto é exibida.
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            paddingTop: '16px',
            borderTop: '1px solid var(--border)',
          }}
        >
          <div>
            <span style={{ display: 'block', fontWeight: 700, color: 'var(--text)', fontSize: '0.95rem' }}>
              Exibir números dos versículos
            </span>
            <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Mostra o número de cada versículo na tela da Bíblia.
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={showVerseNumbers}
            aria-label="Exibir números dos versículos"
            className={`toggle-switch ${showVerseNumbers ? 'on' : ''}`}
            onClick={() => changeVerseNumbers(!showVerseNumbers)}
          />
        </div>
      </div>

      <div className="card" style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)' }}>Lembrete Diário de Oração</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
          <input
            type="checkbox"
            checked={reminderEnabled}
            onChange={() => setReminderEnabled((p) => !p)}
            style={{ width: '20px', height: '20px', accentColor: 'var(--accent-start)' }}
          />
          <label style={{ margin: 0, cursor: 'pointer', fontWeight: 600 }}>Ativar lembrete diário</label>
        </div>
        <div style={{ marginLeft: '42px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Horário do lembrete
          </label>
          <input
            type="time"
            value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)}
            disabled={!reminderEnabled}
            style={{ padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)' }}
          />
        </div>
      </div>

      <div className="card" style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)' }}>Histórico de Leitura</span>
        </div>
        <button
          onClick={addReading}
          className="btn-secondary"
          style={{ marginBottom: '14px' }}
        >
          Registrar leitura de hoje
        </button>

        <div style={{ display: readingsHistory.length === 0 ? 'none' : 'block' }}>
          {readingsHistory.map((r, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 0',
                borderBottom: i < readingsHistory.length - 1 ? '1px solid var(--border)' : 'none',
                fontSize: '0.95rem',
              }}
            >
              <span>{r}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--accent-start)', fontWeight: 700 }}>✓</span>
            </div>
          ))}
          {readingsHistory.length === 0 && (
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
              Nenhuma leitura registrada ainda.
            </p>
          )}
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)' }}>Resumo</span>
        </div>
        <div className="summary-grid" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ minWidth: '160px' }}>
            <p style={{ margin: '0 0 6px 0', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Fonte</p>
            <p style={{ margin: 0, fontWeight: 700, fontSize: '1.1rem' }}>{fontSize}px</p>
          </div>
          <div style={{ minWidth: '220px' }}>
            <p style={{ margin: '0 0 6px 0', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Tradução</p>
            <p style={{ margin: 0, fontWeight: 700 }}>{TRANSLATIONS.find((t) => t.value === translation)?.label}</p>
          </div>
          <div style={{ minWidth: '180px' }}>
            <p style={{ margin: '0 0 6px 0', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Espaçamento</p>
            <p style={{ margin: 0, fontWeight: 700 }}>{lineSpacing === 'compact' ? 'Compacto' : 'Confortável'}</p>
          </div>
          <div style={{ minWidth: '180px' }}>
            <p style={{ margin: '0 0 6px 0', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Versículos</p>
            <p style={{ margin: 0, fontWeight: 700 }}>{showVerseNumbers ? 'Com números' : 'Sem números'}</p>
          </div>
          <div style={{ minWidth: '180px' }}>
            <p style={{ margin: '0 0 6px 0', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Lembrete</p>
            <p style={{ margin: 0, fontWeight: 700 }}>{reminderEnabled ? `Ativo (${reminderTime})` : 'Inativo'}</p>
          </div>
        </div>
      </div>

      <p className="page-footer-note">
        Suas preferências são salvas localmente no navegador.
      </p>
    </section>
  );
}
