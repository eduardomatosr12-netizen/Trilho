import React, { useState } from 'react'

type Props = {
  isAppLocked: boolean
  remainingMinutes: number
  onUnlock: () => void
  onSecureLogout: () => void
  onShowRecovery: () => void
}

export default function LockScreen({ isAppLocked, remainingMinutes, onUnlock, onSecureLogout, onShowRecovery }: Props) {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [showRecovery, setShowRecovery] = useState(false)
  const [recoveryKey, setRecoveryKey] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [recoveryError, setRecoveryError] = useState('')
  const [recoverySubmitting, setRecoverySubmitting] = useState(false)

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      // @ts-ignore - catolicoAPI injetado pelo preload do Electron
      const result = await window.catolicoAPI.unlockSession(password)
      if (result.success) {
        onUnlock()
      } else {
        setError(result.message || 'Senha incorreta.')
      }
    } catch (err: any) {
      setError(err?.message || 'Erro ao desbloquear.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleRecovery = async (e: React.FormEvent) => {
    e.preventDefault()
    setRecoveryError('')
    setRecoverySubmitting(true)
    try {
      // @ts-ignore - catolicoAPI injetado pelo preload do Electron
      const result = await window.catolicoAPI.resetPasswordWithRecoveryKey(recoveryKey, newPassword)
      if (result.success) {
        setShowRecovery(false)
        onUnlock()
      } else {
        setRecoveryError(result.message || 'Falha ao redefinir senha.')
      }
    } catch (err: any) {
      setRecoveryError(err?.message || 'Chave de recuperação inválida.')
    } finally {
      setRecoverySubmitting(false)
    }
  }

  const lockMessage = isAppLocked
    ? `Aplicativo trancado por ${remainingMinutes} minuto(s) devido a tentativas repetidas.`
    : 'Sessão bloqueada. Digite sua senha para continuar.'

  return (
    <section className="page-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
      <div className="card" style={{ padding: '40px 32px', maxWidth: '420px', width: '100%', boxSizing: 'border-box' }}>
        <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🔒</div>
        <h1 className="page-title" style={{ marginBottom: '8px' }}>Sessão bloqueada</h1>
        <p className="page-subtitle" style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
          {lockMessage}
        </p>

        {showRecovery ? (
          <form onSubmit={handleRecovery} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label htmlFor="recovery-key" style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Chave de recuperação
              </label>
              <input
                id="recovery-key"
                name="recoveryKey"
                type="text"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                value={recoveryKey}
                onChange={(e) => setRecoveryKey(e.target.value)}
                placeholder="Cole sua chave de recuperação"
                style={{ width: '100%', padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)', boxSizing: 'border-box' }}
              />
            </div>
            <div>
              <label htmlFor="recovery-new-password" style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Nova senha
              </label>
              <input
                id="recovery-new-password"
                name="newPassword"
                type="password"
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Crie uma nova senha"
                style={{ width: '100%', padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)', boxSizing: 'border-box' }}
              />
            </div>
            {recoveryError && (
              <div style={{ padding: '10px 14px', background: 'rgba(220, 50, 50, 0.1)', border: '1px solid rgba(220, 50, 50, 0.3)', borderRadius: 'var(--radius-xl)', color: 'var(--text)', fontSize: '0.9rem', marginBottom: '8px' }}>
                {recoveryError}
              </div>
            )}
            <button
              type="submit"
              disabled={recoverySubmitting}
              style={{ padding: '12px 24px', fontSize: '1rem', fontWeight: 700, borderRadius: 'var(--radius-xl)', border: 'none', background: 'var(--accent-start)', color: '#fff', cursor: recoverySubmitting ? 'not-allowed' : 'pointer' }}
            >
              {recoverySubmitting ? 'Redefinindo…' : 'Redefinir senha'}
            </button>
            <button
              type="button"
              onClick={() => setShowRecovery(false)}
              style={{ marginTop: '12px', padding: '8px 16px', fontSize: '0.85rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer' }}
            >
              Voltar para senha atual
            </button>
          </form>
        ) : (
          <form onSubmit={handleUnlock} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ position: 'relative' }}>
              <input
                id="unlock-password"
                name="password"
                aria-label="Sua senha"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Sua senha"
                style={{ width: '100%', padding: '10px 48px 10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)', boxSizing: 'border-box' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                aria-pressed={showPassword}
                style={{ position: 'absolute', right: '6px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', padding: '10px', minWidth: '40px', minHeight: '40px' }}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
            {error && (
              <div style={{ padding: '10px 14px', background: 'rgba(220, 50, 50, 0.1)', border: '1px solid rgba(220, 50, 50, 0.3)', borderRadius: 'var(--radius-xl)', color: 'var(--text)', fontSize: '0.9rem', marginBottom: '8px' }}>
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={submitting}
              style={{ padding: '12px 24px', fontSize: '1rem', fontWeight: 700, borderRadius: 'var(--radius-xl)', border: 'none', background: 'var(--accent-start)', color: '#fff', cursor: submitting ? 'not-allowed' : 'pointer' }}
            >
              {submitting ? 'Desbloqueando…' : 'Desbloquear'}
            </button>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
              <button
                type="button"
                onClick={onSecureLogout}
                style={{ padding: '10px 16px', fontSize: '0.85rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                Encerrar sessão com segurança
              </button>
              <button
                type="button"
                onClick={() => { setShowRecovery(true) }}
                disabled={isAppLocked}
                style={{ padding: '10px 16px', fontSize: '0.85rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'transparent', color: 'var(--accent-start)', cursor: isAppLocked ? 'not-allowed' : 'pointer' }}
              >
                Esqueci a senha — usar chave de recuperação
              </button>
            </div>
          </form>
        )}

        <p style={{ marginTop: '20px', fontSize: '0.8rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
          Todos os seus dados permanecem protegidos. Sem a senha (ou chave de recuperação), não é possível acessá-los.
        </p>
      </div>
    </section>
  )
}
