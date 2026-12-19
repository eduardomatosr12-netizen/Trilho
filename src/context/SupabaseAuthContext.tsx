import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { isSupabaseConfigured, supabase } from '@/lib/supabase'

type AuthResult = { success: boolean; message?: string }

type SupabaseAuthContextValue = {
  configured: boolean
  loading: boolean
  user: User | null
  session: Session | null
  signIn: (email: string, password: string) => Promise<AuthResult>
  signUp: (email: string, password: string, name: string) => Promise<AuthResult>
  signOut: () => Promise<void>
  sendPasswordReset: (email: string) => Promise<AuthResult>
}

const SupabaseAuthContext = createContext<SupabaseAuthContextValue | null>(null)

export function SupabaseAuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)

  useEffect(() => {
    if (!supabase) return
    let active = true
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (active) {
          setSession(data.session)
          setLoading(false)
        }
      })
      .catch(() => {
        if (active) setLoading(false)
      })
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      setLoading(false)
    })
    return () => {
      active = false
      data.subscription.unsubscribe()
    }
  }, [])

  const value = useMemo<SupabaseAuthContextValue>(
    () => ({
      configured: isSupabaseConfigured,
      loading,
      user: session?.user ?? null,
      session,
      signIn: async (email, password) => {
        if (!supabase) return { success: false, message: 'Supabase não configurado.' }
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        return error ? { success: false, message: error.message } : { success: true }
      },
      signUp: async (email, password, name) => {
        if (!supabase) return { success: false, message: 'Supabase não configurado.' }
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { display_name: name, full_name: name } },
        })
        return error ? { success: false, message: error.message } : { success: true }
      },
      signOut: async () => {
        if (supabase) await supabase.auth.signOut()
      },
      sendPasswordReset: async (email) => {
        if (!supabase) return { success: false, message: 'Supabase não configurado.' }
        const { error } = await supabase.auth.resetPasswordForEmail(email)
        return error ? { success: false, message: error.message } : { success: true }
      },
    }),
    [loading, session]
  )

  return <SupabaseAuthContext.Provider value={value}>{children}</SupabaseAuthContext.Provider>
}

export function useSupabaseAuth() {
  const context = useContext(SupabaseAuthContext)
  if (!context) throw new Error('useSupabaseAuth deve ser usado dentro de SupabaseAuthProvider')
  return context
}
