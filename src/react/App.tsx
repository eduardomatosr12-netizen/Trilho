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

  const handlePageClick = (page: string) => {
    setActivePage(page as Page)
    if (mobileOpen) {
      setMobileOpen(false)
    }
  }

  const Page = pages[activePage]

  return (
    <div className="app">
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
