import React from 'react'
import './Sidebar.css'
import { getSaintQuoteForToday } from '@/data/frases-santos'

interface SidebarProps {
  activePage: string
  onPageClick: (page: string) => void
  theme: 'light' | 'dark'
  setTheme: (theme: 'light' | 'dark') => void
}

const pages = [
  { key: 'liturgy', label: 'Liturgia Diária' },
  { key: 'bible', label: 'Bíblia Católica' },
  { key: 'prayers', label: 'Orações' },
  { key: 'rosary', label: 'Terço' },
  { key: 'confession', label: 'Confissão' },
  { key: 'profile', label: 'Perfil' },
  { key: 'highlights', label: 'Meus Destaques' },
  { key: 'backup', label: 'Backup e Recuperação' },
]

export default function Sidebar({ activePage, onPageClick, theme, setTheme }: SidebarProps) {
  const saint = getSaintQuoteForToday()

  return (
    <nav className="sidebar">
      <div className="sidebar-inner">
        {pages.map((p) => (
          <button
            key={p.key}
            className={`nav-btn ${p.key === activePage ? 'active' : ''}`}
            onClick={() => onPageClick(p.key)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="theme-row">
          <span>Tema</span>
          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            {theme === 'light' ? '☀️ Luz' : '🌙 Noite'}
            <span className="theme-kind">{theme === 'light' ? 'Claro' : 'Escuro'}</span>
          </button>
        </div>

        <div className="saint-card">
          {saint.quote}
          <span className="saint-author">— {saint.saint}</span>
        </div>
      </div>
    </nav>
  )
}
