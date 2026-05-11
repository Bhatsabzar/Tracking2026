import { useContext } from 'react'
import { SupabaseContext } from '../context/supabase-context.js'

export function useSupabase() {
  const ctx = useContext(SupabaseContext)
  if (ctx === undefined) {
    throw new Error('useSupabase must be used within a SupabaseProvider')
  }
  return ctx
}
