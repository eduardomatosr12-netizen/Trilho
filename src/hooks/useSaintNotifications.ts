/* ============================================================================
   useSaintNotifications
   Agendamento de notificações de "Frase do Dia" dos santos.

   Persiste configurações em localStorage, checa os horários agendados a cada
   ~60s enquanto o app está aberto (e na inicialização) e dispara:
   • notificação nativa do navegador/SO (quando a permissão é concedida)
   • toast/banner in-app elegante (sempre, mesmo sem permissão de SO)
   ============================================================================ */

import { useEffect, useState, useCallback, useRef } from 'react'
import { SAINT_QUOTES, type SaintQuote } from '@/data/frases-santos'
import { updateCloudPreferences, PREFERENCES_EVENT, type CloudSettings } from '@/lib/cloudData'

export type Frequency = '1x' | '2x'

export interface SaintNotificationSettings {
  enabled: boolean
  frequency: Frequency
  morningTime: string // 'HH:MM'
  eveningTime: string // 'HH:MM'
  lastNotifiedSlots: Record<string, boolean> // 'YYYY-MM-DD:slot' => true
}

export interface SaintToast {
  visible: boolean
  quote: SaintQuote | null
}

const DEFAULT_SETTINGS: SaintNotificationSettings = {
  enabled: true,
  frequency: '1x',
  morningTime: '08:00',
  eveningTime: '20:00',
  lastNotifiedSlots: {},
}

const SETTINGS_KEY = 'trilho_saint_notifications'

/* Número de segundos entre checagens (60s). */
const TICK_MS = 60 * 1000

function slotKey(dateStr: string, slot: 'morning' | 'evening'): string {
  return `${dateStr}:${slot}`
}

/* Escolhe uma frase não repetitiva para um dado dia e slot.
   Determinístico: mesma data + mesmo slot = mesma frase; muda no dia seguinte. */
function pickQuoteForSlot(dateStr: string, slot: 'morning' | 'evening'): SaintQuote {
  const slotIndex = slot === 'morning' ? 0 : 1
  const dayIndex = new Date(dateStr + 'T00:00:00').getDay() // 0-6
  const idx = (dayIndex * 2 + slotIndex) % SAINT_QUOTES.length
  return SAINT_QUOTES[idx]
}

function parseTime(time: string): { hours: number; minutes: number } {
  const [h, m] = time.split(':').map(Number)
  return { hours: h || 0, minutes: m || 0 }
}

function isTimeDue(settingsTime: string | undefined): boolean {
  if (!settingsTime) return false
  const now = new Date()
  const { hours, minutes } = parseTime(settingsTime)
  return (
    now.getHours() === hours && now.getMinutes() === minutes
  )
}

