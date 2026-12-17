import React, { useEffect, useState } from 'react'
import { catolicoAPI } from '@/catolicoAPI'

export default function Prayers() {
  const [prayers, setPrayers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [expanded, setExpanded] = useState({}) // {id: boolean}

  useEffect(() => {
    catolicoAPI.getPrayers().then((data: any) => {
      setPrayers(data || [])
      setLoading(false)
    }).catch(err => {
      console.error('Error fetching prayers:', err)
      setLoading(false)
    })
  }, [])

  const handleSearch = () => {
    // Could implement search by filtering prayers client-side
    // For simplicity, we'll just keep all prayers when search is empty
    // In a real app, we'd filter here
  }

  const toggleExpand = (id: number) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }))
  }

  if (loading) return <p>Carregando orações...</p>

  return (
    <section className="page-content">
      <h2>Orações Católicas</h2>
      <p>Lista de orações tradicionais organizadas por categoria.</p>

      <div style={{ marginBottom: '1rem' }}>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Todas</option>
          <option value="categoria1">Coração</option>
          <option value="categoria2">Nossa Senhora</option>
          <option value="categoria3">Santo</option>
        </select>
        <input
          type="text"
          placeholder="Buscar oração..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '0.5rem', width: '250px', marginLeft: '0.5rem' }}
        />
        <button
          onClick={handleSearch}
          style={{ padding: '0.5rem', marginLeft: '0.5rem' }}
        >
          Buscar
        </button>
      </div>

      <ul>
        {prayers.map((p) => (
          <li key={p.id} style={{ marginBottom: '0.5rem' }}>
            <strong>{p.title}</strong> — {p.content.substring(0, 150)}...
            {expanded[p.id] && (
              <div style={{ marginTop: '0.5rem', padding: '0.5rem', background: '#f9f9f9', borderRadius: '4px' }}>
                {p.content}
              </div>
            )}
            <button
              onClick={() => toggleExpand(p.id)}
              style={{ marginLeft: '10px', background: 'none', border: 'none', color: '#2c5f8a', cursor: 'pointer' }}
            >
              {expanded[p.id] ? '▲' : '▼'}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}