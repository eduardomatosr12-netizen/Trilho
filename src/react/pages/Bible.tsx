import React, { useEffect, useState } from 'react'
import { catolicoAPI } from '@/catolicoAPI'

export default function Bible() {
  const [verses, setVerses] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [fontSize, setFontSize] = useState(1) // 1 = normal, 2 = large, 3 = extra large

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

  const increaseFontSize = () => setFontSize(prev => Math.min(prev + 1, 3))
  const decreaseFontSize = () => setFontSize(prev => Math.max(prev - 1, 1))

  const getFontSizeStyle = () => ({
    fontSize: `${16 + (fontSize - 1) * 4}px`, // base 16px, +4px per step
    transform: `scale(${fontSize})`,
    transformOrigin: 'center',
  })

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
        <button onClick={decreaseFontSize} style={{ marginRight: '0.5rem', padding: '0.3rem' }}>A-</button>
        <button onClick={increaseFontSize} style={{ padding: '0.3rem' }}>A+</button>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <p>Tamanho da fonte: {fontSize === 1 ? 'normal' : fontSize === 2 ? 'grande' : 'muito grande'}</p>
      </div>
      <ul style={{ fontSize: `${16 + (fontSize - 1) * 4}px` }}>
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