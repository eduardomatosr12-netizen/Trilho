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
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    const saved = localStorage.getItem('trilho_theme') as 'light' | 'dark' | null
    if (saved) {
      setTheme(saved)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.classList.add(theme)
    localStorage.setItem('trilho_theme', theme)
  }, [theme])

  const handlePageClick = (page: string) => {
    setActivePage(page as Page)
  }

  const Page = pages[activePage]

  return (
    <div className="app">
      <Sidebar activePage={activePage} onPageClick={handlePageClick} theme={theme} setTheme={setTheme} />
      <main className="main-content">
        <Page />
      </main>
    </div>
  )
}
