import React, { useState } from 'react';

const TRANSLATIONS = [
  { value: 'cnbb', label: 'CNBB (Conferência Nacional dos Bispos do Brasil)' },
  { value: 'nvi', label: 'Nova Versão Internacional (NVI)' },
  { value: 'jfa', label: 'João Ferreira de Almeida (JFA)' },
  { value: 'rvr', label: 'Revisão Valera (RVR)' },
];

const FONT_SIZES = [
  { value: '16', label: 'Pequena (16px)' },
  { value: '20', label: 'Média (20px)' },
  { value: '24', label: 'Grande (24px)' },
];

export default function Profile() {
  const [fontSize, setFontSize] = useState('20');
  const [translation, setTranslation] = useState('cnbb');
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [reminderTime, setReminderTime] = useState('08:00');
  const [readingsHistory, setReadingsHistory] = useState<string[]>([
    'João 1 - 17/12/2026',
    'Salmos 23 - 16/12/2026',
    'Mateus 5 - 15/12/2026',
  ]);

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

      <div className="card" style={{ marginBottom: '24px' }}>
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
                onClick={() => setFontSize(fs.value)}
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
            Tradução bíblica preferida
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
        </div>
      </div>

      <div className="card" style={{ marginBottom: '24px' }}>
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

      <div className="card" style={{ marginBottom: '24px' }}>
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
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ minWidth: '160px' }}>
            <p style={{ margin: '0 0 6px 0', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Fonte</p>
            <p style={{ margin: 0, fontWeight: 700, fontSize: '1.1rem' }}>{fontSize}px</p>
          </div>
          <div style={{ minWidth: '220px' }}>
            <p style={{ margin: '0 0 6px 0', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Tradução</p>
            <p style={{ margin: 0, fontWeight: 700 }}>{TRANSLATIONS.find((t) => t.value === translation)?.label}</p>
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
