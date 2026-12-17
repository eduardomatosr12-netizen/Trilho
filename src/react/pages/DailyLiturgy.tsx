import React, { useState } from 'react';

const MONTHS_PT = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

function getLiturgicalColor(date: Date): { color: string; label: string; season: string } {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if ((month === 12 && day >= 17) || (month === 1 && day <= 13)) {
    return { color: 'Roxo', label: 'Advento', season: 'Tempo de Advento' };
  }
  if ((month === 12 && day >= 24) || (month === 1 && day <= 8)) {
    return { color: 'Branco', label: 'Natal', season: 'Tempo de Natal' };
  }
  if (month === 2 || (month === 3 && day <= 5)) {
    return { color: 'Roxo', label: 'Quaresma', season: 'Tempo da Quaresma' };
  }
  if (month === 3 && day >= 6) {
    return { color: 'Branco', label: 'Páscoa', season: 'Tempo Pascal' };
  }
  if (month === 4 || month === 5 || month === 6 || month === 7 || month === 8 || month === 9) {
    return { color: 'Verde', label: 'Comum', season: 'Tempo Comum' };
  }
  if (month === 10 || month === 11) {
    return { color: 'Verde', label: 'Comum', season: 'Tempo Comum' };
  }
  return { color: 'Verde', label: 'Comum', season: 'Tempo Comum' };
}

const SAMPLE_READINGS = {
  primeira: {
    title: 'Primeira Leitura',
    reference: 'Isaías 55, 1-3',
    content: 'Assim diz o Senhor: "Vinde, todos os que tendes sede, vinde às águas; e vós que não tendes dinheiro, vinde, comprai e comei. Vinde, comprai sem dinheiro e sem preço vinho e leite. Por que gastais o dinheiro naquilo que não é pão, e o vosso trabalho naquilo que não satisfaz? Ouvi-me atentamente, e comei o que é bom, e deleite-se a vossa alma com a gordura. Inclinai o vosso ouvido e vinde a mim; ouvi, e a vossa alma viverá. Farei convosco uma aliança eterna, as bênçãos fiéis prometidas a Davi."',
  },
  salmo: {
    title: 'Salmo Responsorial',
    reference: 'Salmo 144 (145)',
    content: 'R. O Senhor é justo em todos os seus caminhos e santo em todas as suas obras.\n\nO Senhor é piedoso e misericordioso, lento à ira e grande em clemência. O Senhor é bom para todos e a sua ternura se estende a todas as suas criaturas.\n\nR. O Senhor é justo em todos os seus caminhos e santo em todas as suas obras.\n\nOs vossos olhos, Senhor, veem todas as coisas, e vós sois justo em todas as vossas obras. O Senhor está perto de todos os que o invocam, de todos os que o invocam com sinceridade.\n\nR. O Senhor é justo em todos os seus caminhos e santo em todas as suas obras.',
  },
  segunda: {
    title: 'Segunda Leitura',
    reference: 'Romanos 8, 35.37-39',
    content: 'Irmãos: Quem nos separará do amor de Cristo? A tribulação? A angústia? A perseguição? A fome? A nudez? O perigo? A espada? ... Mas em todas estas coisas somos mais que vencedores, graças àquele que nos amou. Pois estou certo de que nem a morte nem a vida, nem os anjos nem os principados, nem o presente nem o futuro, nem os poderes, nem a altura nem a profundidade, nem qualquer outra criatura poderá nos separar do amor de Deus, manifestado em Cristo Jesus nosso Senhor.',
  },
  evangelho: {
    title: 'Evangelho',
    reference: 'Mateus 14, 13-21',
    content: 'Naquele tempo, Jesus, tendo ouvido a notícia da morte de João Batista, partiu dali num barco, para um lugar deserto, à parte. As multidões, sabendo disso, seguiram-no a pé, saindo das cidades. Quando desembarcou, viu uma grande multidão, sentiu compaixão delas e curou os seus doentes.\n\nAo anoitecer, os discípulos aproximaram-se dele dizendo: "Este lugar é deserto e a hora já adiantada. Despeda as multidões, para que vão às aldeias comprar comida para si."\n\nJesus respondeu: "Não é preciso que vão. Dai-lhes vós mesmos de comer." Eles disseram: "Não temos aqui senão cinco pães e dois peixes." Ele disse: "Tragam-nos aqui." Então ordenou que as multidões se sentassem na erva. Pegando os cinco pães e os dois peixes, erguiu os olhos ao céu, abençoou, partiu os pães e os deu aos discípulos, e os discípulos os deram às multidões. Todos comeram e ficaram satisfeitos. E levantaram do que sobrou doze cestas cheias de pedaços. Os que comeram eram cerca de cinco mil homens, sem contar as mulheres e as crianças.',
  },
};

export default function DailyLiturgy() {
  const [activeTab, setActiveTab] = useState<'primeira' | 'salmo' | 'segunda' | 'evangelho'>('primeira');
  const today = new Date();
  const { color, label, season } = getLiturgicalColor(today);

  const tabs = [
    { key: 'primeira', label: 'Primeira Leitura' },
    { key: 'salmo', label: 'Salmo' },
    { key: 'segunda', label: 'Segunda Leitura' },
    { key: 'evangelho', label: 'Evangelho' },
  ];

  const reading = SAMPLE_READINGS[activeTab];

  return (
    <section className="page-content">
      <div className="card" style={{ marginBottom: '1rem' }}>
        <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem' }}>Liturgia Diária</h2>
        <p style={{ margin: '0 0 0.75rem 0' }}>
          {today.getDate()} de {MONTHS_PT[today.getMonth()]} de {today.getFullYear()}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span
            style={{
              display: 'inline-block',
              padding: '6px 12px',
              borderRadius: '20px',
              background: '#2c5f8a',
              color: '#fff',
              fontWeight: 600,
              fontSize: '0.9rem',
            }}
          >
            {label}
          </span>
          <span style={{ fontSize: '0.9rem', color: '#666' }}>{season}</span>
          <span
            style={{
              display: 'inline-block',
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              border: '2px solid #2c5f8a',
              background: color === 'Roxo' ? '#8e44ad' : color === 'Branco' ? '#fff' : color === 'Verde' ? '#2ecc71' : '#f1c40f',
              boxShadow: '0 0 0 1px #fff',
            }}
          ></span>
          <span style={{ fontSize: '0.9rem', color: '#666' }}>Cor litúrgica: {color}</span>
        </div>
      </div>

      <div className="tab-list">
        {tabs.map((t) => (
          <button
            key={t.key}
            className={`tab-btn ${t.key === activeTab ? 'active' : ''}`}
            onClick={() => setActiveTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="card" style={{ lineHeight: 1.8 }}>
        <h3>{reading.title}</h3>
        <p style={{ fontWeight: 600, color: '#2c5f8a', marginBottom: '0.5rem' }}>{reading.reference}</p>
        <p>{reading.content}</p>
      </div>

      <p style={{ fontSize: '0.85rem', color: '#888', fontStyle: 'italic', marginTop: '1rem' }}>
        Textos litúrgicos de exemplo. Em breve: integração com leituras do dia.
      </p>
    </section>
  );
}
