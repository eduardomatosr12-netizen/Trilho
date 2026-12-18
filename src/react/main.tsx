import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { ReadingSettingsProvider } from '@/context/ReadingSettingsContext'

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ReadingSettingsProvider>
      <App />
    </ReadingSettingsProvider>
  </React.StrictMode>
)