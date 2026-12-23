import React, { useState, useEffect, useRef, useCallback } from 'react'
import Sidebar from '@/components/Sidebar'
import Estudo from '@/components/Estudo'
import LockScreen from '@/react/components/LockScreen'
import DailyLiturgy from '@/react/pages/DailyLiturgy'
import Bible from '@/react/pages/Bible'
import Prayers from '@/react/pages/Prayers'
import Rosary from '@/components/Terco'
import Confession from '@/react/pages/Confession'
import Profile from '@/react/pages/Profile'
import Highlights from '@/react/pages/Highlights'
import InitialRegistration from '@/react/pages/InitialRegistration'
import Notes from '@/react/pages/Notes'
import { useSupabaseAuth } from '@/context/SupabaseAuthContext'
import {
  flushQueue,
  syncUserData,
  updateCloudPreferences,
  PREFERENCES_EVENT,
  type CloudSettings,
} from '@/lib/cloudData'

type Page =
  | 'liturgy'
  | 'bible'
  | 'estudo'
  | 'prayers'
  | 'rosary'
  | 'confession'
  | 'profile'
  | 'highlights'
  | 'notes'

const pages: Record<string, React.ComponentType> = {
  liturgy: DailyLiturgy,
  bible: Bible,
  estudo: Estudo,
  prayers: Prayers,
  rosary: Rosary,
  confession: Confession,
  profile: Profile,
  highlights: Highlights,
  notes: Notes,
}

export default function App() {
  const { user } = useSupabaseAuth()
  const [activePage, setActivePage] = useState<Page>('liturgy')
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('trilho_theme')
    return saved === 'dark' ? 'dark' : 'light'
  })
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [profileInitialized, setProfileInitialized] = useState<boolean | null>(null)
  const [sessionLocked, setSessionLocked] = useState(false)
  const [sessionStatus, setSessionStatus] = useState<any>(null)
  const activityTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pollIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  /* O tema já foi aplicado no <head> antes do React montar (index.html).
     Aqui apenas mantém a classe 'dark' no <html> sincronizada com o estado. */

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#121110' : '#FAF8F5')
    try {
      localStorage.setItem('trilho_theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    const onPreferences = (event: Event) => {
      const settings = (event as CustomEvent<CloudSettings>).detail || {}
      if (settings.theme === 'light' || settings.theme === 'dark') {
        setTheme(settings.theme)
      }
    }
    window.addEventListener(PREFERENCES_EVENT, onPreferences)
    return () => window.removeEventListener(PREFERENCES_EVENT, onPreferences)
  }, [])

  const changeTheme = (next: 'light' | 'dark') => {
    setTheme(next)
    void updateCloudPreferences({ theme: next }, user?.id ?? null)
  }

  useEffect(() => {
    const onOnline = () => {
      setIsOnline(true)
      if (user?.id) void syncUserData(user.id)
    }
    const onOffline = () => setIsOnline(false)
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)
    return () => {
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [user?.id])

  useEffect(() => {
    let mounted = true
    const api = (window as any).catolicoAPI
    if (!api || typeof api.checkProfile !== 'function') {
      setProfileInitialized(true)
      return
    }
    ;(async () => {
      try {
        const initialized = await api.checkProfile()
        if (mounted) {
          setProfileInitialized(!!initialized)
        }
      } catch {
        if (mounted) {
          setProfileInitialized(false)
        }
      }
    })()
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    if (!user?.id) return
    void flushQueue(user.id)
    void syncUserData(user.id)
  }, [user?.id])

  /* Registro de atividade do usuário para auto-bloqueio por inatividade */
  const recordActivity = useCallback(async () => {
    const api = (window as any).catolicoAPI
    if (!api || typeof api.recordActivity !== 'function') return
    try {
      await api.recordActivity()
    } catch {
      // falha silenciosa ao registrar atividade
    }
  }, [])

  useEffect(() => {
    const events = ['mousemove', 'keydown', 'click', 'scroll']
    const handler = () => {
      if (activityTimerRef.current) clearTimeout(activityTimerRef.current)
      activityTimerRef.current = setTimeout(recordActivity, 1000)
    }
    events.forEach((evt) => window.addEventListener(evt, handler, { passive: true }))
    return () => {
      events.forEach((evt) => window.removeEventListener(evt, handler))
      if (activityTimerRef.current) clearTimeout(activityTimerRef.current)
    }
  }, [recordActivity])

  /* Polling de status de sessão (a cada 30 segundos) */
  useEffect(() => {
    const checkSession = async () => {
      const api = (window as any).catolicoAPI
      if (!api || typeof api.getSessionStatus !== 'function') return
      try {
        const status = await api.getSessionStatus()
        const wasLocked = sessionLocked
        setSessionStatus(status)
        const nowLocked = status.isLocked || status.isAppLocked
        if (nowLocked !== wasLocked) {
          setSessionLocked(nowLocked)
        }
      } catch {
        // falha silenciosa ao checar sessão
      }
    }
    checkSession()
    pollIntervalRef.current = setInterval(checkSession, 30000)
    return () => {
      if (pollIntervalRef.current) clearInterval(pollIntervalRef.current)
    }
  }, [sessionLocked])

  const handleUnlock = () => {
    setSessionLocked(false)
    setSessionStatus(null)
  }

  const handleSecureLogout = () => {
    setSessionLocked(true)
    setSessionStatus(null)
  }

  const handleShowRecovery = () => {
    // LockScreen muda para modo recuperação internamente
  }

  // Primeira utilização: exibe a tela de cadastro antes de liberar o app
  if (profileInitialized === false) {
    return <InitialRegistration />
  }
  // Enquanto não sabemos se há perfil, não renderiza nada (evita flash)
  if (profileInitialized === null) {
    return null
  }

  // Sessão bloqueada: mostra tela de bloqueio em vez do app
  if (sessionLocked) {
    return (
      <LockScreen
        isAppLocked={sessionStatus?.isAppLocked || false}
        remainingMinutes={sessionStatus?.remainingMinutes || 0}
        onUnlock={handleUnlock}
        onSecureLogout={handleSecureLogout}
        onShowRecovery={handleShowRecovery}
      />
    )
  }

  const handlePageClick = (page: string) => {
    setActivePage(page as Page)
    if (mobileOpen) {
      setMobileOpen(false)
    }
  }

  const Page = pages[activePage]

  return (
    <div className="app">
      {!isOnline && (
        <div className="offline-banner" role="status" aria-label="Modo off-line">
          <span>📱</span>
          <span>Você está off-line — o app funciona com os dados em cache.</span>
        </div>
      )}
      <Sidebar
        activePage={activePage}
        onPageClick={handlePageClick}
        theme={theme}
        setTheme={changeTheme}
        mobileOpen={mobileOpen}
        onToggleMobile={() => setMobileOpen((p) => !p)}
      />
      <main className="main-content">
        <Page
          onVoltar={
            activePage === 'rosary' ? () => setActivePage('prayers') : undefined
          }
        />
      </main>
    </div>
  )
}
