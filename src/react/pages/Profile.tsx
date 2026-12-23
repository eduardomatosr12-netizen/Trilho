import React, { useEffect, useRef, useState } from 'react';
import { useReadingSettings } from '@/context/ReadingSettingsContext';
import { useSupabaseAuth } from '@/context/SupabaseAuthContext';
import { useSaintNotifications } from '@/hooks/useSaintNotifications';
import {
  syncUserData,
  updateCloudPreferences,
  readLocalHighlights,
  getLocalPreferences,
  listCloudBackups,
  uploadCloudBackup,
  downloadCloudBackup,
  deleteCloudBackup,
  PREFERENCES_EVENT,
  type CloudBackup,
  type CloudSettings,
} from '@/lib/cloudData';

type BackupItem = {
  id: string;
  label: string;
  timestamp: string;
  type: string;
  size: number;
};

/* Traduções bíblicas católicas 100% gratuitas e em domínio público */
const TRANSLATIONS = [
  { value: 'ave-maria', label: 'Bíblia Ave Maria (Português)' },
  { value: 'matos-soares', label: 'Bíblia Matos Soares (Português)' },
  { value: 'vulgata-latim', label: 'Vulgata Clementina (Latim)' },
  { value: 'douay-rheims', label: 'Douay-Rheims (Inglês)' },
];

const FONT_SIZES = [
  { value: 'small', label: 'Pequena (16px)' },
  { value: 'medium', label: 'Média (20px)' },
  { value: 'large', label: 'Grande (24px)' },
];

const LINE_SPACING_OPTIONS = [
  { value: 'compact', label: 'Compacto' },
  { value: 'comfortable', label: 'Confortável' },
];

const BIBLE_VERSE_NUMBERS_KEY = 'trilho_bible_verse_numbers';
const TRANSLATION_KEY = 'trilho_translation';
const REMINDER_ENABLED_KEY = 'trilho_reminder_enabled';
const REMINDER_TIME_KEY = 'trilho_reminder_time';

type ProfileSectionHeaderProps = {
  title: string;
  expanded: boolean;
  onToggle: () => void;
};

function ProfileSectionHeader({ title, expanded, onToggle }: ProfileSectionHeaderProps) {
  return (
    <button
      type="button"
      className="profile-section-header"
      onClick={onToggle}
      aria-expanded={expanded}
    >
      <span className="profile-section-heading">
        <span className="profile-section-icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
            <path d="M19 16l0.8 2.2L22 19l-2.2 0.8L19 22l-0.8-2.2L16 19l2.2-0.8L19 16z" />
          </svg>
        </span>
        <span className="profile-section-title">{title}</span>
      </span>
      <span className="profile-section-chevron" aria-hidden="true">
        {expanded ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        )}
      </span>
    </button>
  );
}

