import { useMemo } from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabase.js'
import { SupabaseContext } from './supabase-context.js'

export function SupabaseProvider({ children }) {
  const value = useMemo(
    () => ({
      supabase,
      isConfigured: isSupabaseConfigured,
    }),
    []
  )

  return <SupabaseContext.Provider value={value}>{children}</SupabaseContext.Provider>
}
