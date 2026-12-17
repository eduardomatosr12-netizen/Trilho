import React, { useState, useEffect, useCallback, useMemo } from 'react';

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

type ReadingItem = {
  referencia?: string;
  titulo?: string;
  texto?: string;
  refrao?: string;
  content?: string;
  reference?: string;
  title?: string;
};

type LeiturasApi = {
  primeiraLeitura?: ReadingItem[];
  salmo?: ReadingItem[];
  segundaLeitura?: ReadingItem[];
  evangelho?: ReadingItem[];
};

type LiturgyData = {
  data?: string;
  liturgia?: string;
  cor?: string;
  leituras?: LeiturasApi;
};

function mapApiReading(item: ReadingItem | undefined, fallback: { title: string; reference: string; content: string }) {
  if (!item) return fallback;
  const title = item.titulo || item.title || fallback.title;
  const reference = item.referencia || item.reference || fallback.reference;
  const content = item.texto || item.content || fallback.content;
  return { title, reference, content };
}

function mapApiSalmo(item: ReadingItem | undefined, fallback: { title: string; reference: string; content: string }) {
  if (!item) return fallback;
  const title = item.titulo || item.title || fallback.title;
  const reference = item.referencia || item.reference || fallback.reference;
  const refrao = item.refrao ? `\nRefrão: ${item.refrao}\n` : '';
  const content = (refrao + (item.texto || item.content || fallback.content)).trim();
  return { title, reference, content };
}

const LITURGY_CACHE_PREFIX = 'trilho_liturgy_';