export default function Profile() {
  const { user, configured, loading: authLoading, signIn, signUp, signOut, sendPasswordReset } =
    useSupabaseAuth();
  const [translation, setTranslation] = useState(() => {
    try {
      return localStorage.getItem(TRANSLATION_KEY) || TRANSLATIONS[0].value;
    } catch {
      return TRANSLATIONS[0].value;
    }
  });
  const { fontSize, lineSpacing, setFontSize, setLineSpacing } = useReadingSettings();

  const saintNotifications = useSaintNotifications();
  const [showVerseNumbers, setShowVerseNumbers] = useState(() => {
    try {
      return localStorage.getItem(BIBLE_VERSE_NUMBERS_KEY) !== '0';
    } catch {
      return true;
    }
  });
  const [reminderEnabled, setReminderEnabled] = useState(() => {
    try {
      return localStorage.getItem(REMINDER_ENABLED_KEY) !== '0';
    } catch {
      return true;
    }
  });
  const [reminderTime, setReminderTime] = useState(() => {
    try {
      return localStorage.getItem(REMINDER_TIME_KEY) || '08:00';
    } catch {
      return '08:00';
    }
  });

  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authMessage, setAuthMessage] = useState({ text: '', type: 'info' as 'info' | 'success' | 'error' });
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [cloudSyncing, setCloudSyncing] = useState(false);
  const [message, setMessage] = useState({ text: '', type: 'info' as 'info' | 'success' | 'error' });
  const [backupPassword, setBackupPassword] = useState('');
  const [backupLabel, setBackupLabel] = useState('');
  const [backups, setBackups] = useState<BackupItem[]>([]);
  const [creating, setCreating] = useState(false);
  const [restoreBackupId, setRestoreBackupId] = useState('');
  const [restorePassword, setRestorePassword] = useState('');
  const [restoring, setRestoring] = useState(false);
  const [showRecoveryKey, setShowRecoveryKey] = useState(false);
  const [recoveryKey, setRecoveryKey] = useState('');
  const [generatingRecovery, setGeneratingRecovery] = useState(false);
  const [isExpandedContaNuvem, setIsExpandedContaNuvem] = useState(false);
  const [isExpandedPreferenciasLeitura, setIsExpandedPreferenciasLeitura] = useState(false);
  const [isExpandedTraduoBblica, setIsExpandedTraduoBblica] = useState(false);
  const [isExpandedLembreteDiario, setIsExpandedLembreteDiario] = useState(false);
  const [isExpandedBackup, setIsExpandedBackup] = useState(false);
  const [isExpandedFrasesSantos, setIsExpandedFrasesSantos] = useState(false);

  useEffect(() => {
    const handlePreferences = (event: Event) => {
      const settings = (event as CustomEvent<CloudSettings>).detail || {};
      if (typeof settings.translation === 'string') setTranslation(settings.translation);
      if (typeof settings.showVerseNumbers === 'boolean') setShowVerseNumbers(settings.showVerseNumbers);
      if (typeof settings.reminderEnabled === 'boolean') setReminderEnabled(settings.reminderEnabled);
      if (typeof settings.reminderTime === 'string') setReminderTime(settings.reminderTime);
    };
    window.addEventListener(PREFERENCES_EVENT, handlePreferences);
    return () => window.removeEventListener(PREFERENCES_EVENT, handlePreferences);
  }, []);

  const persistPreference = (key: string, value: string, patch: CloudSettings) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      // ignore storage errors
    }
    void updateCloudPreferences(patch, user?.id ?? null);
  };

  const changeVerseNumbers = (value: boolean) => {
    setShowVerseNumbers(value);
    persistPreference(BIBLE_VERSE_NUMBERS_KEY, value ? '1' : '0', { showVerseNumbers: value });
  };

  const changeTranslation = (value: string) => {
    setTranslation(value);
    persistPreference(TRANSLATION_KEY, value, { translation: value });
  };

  const changeReminderEnabled = (value: boolean) => {
    setReminderEnabled(value);
    persistPreference(REMINDER_ENABLED_KEY, value ? '1' : '0', { reminderEnabled: value });
  };

  const changeReminderTime = (value: string) => {
    setReminderTime(value);
    persistPreference(REMINDER_TIME_KEY, value, { reminderTime: value });
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthMessage({ text: '', type: 'info' });
    setAuthSubmitting(true);
    try {
      const result = authMode === 'login'
        ? await signIn(email, password)
        : await signUp(email, password, email.split('@')[0]);
      setAuthMessage({
        text: result.success
          ? authMode === 'login'
            ? 'Conectado ao Supabase. Seus dados serão sincronizados.'
            : 'Conta criada. Verifique seu e-mail se a confirmação estiver ativada.'
          : result.message || 'Não foi possível concluir.',
        type: result.success ? 'success' : 'error',
      });
      if (result.success) setPassword('');
    } catch (err: any) {
      setAuthMessage({ text: err?.message || 'Erro de autenticação.', type: 'error' });
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    setAuthMessage({ text: 'Você saiu da conta na nuvem.', type: 'info' });
  };

  const handleSyncNow = async () => {
    if (!user) return;
    setCloudSyncing(true);
    try {
      await syncUserData(user.id);
      setAuthMessage({ text: 'Sincronização concluída.', type: 'success' });
    } catch {
      setAuthMessage({ text: 'Falha na sincronização. Os dados locais foram mantidos.', type: 'error' });
    } finally {
      setCloudSyncing(false);
    }
  };

  const refreshBackups = async () => {
    try {
      const result = await window.catolicoAPI.listBackups()
      if (result.success) {
        setBackups(result.backups || [])
      }
    } catch {
      setBackups([])
    }
  }

  const handleCreateBackup = async (e: React.FormEvent) => {
    e.preventDefault()
    setCreating(true)
    setMessage({ text: '', type: 'info' as 'info' | 'success' | 'error' })
    try {
      // @ts-ignore - catolicoAPI injetado pelo preload do Electron
      const result = await window.catolicoAPI.createBackup(backupPassword, backupLabel || undefined)
      if (result.success) {
        showMessage('Backup criado e criptografado com sucesso.', 'success')
        setBackupPassword('')
        setBackupLabel('')
        await refreshBackups()
      } else {
        showMessage(result.message || 'Erro ao criar backup.', 'error')
      }
    } catch (err: any) {
      showMessage(err?.message || 'Erro ao criar backup.', 'error')
    } finally {
      setCreating(false)
    }
  }

  const handleDeleteBackup = async (id: string) => {
    if (!window.confirm('Tem certeza que deseja excluir este backup?')) return
    try {
      // @ts-ignore - catolicoAPI injetado pelo preload do Electron
      const result = await window.catolicoAPI.deleteBackup(id)
      if (result.success) {
        showMessage('Backup excluído.', 'success')
        await refreshBackups()
      } else {
        showMessage(result.message || 'Erro ao excluir backup.', 'error')
      }
    } catch (err: any) {
      showMessage(err?.message || 'Erro ao excluir backup.', 'error')
    }
  }

  const handleRestoreBackup = async () => {
    setRestoring(true)
    setMessage({ text: '', type: 'info' as 'info' | 'success' | 'error' })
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

  const handleGenerateRecoveryKey = async () => {
    setGeneratingRecovery(true)
    setMessage({ text: '', type: 'info' as 'info' | 'success' | 'error' })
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

  const showMessage = (text: string, type: 'info' | 'success' | 'error') => {
    setMessage({ text, type })
    setTimeout(() => setMessage({ text: '', type: 'info' }), 6000)
  }

  const formatDate = (iso: string) => {
    if (!iso) return '-'
    try {
      return new Date(iso).toLocaleString('pt-BR')
    } catch {
      return iso
    }
  }

  const formatSize = (bytes: number) => {
    if (!bytes) return '0 B'
    const units = ['B', 'KB', 'MB', 'GB']
    let v = bytes
    let i = 0
    while (v >= 1024 && i < units.length - 1) { v /= 1024; i++ }
    return `${v.toFixed(v >= 10 || i === 0 ? 0 : 1)} ${units[i]}`
  }

  return (
    <section className="page-content">
      {saintNotifications.toast.visible && saintNotifications.toast.quote && (
        <div
          style={{
            position: 'fixed',
            top: 'calc(16px + env(safe-area-inset-top))',
            right: 'calc(16px + env(safe-area-inset-right))',
            left: 'calc(16px + env(safe-area-inset-left))',
            zIndex: 50,
            marginLeft: 'auto',
            minWidth: 0,
            maxWidth: 360,
            background: 'var(--card-bg)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-2xl)',
            padding: '16px 18px',
            boxShadow: 'var(--shadow-lg)',
            color: 'var(--text)',
            animation: 'slideIn 0.3s ease-out',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '8px' }}>
            <span style={{ fontSize: '1.4rem' }}>🔔</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-start)' }}>
                Frase do Dia — {saintNotifications.toast.quote.saint}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                {saintNotifications.toast.quote.titleOrFeast}
              </div>
            </div>
          </div>
          <p style={{ margin: '0 0 10px 0', fontFamily: 'var(--font-serif)', fontStyle: 'italic', lineHeight: 1.5 }}>
            “{saintNotifications.toast.quote.quote}”
          </p>
          <button
            type="button"
            onClick={() => saintNotifications.hideToast()}
            style={{ padding: '10px 14px', minHeight: '40px', fontSize: '0.85rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer' }}
          >
            Dispensar
          </button>
        </div>
      )}
      <div className="profile-content">
        <div className="page-header">
          <h1 className="page-title">Perfil do Usuário</h1>
        <p className="page-subtitle">
          Preferências de leitura e notificações do aplicativo.
        </p>
      </div>

        <div className="profile-section-card">
          <ProfileSectionHeader
            title="Conta na Nuvem"
            expanded={isExpandedContaNuvem}
            onToggle={() => setIsExpandedContaNuvem(!isExpandedContaNuvem)}
          />
          {isExpandedContaNuvem && (
            <div className="profile-section-body">
      {!configured ? (
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
          Supabase não configurado neste build.
        </p>
      ) : authLoading ? (
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
          Carregando sessão…
        </p>
      ) : user ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Conectado como <strong style={{ color: 'var(--text)' }}>{user.email || user.id}</strong>
          </span>
          <button
            type="button"
            onClick={() => void handleSyncNow()}
            disabled={cloudSyncing}
            className="pill-btn"
          >
            {cloudSyncing ? 'Sincronizando…' : 'Sincronizar agora'}
          </button>
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="pill-btn"
          >
            Sair da conta
          </button>
          {authMessage.text && (
            <span style={{ fontSize: '0.85rem', color: authMessage.type === 'error' ? '#c62828' : 'var(--text-secondary)' }}>
              {authMessage.text}
            </span>
          )}
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              marginLeft: '8px',
              padding: '10px 14px',
              minHeight: '40px',
              fontSize: '0.85rem',
              borderRadius: 'var(--radius-xl)',
              background: 'var(--accent-start)',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Mudar perfil
          </button>
        </div>
      ) : (
        <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '420px' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              onClick={() => setAuthMode('login')}
              className={`pill-btn ${authMode === 'login' ? 'active' : ''}`}
            >
              Entrar
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('register')}
              className={`pill-btn ${authMode === 'register' ? 'active' : ''}`}
            >
              Criar conta
            </button>
          </div>
          <input
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            spellCheck={false}
            aria-label="Seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Seu e-mail"
            required
            style={{ width: '100%', boxSizing: 'border-box', padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)' }}
          />
          <input
            type="password"
            name="password"
            autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
            aria-label="Sua senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Sua senha"
            required
            minLength={6}
            style={{ width: '100%', boxSizing: 'border-box', padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)' }}
          />
          <button
            type="submit"
            disabled={authSubmitting}
            className="btn-primary"
            style={{ alignSelf: 'flex-start' }}
          >
            {authSubmitting
              ? 'Aguarde…'
              : authMode === 'login'
                ? 'Entrar e sincronizar'
                : 'Criar conta e sincronizar'}
          </button>
          {authMode === 'login' && (
            <button
              type="button"
              onClick={async () => {
                const result = await sendPasswordReset(email);
                setAuthMessage({
                  text: result.success ? 'Link de redefinição enviado.' : result.message || 'Não foi possível enviar.',
                  type: result.success ? 'success' : 'error',
                });
              }}
            disabled={!email}
            style={{ alignSelf: 'flex-start', border: 'none', background: 'transparent', color: 'var(--accent-start)', cursor: 'pointer', fontSize: '0.9rem', padding: '10px 0', minHeight: '40px' }}
            >
              Esqueci minha senha
            </button>
          )}
          {authMessage.text && (
            <p style={{ margin: 0, fontSize: '0.85rem', color: authMessage.type === 'error' ? '#c62828' : 'var(--text-secondary)' }}>
              {authMessage.text}
            </p>
          )}
        </form>
      )}
    </div>
  )}
</div>

        <div className="profile-section-card">
          <ProfileSectionHeader
            title="Preferências de Leitura"
            expanded={isExpandedPreferenciasLeitura}
            onToggle={() => setIsExpandedPreferenciasLeitura(!isExpandedPreferenciasLeitura)}
          />
          {isExpandedPreferenciasLeitura && (
            <div className="profile-section-body">
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          Tamanho da fonte de leitura
        </label>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {FONT_SIZES.map((fs) => (
            <button
              key={fs.value}
              onClick={() => setFontSize(fs.value)}
              className={`pill-btn ${fontSize === fs.value ? 'active' : ''}`}
            >
              {fs.label}
            </button>
          ))}
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
          Aplica-se à Bíblia e às orações.
        </p>
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          Espaçamento entre linhas
        </label>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {LINE_SPACING_OPTIONS.map((ls) => (
            <button
              key={ls.value}
              onClick={() => setLineSpacing(ls.value)}
              className={`pill-btn ${lineSpacing === ls.value ? 'active' : ''}`}
            >
              {ls.label}
            </button>
          ))}
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
          Aplica-se à leitura da Bíblia Católica.
        </p>
      </div>

    </div>
  )}
</div>

        <div className="profile-section-card">
          <ProfileSectionHeader
            title="Tradução Bíblica Preferida"
            expanded={isExpandedTraduoBblica}
            onToggle={() => setIsExpandedTraduoBblica(!isExpandedTraduoBblica)}
          />
          {isExpandedTraduoBblica && (
            <div className="profile-section-body">
            <div style={{ marginBottom: '20px' }}>
              <label htmlFor="profile-translation" style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Tradução carregada no aplicativo
              </label>
              <select
                id="profile-translation"
                value={translation}
                onChange={(e) => changeTranslation(e.target.value)}
                style={{ width: '100%', boxSizing: 'border-box', padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)' }}
              >
                {TRANSLATIONS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px', marginBottom: 0 }}>
                Somente a tradução católica presente no projeto é exibida.
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                paddingTop: '16px',
                borderTop: '1px solid var(--border)',
              }}
            >
              <div>
                <span style={{ display: 'block', fontWeight: 700, color: 'var(--text)', fontSize: '0.95rem' }}>
                  Exibir números dos versículos
                </span>
                <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Mostra o número de cada versículo na tela da Bíblia.
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={showVerseNumbers}
                aria-label="Exibir números dos versículos"
                className={`toggle-switch ${showVerseNumbers ? 'on' : ''}`}
                onClick={() => changeVerseNumbers(!showVerseNumbers)}
              />
            </div>
          </div>
        )}
      </div>

        <div className="profile-section-card">
          <ProfileSectionHeader
            title="Lembrete Diário de Oração"
            expanded={isExpandedLembreteDiario}
            onToggle={() => setIsExpandedLembreteDiario(!isExpandedLembreteDiario)}
          />
          {isExpandedLembreteDiario && (
            <div className="profile-section-body">
      <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', minHeight: '40px', cursor: 'pointer', fontWeight: 600 }}>
        <input
          type="checkbox"
          checked={reminderEnabled}
          onChange={() => changeReminderEnabled(!reminderEnabled)}
          style={{ width: '24px', height: '24px', accentColor: 'var(--accent-start)' }}
        />
        <span>Ativar lembrete diário</span>
      </label>
      <div style={{ marginLeft: '42px' }}>
        <label htmlFor="reminder-time" style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Horário do lembrete
        </label>
        <input
          id="reminder-time"
          type="time"
          value={reminderTime}
          onChange={(e) => changeReminderTime(e.target.value)}
          disabled={!reminderEnabled}
          style={{ width: '100%', boxSizing: 'border-box', padding: '10px 14px', fontSize: '0.95rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)' }}
        />
      </div>
    </div>
  )}
</div>

      {/* Backup e Recuperação */}
        <div className="profile-section-card">
          <ProfileSectionHeader
            title="Backup e Recuperação"
            expanded={isExpandedBackup}
            onToggle={() => setIsExpandedBackup(!isExpandedBackup)}
          />
          {isExpandedBackup && (
            <div className="profile-section-body">
      {!user ? (
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0 }}>
          Entre na sua conta na página Perfil para acessar backups e recuperação de dados.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Criar backup local */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)' }}>Criar backup</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              O backup inclui todo o banco de dados local (leituras, orações, terço, confissão, perfil) e é criptografado com a sua senha. Só você poderá restaurar com esta senha.
            </p>
            <form onSubmit={handleCreateBackup} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label htmlFor="backup-password" style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Senha para criptografar o backup
                </label>
                <input
                  id="backup-password"
                  name="backupPassword"
                  type="password"
                  autoComplete="current-password"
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
                <label htmlFor="backup-label" style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Rótulo (opcional)
                </label>
                <input
                  id="backup-label"
                  name="backupLabel"
                  type="text"
                  autoComplete="off"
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

          {/* Backups salvos */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)' }}>Backups salvos</span>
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
                          style={{ padding: '10px 14px', minHeight: '40px', fontSize: '0.85rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer' }}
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
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)' }}>Restaurar backup</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Ao restaurar, o banco de dados atual será substituído pelo backup selecionado. A integridade é validada antes da restauração.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label htmlFor="restore-backup-id" style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  ID do backup
                </label>
                <select
                  id="restore-backup-id"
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
                <label htmlFor="restore-password" style={{ display: 'block', marginBottom: '8px', fontWeight: 700, color: 'var(--accent-start)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Senha de descriptografia
                </label>
                <input
                  id="restore-password"
                  name="restorePassword"
                  type="password"
                  autoComplete="current-password"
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
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)' }}>Chave de recuperação</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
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
        </div>
      )}
    </div>
  )}
