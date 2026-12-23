import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useReadingSettings, type FontSize } from '@/context/ReadingSettingsContext';
import { getLiturgyForDate, LiturgyDay } from '@/data/liturgia-offline';

const MONTHS_PT = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

const WEEKDAYS_PT = [
  'Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira',
  'Quinta-feira', 'Sexta-feira', 'Sábado',
];

function hexForColor(color: string): string {
  switch (color) {
    case 'Verde': return '#2ecc71';
    case 'Roxo': return '#8e44ad';
    case 'Branco': return '#f5f2ea';
    case 'Vermelho': return '#c0392b';
    case 'Rosa': return '#e84393';
    default: return '#2ecc71';
  }
}

/* ------------------------------------------------------------------ */
/* Leituras off-line (fonte primária — funciona sem qualquer rede)     */
/* ------------------------------------------------------------------ */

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

/* Mapeia uma leitura do dataset off-line para o formato de exibição. */
function mapOfflineReading(item: { title: string; reference: string; content: string } | undefined, fallback: { title: string; reference: string; content: string }) {
  if (!item) return fallback;
  return { title: item.title, reference: item.reference, content: item.content };
}

function mapOfflineSalmo(item: { title: string; reference: string; content: string; refrao?: string } | undefined, fallback: { title: string; reference: string; content: string }) {
  if (!item) return fallback;
  const refrao = item.refrao ? `\nRefrão: ${item.refrao}\n` : '';
  const content = (refrao + item.content).trim();
  return { title: item.title, reference: item.reference, content };
}

/* Extrai o Refrão e divide o restante em estrofes.
 *
 * Regras:
 *  - Nunca quebra por hífen dentro de palavra ("guiai-me", "remisti-me").
 *  - Estrofes são delimitadas por quebra dupla de linha (\n\n) ou por um
 *    travessão inicial (— ou - ) seguido de espaço.
 *  - O refrão (R. / Refrão:) fica apenas no topo e depois de cada estrofe
 *    completa, nunca no meio dela.
 */
function parseSalmo(content: string): { refrao: string | null; stanzas: string[] } {
  let refrao: string | null = null;
  let rest = content.trim();

  // 1. Refrão na primeira linha (R. ... ou Refrão: ...)
  const refraoMatch = rest.match(/^(?:R\.\s*|Refrão:\s*)([^\n]+)/i);
  if (refraoMatch) {
    refrao = refraoMatch[1].trim();
    rest = rest.slice(refraoMatch[0].length).trim();
  } else {
    // Fallback: pega a primeira ocorrência de "R. ..." como refrão
    const inlineRefrao = rest.match(/(?:^|\n)(R\.\s*[^\n]+)/i);
    if (inlineRefrao) {
      refrao = inlineRefrao[1].replace(/^R\.\s*/i, '').trim();
    }
  }

  // 2. Divide em estrofes apenas por quebra dupla de linha. Hífens dentro
  //    de palavras nunca são tratados como separadores.
  const stanzas = rest
    .split(/\n\s*\n+/)
    .map((part) => part.trim())
    // Remove travessão inicial de estrofe (—, –, - ) seguido de espaço
    .map((part) => part.replace(/^[—–-]\s*/, ''))
    .filter(
      (s) =>
        Boolean(s) &&
        !/^R\.\s*/i.test(s) &&
        !/^Refrão:/i.test(s) &&
        s !== refrao,
    );

  return { refrao, stanzas };
}

