import React, { useState, useEffect, useCallback } from 'react';
import { PassoTerco, TipoTercoId, todosTerços } from '../data/tercos';

const ACCENT_START = '#9C7B43';
const ACCENT_END = '#B89352';
const ACCENT_GRADIENT = `linear-gradient(135deg, ${ACCENT_START}, ${ACCENT_END})`;
const CARD_BG_LIGHT = '#F2EFE9';
const CARD_BG_DARK = '#1C1A18';
const TEXT_LIGHT = '#2C2621';
const TEXT_DARK = '#EAE6DF';
const TEXT_SECONDARY_LIGHT = '#7A7067';
const TEXT_SECONDARY_DARK = '#8E877E';
const BORDER_LIGHT = '#E7E2DA';
const BORDER_DARK = '#2A2824';
const BG_LIGHT = '#FAF8F5';
const BG_DARK = '#121110';

const NomesTerços = [
  { id: 'mariano', nome: 'Santo Terço / Rosário' },
  { id: 'misericordia', nome: 'Divina Misericórdia' },
  { id: 'batalha', nome: 'Combate (São Miguel)' },
  { id: 'providencia', nome: 'Providência' },
  { id: 'santas-chagas', nome: 'Santas Chagas' }
] as const;

const NomesMistérios = ['Gozosos', 'Dolorosos', 'Gloriosos', 'Luminosos'] as const;

// Mapeamento do dia da semana para os 4 conjuntos de mistérios
const mistériosPorDia = [
  'gloriosos',  // Domingo
  'gozosos',    // Segunda-feira
  'dolorosos',  // Terça-feira
  'luminosos',  // Quarta-feira
  'gozosos',    // Quinta-feira
  'dolorosos',  // Sexta-feira
  'gloriosos'   // Sábado
] as const;

interface TercoProps {
  darkMode?: boolean;
  onVoltar?: () => void;
}

