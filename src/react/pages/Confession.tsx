import React, { useEffect, useState } from 'react'
import { catolicoAPI } from '@/catolicoAPI'

export default function Confession() {
  const [steps, setSteps] = useState<any[]>([])
  const [absolution, setAbsolution] = useState<string>('')
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    catolicoAPI.getConfessionSteps().then((data: any) => {
      setSteps(data || [])
    }).catch(console.error)
    catolicoAPI.getAbsolutionPrayer().then((prayer: any) => {
      setAbsolution(prayer || '')
    }).catch(console.error)
    setLoading(false)
  }, [])

  const toggleStep = (stepId: number) => {
    setCompletedSteps(prev => {
      const newSet = new Set(prev)
      if (newSet.has(stepId)) {
        newSet.delete(stepId)
      } else {
        newSet.add(stepId)
      }
      return newSet
    })
  }

  if (loading) return <p>Carregando guia de confissão...</p>

  return (
    <section className="page-content">
      <h2>Guia da Confissão</h2>
      <h3>Exame de Consciência</h3>
      <ol>
        {steps.map((s, i) => (
          <li key={i}>
            <input
              type="checkbox"
              checked={completedSteps.has(i)}
              onChange={() => toggleStep(i)}
              style={{ marginRight: '8px' }}
            />
            <strong>Passo {i + 1}:</strong> {s.content}
          </li>
        ))}
      </ol>
      <h3>Oração de Absolvição</h3>
      <p>{absolution}</p>
    </section>
  )
}