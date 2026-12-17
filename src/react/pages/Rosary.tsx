import React, { useEffect, useState } from 'react'
import { catolicoAPI } from '@/catolicoAPI'

enum Mystery { Alegre = 'alegre', Doloroso = 'doloroso', Glorioso = 'glorioso', Luminoso = 'luminoso' }

function getCurrentMystery(): Mystery {
  const today = new Date()
  const day = today.getDay() // 0=Sunday, 1=Monday, etc.
  // Simple mapping: Sunday = Glorioso, Monday = Alegre, Tuesday = Doloroso, Wednesday = Luminoso, Thursday = Alegre, Thursday = Doloroso, Saturday = Glorioso
  // This is a simplified example
  switch (day) {
    case 0: return Mystery.Glorioso
    case 1: return Mystery.Alegre
    case 2: return Mystery.Doloroso
    case 3: return Mystery.Luminoso
    case 4: return Mystery.Alegre
    case 5: return Mystery.Doloroso
    case 6: return Mystery.Glorioso
    default: return Mystery.Alegre
  }
}

export default function Rosary() {
  const [data, setData] = useState<any[]>([])
  const [currentMystery, setCurrentMystery] = useState<Mystery>(getCurrentMystery())
  const [account, setAccount] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    catolicoAPI.getRosaryData().then((d: any) => {
      setData(d || [])
      setLoading(false)
    }).catch(err => {
      console.error('Error rosary data:', err)
      setLoading(false)
    })
  }, [])

  const nextAccount = () => {
    setAccount(prev => {
      if (prev >= 10) return 1 // final account resets
      return prev + 1
    })
  }

  const prevAccount = () => {
    setAccount(prev => prev <= 1 ? 10 : prev - 1)
  }

  if (loading) return <p>Carregando dados do terço...</p>

  return (
    <section className="page-content">
      <h2>Terço Católico</h2>
      <p>Mistério: {currentMystery}</p>
      <div>
        <button onClick={prevAccount} style={{ marginRight: '8px' }}>Anterior</button>
        <span>Conta {account}</span>
        <button onClick={nextAccount} style={{ marginLeft: '8px' }}>Próxima</button>
      </div>
      <ul>
        {data.map((item) => {
          const show = item.account === account || account === 11 // show all when at "final"
          if (!show) return null
          const orderNames = ['Pai Nosso', 'Ave Maria', 'Glória Patriarcal']
          return (
            <li key={item.id}>
              {orderNames[item.order - 1]}: {item.prayer_text}
            </li>
          )
        })}
      </ul>
      <button onClick={() => setCurrentMystery((prev) => {
        const keys = Object.values(Mystery)
        return keys[(keys.indexOf(prev) + 1) % keys.length]
      })}>
        Mudar mistério ({currentMystery})
      </button>
    </section>
  )
}