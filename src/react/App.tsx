import React, { useState, useEffect, useRef, useCallback } from 'react'
import Sidebar from '@/components/Sidebar'
import LockScreen from '@/react/components/LockScreen'
import DailyLiturgy from '@/react/pages/DailyLiturgy'
import Bible from '@/react/pages/Bible'
import Prayers from '@/react/pages/Prayers'
import Rosary from '@/react/pages/Rosary'
import Confession from '@/react/pages/Confession'
import Profile from '@/react/pages/Profile'
import BackupRecovery from '@/react/pages/BackupRecovery'
import Highlights from '@/react/pages/Highlights'
import InitialRegistration from '@/react/pages/InitialRegistration'

type Page =
  | 'liturgy'
  | 'bible'
  | 'prayers'
  | 'rosary'
  | 'confession'
  | 'profile'
  | 'backup'
  | 'highlights'

const pages: Record<string, React.ComponentType> = {
  liturgy: DailyLiturgy,
  bible: Bible,
  prayers: Prayers,
  rosary: Rosary,
  confession: Confession,
  profile: Profile,
  backup: BackupRecovery,
  highlights: Highlights,
}

export default function App() {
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
    try {
      localStorage.setItem('trilho_theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    const onOnline = () => setIsOnline(true)
    const onOffline = () => setIsOnline(false)
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)
    return () => {
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [])

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        // @ts-ignore - catolicoAPI injetado pelo preload do Electron
        const initialized = await window.catolicoAPI.checkProfile()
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

  /* Registro de atividade do usuário para auto-bloqueio por inatividade */
  const recordActivity = useCallback(async () => {
    try {
      // @ts-ignore - catolicoAPI injetado pelo preload do Electron
      await window.catolicoAPI.recordActivity()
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
      try {
        // @ts-ignore - catolicoAPI injetado pelo preload do Electron
        const status = await window.catolicoAPI.getSessionStatus()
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
        setTheme={setTheme}
        mobileOpen={mobileOpen}
        onToggleMobile={() => setMobileOpen((p) => !p)}
      />
      <main className="main-content">
        <Page />
      </main>
    </div>
  )
}
