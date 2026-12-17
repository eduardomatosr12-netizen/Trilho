import React, { useState } from 'react';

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

  // Carrega estado salvo no localStorage com validação defensiva
  React.useEffect(() => {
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

  // Persiste alterações no localStorage
  React.useEffect(() => {
    try {
      localStorage.setItem('trilho_confession', JSON.stringify(checked));
    } catch {
      // Ignora falha de armazenamento
    }
  }, [checked]);

  const toggleItem = (topicId: string, itemIndex: number) => {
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
  };

  const isChecked = (topicId: string, itemIndex: number) => {
    return (checked[topicId] || []).includes(itemIndex);
  };

  const totalChecked = Object.values(checked).reduce((sum, arr) => sum + arr.length, 0);
  const totalItems = TOPICS.reduce((sum, t) => sum + t.items.length, 0);

  return (
    <section className="page-content">
      <h2>Guia da Confissão</h2>
      <p style={{ marginBottom: '1rem' }}>
        Prepare-se para o sacramento da Penitência com este exame de consciência.
      </p>

      <div style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
        {totalChecked}/{totalItems} itens assinalados
      </div>

      {TOPICS.map((topic) => (
        <div key={topic.id} className="card" style={{ marginBottom: '1rem' }}>
          <h3 style={{ margin: '0 0 10px 0', color: 'var(--accent)' }}>{topic.title}</h3>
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

      <div className="card" style={{ background: 'var(--accent-light)', borderColor: 'var(--border)' }}>
        <h3 style={{ margin: '0 0 10px 0', color: 'var(--accent)' }}>Ato de Contrição</h3>
        <p style={{ whiteSpace: 'pre-line', lineHeight: 1.7, marginBottom: '10px' }}>{ACTO_CONTRICAO}</p>
        <button
          onClick={() => setShowAbsolution((p) => !p)}
          style={{ padding: '8px 16px', fontSize: '0.95rem' }}
        >
          {showAbsolution ? 'Ocultar absolvição' : 'Mostrar palavras do sacerdote'}
        </button>
        {showAbsolution && (
          <div style={{ marginTop: '10px', padding: '12px', background: 'var(--card-bg)', color: 'var(--text)', borderLeft: '4px solid var(--accent)', borderRadius: '0 6px 6px 0' }}>
            <p style={{ margin: 0, whiteSpace: 'pre-line', fontStyle: 'italic' }}>{ABSOLUTION}</p>
          </div>
        )}
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic', marginTop: '1rem' }}>
        Marque os itens que deseja lembrar ao falar com o padre. Este guia é uma ajuda pessoal e não substitui a confissão sacramental.
      </p>
    </section>
  );
}
