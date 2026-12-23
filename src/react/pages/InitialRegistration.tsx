import React, { useState } from 'react'

type FormMode = 'create' | 'success'

export default function InitialRegistration() {
  const [mode, setMode] = useState<FormMode>('create')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!name.trim()) {
      setError('Informe o seu nome.')
      return
    }
    if (password.length < 4) {
      setError('A senha deve ter pelo menos 4 caracteres.')
      return
    }
    if (password !== confirmPassword) {
      setError('A confirmação de senha não confere.')
      return
    }

    setSubmitting(true)
    try {
      // @ts-ignore - catolicoAPI injetado pelo preload do Electron
      await window.catolicoAPI.createProfile(name.trim(), password)
      setMode('success')
    } catch (err: any) {
      setError(err?.message || 'Não foi possível criar o perfil. Tente novamente.')
    } finally {
      setSubmitting(false)
    }
  }

  if (mode === 'success') {
    return (
      <section className="page-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
        <div className="card" style={{ padding: '40px 32px', maxWidth: '400px', width: '100%' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>✅</div>
          <h1 className="page-title" style={{ marginBottom: '8px' }}>Perfil criado</h1>
          <p className="page-subtitle" style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Olá, <strong>{name}</strong>. Seu perfil foi configurado localmente com proteção de senha.
          </p>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
            A partir de agora o aplicativo está pronto para uso. Seus dados ficam armazenados apenas neste computador.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{ padding: '12px 24px', fontSize: '0.95rem', fontWeight: 700, borderRadius: 'var(--radius-xl)', border: 'none', background: 'var(--accent-start)', color: '#fff', cursor: 'pointer' }}
          >
            Abrir o Trilho
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="page-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
      <div className="card" style={{ padding: '32px', maxWidth: '420px', width: '100%', boxSizing: 'border-box' }}>
        <div className="page-header" style={{ marginBottom: '24px' }}>
          <h1 className="page-title">Bem-vindo ao Trilho</h1>
          <p className="page-subtitle">
            Esta é a primeira utilização. Crie o seu perfil para começar.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label htmlFor="initial-name" style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Nome
            </label>
            <input
              id="initial-name"
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Seu nome"
              style={{ width: '100%', padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)', boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <label htmlFor="initial-password" style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Senha
            </label>
            <input
              id="initial-password"
              name="password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Crie uma senha"
              style={{ width: '100%', padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)', boxSizing: 'border-box' }}
            />
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
              Mínimo de 4 caracteres. Sem e-mail, sem internet.
            </p>
          </div>

          <div>
            <label htmlFor="initial-confirm-password" style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Confirme a senha
            </label>
            <input
              id="initial-confirm-password"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repita a senha"
              style={{ width: '100%', padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)', boxSizing: 'border-box' }}
            />
          </div>

          {error && (
            <div style={{ padding: '10px 14px', background: 'rgba(220, 50, 50, 0.1)', border: '1px solid rgba(220, 50, 50, 0.3)', borderRadius: 'var(--radius-xl)', color: 'var(--text)', fontSize: '0.9rem', marginBottom: '8px' }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            style={{ padding: '12px 24px', fontSize: '1rem', fontWeight: 700, borderRadius: 'var(--radius-xl)', border: 'none', background: 'var(--accent-start)', color: '#fff', cursor: submitting ? 'not-allowed' : 'pointer', opacity: submitting ? 0.8 : 1 }}
          >
            {submitting ? 'Criando perfil…' : 'Criar perfil e entrar'}
          </button>
        </form>

        <p style={{ marginTop: '20px', fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
          Seus dados ficam apenas neste computador. Não há cadastro online.
        </p>
      </div>
    </section>
  )
}
