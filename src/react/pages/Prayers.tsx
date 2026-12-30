import React, { useCallback, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useReadingSettings, type FontSize } from '@/context/ReadingSettingsContext';
import {
  ORACOES_CATEGORIAS,
  type BlocoOracao,
  type CategoriaOracao,
  type Oracao,
} from '@/data/oracoes';
import { blocosParaTexto } from '@/data/oracoes/novenas/helpers';
import './Prayers.css';

const FONT_ORDER: readonly FontSize[] = ['small', 'medium', 'large'];

const FONT_LABEL: Record<FontSize, string> = {
  small: 'Normal',
  medium: 'Grande',
  large: 'Muito grande',
};

function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function contarInvocacoes(oracao: Oracao): number {
  let total = 0;
  for (const b of oracao.blocos ?? []) {
    if (b.tipo === 'invocacao') total += 1;
  }
  for (const secao of oracao.secoes ?? []) {
    for (const b of secao.blocos) {
      if (b.tipo === 'invocacao') total += 1;
    }
  }
  return total;
}

function renderBlocos(blocos: BlocoOracao[], fontSizePx: number, lineHeight: number) {
  return blocos.map((b, idx) => {
    const key = `bloco-${idx}`;
    switch (b.tipo) {
      case 'invocacao':
        return (
          <p key={key} className="oracoes-inv" style={{ fontSize: fontSizePx, lineHeight }}>
            {b.texto + ', '}
            <span className="oracoes-resp">{b.resposta}</span>
            {'.'}
          </p>
        );
      case 'vr':
        return (
          <div key={key} className="oracoes-vr" style={{ fontSize: fontSizePx, lineHeight }}>
            <p className="oracoes-v">{b.v}</p>
            <p className="oracoes-r">{b.r}</p>
          </div>
        );
      case 'paragrafo':
        return (
          <p key={key} className="oracoes-paragrafo" style={{ fontSize: fontSizePx, lineHeight }}>
            {b.texto}
          </p>
        );
      case 'estrofe':
        return (
          <div key={key} className="oracoes-estrofe" style={{ fontSize: fontSizePx, lineHeight }}>
            {b.versos.map((verso, vIdx) => (
              <span key={`verso-${vIdx}`} className="oracoes-verso">
                {verso}
              </span>
            ))}
          </div>
        );
      case 'nota':
        return (
          <p
            key={key}
            className="oracoes-nota"
            style={{ fontSize: Math.max(14, fontSizePx - 2), lineHeight: 1.65 }}
          >
            {b.texto}
          </p>
        );
      default:
        return null;
    }
  });
}

