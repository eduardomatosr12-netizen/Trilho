import React, { useEffect } from 'react'
import './Sidebar.css'

interface SidebarProps {
  activePage: string
  onPageClick: (page: string) => void
  theme: 'light' | 'dark'
  setTheme: (theme: 'light' | 'dark') => void
  mobileOpen: boolean
  onToggleMobile: () => void
}

const pages = [
  { key: 'liturgy', label: 'Liturgia Diária' },
  { key: 'bible', label: 'Bíblia Católica' },
  { key: 'estudo', label: 'Estudo' },
  { key: 'prayers', label: 'Orações' },
  { key: 'rosary', label: 'Terço' },
  { key: 'confession', label: 'Confissão' },
  { key: 'highlights', label: 'Destaques' },
  { key: 'notes', label: 'Anotações' },
  { key: 'profile', label: 'Perfil' },
]

const SAINT_QUOTE = 'A oração é a elevação da alma a Deus.'
const SAINT_AUTHOR = 'Santo Afonso Maria de Ligório'

function NavList({ activePage, onPageClick }: { activePage: string; onPageClick: (page: string) => void }) {
  return (
    <ul className="nav-list">
      {pages.map((p) => (
        <li key={p.key}>
          <button
            className={`nav-btn ${p.key === activePage ? 'active' : ''}`}
            onClick={() => onPageClick(p.key)}
          >
            {p.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

function ThemeRow({ theme, setTheme }: { theme: 'light' | 'dark'; setTheme: (theme: 'light' | 'dark') => void }) {
  return (
    <div className="theme-row">
      <span>Tema</span>
      <button
        className="theme-toggle"
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        aria-label="Alternar tema"
      >
        {theme === 'light' ? (
          <>
            <span role="img" aria-label="lua">🌙</span>
            <span className="theme-kind">Vigília</span>
          </>
        ) : (
          <>
            <span role="img" aria-label="sol">☀️</span>
            <span className="theme-kind">Pergaminho</span>
          </>
        )}
      </button>
    </div>
  );
}

function SaintCard() {
  return (
    <div className="saint-card">
      {SAINT_QUOTE}
      <span className="saint-author">{SAINT_AUTHOR}</span>
    </div>
  );
}

export default function Sidebar({ activePage, onPageClick, theme, setTheme, mobileOpen, onToggleMobile }: SidebarProps) {
  /* Fecha o drawer móvel com a tecla Escape */
  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onToggleMobile()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen, onToggleMobile])

  /* Trava o scroll da página enquanto o drawer móvel está aberto */
  useEffect(() => {
    if (!mobileOpen) return
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      {/* --- Cabeçalho móvel fixo (título, alternância de tema, hambúrguer) --- */}
      <header className="mobile-header">
        <div className="mobile-brand">
          <span className="mobile-brand-name">Trilho</span>
        </div>
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onToggleMobile}
          aria-label="Abrir menu"
          aria-expanded={mobileOpen}
        >
          ☰
        </button>
        <button
          type="button"
          className="theme-toggle-mobile"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          aria-label="Alternar tema"
        >
          {theme === 'light' ? '🌙 Vigília' : '☀️ Pergaminho'}
        </button>
      </header>

      {/* --- Sidebar desktop (oculta em telas pequenas) --- */}
      <nav className="sidebar">
        <div className="sidebar-inner">
          <div className="brand">
            <h2>Trilho</h2>
          </div>

          <NavList activePage={activePage} onPageClick={onPageClick} />

          <div className="sidebar-footer">
            <ThemeRow theme={theme} setTheme={setTheme} />
            <SaintCard />
          </div>
        </div>
      </nav>

      {/* --- Drawer slide-over móvel + backdrop escuro (fecha ao clicar fora, com ESC ou com o botão de fechar) --- */}
      <div
        className={`mobile-backdrop ${mobileOpen ? '' : 'hidden'}`}
        role="button"
        tabIndex={mobileOpen ? 0 : -1}
        aria-label="Fechar menu"
        aria-hidden={!mobileOpen}
        onClick={onToggleMobile}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onToggleMobile() } }}
      />
      <nav
        className={`mobile-drawer ${mobileOpen ? '' : 'hidden'}`}
        role="dialog"
        aria-modal={mobileOpen}
        aria-label="Menu"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <div className="mobile-drawer-head">
          <button
            type="button"
            className="mobile-close-btn"
            onClick={onToggleMobile}
            aria-label="Fechar menu"
          >
            ✕
          </button>
          <div className="mobile-brand">
            <span className="mobile-brand-name">Trilho</span>
          </div>
        </div>

        <NavList activePage={activePage} onPageClick={onPageClick} />

        <div className="sidebar-footer mobile-footer">
          <ThemeRow theme={theme} setTheme={setTheme} />
          <SaintCard />
        </div>
      </nav>
    </>
  );
}
