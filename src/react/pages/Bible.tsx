import React, { useEffect, useState } from 'react'
import { catolicoAPI } from '@/catolicoAPI'

export default function Bible() {
  const [verses, setVerses] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initial load: fetch a sample or all verses (small set)
    catolicoAPI.searchVerses('João').then((data: any) => {
      setVerses(data || [])
      setLoading(false)
    }).catch(err => {
      console.error('Error searching verses:', err)
      setLoading(false)
    })
  }, [])

  const handleSearch = () => {
    if (!search.trim()) return
    catolicoAPI.searchVerses(search).then((data: any) => {
      setVerses(data || [])
    }).catch(console.error)
  }

  if (loading) return <p>Carregando versículos...</p>

  return (
    <section className="page-content">
      <h2>Bíblia Católica</h2>
      <div style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          placeholder="Buscar versículo (ex: João 3:16 ou Salmo 23)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '0.5rem', width: '300px' }}
        />
        <button onClick={handleSearch} style={{ padding: '0.5rem' }}>Buscar</button>
      </div>
      <ul>
        {verses.map((v) => (
          <li key={v.id} style={{ marginBottom: '0.5rem' }}>
            <strong>{v.reference}</strong>: {v.content}
          </li>
        ))}
      </ul>
      <p>Versículos favoritos e notas são salvos localmente.</p>
    </section>
  )
}