import React, { useEffect, useState } from 'react'
import { catolicoAPI } from '@/catolicoAPI'

export default function Profile() {
  const [profile, setProfile] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [reminders, setReminders] = useState<string[]>([])

  useEffect(() => {
    catolicoAPI.getAllProfile().then((data: any) => {
      const result: Record<string, string> = {}
      if (data) {
        data.forEach((item: any) => {
          result[item.key] = item.value
        })
      }
      setProfile(result)
      setLoading(false)
    }).catch(err => {
      console.error('Error fetching profile:', err)
      setLoading(false)
    })
  }, [])

  const handleSave = (key: string, value: string) => {
    catolicoAPI.setProfile(key, value).then(() => {
      setProfile(prev => ({ ...prev, [key]: value }))
    }).catch(console.error)
  }

  const resetStats = () => {
    // In a real app, this would clear user stats
    // For now, we'll just show a message
    alert('Estatísticas serão reiniciadas (funcionalidade mockada)')
  }

  if (loading) return <p>Carregando perfil...</p>

  return (
    <section className="page-content">
      <h2>Perfil do Usuário</h2>
      <div style={{ marginBottom: '1rem' }}>
        <label>Idioma:
          <select
            style={{ marginLeft: '0.5rem' }}
            onChange={(e) => handleSave('idioma', e.target.value)}
            defaultValue={profile.idioma || 'pt-BR'}
          >
            <option value="pt-BR">Português</option>
            <option value="en">English</option>
          </select>
        </label>

        <label style={{ marginLeft: '2rem' }}>
          Tema:
          <select
            style={{ marginLeft: '0.5rem' }}
            onChange={(e) => handleSave('tema', e.target.value)}
            defaultValue={profile.tema || 'claro'}
          >
            <option value="claro">Claro</option>
            <option value="escuro">Escuro</option>
          </select>
        </label>

        <button
          onClick={resetStats}
          style={{ marginLeft: '2rem', padding: '0.5rem' }}
        >
          Reiniciar Estatísticas
        </button>
      </div>

      <h3>Histórico de Uso</h3>
      <p>Leituras acessadas: {profile.leiturasAcessadas || '0'}</p>
      <p>Orações favoritas: {profile.orasFavoritas || '0'}</p>
      <p>Contas de terço completadas: {profile.contasTerço || '0'}</p>
      <p>Lembretes ativos: {reminders.length > 0 ? `${reminders.length} ativos` : 'Nenhum'}</p>
    </section>
  )
}