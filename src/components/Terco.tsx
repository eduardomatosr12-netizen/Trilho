import React, { useState, useEffect, useCallback } from 'react';
import { PassoTerco, TipoTercoId, todosTerços } from '../data/tercos';
import './Terco.css';

interface TercoProps {
  darkMode?: boolean;
  onVoltar?: () => void;
}

const NomesTerços = [
  { id: 'mariano', nome: 'Santo Terço / Rosário' },
  { id: 'misericordia', nome: 'Divina Misericórdia' },
  { id: 'batalha', nome: 'Combate (São Miguel)' },
  { id: 'providencia', nome: 'Providência' },
  { id: 'santas-chagas', nome: 'Santas Chagas' }
] as const;

const NomesMistérios = ['Gozosos', 'Dolorosos', 'Gloriosos', 'Luminosos'] as const;

export const Terco: React.FC<TercoProps> = ({ darkMode = false, onVoltar }) => {
  const [tipoTerco, setTipoTerco] = useState<TipoTercoId>('mariano');
  const [passos, setPassos] = useState<PassoTerco[]>(todosTerços.mariano.passos);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [misticoSelecionado, setMisticoSelecionado] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Carrega os passos quando o tipo de terço muda
  useEffect(() => {
    const novosPassos = todosTerços[tipoTerco].passos;
    setPassos(novosPassos);
    setCurrentStep(0);
    setMisticoSelecionado(tipoTerco === 'mariano' ? 0 : 0);
  }, [tipoTerco]);

  // Atualiza passos quando mistério muda (apenas para terço marianês)
  useEffect(() => {
    if (tipoTerco === 'mariano' && todosTerços.mariano.mistérios) {
      const novosPassos = todosTerços.mariano.mistérios[misticoSelecionado] || [];
      if (novosPassos.length > 0) {
        setPassos(novosPassos);
        setCurrentStep(0);
      }
    }
  }, [misticoSelecionado]);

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
      setMisticoSelecionado(0);
    }
  };

  const handleMisticoChange = (indice: number) => {
    if (tipoTerco === 'mariano' && NomesMistérios[indice] !== NomesMistérios[misticoSelecionado]) {
      setMisticoSelecionado(indice);
    }
  };

  const passoAtual = passos[currentStep] || passos[0];
  const porcentagem = calcularPorcentagem();

  return (
    <div className={`terco-container ${darkMode ? 'dark' : 'light'}`}>
      {/* Header */}
      <div className="terco-header">
        {onVoltar && (
          <button onClick={onVoltar} className="terco-voltar-btn">
            ← Voltar
          </button>
        )}
        <h2 className="terco-titulo">Terço</h2>
      </div>

      {/* Seletor de Terços */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
        {NomesTerços.map((terco) => (
          <button
            key={terco.id}
            onClick={() => handleTipoTercoChange(terco.id)}
            className={`terco-select-btn ${tipoTerco === terco.id ? 'active' : ''}`}
          >
            {terco.nome}
          </button>
        ))}
      </div>

      {/* Seletor de Mistérios (apenas para terço marianês) */}
      {tipoTerco === 'mariano' && (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
          {NomesMistérios.map((mistico, indice) => (
            <button
              key={mistico}
              onClick={() => handleMisticoChange(indice)}
              className={`terco-mistico-btn ${misticoSelecionado === indice ? 'active' : ''}`}
            >
              {mistico}
            </button>
          ))}
        </div>
      )}

      {/* Contador Progresso */}
      <div className="terco-progress-container">
        <div className="terco-circo-container">
          <svg
            viewBox="0 0 100 100"
            className="terco-circo-svg"
            onClick={handleCircleClick}
            style={{ cursor: 'pointer' }}
          >
            {/* Círculo de fundo */}
            <circle
              cx="50"
              cy="50"
              r="45"
              className="terco-circo-fundo"
            />
            {/* Círculo de progresso com gradiente */}
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9C7B43" />
                <stop offset="100%" stopColor="#B89352" />
              </linearGradient>
            </defs>
            <circle
              cx="50"
              cy="50"
              r="45"
              className="terco-circo-progresso"
              strokeDasharray="282.74"
              strokeDashoffset={282.74 * (1 - porcentagem / 100)}
              fill="transparent"
            />
          </svg>
          <div className="terco-circo-text">
            <span className="terco-porcentagem">{Math.round(porcentagem)}%</span>
          </div>
        </div>
      </div>

      {/* Card da Conta Atual */}
      <div className="terco-card">
        <div className="terco-secao">{passoAtual.secao}</div>
        {passoAtual.subtitulo && (
          <div className="terco-subtitulo">{passoAtual.subtitulo}</div>
        )}
        <div className="terco-nome-conta">
          <span className="terco-badge">{passoAtual.nomeConta}</span>
          {passos.length > 0 && (
            <span className="terco-contador">
              Conta {currentStep + 1} de {passos.length}
            </span>
          )}
        </div>
        <div className="terco-texto-oracao">
          {passoAtual.textoOracao}
        </div>
      </div>

      {/* Botões de Navegação */}
      <div className="terco-botoes">
        <button onClick={voltar} disabled={currentStep <= 0 || isAnimating}>
          ← Voltar
        </button>
        <button onClick={avancar} disabled={currentStep >= passos.length - 1 || isAnimating}>
          Próxima Conta →
        </button>
        <button onClick={reiniciar} disabled={isAnimating}>
          Reiniciar
        </button>
      </div>
    </div>
  );
};

export default Terco;