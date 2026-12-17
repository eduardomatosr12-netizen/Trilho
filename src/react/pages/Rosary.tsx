import React, { useState, useMemo, useEffect, useCallback } from 'react';

type MysteryName = 'alegre' | 'doloroso' | 'glorioso' | 'luminoso';

interface Mystery {
  key: MysteryName;
  label: string;
  color: string;
  decades: string[];
}

const MYSTERIES: Mystery[] = [
  {
    key: 'alegre',
    label: 'Mistérios Gozosos',
    color: '#8e44ad',
    decades: [
      'A Anunciação do Anjo à Virgem Maria',
      'A Visitação de Nossa Senhora a Santa Isabel',
      'O Nascimento de Jesus em Belém',
      'A Apresentação de Jesus no Templo',
      'O Encontro de Jesus com os Doutores no Templo',
    ],
  },
  {
    key: 'doloroso',
    label: 'Mistérios Dolorosos',
    color: '#c0392b',
    decades: [
      'A Oração de Jesus no Horto das Oliveiras',
      'A Flagelação de Jesus',
      'A Coroação de Espinhos',
      'Jesus Carrega a Cruz',
      'A Crucifixão e Morte de Jesus',
    ],
  },
  {
    key: 'glorioso',
    label: 'Mistérios Gloriosos',
    color: '#27ae60',
    decades: [
      'A Ressurreição de Jesus',
      'A Ascensão de Jesus aos Céus',
      'A Descida do Espírito Santo (Pentecostes)',
      'A Assunção de Maria aos Céus',
      'A Coroação de Maria como Rainha dos Céus e da Terra',
    ],
  },
  {
    key: 'luminoso',
    label: 'Mistérios Luminosos',
    color: '#f39c12',
    decades: [
      'O Batismo de Jesus no Jordão',
      'As Bodas de Caná',
      'O Anúncio do Reino de Deus',
      'A Transfiguração de Jesus',
      'A Instituição da Eucaristia',
    ],
  },
];

function getMysteryOfTheDay(): Mystery {
  const day = new Date().getDay();
  switch (day) {
    case 0: return MYSTERIES[2];
    case 1: return MYSTERIES[0];
    case 2: return MYSTERIES[1];
    case 3: return MYSTERIES[3];
    case 4: return MYSTERIES[0];
    case 5: return MYSTERIES[1];
    case 6: return MYSTERIES[2];
    default: return MYSTERIES[0];
  }
}

const PRAYERS = {
  creio: `Creio em Deus, Pai Todo-Poderoso, Criador do céu e da terra. E em Jesus Cristo, seu único Filho, nosso Senhor, que foi concebido pelo poder do Espírito Santo, nasceu da Virgem Maria, padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado, desceu aos infernos, ressuscitou ao terceiro dia, subiu aos céus, está sentado à direita de Deus Pai Todo-Poderoso, donde há de vir para julgar os vivos e os mortos. Creio no Espírito Santo, a santa Igreja Católica, a comunhão dos santos, a remissão dos pecados, a ressurreição da carne, e a vida eterna. Amém.`,
  paiNosso: `Pai nosso, que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade, assim na terra como no céu. O pão nosso de cada dia dai-nos hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação; mas livrai-nos do mal. Amém.`,
  aveMaria: `Ave, Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, orai por nós, pecadores, agora e na hora da nossa morte. Amém.`,
  gloria: `Glória ao Pai, ao Filho e ao Espírito Santo, como era no princípio, agora e sempre. Amém.`,
  fatima: `Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno, levai as almas todas para o Céu, especialmente as que mais precisarem da vossa misericórdia.`,
};