export function useSaintNotifications() {
  const [settings, setSettings] = useState<SaintNotificationSettings>(DEFAULT_SETTINGS)
  const [toast, setToast] = useState<SaintToast>({ visible: false, quote: null })
  const [permission, setPermission] = useState<NotificationPermission>('default')
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const tickingRef = useRef(false)
  const skipCloudWriteRef = useRef(true)

  /* Carrega as configurações salvas no startup. */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        setSettings({ ...DEFAULT_SETTINGS, ...parsed })
      }
    } catch {
      // ignora erros de leitura
    }
    if (typeof Notification !== 'undefined') {
      setPermission(Notification.permission)
    }
  }, [])

  useEffect(() => {
    const handlePreferences = (event: Event) => {
      const settings = (event as CustomEvent<CloudSettings>).detail || {}
      const value = settings.saintNotifications
      if (!value || typeof value !== 'object' || Array.isArray(value)) return
      const data = value as Record<string, unknown>
      const next: SaintNotificationSettings = {
        enabled: typeof data.enabled === 'boolean' ? data.enabled : DEFAULT_SETTINGS.enabled,
        frequency: data.frequency === '2x' ? '2x' : '1x',
        morningTime: typeof data.morningTime === 'string' ? data.morningTime : DEFAULT_SETTINGS.morningTime,
        eveningTime: typeof data.eveningTime === 'string' ? data.eveningTime : DEFAULT_SETTINGS.eveningTime,
        lastNotifiedSlots:
          data.lastNotifiedSlots && typeof data.lastNotifiedSlots === 'object' && !Array.isArray(data.lastNotifiedSlots)
            ? (data.lastNotifiedSlots as Record<string, boolean>)
            : {},
      }
      setSettings((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next))
    }
    window.addEventListener(PREFERENCES_EVENT, handlePreferences)
    return () => window.removeEventListener(PREFERENCES_EVENT, handlePreferences)
  }, [])

  /* Salva sempre que as configurações mudam. */
  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    } catch {
      // ignora erros de gravação
    }
    if (skipCloudWriteRef.current) {
      skipCloudWriteRef.current = false
      return
    }
    void updateCloudPreferences({ saintNotifications: settings })
  }, [settings])

  /* Esconde o toast após alguns segundos. */
  const hideToast = useCallback(() => {
    setToast((t) => ({ ...t, visible: false }))
  }, [])

  /* Dispare a notificação para um slot. */
  const fireSlot = useCallback(
    (slot: 'morning' | 'evening') => {
      if (!settings.enabled) return
      const today = new Date().toISOString().split('T')[0]
      const key = slotKey(today, slot)
      if (settings.lastNotifiedSlots[key]) return // já enviou neste slot hoje

      const quote = pickQuoteForSlot(today, slot)

      /* Notificação nativa do SO/navegador. */
      if (permission === 'granted' && typeof Notification !== 'undefined') {
        try {
          new Notification(quote.saint, {
            body: quote.quote,
            icon: '/favicon.ico',
            tag: key,
          })
        } catch {
          // ignora se o navegador bloquear
        }
      }

      /* Toast in-app (sempre, mesmo sem permissão de SO). */
      setToast({ visible: true, quote })

      /* Marca o slot como notificado para evitar duplicatas hoje. */
      setSettings((prev) => ({
        ...prev,
        lastNotifiedSlots: { ...prev.lastNotifiedSlots, [key]: true },
      }))
    },
    [settings.enabled, settings.lastNotifiedSlots, permission]
  )

  /* Verifica se algum slot agendado está vencido agora. */
  const checkSlots = useCallback(() => {
    if (!settings.enabled) return
    const now = new Date()
    const today = now.toISOString().split('T')[0]

    if (
      isTimeDue(settings.morningTime) &&
      !settings.lastNotifiedSlots[slotKey(today, 'morning')]
    ) {
      fireSlot('morning')
    }

    if (
      settings.frequency === '2x' &&
      isTimeDue(settings.eveningTime) &&
      !settings.lastNotifiedSlots[slotKey(today, 'evening')]
    ) {
      fireSlot('evening')
    }
  }, [settings, fireSlot])

  /* Checagem imediata ao montar. */
  useEffect(() => {
    checkSlots()
  }, [checkSlots])

  /* Interval de checagem enquanto o app está aberto. */
  useEffect(() => {
    if (!settings.enabled) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      return
    }

    if (!tickingRef.current) {
      intervalRef.current = setInterval(() => {
        if (!tickingRef.current) {
          tickingRef.current = true
          try {
            checkSlots()
          } finally {
            tickingRef.current = false
          }
        }
      }, TICK_MS)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      tickingRef.current = false
    }
  }, [settings.enabled, checkSlots])

  /* Solicita permissão de notificação ao SO/navegador. */
  const requestPermission = useCallback(async () => {
    if (typeof Notification === 'undefined') return
    const perm = await Notification.requestPermission()
    setPermission(perm)
  }, [])

  const toggleEnabled = useCallback((value: boolean) => {
    setSettings((prev) => ({ ...prev, enabled: value }))
  }, [])

  const setFrequency = useCallback((value: Frequency) => {
    setSettings((prev) => ({ ...prev, frequency: value }))
  }, [])

  const setMorningTime = useCallback((value: string) => {
    setSettings((prev) => ({ ...prev, morningTime: value }))
  }, [])

  const setEveningTime = useCallback((value: string) => {
    setSettings((prev) => ({ ...prev, eveningTime: value }))
  }, [])

  /* Teste imediato: dispara uma notificação de preview agora. */
  const testNotification = useCallback(() => {
    const today = new Date().toISOString().split('T')[0]
    const quote = pickQuoteForSlot(today, 'morning')

    if (permission === 'granted' && typeof Notification !== 'undefined') {
      try {
        new Notification(`Preview — ${quote.saint}`, {
          body: quote.quote,
          icon: '/favicon.ico',
          tag: `preview-${today}`,
        })
      } catch {
        // ignora
      }
    }

    setToast({ visible: true, quote })
  }, [permission])

  return {
    settings,
    toast,
    permission,
    toggleEnabled,
    setFrequency,
    setMorningTime,
    setEveningTime,
    requestPermission,
    testNotification,
    hideToast,
  }
}

export { getSaintQuoteForToday } from '@/data/frases-santos'