/* Quebra uma estrofe em linhas nos finais de sentença (. ! ?) */
function stanzaLines(text: string): string[] {
  return text
    .split(/([.!?]+)/)
    .reduce<string[]>((lines, part, i, arr) => {
      if (i % 2 === 0) {
        const sentence = part.trim();
        const punct = (arr[i + 1] || '').trim();
        if (sentence) {
          lines.push(sentence + punct);
        }
      }
      return lines;
    }, []);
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

/* Converte uma LiturgyDay do dataset off-line para LiturgyData (formato do cache). */
function toLiturgyData(day: LiturgyDay): LiturgyData {
  const leituras: LeiturasApi = {};
  if (day.leituras.primeiraLeitura) {
    leituras.primeiraLeitura = [{ titulo: day.leituras.primeiraLeitura.title, referencia: day.leituras.primeiraLeitura.reference, texto: day.leituras.primeiraLeitura.content }];
  }
  if (day.leituras.salmo) {
    leituras.salmo = [{
      titulo: day.leituras.salmo.title,
      referencia: day.leituras.salmo.reference,
      texto: day.leituras.salmo.content,
      refrao: day.leituras.salmo.refrao,
    }];
  }
  if (day.leituras.segundaLeitura) {
    leituras.segundaLeitura = [{ titulo: day.leituras.segundaLeitura.title, referencia: day.leituras.segundaLeitura.reference, texto: day.leituras.segundaLeitura.content }];
  }
  if (day.leituras.evangelho) {
    leituras.evangelho = [{ titulo: day.leituras.evangelho.title, referencia: day.leituras.evangelho.reference, texto: day.leituras.evangelho.content }];
  }
  return { data: day.date, liturgia: day.celebration, cor: day.color, leituras };
}

export default function DailyLiturgy() {
  const [selectedDateStr, setSelectedDateStr] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'primeira' | 'salmo' | 'segunda' | 'evangelho'>('primeira');
  const [readings, setReadings] = useState<Record<string, { title: string; reference: string; content: string }>>(SAMPLE_READINGS);
  const [liturgyInfo, setLiturgyInfo] = useState<{ color: string; label: string; season: string; hex: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [hasSegunda, setHasSegunda] = useState(true);
  const { fontSize, lineSpacing, fontSizePx, lineHeight, setFontSize } =
    useReadingSettings();

  const FONT_ORDER: readonly FontSize[] = ['small', 'medium', 'large'];

  const increaseFont = () => {
    const i = FONT_ORDER.indexOf(fontSize);
    setFontSize(FONT_ORDER[Math.min(i + 1, FONT_ORDER.length - 1)]);
  };

  const decreaseFont = () => {
    const i = FONT_ORDER.indexOf(fontSize);
    setFontSize(FONT_ORDER[Math.max(i - 1, 0)]);
  };

  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const dateInputRef = useRef<HTMLInputElement>(null);

  const openDatePicker = useCallback(() => {
    const el = dateInputRef.current;
    if (!el) return;
    if (typeof el.showPicker === 'function') {
      try {
        el.showPicker();
      } catch {
        el.focus();
      }
    } else {
      el.focus();
    }
  }, []);

  useEffect(() => {
    setSelectedDateStr(todayStr);
  }, []);

  const selectedDate = selectedDateStr ? new Date(selectedDateStr + 'T00:00:00') : today;
  const isToday = selectedDateStr === todayStr;

  const dayName = WEEKDAYS_PT[selectedDate.getDay()];
  const fullDate = `${dayName}, ${selectedDate.getDate()} de ${MONTHS_PT[selectedDate.getMonth()]} de ${selectedDate.getFullYear()}`;
  const compactDate = selectedDateStr
    ? selectedDateStr.split('-').reverse().join('/')
    : todayStr.split('-').reverse().join('/');

  const defaultInfo = useMemo(() => {
    const day = getLiturgyForDate(selectedDateStr);
    return {
      color: day.color,
      label: day.celebration,
      season: day.season,
      hex: hexForColor(day.color),
    };
  }, [selectedDateStr]);

  const currentInfo = useMemo(() => liturgyInfo || defaultInfo, [selectedDateStr, liturgyInfo]);

  const changeDate = useCallback((offset: number) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + offset);
    setSelectedDateStr(d.toISOString().split('T')[0]);
  }, [selectedDate]);

  /* Carrega a liturgia do dia a partir do dataset off-line (fonte primária). */
  const loadOfflineLiturgy = useCallback((dateStr: string) => {
    const day = getLiturgyForDate(dateStr);
    const data = toLiturgyData(day);

    setLiturgyInfo({
      color: data.cor || defaultInfo.color,
      label: data.liturgia || defaultInfo.label,
      season: day.season,
      hex: hexForColor(data.cor || defaultInfo.color),
    });

    const leituras = data.leituras || {};
    setReadings({
      primeira: mapOfflineReading(leituras.primeiraLeitura?.[0], SAMPLE_READINGS.primeira),
      salmo: mapOfflineSalmo(leituras.salmo?.[0], SAMPLE_READINGS.salmo),
      segunda: mapOfflineReading(leituras.segundaLeitura?.[0], SAMPLE_READINGS.segunda),
      evangelho: mapOfflineReading(leituras.evangelho?.[0], SAMPLE_READINGS.evangelho),
    });
    setHasSegunda(Boolean(leituras.segundaLeitura?.length));

    // Persiste no cache local para consistência com o fluxo antigo.
    setCachedLiturgy(dateStr, data);
  }, [defaultInfo]);

  /* Sincronização silenciosa com a API online (apenas aprimoramento, nunca bloqueia). */
  const syncOnlineLiturgy = useCallback(async (dateStr: string) => {
    try {
      const d = new Date(dateStr + 'T00:00:00');
      const dia = String(d.getDate()).padStart(2, '0');
      const mes = String(d.getMonth() + 1).padStart(2, '0');
      const ano = String(d.getFullYear());

      const res = await fetch(`https://liturgia.up.railway.app/v2/?dia=${dia}&mes=${mes}&ano=${ano}`, {
        cache: 'no-store',
      });

      if (!res.ok) return;

      const data: LiturgyData = await res.json();
      const cor = data.cor || defaultInfo.color;
      const celebracao = data.liturgia || defaultInfo.label;
      setLiturgyInfo({ color: cor, label: celebracao, season: celebracao, hex: hexForColor(cor) });

      const leituras = data.leituras || {};
      setReadings({
        primeira: mapApiReading(leituras.primeiraLeitura?.[0], SAMPLE_READINGS.primeira),
        salmo: mapApiSalmo(leituras.salmo?.[0], SAMPLE_READINGS.salmo),
        segunda: mapApiReading(leituras.segundaLeitura?.[0], SAMPLE_READINGS.segunda),
        evangelho: mapApiReading(leituras.evangelho?.[0], SAMPLE_READINGS.evangelho),
      });
      setHasSegunda(Boolean(leituras.segundaLeitura?.length));
      setCachedLiturgy(dateStr, data);
    } catch {
      // Silencioso: a API online é um aprimoramento opcional. Nunca exibe erro nem bloqueia a UI.
    }
  }, [defaultInfo]);

  useEffect(() => {
    if (selectedDateStr) {
      // 1. Fonte primária: dataset off-line (sempre disponível, sem rede).
      loadOfflineLiturgy(selectedDateStr);
      // 2. Aprimoramento opcional: tenta atualizar com a API online em segundo plano.
      syncOnlineLiturgy(selectedDateStr);
    }
  }, [selectedDateStr, loadOfflineLiturgy, syncOnlineLiturgy]);

  useEffect(() => {
    const onOnline = () => {
      if (selectedDateStr) {
        syncOnlineLiturgy(selectedDateStr);
      }
    };
    window.addEventListener('online', onOnline);
    return () => {
      window.removeEventListener('online', onOnline);
    };
  }, [selectedDateStr, syncOnlineLiturgy]);

  const visibleTabs = useMemo(() => {
    const tabs: { key: typeof activeTab; label: string }[] = [
      { key: 'primeira', label: 'Primeira Leitura' },
      { key: 'salmo', label: 'Salmo' },
      { key: 'segunda', label: 'Segunda Leitura' },
      { key: 'evangelho', label: 'Evangelho' },
    ];
    return tabs.filter((t) => t.key !== 'segunda' || hasSegunda);
  }, [hasSegunda]);

  useEffect(() => {
    if (!visibleTabs.some((t) => t.key === activeTab)) {
      setActiveTab('primeira');
    }
  }, [activeTab, visibleTabs]);

  const reading = readings[activeTab];
  const salmoParsed =
    activeTab === 'salmo' ? parseSalmo(reading.content) : { refrao: null, stanzas: [] };

  const retry = useCallback(() => {
    setError(false);
    loadOfflineLiturgy(selectedDateStr);
    syncOnlineLiturgy(selectedDateStr);
  }, [selectedDateStr, loadOfflineLiturgy, syncOnlineLiturgy]);

  return (
    <section className="page-content">
      <div className="page-header">
        <div className="header-top">
          <div className="title-block">
            <h1 className="page-title">Liturgia do Dia</h1>
          </div>
          <div className="font-row">
            <button onClick={decreaseFont} className="font-btn" title="Diminuir fonte">A−</button>
            <span className="font-size-value">
              {fontSize === 'small' ? 'Normal' : fontSize === 'medium' ? 'Grande' : 'Muito grande'}
            </span>
            <button onClick={increaseFont} className="font-btn" title="Aumentar fonte">A+</button>
          </div>
        </div>
        <div className="date-bar">
          <div className="date-nav">
            <div className="date-capsule">
            <button
              type="button"
              onClick={() => changeDate(-1)}
              className="date-arrow-btn"
              aria-label="Dia anterior"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={openDatePicker}
              className="date-center"
              aria-label="Escolher data"
            >
              <span>{compactDate}</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </button>
            <input
              ref={dateInputRef}
              type="date"
              value={selectedDateStr}
              onChange={(e) => setSelectedDateStr(e.target.value)}
              className="date-native-input"
              tabIndex={-1}
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => changeDate(1)}
              className="date-arrow-btn"
              aria-label="Próximo dia"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
          </div>
          {!isToday && (
            <button
              type="button"
              onClick={() => setSelectedDateStr(todayStr)}
              className="date-today-btn"
              aria-label="Voltar para hoje"
            >
              Hoje
            </button>
          )}
          <div className="lit-day">
            <span className="lit-date">{fullDate}</span>
            <span className="lit-color-badge">
              <span className="lit-color-dot" style={{ backgroundColor: currentInfo.hex }}></span>
              {currentInfo.color} — {currentInfo.label}
            </span>
          </div>
        </div>
      </div>

      {error && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', padding: '2rem 1rem', color: 'var(--text-muted)', background: 'var(--accent-glow)', borderRadius: 'var(--radius-2xl)', border: '1px solid var(--border)', marginBottom: '1rem' }}>
          <p style={{ margin: 0, fontSize: '0.95rem' }}>
            Não foi possível sincronizar com a fonte online. As leituras off-line continuam disponíveis.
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

      <div className="pill-grid">
        {visibleTabs.map((t) => (
          <button
            key={t.key}
            className={`pill-btn ${activeTab === t.key ? 'active' : ''}`}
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
          {activeTab === 'salmo' ? (
            <>
              {salmoParsed.refrao && (
                <div className="salmo-refrao">
                  <span className="refrao-label">R.</span>
                  <span className="refrao-text" style={{ fontSize: `${fontSizePx}px`, lineHeight }}>{salmoParsed.refrao}</span>
                </div>
              )}
              {salmoParsed.stanzas.map((stanza, i) => (
                <div key={i} className="salmo-stanza">
                  <div className="stanza-text">
                    {stanzaLines(stanza).map((line, j) => (
                      <div key={j} className="stanza-verse" style={{ fontSize: `${fontSizePx}px`, lineHeight, marginBottom: lineSpacing === 'compact' ? '0.5rem' : '1rem' }}>{line}</div>
                    ))}
                  </div>
                  {salmoParsed.refrao && (
                    <p className="stanza-refrao" style={{ fontSize: `${fontSizePx}px`, lineHeight, margin: 0 }}>
                      <span className="refrao-label">R.</span>{' '}
                      {salmoParsed.refrao}
                    </p>
                  )}
                </div>
              ))}
            </>
          ) : (
            <p style={{ fontSize: `${fontSizePx}px`, lineHeight, margin: `0 0 ${lineSpacing === 'compact' ? '0.6rem' : '1.2rem'} 0`, whiteSpace: 'pre-wrap' }}>{reading.content}</p>
          )}
        </div>
      </div>

    </section>
  );
}