function OracaoSecoes({ oracao, fontSizePx, lineHeight, etiquetaAnterior, etiquetaProxima, copiarSecao, copiado }: {
  oracao: Oracao;
  fontSizePx: number;
  lineHeight: number;
  etiquetaAnterior: string;
  etiquetaProxima: string;
  copiarSecao?: (texto: string) => void;
  copiado: boolean;
}) {
  const secoes = oracao.secoes ?? [];
  const [activeHour, setActiveHour] = useState<string>(secoes[0]?.id ?? 'matinas');
  const tabsBarRef = useRef<HTMLDivElement | null>(null);
  const topoLeituraRef = useRef<HTMLDivElement | null>(null);

  const activeIndex = Math.max(0, secoes.findIndex((s) => s.id === activeHour));
  const secaoAtiva = secoes[activeIndex];

  const tabDomId = (id: string) => `oracoes-tab-${oracao.id}-${id}`;
  const panelDomId = (id: string) => `oracoes-tabpanel-${oracao.id}-${id}`;

  const centralizarPillAtiva = (id: string) => {
    const nav = tabsBarRef.current;
    const botao = document.getElementById(tabDomId(id));
    if (!nav || !botao) return;
    const destino = botao.offsetLeft - nav.clientWidth / 2 + botao.offsetWidth / 2;
    nav.scrollTo({ left: Math.max(0, destino), behavior: 'smooth' });
  };

  const rolarParaTopoLeitura = () => {
    const topo = topoLeituraRef.current;
    const mobileHeader = document.querySelector('.mobile-header') as HTMLElement | null;
    const headerVisivel =
      mobileHeader !== null && window.getComputedStyle(mobileHeader).display !== 'none';
    const respiroTopo = headerVisivel ? mobileHeader.getBoundingClientRect().height + 12 : 16;

    const destinoJanela = topo
      ? Math.max(0, window.scrollY + topo.getBoundingClientRect().top - respiroTopo)
      : 0;
    window.scrollTo({ top: destinoJanela, behavior: 'smooth' });

    let pai = topo?.parentElement ?? null;
    while (pai) {
      const overflowY = window.getComputedStyle(pai).overflowY;
      if ((overflowY === 'auto' || overflowY === 'scroll') && pai.scrollHeight > pai.clientHeight) {
        const deslocamento = topo
          ? topo.getBoundingClientRect().top - pai.getBoundingClientRect().top
          : 0;
        pai.scrollTo({ top: Math.max(0, pai.scrollTop + deslocamento - 12), behavior: 'smooth' });
      }
      pai = pai.parentElement;
    }
  };

  const selecionarHora = (id: string, focarAba = false) => {
    setActiveHour(id);
    requestAnimationFrame(() => {
      centralizarPillAtiva(id);
      rolarParaTopoLeitura();
      if (focarAba) {
        document.getElementById(tabDomId(id))?.focus();
      }
    });
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let proximoIndice: number | null = null;
    if (e.key === 'ArrowRight') {
      proximoIndice = (index + 1) % secoes.length;
    } else if (e.key === 'ArrowLeft') {
      proximoIndice = (index - 1 + secoes.length) % secoes.length;
    } else if (e.key === 'Home') {
      proximoIndice = 0;
    } else if (e.key === 'End') {
      proximoIndice = secoes.length - 1;
    }
    if (proximoIndice !== null) {
      e.preventDefault();
      selecionarHora(secoes[proximoIndice].id, true);
    }
  };

  if (!secaoAtiva) return null;

  const horaAnterior = activeIndex > 0 ? secoes[activeIndex - 1] : null;
  const proximaHora = activeIndex < secoes.length - 1 ? secoes[activeIndex + 1] : null;

  return (
    <div className="oracoes-secoes-wrap" ref={topoLeituraRef}>
      {copiarSecao && (
        <div className="oracoes-painel-topo">
          <button
            type="button"
            className="oracoes-copy-btn"
            onClick={() => copiarSecao(blocosParaTexto(secaoAtiva.blocos))}
            aria-label={`Copiar ${oracao.titulo}, ${secaoAtiva.titulo}`}
          >
            {copiado ? 'Copiado!' : 'Copiar'}
          </button>
        </div>
      )}
      <div
        ref={tabsBarRef}
        className="oracoes-chips"
        role="tablist"
        aria-label={copiarSecao ? `Dias da ${oracao.titulo}` : `Horas do ${oracao.titulo}`}
      >
        {secoes.map((s, idx) => {
          const ativa = s.id === secaoAtiva.id;
          return (
            <button
              key={s.id}
              id={tabDomId(s.id)}
              type="button"
              role="tab"
              aria-selected={ativa}
              aria-controls={panelDomId(s.id)}
              tabIndex={ativa ? 0 : -1}
              className={`oracoes-chip ${ativa ? 'oracoes-chip-ativa' : ''}`}
              onClick={() => selecionarHora(s.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              {s.titulo}
            </button>
          );
        })}
      </div>
      <section
        id={panelDomId(secaoAtiva.id)}
        role="tabpanel"
        aria-labelledby={tabDomId(secaoAtiva.id)}
        tabIndex={0}
        className="oracoes-secao"
      >
        <h3 className="oracoes-secao-titulo">{secaoAtiva.titulo}</h3>
        {renderBlocos(secaoAtiva.blocos, fontSizePx, lineHeight)}
      </section>
      <div className="oracoes-nav-rodape">
        {horaAnterior && (
          <button
            type="button"
            className="oracoes-nav-btn"
            onClick={() => selecionarHora(horaAnterior.id)}
          >
            {`← ${etiquetaAnterior}: ${horaAnterior.titulo}`}
          </button>
        )}
        {proximaHora && (
          <button
            type="button"
            className="oracoes-nav-btn oracoes-nav-prox"
            onClick={() => selecionarHora(proximaHora.id)}
          >
            {`${etiquetaProxima}: ${proximaHora.titulo} →`}
          </button>
        )}
      </div>
    </div>
  );
}

export default function Prayers() {
  const [category, setCategory] = useState<CategoriaOracao>('comuns');
  const [search, setSearch] = useState('');
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { fontSize, fontSizePx, lineHeight, setFontSize } = useReadingSettings();

  const categoriaAtual = useMemo(
    () => ORACOES_CATEGORIAS.find((c) => c.id === category) ?? ORACOES_CATEGORIAS[0],
    [category]
  );

  const filtradas = useMemo(() => {
    const termo = normalizar(search.trim());
    if (!termo) return categoriaAtual.itens;
    return categoriaAtual.itens.filter((o) =>
      normalizar(`${o.titulo} ${o.subtitulo ?? ''} ${o.texto}`).includes(termo)
    );
  }, [categoriaAtual, search]);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const abrirTodasFiltradas = () => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      filtradas.forEach((o) => next.add(o.id));
      return next;
    });
  };

  const fecharTodas = () => {
    setOpenIds(new Set());
  };

  const increaseFont = () => {
    const i = FONT_ORDER.indexOf(fontSize);
    setFontSize(FONT_ORDER[Math.min(i + 1, FONT_ORDER.length - 1)]);
  };

  const decreaseFont = () => {
    const i = FONT_ORDER.indexOf(fontSize);
    setFontSize(FONT_ORDER[Math.max(i - 1, 0)]);
  };

  const copiarTexto = useCallback(async (id: string, texto: string) => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((atual) => (atual === id ? null : atual));
      }, 1800);
    } catch {
      // falha silenciosa: clipboard pode não estar disponível
    }
  }, []);

  const copiarOracao = useCallback(
    (oracao: Oracao) => copiarTexto(oracao.id, oracao.texto),
    [copiarTexto]
  );

  return (
    <section className="page-content oracoes-page" aria-label="Orações católicas">
      <div className="oracoes-top">
        <div className="oracoes-top-header">
          <div className="oracoes-header-texto">
            <h1 className="oracoes-title">Orações</h1>
            <p className="oracoes-subtitle">
              Orações tradicionais, novenas e ladainhas completas, com todas as respostas escritas por extenso.{' '}
              <span className="oracoes-dica-terco-inline">
                O Terço está disponível na aba <strong>Terço</strong> no menu lateral.
              </span>
            </p>
          </div>
          <div className="oracoes-fonte" role="group" aria-label="Tamanho da fonte">
            <button
              type="button"
              onClick={decreaseFont}
              className="oracoes-font-btn"
              title="Diminuir fonte"
              aria-label="Diminuir fonte"
              disabled={fontSize === FONT_ORDER[0]}
            >
              A-
            </button>
            <span className="oracoes-font-label">{FONT_LABEL[fontSize]}</span>
            <button
              type="button"
              onClick={increaseFont}
              className="oracoes-font-btn"
              title="Aumentar fonte"
              aria-label="Aumentar fonte"
              disabled={fontSize === FONT_ORDER[FONT_ORDER.length - 1]}
            >
              A+
            </button>
          </div>
        </div>

        <div className="oracoes-pills" role="group" aria-label="Categorias de orações">
          {ORACOES_CATEGORIAS.map((c) => {
            const ativo = c.id === category;
            return (
              <button
                key={c.id}
                type="button"
                className={`oracoes-pill ${ativo ? 'oracoes-pill-ativo' : ''}`}
                aria-pressed={ativo}
                onClick={() => {
                  setCategory(c.id);
                  setSearch('');
                  setOpenIds(new Set());
                }}
              >
                {c.titulo}
                <span className="oracoes-pill-count">{c.itens.length}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="oracoes-categoria-desc">{categoriaAtual.descricao}</p>

      <div className="oracoes-toolbar">
        <div className="oracoes-search-wrap">
          <span className="oracoes-search-icon" aria-hidden="true">🔍</span>
          <input
            type="search"
            aria-label="Buscar oração"
            autoComplete="off"
            inputMode="search"
            placeholder="Buscar oração ou trecho…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="oracoes-search"
          />
          {search.length > 0 && (
            <button
              type="button"
              className="oracoes-search-clear"
              aria-label="Limpar busca"
              onClick={() => setSearch('')}
            >
              ×
            </button>
          )}
        </div>
        <div className="oracoes-bulk">
          <button
            type="button"
            className="oracoes-bulk-btn"
            onClick={abrirTodasFiltradas}
            disabled={filtradas.length === 0}
          >
            Abrir todas
          </button>
          <button
            type="button"
            className="oracoes-bulk-btn"
            onClick={fecharTodas}
            disabled={openIds.size === 0}
          >
            Fechar todas
          </button>
        </div>
      </div>

      <p className="oracoes-contagem" aria-live="polite">
        {filtradas.length === 1
          ? '1 oração encontrada'
          : `${filtradas.length} orações encontradas`}
      </p>

      {filtradas.length === 0 ? (
        <div className="oracoes-vazio">
          Nenhuma oração encontrada em {categoriaAtual.titulo} para &quot;{search}&quot;.
        </div>
      ) : (
        <div className="oracoes-lista">
          {filtradas.map((o) => {
            const isOpen = openIds.has(o.id);
            const headerId = `oracoes-btn-${o.id}`;
            const panelId = `oracoes-panel-${o.id}`;
            const totalInv = contarInvocacoes(o);
            return (
              <article key={o.id} className={`oracoes-card ${isOpen ? 'oracoes-card-aberto' : ''}`}>
                <h2 className="oracoes-card-heading">
                  <button
                    id={headerId}
                    type="button"
                    className="oracoes-card-btn"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(o.id)}
                  >
                    <span className="oracoes-card-titulos">
                      <span className="oracoes-card-titulo">{o.titulo}</span>
                      {o.subtitulo && <span className="oracoes-card-subtitulo">{o.subtitulo}</span>}
                    </span>
                    <span className="oracoes-card-meta">
                      {totalInv > 0 && (
                        <span className="oracoes-badge">{totalInv} invocações</span>
                      )}
                      <svg
                        className={`oracoes-chevron ${isOpen ? 'oracoes-chevron-aberto' : ''}`}
                        viewBox="0 0 24 24"
                        width="20"
                        height="20"
                        aria-hidden="true"
                      >
                        <polyline
                          points="6 9 12 15 18 9"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                </h2>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headerId}
                    className="oracoes-painel"
                  >
                    {categoriaAtual.id !== 'novenas' && (
                      <div className="oracoes-painel-topo">
                        <button
                          type="button"
                          className="oracoes-copy-btn"
                          onClick={() => copiarOracao(o)}
                          aria-label={`Copiar oração ${o.titulo}`}
                        >
                          {copiedId === o.id ? 'Copiado!' : 'Copiar'}
                        </button>
                      </div>
                    )}
                    {o.secoes ? (
                      <OracaoSecoes
                        oracao={o}
                        fontSizePx={fontSizePx}
                        lineHeight={lineHeight}
                        etiquetaAnterior={categoriaAtual.id === 'novenas' ? 'Dia Anterior' : 'Anterior'}
                        etiquetaProxima={categoriaAtual.id === 'novenas' ? 'Próximo Dia' : 'Próxima'}
                        copiarSecao={
                          categoriaAtual.id === 'novenas'
                            ? (texto) => copiarTexto(o.id, texto)
                            : undefined
                        }
                        copiado={copiedId === o.id}
                      />
                    ) : (
                      renderBlocos(o.blocos ?? [], fontSizePx, lineHeight)
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