export default function Rosary() {
  const [mystery, setMystery] = useState<Mystery>(getMysteryOfTheDay());
  const [step, setStep] = useState<'inicio' | 'decena'>('inicio');
  const [decadeIndex, setDecadeIndex] = useState(0);
  const [beadIndex, setBeadIndex] = useState(0);

  const isTodayMystery = useMemo(() => {
    return mystery.key === getMysteryOfTheDay().key;
  }, [mystery.key]);

  const nextBead = useCallback(() => {
    if (step === 'decena') {
      if (beadIndex < 9) {
        setBeadIndex((p) => p + 1);
      } else if (decadeIndex < 4) {
        setDecadeIndex((p) => p + 1);
        setBeadIndex(0);
      } else {
        setStep('inicio');
        setDecadeIndex(0);
        setBeadIndex(0);
      }
    }
  }, [step, beadIndex, decadeIndex]);

  const prevBead = useCallback(() => {
    if (step === 'decena') {
      if (beadIndex > 0) {
        setBeadIndex((p) => p - 1);
      } else if (decadeIndex > 0) {
        setDecadeIndex((p) => p - 1);
        setBeadIndex(9);
      }
    }
  }, [step, beadIndex, decadeIndex]);

  // Tecla Espaço avança a conta
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.code === 'Space') {
      e.preventDefault();
      nextBead();
    }
  }, [nextBead]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const changeMystery = (m: Mystery) => {
    setMystery(m);
    setStep('inicio');
    setDecadeIndex(0);
    setBeadIndex(0);
  };

  // Calcular progresso do anel (0 a 1)
  // Cada década tem 11 contas (1 Pai Nosso + 10 Ave Marias + 1 Glória)
  // Total: 5 décadas × 11 = 55 contas + oração inicial (1 credo) = 56 passos
  const totalSteps = 56;
  let currentStep = 0;
  if (step === 'inicio') {
    currentStep = 0;
  } else {
    currentStep = 1 + decadeIndex * 11 + beadIndex;
  }
  const progress = currentStep / totalSteps;
  const strokeDashoffset = 628 - (628 * progress);

  let currentPrayer = '';
  let prayerLabel = '';
  let showBeads = false;

  if (step === 'inicio') {
    prayerLabel = 'Oração Inicial';
    currentPrayer = PRAYERS.creio;
    showBeads = false;
  } else {
    showBeads = true;
    if (beadIndex === 0) {
      prayerLabel = 'Pai Nosso';
      currentPrayer = PRAYERS.paiNosso;
    } else if (beadIndex === 11) {
      prayerLabel = 'Glória e Oração de Fátima';
      currentPrayer = `${PRAYERS.gloria}\n\n${PRAYERS.fatima}`;
    } else {
      prayerLabel = `Ave Maria ${beadIndex}`;
      currentPrayer = PRAYERS.aveMaria;
    }
  }

  return (
    <section className="page-content">
      <div className="page-header">
        <h1 className="page-title">Santo Terço</h1>
        <p className="page-subtitle">
          Reze o terço mistério a mistério, conta a conta.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <span style={{ fontWeight: 700, color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase' }}>Mistério do dia:</span>
        <span style={{ fontWeight: 700, color: mystery.color, fontSize: '1.15rem' }}>{mystery.label}</span>
        {isTodayMystery && (
          <span style={{ fontSize: '0.8rem', color: '#27ae60', fontWeight: 700 }}> ● Hoje</span>
        )}
      </div>

      <div className="card" style={{ marginBottom: '1rem', padding: '28px 32px', textAlign: 'center' }}>
        <div className="rosary-mystery">
          <span className="mystery-label">{step === 'inicio' ? 'Oração Inicial' : 'Meditação'}</span>
          <span className="mystery-name">{step === 'inicio' ? 'Credo' : mystery.decades[decadeIndex]}</span>
        </div>

        <div className="circle-display">
          <svg className="circle-svg" viewBox="0 0 100 100">
            <circle className="circle-bg" cx="50" cy="50" r="40" />
            <circle
              className="circle-progress"
              cx="50"
              cy="50"
              r="40"
              style={{ strokeDashoffset }}
            />
          </svg>
          <div className="circle-text">{Math.round(progress * 100)}%</div>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ margin: '0 0 8px 0', color: 'var(--text)', fontFamily: 'var(--font-serif)' }}>{prayerLabel}</h3>
          <p style={{ whiteSpace: 'pre-line', lineHeight: 1.9, fontSize: '1.15rem', fontFamily: 'var(--font-serif)', color: 'var(--text)', margin: 0 }}>{currentPrayer}</p>
          {step === 'decena' && (
            <p style={{ fontWeight: 700, color: 'var(--text-secondary)', marginTop: '10px', fontSize: '0.9rem', fontFamily: 'var(--font-sans)' }}>
              Meditação: {mystery.decades[decadeIndex]}
            </p>
          )}
        </div>

        {showBeads && (
          <>
            <div className="beads" aria-label="Contas do terço">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={`bead ${i === beadIndex ? 'active' : ''} ${i > 0 && i <= beadIndex ? 'passed' : ''}`}
                  style={{
                    background: i < beadIndex ? 'var(--card-secondary)' : i === beadIndex ? 'var(--accent-gradient)' : 'var(--card-bg)',
                    color: i === beadIndex ? '#fff' : i < beadIndex ? 'var(--accent-start)' : 'var(--text)',
                    borderColor: i === beadIndex ? 'var(--accent-end)' : 'var(--border)',
                  }}
                  aria-label={`Conta ${i + 1}`}
                >
                  {i + 1}
                </div>
              ))}
              <div
                className="bead gloria"
                style={{
                  background: beadIndex >= 10 ? 'var(--accent-gradient)' : 'var(--card-bg)',
                  color: beadIndex >= 10 ? '#fff' : 'var(--text)',
                  borderColor: beadIndex >= 10 ? 'var(--accent-end)' : 'var(--border)',
                }}
                aria-label="Glória"
              >
                G
              </div>
            </div>

            <div className="rosary-actions">
              <button
                onClick={prevBead}
                disabled={beadIndex === 0 && decadeIndex === 0}
                className="rosary-btn"
              >
                <span>‹</span> Anterior
              </button>
              <button
                onClick={nextBead}
                disabled={beadIndex >= 10 && decadeIndex >= 4}
                className="rosary-btn primary"
              >
                Próxima <span>›</span>
              </button>
            </div>

            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '14px', flexWrap: 'wrap' }}>
              <button
                onClick={() => setStep((p) => (p === 'inicio' ? 'decena' : 'inicio'))}
                disabled={step === 'decena' && decadeIndex >= 4 && beadIndex >= 10}
                className="rosary-btn"
              >
                {step === 'inicio' ? 'Iniciar década' : 'Voltar ao início'}
              </button>
              <button
                onClick={() => {
                  setStep('inicio');
                  setDecadeIndex(0);
                  setBeadIndex(0);
                }}
                className="rosary-btn"
              >
                Reiniciar terço
              </button>
            </div>
          </>
        )}
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {MYSTERIES.map((m) => (
          <button
            key={m.key}
            onClick={() => changeMystery(m)}
            style={{
              padding: '6px 12px',
              fontSize: '0.9rem',
              borderRadius: 'var(--radius-xl)',
              background: m.key === mystery.key ? m.color : 'var(--card-bg)',
              color: m.key === mystery.key ? '#fff' : 'var(--text)',
              border: `1px solid ${m.color}`,
              fontWeight: 700,
              fontFamily: 'var(--font-sans)',
              cursor: 'pointer',
            }}
          >
            {m.label}
          </button>
        ))}
      </div>

      <p className="rosary-note">
        Mistério automático conforme o dia da semana. Use a tecla <b>Espaço</b> para avançar a conta.
      </p>
    </section>
  );
}
