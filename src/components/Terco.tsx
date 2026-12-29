import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  PassoTerco,
  TipoTercoId,
  MisterioTercoId,
  todosTerços,
  constroiPassosMarianos,
  getMisterioDoDia
} from '../data/tercos';

const ACCENT_START = 'var(--accent-start)';
const ACCENT_END = 'var(--accent-end)';
const ACCENT_GRADIENT = 'var(--accent-gradient)';
const CARD_BG = 'var(--card-bg)';
const TEXT_COLOR = 'var(--text)';
const TEXT_SECONDARY = 'var(--text-secondary)';
const BORDER_COLOR = 'var(--border)';
const BG_COLOR = 'var(--bg)';

const NomesTerços = [
  { id: 'mariano', nome: 'Santo Terço / Rosário' },
  { id: 'misericordia', nome: 'Divina Misericórdia' },
  { id: 'batalha', nome: 'Combate (São Miguel)' },
  { id: 'providencia', nome: 'Providência' },
  { id: 'santas-chagas', nome: 'Santas Chagas' }
] as const;

const ROTULOS_MISTERIOS: Record<MisterioTercoId, string> = {
  gozosos: 'Gozosos',
  dolorosos: 'Dolorosos',
  gloriosos: 'Gloriosos',
  luminosos: 'Luminosos'
};

interface TercoProps {
  darkMode?: boolean;
  onVoltar?: () => void;
}