function getCachedLiturgy(dateStr: string): LiturgyData | null {
  try {
    const raw = localStorage.getItem(`${LITURGY_CACHE_PREFIX}${dateStr}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.data) {
      return parsed as LiturgyData;
    }
    return null;
  } catch {
    return null;
  }
}

function setCachedLiturgy(dateStr: string, data: LiturgyData): void {
  try {
    localStorage.setItem(`${LITURGY_CACHE_PREFIX}${dateStr}`, JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}

export default function DailyLiturgy() {
  const [selectedDateStr, setSelectedDateStr] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'primeira' | 'salmo' | 'segunda' | 'evangelho'>('primeira');
  const [readings, setReadings] = useState<Record<string, { title: string; reference: string; content: string }>>(SAMPLE_READINGS);
  const [liturgyInfo, setLiturgyInfo] = useState<{ color: string; label: string; season: string; hex: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [hasSegunda, setHasSegunda] = useState(true);

  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];

  useEffect(() => {
    setSelectedDateStr(todayStr);
  }, []);

  const selectedDate = selectedDateStr ? new Date(selectedDateStr + 'T00:00:00') : today;
  const isToday = selectedDateStr === todayStr;

  const dayName = WEEKDAYS_PT[selectedDate.getDay()];
  const fullDate = `${dayName}, ${selectedDate.getDate()} de ${MONTHS_PT[selectedDate.getMonth()]} de ${selectedDate.getFullYear()}`;

  const defaultInfo = useMemo(() => liturgicalColorFor(selectedDate), [selectedDateStr]);
  const currentInfo = useMemo(() => liturgyInfo || defaultInfo, [selectedDateStr, liturgyInfo]);

  const changeDate = useCallback((offset: number) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + offset);
    setSelectedDateStr(d.toISOString().split('T')[0]);
  }, [selectedDate]);

  const fetchLiturgy = useCallback(async (dateStr: string) => {
    setLoading(true);
    setError(false);

    // 1. Tenta cache local primeiro
    const cached = getCachedLiturgy(dateStr);
    if (cached) {
      const cor = cached.cor || defaultInfo.color;
      const celebracao = cached.liturgia || defaultInfo.label;
      let hex = defaultInfo.hex;
      if (cor === 'Verde') hex = '#2ecc71';
      else if (cor === 'Roxo') hex = '#8e44ad';
      else if (cor === 'Branco') hex = '#f5f2ea';
      else if (cor === 'Vermelho') hex = '#c0392b';
      else if (cor === 'Rosa') hex = '#e84393';

      setLiturgyInfo({ color: cor, label: celebracao, season: celebracao, hex });

      const leituras = cached.leituras || {};
      setReadings({
        primeira: mapApiReading(leituras.primeiraLeitura?.[0], SAMPLE_READINGS.primeira),
        salmo: mapApiSalmo(leituras.salmo?.[0], SAMPLE_READINGS.salmo),
        segunda: mapApiReading(leituras.segundaLeitura?.[0], SAMPLE_READINGS.segunda),
        evangelho: mapApiReading(leituras.evangelho?.[0], SAMPLE_READINGS.evangelho),
      });
      setHasSegunda(Boolean(leituras.segundaLeitura?.length));
      setLoading(false);
      return;
    }

    // 2. Tenta API pública
    try {
      const d = new Date(dateStr + 'T00:00:00');
      const dia = String(d.getDate()).padStart(2, '0');
      const mes = String(d.getMonth() + 1).padStart(2, '0');
      const ano = String(d.getFullYear());

      const res = await fetch(`https://liturgia.up.railway.app/v2/?dia=${dia}&mes=${mes}&ano=${ano}`, {
        cache: 'no-store',
      });

      if (!res.ok) {
        throw new Error('API indisponível');
      }

      const data: LiturgyData = await res.json();

      const cor = data.cor || defaultInfo.color;
      const celebracao = data.liturgia || defaultInfo.label;
      let hex = defaultInfo.hex;
      if (cor === 'Verde') hex = '#2ecc71';
      else if (cor === 'Roxo') hex = '#8e44ad';
      else if (cor === 'Branco') hex = '#f5f2ea';
      else if (cor === 'Vermelho') hex = '#c0392b';
      else if (cor === 'Rosa') hex = '#e84393';

      setLiturgyInfo({ color: cor, label: celebracao, season: celebracao, hex });

      const leituras = data.leituras || {};
      setReadings({
        primeira: mapApiReading(leituras.primeiraLeitura?.[0], SAMPLE_READINGS.primeira),
        salmo: mapApiSalmo(leituras.salmo?.[0], SAMPLE_READINGS.salmo),
        segunda: mapApiReading(leituras.segundaLeitura?.[0], SAMPLE_READINGS.segunda),
        evangelho: mapApiReading(leituras.evangelho?.[0], SAMPLE_READINGS.evangelho),
      });
      setHasSegunda(Boolean(leituras.segundaLeitura?.length));

      // Salva no cache para uso offline
      setCachedLiturgy(dateStr, data);
    } catch {
      setError(true);
      setLiturgyInfo(defaultInfo);
      setReadings(SAMPLE_READINGS);
      setHasSegunda(true);
    } finally {
      setLoading(false);
    }
  }, [selectedDateStr, defaultInfo]);

  useEffect(() => {
    if (selectedDateStr) {
      fetchLiturgy(selectedDateStr);
    }
  }, [selectedDateStr, fetchLiturgy]);

  const tabs = [
    { key: 'primeira', label: 'Primeira Leitura' },
    { key: 'salmo', label: 'Salmo' },
    { key: 'segunda', label: 'Segunda Leitura' },
    { key: 'evangelho', label: 'Evangelho' },
  ];

  const visibleTabs = tabs.filter((t) => t.key !== 'segunda' || hasSegunda);

  useEffect(() => {
    if (!visibleTabs.includes(activeTab)) {
      setActiveTab('primeira');
    }
  }, [activeTab, visibleTabs]);

  const reading = readings[activeTab];

  const retry = useCallback(() => {
    setError(false);
    fetchLiturgy(selectedDateStr);
  }, [selectedDateStr, fetchLiturgy]);

  return (
    <section className="page-content">
      <div className="page-header">
        <div className="date-nav" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={() => changeDate(-1)}
            className="date-btn"
            aria-label="Dia anterior"
          >
            <span>‹</span>
          </button>
          <input
            type="date"
            value={selectedDateStr}
            onChange={(e) => setSelectedDateStr(e.target.value)}
            className="date-input"
            aria-label="Escolher data"
          />
          <button
            onClick={() => changeDate(1)}
            className="date-btn"
            aria-label="Próximo dia"
          >
            <span>›</span>
          </button>
          {!isToday && (
            <button
              onClick={() => {
                setSelectedDateStr(todayStr);
              }}
              className="date-btn today-btn"
              aria-label="Voltar para hoje"
            >
              Hoje
            </button>
          )}
        </div>
        <div className="lit-day">
          <span className="lit-date">{fullDate}</span>
          <span className="lit-color-badge">
            <span className="lit-color-dot" style={{ backgroundColor: currentInfo.hex }}></span>
            {currentInfo.color} — {currentInfo.label}
          </span>
        </div>
        <h1 className="page-title">Liturgia do Dia</h1>
        <p className="page-subtitle">{currentInfo.season} • Leitura segundo o calendário litúrgico católico.</p>
      </div>

      {/* Aviso de erro com botão Tentar novamente */}
      {error && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', padding: '2rem 1rem', color: 'var(--text-muted)', background: 'var(--accent-light)', borderRadius: '10px', border: '1px solid var(--border)', marginBottom: '1rem' }}>
          <p style={{ margin: 0, fontSize: '0.95rem' }}>
            Não foi possível carregar a liturgia online para esta data. Verifique sua conexão com a internet.
          </p>
          <button onClick={retry} className="btn-primary">
            Tentar novamente
          </button>
        </div>
      )}

      {loading && !error && (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem 0', color: 'var(--text-muted)', fontStyle: 'italic' }}>
          Carregando leituras…
        </div>
      )}

      <div className="tab-list">
        {visibleTabs.map((t) => (
          <button
            key={t.key}
            className={`tab-btn ${t.key === activeTab ? 'active' : ''}`}
            onClick={() => setActiveTab(t.key)}
            disabled={t.key === 'segunda' && !hasSegunda}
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

      {!loading && !error && (
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic', marginTop: '1.5rem' }}>
          Fonte: leituras do dia (com fallback para textos de exemplo).
        </p>
      )}
    </section>
  );
}
