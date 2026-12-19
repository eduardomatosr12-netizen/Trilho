import React, { useState, useEffect } from 'react'

type BackupItem = {
  id: string
  label: string
  timestamp: string
  type: string
  size: number
}

export default function BackupRecovery() {
  const [backups, setBackups] = useState<BackupItem[]>([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ text: '', type: 'info' as 'info' | 'success' | 'error' })
  const [creating, setCreating] = useState(false)
  const [backupPassword, setBackupPassword] = useState('')
  const [backupLabel, setBackupLabel] = useState('')
  const [restoring, setRestoring] = useState(false)
  const [restoreBackupId, setRestoreBackupId] = useState('')
  const [restorePassword, setRestorePassword] = useState('')
  const [showRecoveryKey, setShowRecoveryKey] = useState(false)
  const [recoveryKey, setRecoveryKey] = useState('')
  const [generatingRecovery, setGeneratingRecovery] = useState(false)

  useEffect(() => {
    loadBackups()
  }, [])

  const loadBackups = async () => {
    try {
      // @ts-ignore - catolicoAPI injetado pelo preload do Electron
      const result = await window.catolicoAPI.listBackups()
      if (result.success) {
        setBackups(result.backups || [])
      }
    } catch {
      // falha silenciosa ao listar backups
    }
  }

  const showMessage = (text: string, type: 'info' | 'success' | 'error') => {
    setMessage({ text, type })
    setTimeout(() => setMessage({ text: '', type: 'info' }), 6000)
  }

  const handleCreateBackup = async (e: React.FormEvent) => {
    e.preventDefault()
    setCreating(true)
    setMessage({ text: '', type: 'info' })
    try {
      // @ts-ignore - catolicoAPI injetado pelo preload do Electron
      const result = await window.catolicoAPI.createBackup(backupPassword, backupLabel || undefined)
      if (result.success) {
        showMessage('Backup criado e criptografado com sucesso.', 'success')
        setBackupPassword('')
        setBackupLabel('')
        await loadBackups()
      } else {
        showMessage(result.message || 'Erro ao criar backup.', 'error')
      }
    } catch (err: any) {
      showMessage(err?.message || 'Erro ao criar backup.', 'error')
    } finally {
      setCreating(false)
    }
  }

  const handleRestoreBackup = async () => {
    setRestoring(true)
    setMessage({ text: '', type: 'info' })
    try {
      // @ts-ignore - catolicoAPI injetado pelo preload do Electron
      const result = await window.catolicoAPI.restoreBackup(restoreBackupId, restorePassword)
      if (result.success) {
        showMessage(result.message, 'success')
        setRestoreBackupId('')
        setRestorePassword('')
      } else {
        showMessage(result.message || 'Erro ao restaurar backup.', 'error')
      }
    } catch (err: any) {
      showMessage(err?.message || 'Erro ao restaurar backup.', 'error')
    } finally {
      setRestoring(false)
    }
  }

  const handleDeleteBackup = async (id: string) => {
    if (!window.confirm('Tem certeza que deseja excluir este backup?')) return
    try {
      // @ts-ignore - catolicoAPI injetado pelo preload do Electron
      const result = await window.catolicoAPI.deleteBackup(id)
      if (result.success) {
        showMessage('Backup excluído.', 'success')
        await loadBackups()
      } else {
        showMessage(result.message || 'Erro ao excluir backup.', 'error')
      }
    } catch (err: any) {
      showMessage(err?.message || 'Erro ao excluir backup.', 'error')
    }
  }

  const handleGenerateRecoveryKey = async () => {
    setGeneratingRecovery(true)
    setMessage({ text: '', type: 'info' })
    try {
      // @ts-ignore - catolicoAPI injetado pelo preload do Electron
      const result = await window.catolicoAPI.generateRecoveryKey()
      if (result.success) {
        setRecoveryKey(result.recoveryKey)
        setShowRecoveryKey(true)
        showMessage('Chave de recuperação gerada. Guarde-a em local seguro.', 'success')
      } else {
        showMessage(result.message || 'Erro ao gerar chave de recuperação.', 'error')
      }
    } catch (err: any) {
      showMessage(err?.message || 'Erro ao gerar chave de recuperação.', 'error')
    } finally {
      setGeneratingRecovery(false)
    }
  }

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleString('pt-BR')
    } catch {
      return iso
    }
  }

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  return (
    <section className="page-content">
      <div className="page-header">
        <h1 className="page-title">Backup e Recuperação</h1>
        <p className="page-subtitle">
          Proteja seus dados com backups criptografados. Só você tem a senha.
        </p>
      </div>

      {message.text && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: 'var(--radius-xl)',
            marginBottom: '20px',
            background: message.type === 'success' ? 'rgba(40, 167, 69, 0.1)' : message.type === 'error' ? 'rgba(220, 50, 50, 0.1)' : 'rgba(99, 110, 250, 0.1)',
            border: `1px solid ${message.type === 'success' ? 'rgba(40, 167, 69, 0.3)' : message.type === 'error' ? 'rgba(220, 50, 50, 0.3)' : 'rgba(99, 110, 250, 0.3)'}`,
            color: 'var(--text)',
            fontSize: '0.9rem',
          }}
        >
          {message.text}
        </div>
      )}

      {/* Criar backup */}
      <div className="card" style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)' }}>Criar backup</span>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
          O backup inclui todo o banco de dados local (leituras, orações, terço, confissão, perfil) e é criptografado com a sua senha.
        </p>
        <form onSubmit={handleCreateBackup} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Senha para criptografar o backup
            </label>
            <input
              type="password"
              value={backupPassword}
              onChange={(e) => setBackupPassword(e.target.value)}
              placeholder="Sua senha"
              style={{ width: '100%', padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)', boxSizing: 'border-box' }}
            />
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
              Sem esta senha, ninguém (incluindo você) poderá restaurar este backup.
            </p>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Rótulo (opcional)
            </label>
            <input
              type="text"
              value={backupLabel}
              onChange={(e) => setBackupLabel(e.target.value)}
              placeholder="Ex: Backup antes de atualização"
              style={{ width: '100%', padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)', boxSizing: 'border-box' }}
            />
          </div>
          <button
            type="submit"
            disabled={creating || !backupPassword}
            style={{ padding: '12px 24px', fontSize: '1rem', fontWeight: 700, borderRadius: 'var(--radius-xl)', border: 'none', background: 'var(--accent-start)', color: '#fff', cursor: creating || !backupPassword ? 'not-allowed' : 'pointer' }}
          >
            {creating ? 'Criando backup…' : 'Criar backup criptografado'}
          </button>
        </form>
      </div>

      {/* Backups existentes */}
      <div className="card" style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)' }}>Backups salvos</span>
        </div>
        {backups.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Nenhum backup criado ainda.
          </p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                <th style={{ padding: '8px 0', borderBottom: '1px solid var(--border)', width: '40%' }}>Rótulo</th>
                <th style={{ padding: '8px 0', borderBottom: '1px solid var(--border)', width: '30%' }}>Data</th>
                <th style={{ padding: '8px 0', borderBottom: '1px solid var(--border)', width: '15%' }}>Tamanho</th>
                <th style={{ padding: '8px 0', borderBottom: '1px solid var(--border)', width: '15%' }}>Ação</th>
              </tr>
            </thead>
            <tbody>
              {backups.map((b) => (
                <tr key={b.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '10px 0', color: 'var(--text)' }}>{b.label}</td>
                  <td style={{ padding: '10px 0', color: 'var(--text-secondary)' }}>{formatDate(b.timestamp)}</td>
                  <td style={{ padding: '10px 0', color: 'var(--text-secondary)' }}>{formatSize(b.size)}</td>
                  <td style={{ padding: '10px 0' }}>
                    <button
                      onClick={() => handleDeleteBackup(b.id)}
                      style={{ padding: '6px 12px', fontSize: '0.8rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer', marginRight: '6px' }}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Restaurar backup */}
      <div className="card" style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)' }}>Restaurar backup</span>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
          Ao restaurar, o banco de dados atual será substituído pelo backup selecionado. A integridade é validada antes da restauração.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              ID do backup
            </label>
            <select
              value={restoreBackupId}
              onChange={(e) => setRestoreBackupId(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)', boxSizing: 'border-box' }}
            >
              <option value="">Selecione um backup</option>
              {backups.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label} — {formatDate(b.timestamp)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Senha de descriptografia
            </label>
            <input
              type="password"
              value={restorePassword}
              onChange={(e) => setRestorePassword(e.target.value)}
              placeholder="Senha usada ao criar o backup"
              style={{ width: '100%', padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)', boxSizing: 'border-box' }}
            />
          </div>
          <button
            onClick={handleRestoreBackup}
            disabled={restoring || !restoreBackupId || !restorePassword}
            style={{ padding: '12px 24px', fontSize: '1rem', fontWeight: 700, borderRadius: 'var(--radius-xl)', border: 'none', background: 'var(--accent-start)', color: '#fff', cursor: restoring || !restoreBackupId || !restorePassword ? 'not-allowed' : 'pointer' }}
          >
            {restoring ? 'Restaurando…' : 'Restaurar backup selecionado'}
          </button>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '10px' }}>
            ⚠️ Esta ação substitui todos os dados atuais. Não há como desfazer.
          </p>
        </div>
      </div>

      {/* Chave de recuperação */}
      <div className="card" style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)' }}>Chave de recuperação</span>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
          Se esquecer sua senha, a chave de recuperação permite redefini-la e recuperar o acesso. Guarde-a em um local seguro, fora do aplicativo.
        </p>
        {showRecoveryKey ? (
          <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '20px', marginBottom: '16px' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>
              Sua chave de recuperação (guarde-a!)
            </div>
            <div style={{ fontFamily: 'monospace', fontSize: '1.1rem', letterSpacing: '2px', color: 'var(--accent-start)', marginBottom: '12px', wordBreak: 'break-all' }}>
              {recoveryKey}
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
              Sem a senha E sem esta chave, seus dados não poderão ser recuperados.
            </p>
          </div>
        ) : null}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={handleGenerateRecoveryKey}
            disabled={generatingRecovery}
            style={{ padding: '12px 24px', fontSize: '0.9rem', fontWeight: 700, borderRadius: 'var(--radius-xl)', border: 'none', background: 'var(--accent-start)', color: '#fff', cursor: generatingRecovery ? 'not-allowed' : 'pointer' }}
          >
            {generatingRecovery ? 'Gerando…' : 'Gerar chave de recuperação'}
          </button>
          {showRecoveryKey && (
            <button
              onClick={() => setShowRecoveryKey(false)}
              style={{ padding: '12px 24px', fontSize: '0.9rem', fontWeight: 700, borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer' }}
            >
              Ocultar
            </button>
          )}
        </div>
      </div>

      <div style={{ background: 'rgba(99, 110, 250, 0.05)', border: '1px solid rgba(99, 110, 250, 0.2)', borderRadius: 'var(--radius-xl)', padding: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
        <strong>O que pode ser recuperado:</strong> todos os dados do banco local (leituras, orações, terço, confissão, perfil, preferências), desde que você tenha a senha de criptografia do backup ou a chave de recuperação.<br />
        <strong>O que NÃO pode ser recuperado:</strong> dados se você perder a senha e não tiver a chave de recuperação. Não há "senha mestra" nem recuperação que contorne a criptografia. Arquivos de backup corrompidos também não podem ser restaurados.
      </div>
    </section>
  )
}
