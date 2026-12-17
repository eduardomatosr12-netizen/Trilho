import React, { useEffect, useState } from 'react'
import { catolicoAPI } from '@/catolicoAPI'

interface Reading {
  id: number
  reading_type: string
  title: string
  content: string
  isRead: boolean
}

export default function DailyLiturgy() {
  const [readings, setReadings] = useState<Reading[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch readings for today if needed
    catolicoAPI.getReadings().then((data: any) => {
      // data expected to be array of readings
      setReadings(data || [])
      setLoading(false)
    }).catch(err => {
      console.error('Error fetching readings:', err)
      setLoading(false)
    })
  }, [])

  if (loading) return <p>Carregando leituras...</p>

  return (
    <section className="page-content">
      <h2>Liturgia do Dia</h2>
      <p>Leitura do dia segundo o calendário litúrgico católico.</p>
      <ul>
        {readings.map((r) => (
          <li key={r.id}>
            <strong>{r.title}</strong>: {r.content.substring(0, 200)}...
            {r.isRead ? ' (lida)' : ''}
          </li>
        ))}
      </ul>
    </section>
  )
}