export const Terco: React.FC<TercoProps> = ({ onVoltar }) => {
  const [tipoTerco, setTipoTerco] = useState<TipoTercoId>('mariano');
  const [mistérioDoDia, setMistérioDoDia] = useState<MisterioTercoId>(() => getMisterioDoDia());
  const [misterioSelecionado, setMisterioSelecionado] = useState<MisterioTercoId>(() => getMisterioDoDia());
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const passos = useMemo<PassoTerco[]>(() => {
    if (tipoTerco === 'mariano') {
      return constroiPassosMarianos(misterioSelecionado);
    }
    return todosTerços[tipoTerco]?.passos || [];
  }, [tipoTerco, misterioSelecionado]);

  useEffect(() => {
    const atualizarMisterioDoDia = () => {
      const doDia = getMisterioDoDia();
      setMistérioDoDia(prevDia => {
        if (prevDia !== doDia) {
          setMisterioSelecionado(prevSel => (prevSel === prevDia ? doDia : prevSel));
          setCurrentStep(0);
          return doDia;
        }
        return prevDia;
      });
    };

    const interval = setInterval(atualizarMisterioDoDia, 60000);
    window.addEventListener('focus', atualizarMisterioDoDia);
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', atualizarMisterioDoDia);
    };
  }, []);

  const calcularPorcentagem = useCallback(() => {
    if (passos.length <= 1) return 0;
    const percent = (currentStep / (passos.length - 1)) * 100;
    return Math.min(100, Math.max(0, percent));
  }, [passos.length, currentStep]);

  const avancar = useCallback(() => {
    if (isAnimating || currentStep >= passos.length - 1) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep(prev => Math.min(prev + 1, passos.length - 1));
      setIsAnimating(false);
    }, 100);
  }, [currentStep, passos.length, isAnimating]);

  const voltar = useCallback(() => {
    if (isAnimating || currentStep <= 0) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep(prev => Math.max(prev - 1, 0));
      setIsAnimating(false);
    }, 100);
  }, [currentStep, isAnimating]);

  const reiniciar = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep(0);
      setIsAnimating(false);
    }, 100);
  }, [isAnimating]);

  const handleTipoTercoChange = useCallback((novoTipo: TipoTercoId) => {
    setTipoTerco(novoTipo);
    if (novoTipo === 'mariano') {
      const doDia = getMisterioDoDia();
      setMistérioDoDia(doDia);
      setMisterioSelecionado(doDia);
    }
    setCurrentStep(0);
    setIsAnimating(false);
  }, []);

  const handleMisterioChange = useCallback((novoMisterio: MisterioTercoId) => {
    setTipoTerco('mariano');
    setMisterioSelecionado(novoMisterio);
    setCurrentStep(0);
    setIsAnimating(false);
  }, []);

  const handleCircleClick = useCallback(() => {
    avancar();
  }, [avancar]);

  const passoAtual = passos[currentStep];
  const porcentagem = calcularPorcentagem();

  // Determina o título do card baseado no passo atual (passoAtual já declarado acima)
  let tituloCard = 'Orações Iniciais';
  if (passoAtual) {
    if (passoAtual.secao === 'Orações Finais' || passoAtual.secao === 'Oração Final') {
      tituloCard = 'Orações Finais';
    } else if (passoAtual.secao === 'Orações Iniciais' || passoAtual.secao === 'Sinal da Cruz') {
      tituloCard = 'Orações Iniciais';
    } else {
      tituloCard = passoAtual.secao.replace(/^(\d+º)\s+\1\s+/, '$1 ') || 'Orações Iniciais';
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '24px',
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '24px',
        minHeight: '100dvh',
        backgroundColor: BG_COLOR,
        color: TEXT_COLOR,
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* ============ CABEÇALHO DA TELA ============ */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          marginBottom: '8px',
        }}
      >
        {onVoltar && (
          <button
            onClick={onVoltar}
            style={{
              alignSelf: 'flex-start',
              background: 'none',
              border: 'none',
              color: TEXT_SECONDARY,
              cursor: 'pointer',
              fontSize: '16px',
              padding: '10px 16px',
              minHeight: '40px',
              borderRadius: '8px',
              transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, opacity 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',
            }}
          >
            ← Sair do terço
          </button>
        )}
        <h1
          style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: '2.25rem',
            fontWeight: '700',
            color: TEXT_COLOR,
            margin: 0,
            letterSpacing: '-0.01em',
          }}
        >
          Terço
        </h1>
        {tipoTerco === 'mariano' && (
          <>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                marginTop: '8px',
                padding: '4px',
                background: CARD_BG,
                border: `1px solid ${BORDER_COLOR}`,
                borderRadius: '24px',
              }}
            >
              {(['gozosos', 'dolorosos', 'gloriosos', 'luminosos'] as const).map((m) => {
                const isSelecionado = misterioSelecionado === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleMisterioChange(m)}
                    aria-pressed={isSelecionado}
                    style={{
                      padding: '6px 14px',
                      fontSize: '0.85rem',
                      fontWeight: isSelecionado ? '700' : '500',
                      color: isSelecionado ? '#fff' : TEXT_SECONDARY,
                      background: isSelecionado ? ACCENT_GRADIENT : 'transparent',
                      border: `1px solid ${isSelecionado ? ACCENT_END : 'transparent'}`,
                      borderRadius: '20px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {ROTULOS_MISTERIOS[m]}
                  </button>
                );
              })}
            </div>
            <div
              style={{
                fontSize: '12px',
                color: TEXT_SECONDARY,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span>
                Mistérios do dia: <strong>{ROTULOS_MISTERIOS[mistérioDoDia]}</strong>
              </span>
              {misterioSelecionado !== mistérioDoDia && (
                <button
                  type="button"
                  onClick={() => handleMisterioChange(mistérioDoDia)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: ACCENT_END,
                    fontSize: '12px',
                    textDecoration: 'underline',
                    cursor: 'pointer',
                  }}
                >
                  Voltar ao mistério do dia
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {/* ============ SELETOR DE TERÇOS ============ */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          marginBottom: '24px',
        }}
      >
        {NomesTerços.map((terco) => (
          <button
            key={terco.id}
            onClick={() => handleTipoTercoChange(terco.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 20px',
              background: tipoTerco === terco.id ? ACCENT_GRADIENT : CARD_BG,
              border: `1px solid ${tipoTerco === terco.id ? ACCENT_END : BORDER_COLOR}`,
              borderRadius: '24px',
              fontFamily: 'inherit',
              fontSize: '0.9rem',
              fontWeight: '700',
              color: tipoTerco === terco.id ? '#fff' : TEXT_SECONDARY,
              cursor: 'pointer',
              transition: 'background-color 0.3s, color 0.3s, border-color 0.3s, box-shadow 0.3s',
              boxShadow: tipoTerco === terco.id ? '0 4px 12px rgba(156, 123, 67, 0.35)' : 'none',
            }}
          >
            {terco.nome}
          </button>
        ))}
      </div>

      {/* ============ CONTADOR DE PROGRESSO CIRCULAR ============ */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Avançar para a próxima conta do terço"
        style={{
          position: 'relative',
          width: '200px',
          height: '200px',
          marginBottom: '24px',
          cursor: 'pointer',
        }}
        onClick={handleCircleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            handleCircleClick()
          }
        }}
      >
        <svg
          viewBox="0 0 100 100"
          style={{
            width: '100%',
            height: '100%',
            transform: 'rotate(-90deg)',
          }}
        >
          {/* Círculo de fundo */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={'var(--border)'}
            strokeWidth="8"
            opacity="0.2"
          />
          {/* Círculo de progresso com gradiente */}
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={ACCENT_START} />
              <stop offset="100%" stopColor={ACCENT_END} />
            </linearGradient>
          </defs>
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="transparent"
            stroke="url(#progressGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="282.74"
            strokeDashoffset={282.74 * (1 - porcentagem / 100)}
            style={{
              transition: 'stroke-dashoffset 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
            }}
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: '18px',
            fontWeight: '600',
            color: TEXT_COLOR,
          }}
        >
          {Math.round(porcentagem)}%
        </div>
      </div>

      {/* ============ CARD DA CONTA ATUAL ============ */}
      <div
        style={{
          background: CARD_BG,
          borderRadius: '16px',
          padding: '24px',
          marginBottom: '20px',
          width: '100%',
          maxWidth: '600px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
          border: `1px solid ${BORDER_COLOR}`,
        }}
      >
        <div
          style={{
            fontSize: '18px',
            fontWeight: '600',
            color: TEXT_COLOR,
            marginBottom: '8px',
          }}
        >
          {tituloCard}
        </div>
        {passoAtual?.subtitulo && (
          <div
            style={{
              fontSize: '14px',
              color: TEXT_SECONDARY,
              fontStyle: 'italic',
              marginBottom: '16px',
              lineHeight: 1.4,
            }}
          >
            {passoAtual?.subtitulo}
          </div>
        )}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '16px',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              background: ACCENT_GRADIENT,
              color: '#fff',
              padding: '6px 12px',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '500',
            }}
          >
            {passoAtual?.nomeConta}
          </span>
          {passos.length > 0 && (
            <span
              style={{
                fontSize: '12px',
                color: TEXT_SECONDARY,
                background: CARD_BG,
                padding: '4px 8px',
                borderRadius: '8px',
                border: `1px solid ${BORDER_COLOR}`,
              }}
            >
              {passoAtual?.secao === 'Orações Iniciais' || passoAtual?.secao === 'Sinal da Cruz'
                ? 'Orações Iniciais'
                : `Conta ${currentStep + 1} de ${passos.length}`}
            </span>
          )}
        </div>
        <div
          style={{
            fontSize: '16px',
            lineHeight: 1.6,
            textAlign: 'left',
            color: TEXT_COLOR,
          }}
        >
          {passoAtual?.textoOracao}
        </div>
      </div>

      {/* ============ BOTÕES DE NAVEGAÇÃO ============ */}
      <div
        style={{
          display: 'flex',
          gap: '12px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          width: '100%',
          maxWidth: '600px',
        }}
      >
        <button
          onClick={voltar}
          disabled={currentStep <= 0 || isAnimating}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 24px',
            background: currentStep <= 0 || isAnimating ? CARD_BG : ACCENT_GRADIENT,
            border: `1px solid ${currentStep <= 0 || isAnimating ? BORDER_COLOR : ACCENT_END}`,
            borderRadius: '12px',
            fontFamily: 'inherit',
            fontSize: '14px',
            fontWeight: '500',
            color: currentStep <= 0 || isAnimating ? TEXT_SECONDARY : '#fff',
            cursor: currentStep <= 0 || isAnimating ? 'not-allowed' : 'pointer',
            opacity: currentStep <= 0 || isAnimating ? 0.5 : 1,
            transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, opacity 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',
          }}
        >
          ← Voltar
        </button>
        <button
          onClick={avancar}
          disabled={currentStep >= passos.length - 1 || isAnimating}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 24px',
            background: currentStep >= passos.length - 1 || isAnimating ? CARD_BG : ACCENT_GRADIENT,
            border: `1px solid ${currentStep >= passos.length - 1 || isAnimating ? BORDER_COLOR : ACCENT_END}`,
            borderRadius: '12px',
            fontFamily: 'inherit',
            fontSize: '14px',
            fontWeight: '500',
            color: currentStep >= passos.length - 1 || isAnimating ? TEXT_SECONDARY : '#fff',
            cursor: currentStep >= passos.length - 1 || isAnimating ? 'not-allowed' : 'pointer',
            opacity: currentStep >= passos.length - 1 || isAnimating ? 0.5 : 1,
            transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, opacity 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',
          }}
        >
          Próxima Conta →
        </button>
        <button
          onClick={reiniciar}
          disabled={isAnimating}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 24px',
            background: isAnimating ? CARD_BG : ACCENT_GRADIENT,
            border: `1px solid ${isAnimating ? BORDER_COLOR : ACCENT_END}`,
            borderRadius: '12px',
            fontFamily: 'inherit',
            fontSize: '14px',
            fontWeight: '500',
            color: isAnimating ? TEXT_SECONDARY : '#fff',
            cursor: isAnimating ? 'not-allowed' : 'pointer',
            opacity: isAnimating ? 0.5 : 1,
            transition: 'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, opacity 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',
          }}
        >
          Reiniciar
        </button>
      </div>
    </div>
  );
};

export default Terco;