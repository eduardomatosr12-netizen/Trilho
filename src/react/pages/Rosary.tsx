import React, { useState, useMemo } from 'react';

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
    case 0: return MYSTERIES[2]; // Domingo - Glorioso
    case 1: return MYSTERIES[0]; // Segunda - Gozoso
    case 2: return MYSTERIES[1]; // Terça - Doloroso
    case 3: return MYSTERIES[3]; // Quarta - Luminoso
    case 4: return MYSTERIES[0]; // Quinta - Gozoso
    case 5: return MYSTERIES[1]; // Sexta - Doloroso
    case 6: return MYSTERIES[2]; // Sábado - Glorioso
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
  const [decadeIndex, setDecadeIndex] = useState(0); // 0-4
  const [beadIndex, setBeadIndex] = useState(0); // 0-10

  const isTodayMystery = useMemo(() => {
    return mystery.key === getMysteryOfTheDay().key;
  }, [mystery.key]);

  const totalBeads = step === 'decena' ? 10 : 0;

  const nextBead = () => {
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
  };

  const prevBead = () => {
    if (step === 'decena') {
      if (beadIndex > 0) {
        setBeadIndex((p) => p - 1);
      } else if (decadeIndex > 0) {
        setDecadeIndex((p) => p - 1);
        setBeadIndex(9);
      }
    }
  };

  const changeMystery = (m: Mystery) => {
    setMystery(m);
    setStep('inicio');
    setDecadeIndex(0);
    setBeadIndex(0);
  };

  // Determine prayer text for current step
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
      // After 10 Hail Marys
      prayerLabel = 'Glória e Oração de Fátima';
      currentPrayer = `${PRAYERS.gloria}\n\n${PRAYERS.fatima}`;
    } else {
      prayerLabel = `Ave Maria ${beadIndex}`;
      currentPrayer = PRAYERS.aveMaria;
    }
  }

  return (
    <section className="page-content">
      <h2>Santo Terço</h2>

      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <span style={{ fontWeight: 600, color: '#666', fontSize: '0.85rem', textTransform: 'uppercase' }}>Mistério do dia:</span>
        <span style={{ fontWeight: 700, color: mystery.color, fontSize: '1.1rem' }}>{mystery.label}</span>
        {isTodayMystery && (
          <span style={{ fontSize: '0.8rem', color: '#27ae60', fontWeight: 600 }}> ● Hoje</span>
        )}
      </div>

      <div className="card" style={{ marginBottom: '1rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <h3 style={{ margin: '0 0 0.5rem 0', color: '#2c5f8a' }}>{prayerLabel}</h3>
          <p style={{ whiteSpace: 'pre-line', lineHeight: 1.7, fontSize: '1.05rem' }}>{currentPrayer}</p>
          {step === 'decena' && (
            <p style={{ fontWeight: 600, color: '#666', marginTop: '0.5rem', fontSize: '0.9rem' }}>
              Meditação: {mystery.decades[decadeIndex]}
            </p>
          )}
        </div>

        {showBeads && (
          <div className="bead-row">
            <button onClick={prevBead} disabled={beadIndex === 0 && decadeIndex === 0} style={{ padding: '6px 12px' }}>Anterior</button>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={`bead ${i === beadIndex ? 'active' : ''} ${i > 0 ? 'passed' : ''}`}
                  style={{
                    background: i < beadIndex ? '#e8e4dc' : i === beadIndex ? '#2c5f8a' : '#fff',
                    color: i === beadIndex ? '#fff' : i < beadIndex ? '#666' : '#2c5f8a',
                    borderColor: i === beadIndex ? '#2c5f8a' : '#d0c8c0',
                  }}
                >
                  {i + 1}
                </div>
              ))}
              <div
                className="bead"
                style={{
                  background: beadIndex >= 10 ? '#2c5f8a' : '#fff',
                  color: beadIndex >= 10 ? '#fff' : '#2c5f8a',
                  borderColor: beadIndex >= 10 ? '#2c5f8a' : '#d0c8c0',
                  width: '30px',
                  height: '30px',
                  fontSize: '0.85rem',
                }}
              >
                G
              </div>
            </div>
            <button onClick={nextBead} disabled={beadIndex >= 10 && decadeIndex >= 4} style={{ padding: '6px 12px' }}>Próxima</button>
          </div>
        )}

        <div style={{ display: 'flex', gap: '8px', marginTop: '1rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => setStep((p) => (p === 'inicio' ? 'decena' : 'inicio'))}
            disabled={step === 'decena' && decadeIndex >= 4 && beadIndex >= 10}
            style={{ padding: '8px 16px', fontSize: '0.95rem' }}
          >
            {step === 'inicio' ? 'Iniciar década' : 'Voltar ao início'}
          </button>
          <button
            onClick={() => {
              setStep('inicio');
              setDecadeIndex(0);
              setBeadIndex(0);
            }}
            style={{ padding: '8px 16px', fontSize: '0.95rem' }}
          >
            Reiniciar terço
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {MYSTERIES.map((m) => (
          <button
            key={m.key}
            onClick={() => changeMystery(m)}
            style={{
              padding: '6px 12px',
              fontSize: '0.9rem',
              borderRadius: '4px',
              background: m.key === mystery.key ? m.color : '#fff',
              color: m.key === mystery.key ? '#fff' : '#333',
              border: `1px solid ${m.color}`,
              fontWeight: 500,
            }}
          >
            {m.label}
          </button>
        ))}
      </div>

      <p style={{ fontSize: '0.85rem', color: '#888', fontStyle: 'italic', marginTop: '1rem' }}>
        Mistério automático conforme o dia da semana. Clique nos mistérios para escolher outro.
      </p>
    </section>
  );
}