</div>

        <div className="profile-section-card">
          <ProfileSectionHeader
            title="Frases dos Santos (Notificações)"
            expanded={isExpandedFrasesSantos}
            onToggle={() => setIsExpandedFrasesSantos(!isExpandedFrasesSantos)}
          />
          {isExpandedFrasesSantos && (
            <div className="profile-section-body">
      <label style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', minHeight: '40px', cursor: 'pointer', fontWeight: 600 }}>
          <input
            type="checkbox"
            checked={saintNotifications.settings.enabled}
            onChange={() => saintNotifications.toggleEnabled(!saintNotifications.settings.enabled)}
            style={{ width: '24px', height: '24px', accentColor: 'var(--accent-start)' }}
          />
          <span>Ativar frases dos santos</span>
        </label>

        <div style={{ marginBottom: '10px' }}>
          <span style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            Permissão do dispositivo
          </span>
          <span style={{ display: 'inline-block', marginLeft: '10px', fontSize: '0.85rem', fontWeight: 700, color: saintNotifications.permission === 'granted' ? 'var(--accent-start)' : 'var(--text-secondary)' }}>
            {saintNotifications.permission === 'granted' ? 'Ativada' : saintNotifications.permission === 'denied' ? 'Bloqueada' : 'Não definida'}
          </span>
          <button
            type="button"
            onClick={() => saintNotifications.requestPermission()}
            disabled={saintNotifications.permission === 'granted'}
            style={{ marginTop: '10px', padding: '10px 14px', minHeight: '40px', fontSize: '0.9rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)', cursor: 'pointer' }}
          >
            Ativar Notificações no Dispositivo
          </button>
        </div>

        <div style={{ marginBottom: '10px' }}>
          <span style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            Frequência
          </span>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {(['1x', '2x'] as const).map((f) => (
              <button
                key={f}
                onClick={() => saintNotifications.setFrequency(f)}
                className={`pill-btn ${saintNotifications.settings.frequency === f ? 'active' : ''}`}
              >
                {f === '1x' ? '1x ao dia' : '2x ao dia'}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
            <label htmlFor="morning-notification-time" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600, minWidth: 0 }}>1ª notificação (Manhã)</label>
            <input
              id="morning-notification-time"
              type="time"
              value={saintNotifications.settings.morningTime}
              onChange={(e) => saintNotifications.setMorningTime(e.target.value)}
              disabled={!saintNotifications.settings.enabled}
              style={{ padding: '10px 12px', minHeight: '40px', fontSize: '0.9rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)', flex: '1 1 140px', minWidth: '140px', boxSizing: 'border-box' }}
            />
          </div>
          {saintNotifications.settings.frequency === '2x' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <label htmlFor="evening-notification-time" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600, minWidth: 0 }}>2ª notificação (Noite)</label>
              <input
                id="evening-notification-time"
                type="time"
                value={saintNotifications.settings.eveningTime}
                onChange={(e) => saintNotifications.setEveningTime(e.target.value)}
                disabled={!saintNotifications.settings.enabled}
                style={{ padding: '10px 12px', minHeight: '40px', fontSize: '0.9rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)', flex: '1 1 140px', minWidth: '140px', boxSizing: 'border-box' }}
              />
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => saintNotifications.testNotification()}
          disabled={!saintNotifications.settings.enabled}
          style={{ marginTop: '8px', padding: '10px 16px', minHeight: '40px', fontSize: '0.9rem', fontWeight: 700, borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text)', cursor: 'pointer' }}
        >
          Testar Notificação Agora
        </button>
      </div>
        )}
      </div>

      </div>
    </section>
  );
}
