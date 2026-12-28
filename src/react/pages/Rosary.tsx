import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { updateCloudPreferences, PREFERENCES_EVENT, type CloudSettings } from '@/lib/cloudData';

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
  salveRainha: `Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa. Salve! À vós clamamos, desterrados filhos de Eva. À vós suspiramos, gementes e chorantes neste vale de lágrimas. Eia, portanto, Advogada nossa, esses vossos olhos misericordiosos a nós volvei. E após este desterro, mostrai-nos Jesus, bendito fruto do vosso ventre. Ó clemente, ó piedosa, ó doce Virgem Maria. V. Rogai por nós, Santa Mãe de Deus. R. Para que sejamos feitos dignos das promessas de Cristo.`,
};

const SINAL_CRUZ = 'Em nome do Pai, e do Filho, e do Espírito Santo. Amém.';

/* Oração introdutória: Sinal da Cruz → Credo → Pai Nosso → 3 Ave-Marias → Glória ao Pai */
const INTRO_STEPS = [
  { label: 'Sinal da Cruz', text: SINAL_CRUZ },
  { label: 'Credo', text: PRAYERS.creio },
  { label: 'Pai Nosso', text: PRAYERS.paiNosso },
  { label: 'Ave Maria 1 de 3', text: PRAYERS.aveMaria },
  { label: 'Ave Maria 2 de 3', text: PRAYERS.aveMaria },
  { label: 'Ave Maria 3 de 3', text: PRAYERS.aveMaria },
  { label: 'Glória ao Pai', text: PRAYERS.gloria },
];

/* Uma década: 1 Pai Nosso (índice 0) → 10 Ave-Marias (índices 1-10) → Glória & Fátima (índice 11) */
const BEADS_PER_DECADE = 12;
const INTRO_COUNT = INTRO_STEPS.length; // 7
const DECADES = 5; // 5
const FINAL_POSITION = INTRO_COUNT + DECADES * BEADS_PER_DECADE; // 67

type RosaryPhase = 'intro' | 'decena' | 'final';
type RosaryProgress = {
  mystery: MysteryName;
  phase: RosaryPhase;
  introIndex: number;
  decadeIndex: number;
  beadIndex: number;
};

const ROSARY_PROGRESS_KEY = 'trilho_rosary_progress';

function sanitizeRosaryProgress(value: unknown): RosaryProgress | null {
  if (!value || typeof value !== 'object') return null;
  const data = value as Record<string, unknown>;
  if (!['alegre', 'doloroso', 'glorioso', 'luminoso'].includes(String(data.mystery))) return null;
  if (!['intro', 'decena', 'final'].includes(String(data.phase))) return null;
  return {
    mystery: data.mystery as MysteryName,
    phase: data.phase as RosaryPhase,
    introIndex: Math.max(0, Math.min(Number(data.introIndex) || 0, INTRO_STEPS.length - 1)),
    decadeIndex: Math.max(0, Math.min(Number(data.decadeIndex) || 0, DECADES - 1)),
    beadIndex: Math.max(0, Math.min(Number(data.beadIndex) || 0, BEADS_PER_DECADE - 1)),
  };
}

