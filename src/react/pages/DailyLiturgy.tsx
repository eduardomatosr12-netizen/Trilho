import React, { useState } from 'react';

const MONTHS_PT = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

const WEEKDAYS_PT = [
  'Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira',
  'Quinta-feira', 'Sexta-feira', 'Sábado',
];

function liturgicalColorFor(date: Date): { color: string; label: string; season: string; hex: string } {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if ((month === 12 && day >= 17) || (month === 1 && day <= 13)) {
    return { color: 'Roxo', label: 'Advento', season: 'Tempo de Advento', hex: '#8e44ad' };
  }
  if ((month === 12 && day >= 24) || (month === 1 && day <= 8)) {
    return { color: 'Branco', label: 'Natal', season: 'Tempo de Natal', hex: '#f5f2ea' };
  }
  if (month === 2 || (month === 3 && day <= 5)) {
    return { color: 'Roxo', label: 'Quaresma', season: 'Tempo da Quaresma', hex: '#8e44ad' };
  }
  if (month === 3 && day >= 6) {
    return { color: 'Branco', label: 'Páscoa', season: 'Tempo Pascal', hex: '#f5f2ea' };
  }
  return { color: 'Verde', label: 'Comum', season: 'Tempo Comum', hex: '#2ecc71' };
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
  const { color, label, season, hex } = liturgicalColorFor(today);

  const tabs = [
    { key: 'primeira', label: 'Primeira Leitura' },
    { key: 'salmo', label: 'Salmo' },
    { key: 'segunda', label: 'Segunda Leitura' },
    { key: 'evangelho', label: 'Evangelho' },
  ];

  const reading = SAMPLE_READINGS[activeTab];
  const dayName = WEEKDAYS_PT[today.getDay()];
  const fullDate = `${dayName}, ${today.getDate()} de ${MONTHS_PT[today.getMonth()]} de ${today.getFullYear()}`;

  return (
    <section className="page-content">
      <div className="page-header">
        <div className="lit-day">
          <span className="lit-date">{fullDate}</span>
          <span className="lit-color-badge">
            <span className="lit-color-dot" style={{ backgroundColor: hex }}></span>
            {color} — {label}
          </span>
        </div>
        <h1 className="page-title">Liturgia do Dia</h1>
        <p className="page-subtitle">{season} • Leitura segundo o calendário litúrgico católico.</p>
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

      <div className="reading-column">
        <div className="reading-card">
          <span className="reference">{reading.reference}</span>
          <h2>{reading.title}</h2>
          <p>{reading.content}</p>
        </div>
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic', marginTop: '1.5rem' }}>
        Textos litúrgicos de exemplo. Em breve: integração com leituras do dia.
      </p>
    </section>
  );
}
