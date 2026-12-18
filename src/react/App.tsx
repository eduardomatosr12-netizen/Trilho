import React, { useState, useEffect } from 'react'
import Sidebar from '@/components/Sidebar'
import DailyLiturgy from '@/react/pages/DailyLiturgy'
import Bible from '@/react/pages/Bible'
import Prayers from '@/react/pages/Prayers'
import Rosary from '@/react/pages/Rosary'
import Confession from '@/react/pages/Confession'
import Profile from '@/react/pages/Profile'

type Page = 'liturgy' | 'bible' | 'prayers' | 'rosary' | 'confession' | 'profile'

const pages: Record<string, React.ComponentType> = {
  liturgy: DailyLiturgy,
  bible: Bible,
  prayers: Prayers,
  rosary: Rosary,
  confession: Confession,
  profile: Profile,
}

export default function App() {
  const [activePage, setActivePage] = useState<Page>('liturgy')
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('trilho_theme')
    return saved === 'dark' ? 'dark' : 'light'
  })
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isOnline, setIsOnline] = useState(navigator.onLine)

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
      />
      <main className="main-content">
        <Page />
      </main>
    </div>
  )
}
