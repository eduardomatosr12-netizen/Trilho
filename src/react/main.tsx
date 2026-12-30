import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { ReadingSettingsProvider } from '@/context/ReadingSettingsContext'
import { SupabaseAuthProvider } from '@/context/SupabaseAuthContext'
import { registerSW } from 'virtual:pwa-register'

const STALE_RELOAD_KEY = 'trilho_stale_reload_at'

function recarregarPorCacheAntigo() {
  const agora = Date.now()
  const ultimo = Number(sessionStorage.getItem(STALE_RELOAD_KEY) ?? 0)
  if (agora - ultimo > 10000) {
    sessionStorage.setItem(STALE_RELOAD_KEY, String(agora))
    window.location.reload()
  }
}

window.addEventListener('vite:preloadError', (event: Event) => {
  event.preventDefault()
  recarregarPorCacheAntigo()
})

const tinhaController = Boolean(navigator.serviceWorker?.controller)
let recarregouPorAtualizacao = false

registerSW({
  onNeedRefresh() {
    /* Nova versão do SW disponível; com autoUpdate ela é aplicada automaticamente. */
  },
  onOfflineReady() {
    /* O app está pronto para funcionar off-line. */
  },
})

navigator.serviceWorker?.addEventListener('controllerchange', () => {
  if (!tinhaController || recarregouPorAtualizacao) return
  recarregouPorAtualizacao = true
  recarregarPorCacheAntigo()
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
