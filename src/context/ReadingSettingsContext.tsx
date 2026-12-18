import React, { createContext, useContext, useCallback, useEffect, useState } from 'react';

/* ============================================================================
   Fonte única de verdade para as preferências de leitura (tamanho da fonte
   e espaçamento entre linhas). Mantida em localStorage e sincronizada entre
   abas via evento `storage` do window.
   ============================================================================ */

export type FontSize = 'small' | 'medium' | 'large';
export type LineSpacing = 'compact' | 'comfortable';

interface ReadingSettings {
  fontSize: FontSize;
  lineSpacing: LineSpacing;
  /** Tamanho em px derivado do fontSize (16 / 20 / 24). */
  fontSizePx: number;
  /** Line-height derivado do lineSpacing (1.45 / 1.85). */
  lineHeight: number;
  setFontSize: (value: FontSize) => void;
  setLineSpacing: (value: LineSpacing) => void;
}

const FONT_SIZE_PX: Record<FontSize, number> = { small: 16, medium: 20, large: 24 };
const LINE_HEIGHT: Record<LineSpacing, number> = { compact: 1.45, comfortable: 1.85 };

const FONT_KEY = 'trilho_font_size';
const SPACING_KEY = 'trilho_line_spacing';

/* Antigos nomes de chave usados antes da unificação (valor '16'|'20'|'24'). */
const LEGACY_FONT_KEY = 'trilho_bible_font_size';

const ReadingSettingsContext = createContext<ReadingSettings | undefined>(undefined);

export function ReadingSettingsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [fontSize, setFontSizeState] = useState<FontSize>(() => {
    try {
      const saved = localStorage.getItem(FONT_KEY);
      if (saved === 'small' || saved === 'medium' || saved === 'large') {
        return saved;
      }
      /* Migração do formato antigo ('16'|'20'|'24'). */
      const legacy = localStorage.getItem(LEGACY_FONT_KEY);
      if (legacy === '16') return 'small';
      if (legacy === '24') return 'large';
      return 'medium';
    } catch {
      return 'medium';
    }
  });

  const [lineSpacing, setLineSpacingState] = useState<LineSpacing>(() => {
    try {
      const saved = localStorage.getItem(SPACING_KEY);
      if (saved === 'compact' || saved === 'comfortable') {
        return saved;
      }
      return 'comfortable';
    } catch {
      return 'comfortable';
    }
  });

  const setFontSize = useCallback((value: FontSize) => {
    setFontSizeState(value);
    try {
      localStorage.setItem(FONT_KEY, value);
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLineSpacing = useCallback((value: LineSpacing) => {
    setLineSpacingState(value);
    try {
      localStorage.setItem(SPACING_KEY, value);
    } catch {
      // ignore storage errors
    }
  }, []);

  /* Sincroniza as preferências entre abas/ janelas do navegador. */
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === FONT_KEY && e.newValue) {
        setFontSizeState(e.newValue as FontSize);
      }
      if (e.key === SPACING_KEY && e.newValue) {
        setLineSpacingState(e.newValue as LineSpacing);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const fontSizePx = FONT_SIZE_PX[fontSize];
  const lineHeight = LINE_HEIGHT[lineSpacing];

  const value: ReadingSettings = {
    fontSize,
    lineSpacing,
    fontSizePx,
    lineHeight,
    setFontSize,
    setLineSpacing,
  };

  return (
    <ReadingSettingsContext.Provider value={value}>{children}</ReadingSettingsContext.Provider>
  );
}

export function useReadingSettings(): ReadingSettings {
  const ctx = useContext(ReadingSettingsContext);
  if (!ctx) {
    throw new Error('useReadingSettings deve ser usado dentro de um ReadingSettingsProvider');
  }
  return ctx;
}
