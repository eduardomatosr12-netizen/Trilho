import React, { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import DailyLiturgy from '@/pages/DailyLiturgy'
import Bible from '@/pages/Bible'
import Prayers from '@/pages/Prayers'
import Rosary from '@/pages/Rosary'
import Confession from '@/pages/Confession'
import Profile from '@/pages/Profile'

const pages: Record<string, React.ComponentType> = {
  liturgy: DailyLiturgy,
  bible: Bible,
  prayers: Prayers,
  rosary: Rosary,
  confession: Confession,
  profile: Profile,
}

export default function App() {
  const [activePage, setActivePage] = useState<'liturgy' | 'bible' | 'prayers' | 'rosary' | 'confession' | 'profile'>('liturgy')

  const handlePageClick = (page: string) => {
    setActivePage(page)
  }

  return (
    <div className="app">
      <Sidebar activePage={activePage} onPageClick={handlePageClick} />
      <main className="main-content">
        <pages[activePage] />
      </main>
    </div>
  )
}