export const Terco: React.FC<TercoProps> = ({ darkMode = false, onVoltar }) => {
  const [tipoTerco, setTipoTerco] = useState<TipoTercoId>('mariano');
  const [misterioSelecionado, setMisterioSelecionado] = useState<'gozosos' | 'dolorosos' | 'gloriosos' | 'luminosos'>('gozosos');
  const [passos, setPassos] = useState<PassoTerco[]>(todosTerços.mariano.passos);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [mistérioDoDia, setMistérioDoDia] = useState<'gozosos' | 'dolorosos' | 'gloriosos' | 'luminosos'>('gozosos');

  // Determina o mistério do dia baseado na data (auto)
  useEffect(() => {
    const dia = new Date().getDay();
    setMistérioDoDia(mistériosPorDia[dia]);
  }, []);

  // Quando o tipo de Terço muda, atualiza o mistério automático
  useEffect(() => {
    // Se ainda não há um mistério manual selecionado, usa o do dia
    if (misterioSelecionado === 'gozosos') {
      setMisterioSelecionado(mistérioDoDia);
    }
    const novosPassos = todosTerços[tipoTerco]?.passos || [];
    setPassos(novosPassos);
    setCurrentStep(0);
  }, [tipoTerco, mistérioDoDia, misterioSelecionado]);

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

  // Handlers de teclado
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.target !== document.body) return;

      switch (e.key) {
        case ' ':
          e.preventDefault();
          avancar();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          voltar();
          break;
        case 'ArrowRight':
          e.preventDefault();
          avancar();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [avancar, voltar]);

  // Handler de clique no círculo
  const handleCircleClick = () => {
    avancar();
  };

  const handleTipoTercoChange = (novoTipoTerco: TipoTercoId) => {
    if (tipoTerco !== novoTipoTerco) {
      setTipoTerco(novoTipoTerco);
    }
  };

  const isDarkMode = darkMode;
  const cardBg = isDarkMode ? CARD_BG_DARK : CARD_BG_LIGHT;
  const textColor = isDarkMode ? TEXT_DARK : TEXT_LIGHT;
  const textSecondary = isDarkMode ? TEXT_SECONDARY_DARK : TEXT_SECONDARY_LIGHT;
  const borderColor = isDarkMode ? BORDER_DARK : BORDER_LIGHT;
  const bgPrimary = isDarkMode ? BG_DARK : BG_LIGHT;

  const passoAtual = passos[currentStep];

  // Determina o título do card baseado no passo atual
  let tituloCard = '';
  if (!passoAtual) {
    tituloCard = 'Orações Iniciais';
  } else if (currentStep <= 5) {
    // Contas iniciais: Sinal da Cruz, Pai-Nosso, 3 Ave-Marias e Glória
    tituloCard = 'Orações Iniciais';
  } else if (currentStep >= 7) {
    // Contas finais: Pai-Nosso final, Ave-Maria Final, Salve Rainha
    tituloCard = 'Orações Finais';
  } else {
    // Durante os mistérios - exibir título do mistério
    tituloCard = passoAtual?.secao || 'Orações Iniciais';
  }
  const porcentagem = calcularPorcentagem();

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
        backgroundColor: bgPrimary,
        color: textColor,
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
              color: textSecondary,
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
            color: textColor,
            margin: 0,
            letterSpacing: '-0.01em',
          }}
        >
          Terço
        </h1>
        {/* Seletor de Mistérios - pills discretas abaixo do título */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            marginTop: '8px',
            padding: '4px',
            background: 'var(--card-bg)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-xl)',
          }}
        >
          {['gozosos', 'luminosos', 'dolorosos', 'gloriosos'].map((m) => {
            const rotulo = m === 'gozosos' ? 'Gozosos' : m === 'luminosos' ? 'Luminosos' : m === 'dolorosos' ? 'Dolorosos' : 'Gloriosos';
            const isSelecionado = misterioSelecionado === m;
            return (
              <button
                key={m}
                style={{
                  padding: '6px 12px',
                  fontSize: '0.85rem',
                  fontWeight: '500',
                  color: isSelecionado ? '#fff' : textSecondary,
                  background: isSelecionado ? ACCENT_GRADIENT : 'transparent',
                  border: `1px ${isSelecionado ? ACCENT_END : borderColor}`,
                  borderRadius: '20px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onClick={() => setMisterioSelecionado(m as 'gozosos' | 'dolorosos' | 'gloriosos' | 'luminosos')}
              >
                {rotulo}
              </button>
            );
          })}
        </div>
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
              background: tipoTerco === terco.id ? ACCENT_GRADIENT : cardBg,
              border: `1px solid ${tipoTerco === terco.id ? ACCENT_END : borderColor}`,
              borderRadius: '24px',
              fontFamily: 'inherit',
              fontSize: '0.9rem',
              fontWeight: '700',
              color: tipoTerco === terco.id ? '#fff' : textSecondary,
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
            stroke={isDarkMode ? '#4a4a6a' : '#adb5bd'}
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
            color: textColor,
          }}
        >
          {Math.round(porcentagem)}%
        </div>
      </div>

      {/* ============ CARD DA CONTA ATUAL ============ */}
      <div
        style={{
          background: cardBg,
          borderRadius: '16px',
          padding: '24px',
          marginBottom: '20px',
          width: '100%',
          maxWidth: '600px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
          border: `1px solid ${borderColor}`,
        }}
      >
        <div
          style={{
            fontSize: '18px',
            fontWeight: '600',
            color: textColor,
            marginBottom: '8px',
          }}
        >
          {tituloCard}
        </div>
        {passoAtual.subtitulo && (
          <div
            style={{
              fontSize: '14px',
              color: textSecondary,
              fontStyle: 'italic',
              marginBottom: '16px',
              lineHeight: 1.4,
            }}
          >
            {passoAtual.subtitulo}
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
                color: textSecondary,
                background: cardBg,
                padding: '4px 8px',
                borderRadius: '8px',
                border: `1px solid ${borderColor}`,
              }}
            >
              {currentStep <= 5 ? 'Orações Iniciais' : `Conta ${currentStep + 1} de ${passos.length}`}
            </span>
          )}
        </div>
        <div
          style={{
            fontSize: '16px',
            lineHeight: 1.6,
            textAlign: 'left',
            color: textColor,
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
            background: tipoTerco === 'mariano' ? ACCENT_GRADIENT : cardBg,
            border: `1px solid ${tipoTerco === 'mariano' ? ACCENT_END : borderColor}`,
            borderRadius: '12px',
            fontFamily: 'inherit',
            fontSize: '14px',
            fontWeight: '500',
            color: currentStep <= 0 || isAnimating ? textSecondary : '#fff',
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
            background: currentStep >= passos.length - 1 || isAnimating ? cardBg : ACCENT_GRADIENT,
            border: `1px solid ${currentStep >= passos.length - 1 || isAnimating ? borderColor : ACCENT_END}`,
            borderRadius: '12px',
            fontFamily: 'inherit',
            fontSize: '14px',
            fontWeight: '500',
            color: currentStep >= passos.length - 1 || isAnimating ? textSecondary : '#fff',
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
            background: isAnimating ? cardBg : ACCENT_GRADIENT,
            border: `1px solid ${isAnimating ? borderColor : ACCENT_END}`,
            borderRadius: '12px',
            fontFamily: 'inherit',
            fontSize: '14px',
            fontWeight: '500',
            color: isAnimating ? textSecondary : '#fff',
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