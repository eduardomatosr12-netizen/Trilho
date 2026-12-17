import React, { useEffect, useState } from 'react'
import { catolicoAPI } from '@/catolicoAPI'

export default function Prayers() {
  const [prayers, setPrayers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    catolicoAPI.getPrayers().then((data: any) => {
      setPrayers(data || [])
      setLoading(false)
    }).catch(err => {
      console.error('Error fetching prayers:', err)
      setLoading(false)
    })
  }, [])

  if (loading) return <p>Carregando orações...</p>

  return (
    <section className="page-content">
      <h2>Orações Católicas</h2>
      <p>Lista de orações tradicionais organizadas por categoria.</p>
      <ul>
        {prayers.map((p) => (
          <li key={p.id} style={{ marginBottom: '0.5rem' }}>
            <strong>{p.title}</strong> — {p.content.substring(0, 100)}...
          </li>
        ))}
      </ul>
    </section>
  )
}