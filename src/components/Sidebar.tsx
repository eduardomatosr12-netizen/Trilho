import React from 'react';
import './Sidebar.css';

interface SidebarProps {
  activePage: string;
  onPageClick: (page: string) => void;
}

const pages = [
  { key: 'liturgy', label: 'Liturgia Diária' },
  { key: 'bible', label: 'Bíblia Católica' },
  { key: 'prayers', label: 'Orações' },
  { key: 'rosary', label: 'Terço' },
  { key: 'confession', label: 'Confissão' },
  { key: 'profile', label: 'Perfil' },
];

export default function Sidebar({ activePage, onPageClick }: SidebarProps) {
  return (
    <nav className="sidebar">
      {pages.map((p) => (
        <button
          key={p.key}
          className={`nav-btn ${p.key === activePage ? 'active' : ''}`}
          onClick={() => onPageClick(p.key)}
        >
          {p.label}
        </button>
      ))}
    </nav>
  );
}