function readRosaryProgress(): RosaryProgress | null {
  try {
    const raw = localStorage.getItem(ROSARY_PROGRESS_KEY);
    return raw ? sanitizeRosaryProgress(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

export default function Rosary() {
  const initialProgress = readRosaryProgress();
  const [mystery, setMystery] = useState<Mystery>(
    () => MYSTERIES.find((m) => m.key === initialProgress?.mystery) || getMysteryOfTheDay()
  );
  const skipCloudWriteRef = useRef(true);
  /* phase: 'intro' | 'decena' | 'final' */
  const [phase, setPhase] = useState<RosaryPhase>(initialProgress?.phase || 'intro');
  const [introIndex, setIntroIndex] = useState(initialProgress?.introIndex || 0);
  const [decadeIndex, setDecadeIndex] = useState(initialProgress?.decadeIndex || 0);
  const [beadIndex, setBeadIndex] = useState(initialProgress?.beadIndex || 0);

  useEffect(() => {
    const progress: RosaryProgress = { mystery: mystery.key, phase, introIndex, decadeIndex, beadIndex };
    try {
      localStorage.setItem(ROSARY_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignora falha de armazenamento
    }
    if (skipCloudWriteRef.current) {
      skipCloudWriteRef.current = false;
      return;
    }
    void updateCloudPreferences({ rosary: progress });
  }, [mystery.key, phase, introIndex, decadeIndex, beadIndex]);

  useEffect(() => {
    const handlePreferences = (event: Event) => {
      const settings = (event as CustomEvent<CloudSettings>).detail || {};
      const progress = sanitizeRosaryProgress(settings.rosary);
      if (!progress) return;
      const nextMystery = MYSTERIES.find((m) => m.key === progress.mystery);
      if (nextMystery) setMystery(nextMystery);
      setPhase(progress.phase);
      setIntroIndex(progress.introIndex);
      setDecadeIndex(progress.decadeIndex);
      setBeadIndex(progress.beadIndex);
    };
    window.addEventListener(PREFERENCES_EVENT, handlePreferences);
    return () => window.removeEventListener(PREFERENCES_EVENT, handlePreferences);
  }, []);

  const isTodayMystery = useMemo(() => {
    return mystery.key === getMysteryOfTheDay().key;
  }, [mystery.key]);

  const mysterySingular = useMemo(() => {
    return mystery.label.replace('Mistérios', 'Mistério').replace(/s$/, '');
  }, [mystery.label]);

  const nextBead = useCallback(() => {
    if (phase === 'intro') {
      if (introIndex < INTRO_STEPS.length - 1) {
        setIntroIndex((p) => p + 1);
      } else {
        setPhase('decena');
        setDecadeIndex(0);
        setBeadIndex(0);
      }
    } else if (phase === 'decena') {
      if (beadIndex < BEADS_PER_DECADE - 1) {
        setBeadIndex((p) => p + 1);
      } else if (decadeIndex < DECADES - 1) {
        setDecadeIndex((p) => p + 1);
        setBeadIndex(0);
      } else {
        setPhase('final');
      }
    }
    /* 'final' is terminal: nothing advances further */
  }, [phase, introIndex, beadIndex, decadeIndex]);

  const prevBead = useCallback(() => {
    if (phase === 'intro') {
      setIntroIndex((p) => Math.max(0, p - 1));
    } else if (phase === 'decena') {
      if (beadIndex > 0) {
        setBeadIndex((p) => p - 1);
      } else if (decadeIndex > 0) {
        setDecadeIndex((p) => p - 1);
        setBeadIndex(BEADS_PER_DECADE - 1);
      }
    } else if (phase === 'final') {
      setPhase('decena');
      setDecadeIndex(DECADES - 1);
      setBeadIndex(BEADS_PER_DECADE - 1);
    }
  }, [phase, introIndex, beadIndex, decadeIndex]);

  const restart = useCallback(() => {
    setPhase('intro');
    setIntroIndex(0);
    setDecadeIndex(0);
    setBeadIndex(0);
  }, []);

  // Tecla Espaço avança a conta (updates funcionais para nunca travar em closure obsoleto)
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
    restart();
  };

  /* --- Posição linear no terço inteiro (0 a FINAL_POSITION) para o anel de progresso --- */
  let position = 0;
  if (phase === 'intro') {
    position = introIndex;
  } else if (phase === 'decena') {
    position = INTRO_COUNT + decadeIndex * BEADS_PER_DECADE + beadIndex;
  } else {
    position = FINAL_POSITION;
  }
  const progress = position / FINAL_POSITION;
  const pct = Math.round(progress * 100);
  const strokeDashoffset = 628 - (628 * progress);

  /* --- Oração e rótulo da etapa atual --- */
  let prayerLabel = '';
  let currentPrayer = '';
  let showingMystery = false;

  if (phase === 'intro') {
    prayerLabel = INTRO_STEPS[introIndex].label;
    currentPrayer = INTRO_STEPS[introIndex].text;
  } else if (phase === 'decena') {
    showingMystery = true;
    if (beadIndex === 0) {
      prayerLabel = 'Pai Nosso';
      currentPrayer = PRAYERS.paiNosso;
    } else if (beadIndex === BEADS_PER_DECADE - 1) {
      prayerLabel = 'Glória e Oração de Fátima';
      currentPrayer = `${PRAYERS.gloria}\n\n${PRAYERS.fatima}`;
    } else {
      prayerLabel = `Ave Maria ${beadIndex} de 10`;
      currentPrayer = PRAYERS.aveMaria;
    }
  } else {
    prayerLabel = 'Oração Final';
    currentPrayer = PRAYERS.salveRainha;
  }

  const isCompleted = phase === 'final';
  const canGoBack = phase === 'intro' && introIndex === 0;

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
        <span style={{ fontWeight: 700, color: 'var(--accent-start)', fontSize: '1.15rem' }}>{mystery.label}</span>
        {isTodayMystery && (
          <span style={{ fontSize: '0.8rem', color: 'var(--accent-start)', fontWeight: 700 }}> ● Hoje</span>
        )}
      </div>

      <div className="card" style={{ marginBottom: '1rem', padding: '28px 32px', textAlign: 'center' }}>
        <div className="rosary-mystery">
          <span className="mystery-label">
            {phase === 'intro' ? 'Oração Inicial' : phase === 'final' ? 'Oração Final' : 'Meditação'}
          </span>
          <span className="mystery-name">
            {phase === 'intro' ? INTRO_STEPS[introIndex].label
              : phase === 'final' ? 'Salve Rainha'
              : `${decadeIndex + 1}º ${mysterySingular}: ${mystery.decades[decadeIndex]}`}
          </span>
        </div>

        <div
          className="circle-display rosary-gauge"
          role="button"
          tabIndex={0}
          onClick={nextBead}
          onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); nextBead(); } }}
          style={{ cursor: 'pointer', marginBottom: '14px' }}
          aria-label={`Progresso do terço, ${pct}%. Clique para avançar a conta.`}
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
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
          <div className="circle-text">{pct}%</div>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ margin: '0 0 8px 0', color: 'var(--text)', fontFamily: 'var(--font-serif)' }}>{prayerLabel}</h3>
          <p style={{ whiteSpace: 'pre-line', lineHeight: 1.9, fontSize: '1.15rem', fontFamily: 'var(--font-serif)', color: 'var(--text)', margin: 0 }}>{currentPrayer}</p>
          {showingMystery && (
            <p style={{ fontWeight: 700, color: 'var(--text-secondary)', marginTop: '10px', fontSize: '0.9rem', fontFamily: 'var(--font-sans)' }}>
              Meditação: {mystery.decades[decadeIndex]}
            </p>
          )}
        </div>

        {/* Contas da década em andamento */}
        {phase === 'decena' && (
          <>
            <div className="beads" aria-label="Contas do terço">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={`bead ${i + 1 === beadIndex ? 'active' : ''} ${i + 1 < beadIndex ? 'passed' : ''}`}
                  style={{
                    background: i + 1 < beadIndex ? 'var(--card-secondary)' : i + 1 === beadIndex ? 'var(--accent-gradient)' : 'var(--card-bg)',
                    color: i + 1 === beadIndex ? '#fff' : i + 1 < beadIndex ? 'var(--accent-start)' : 'var(--text)',
                    borderColor: i + 1 === beadIndex ? 'var(--accent-end)' : 'var(--border)',
                  }}
                  aria-label={`Conta ${i + 1}`}
                >
                  {i + 1}
                </div>
              ))}
              <div
                className="bead gloria"
                style={{
                  background: beadIndex === BEADS_PER_DECADE - 1 ? 'var(--accent-gradient)' : 'var(--card-bg)',
                  color: beadIndex === BEADS_PER_DECADE - 1 ? '#fff' : 'var(--text)',
                  borderColor: beadIndex === BEADS_PER_DECADE - 1 ? 'var(--accent-end)' : 'var(--border)',
                }}
                aria-label="Glória"
              >
                G
              </div>
            </div>

            <div className="rosary-actions">
              <button
                onClick={prevBead}
                disabled={canGoBack}
                className="rosary-btn"
              >
                <span>‹</span> Voltar
              </button>
              <button
                onClick={nextBead}
                disabled={isCompleted}
                className="rosary-btn primary"
              >
                Próxima Conta <span>›</span>
              </button>
              <button
                onClick={restart}
                className="rosary-btn"
              >
                Reiniciar
              </button>
            </div>
          </>
        )}

        {/* Controles também nas fases introdutória e final */}
        {phase !== 'decena' && (
          <div className="rosary-actions">
            <button
              onClick={prevBead}
              disabled={canGoBack}
              className="rosary-btn"
            >
              <span>‹</span> Voltar
            </button>
            <button
              onClick={nextBead}
              disabled={isCompleted}
              className="rosary-btn primary"
            >
              {isCompleted ? 'Concluído' : 'Próxima Conta'} <span>›</span>
            </button>
            <button
              onClick={restart}
              className="rosary-btn"
            >
              Reiniciar
            </button>
          </div>
        )}
      </div>

      <div className="mystery-pills" style={{ gap: '8px', marginTop: '8px' }}>
        {MYSTERIES.map((m) => (
          <button
            key={m.key}
            onClick={() => changeMystery(m)}
            style={{
              padding: '6px 12px',
              fontSize: '0.9rem',
              borderRadius: 'var(--radius-xl)',
              background: m.key === mystery.key ? 'var(--accent-start)' : 'var(--card-bg)',
              color: m.key === mystery.key ? '#fff' : 'var(--text)',
              border: `1px solid ${m.key === mystery.key ? 'var(--accent-end)' : 'var(--border)'}`,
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
        {isCompleted
          ? 'Terço concluído! Reze a Salve Rainha e reinicie quando quiser.'
          : 'Mistério automático conforme o dia da semana. Use a tecla <strong>Espaço</strong> ou clique no anel para avançar a conta.'}
      </p>
    </section>
  );
}
