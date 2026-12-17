import React from 'react';
import './Sidebar.css';

interface SidebarProps {
  activePage: string;
  onPageClick: (page: string) => void;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
}

const pages = [
  { key: 'liturgy', label: 'Liturgia Diária' },
  { key: 'bible', label: 'Bíblia Católica' },
  { key: 'prayers', label: 'Orações' },
  { key: 'rosary', label: 'Terço' },
  { key: 'confession', label: 'Confissão' },
  { key: 'profile', label: 'Perfil' },
];

const SAINT_QUOTE = 'A oração é a elevação da alma a Deus.';
const SAINT_AUTHOR = 'Santo Afonso Maria de Ligório';

export default function Sidebar({ activePage, onPageClick, theme, setTheme }: SidebarProps) {
  return (
    <nav className="sidebar">
      <div className="sidebar-inner">
        <div className="brand">
          <h2>Trilho</h2>
          <p>Missal Moderno</p>
        </div>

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

        <div className="sidebar-footer">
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

          <div className="saint-card">
            {SAINT_QUOTE}
            <span className="saint-author">{SAINT_AUTHOR}</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
