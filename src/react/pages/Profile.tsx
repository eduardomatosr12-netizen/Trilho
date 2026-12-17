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
      <h2>Perfil do Usuário</h2>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ margin: '0 0 1rem 0', color: 'var(--accent)' }}>Preferências de Leitura</h3>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, color: 'var(--accent)' }}>
            Tamanho da fonte de leitura
          </label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {FONT_SIZES.map((fs) => (
              <button
                key={fs.value}
                onClick={() => setFontSize(fs.value)}
                style={{
                  padding: '8px 14px',
                  fontSize: '0.9rem',
                  borderRadius: '6px',
                  border: `1px solid ${fontSize === fs.value ? 'var(--accent)' : 'var(--border)'}`,
                  background: fontSize === fs.value ? 'var(--accent)' : 'var(--card-bg)',
                  color: fontSize === fs.value ? '#fff' : 'var(--text)',
                  fontWeight: 500,
                }}
              >
                {fs.label}
              </button>
            ))}
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '6px' }}>
            Aplica-se à Bíblia e às orações.
          </p>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, color: 'var(--accent)' }}>
            Tradução bíblica preferida
          </label>
          <select
            value={translation}
            onChange={(e) => setTranslation(e.target.value)}
            style={{ padding: '8px 12px', fontSize: '0.95rem', borderRadius: '6px', border: '1px solid var(--border)' }}
          >
            {TRANSLATIONS.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ margin: '0 0 1rem 0', color: 'var(--accent)' }}>Lembrete Diário de Oração</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
          <input
            type="checkbox"
            checked={reminderEnabled}
            onChange={() => setReminderEnabled((p) => !p)}
            style={{ width: '18px', height: '18px', accentColor: 'var(--accent)' }}
          />
          <label style={{ margin: 0, cursor: 'pointer', fontWeight: 500 }}>Ativar lembrete diário</label>
        </div>
        <div style={{ marginLeft: '40px' }}>
          <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Horário do lembrete
          </label>
          <input
            type="time"
            value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)}
            disabled={!reminderEnabled}
            style={{ padding: '6px 10px', fontSize: '0.95rem', borderRadius: '6px', border: '1px solid var(--border)' }}
          />
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ margin: '0 0 1rem 0', color: 'var(--accent)' }}>Histórico de Leitura</h3>
        <button
          onClick={addReading}
          style={{ marginBottom: '10px', padding: '8px 16px', fontSize: '0.95rem' }}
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
                padding: '8px 0',
                borderBottom: i < readingsHistory.length - 1 ? '1px solid #eee' : 'none',
                fontSize: '0.95rem',
              }}
            >
              <span>{r}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 600 }}>✓</span>
            </div>
          ))}
          {readingsHistory.length === 0 && (
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              Nenhuma leitura registrada ainda.
            </p>
          )}
        </div>
      </div>

      <div className="card">
        <h3 style={{ margin: '0 0 1rem 0', color: 'var(--accent)' }}>Resumo</h3>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ minWidth: '140px' }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Fonte</p>
            <p style={{ margin: 0, fontWeight: 600 }}>{fontSize}px</p>
          </div>
          <div style={{ minWidth: '200px' }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Tradução</p>
            <p style={{ margin: 0, fontWeight: 600 }}>{TRANSLATIONS.find((t) => t.value === translation)?.label}</p>
          </div>
          <div style={{ minWidth: '160px' }}>
            <p style={{ margin: '0 0 4px 0', fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Lembrete</p>
            <p style={{ margin: 0, fontWeight: 600 }}>{reminderEnabled ? `Ativo (${reminderTime})` : 'Inativo'}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
