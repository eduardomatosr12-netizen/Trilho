import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { ReadingSettingsProvider } from '@/context/ReadingSettingsContext'
import { SupabaseAuthProvider } from '@/context/SupabaseAuthContext'
import { registerSW } from 'virtual:pwa-register'

const updateServiceWorker = registerSW({
  onNeedRefresh() {
    /* Nova versão do SW disponível; com autoUpdate ela é aplicada automaticamente. */
  },
  onOfflineReady() {
    /* O app está pronto para funcionar off-line. */
  },
})

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <SupabaseAuthProvider>
      <ReadingSettingsProvider>
        <App />
      </ReadingSettingsProvider>
    </SupabaseAuthProvider>
  </React.StrictMode>
)
