import { useEffect, useState } from 'react'
import { useSupabase } from '../hooks/useSupabase.js'

/**
 * Dev-only hint that env vars are loaded and the client initializes.
 * Hidden in production builds.
 */
export function SupabaseDevStatus() {
  const { supabase: client, isConfigured } = useSupabase()
  const [authReady, setAuthReady] = useState(false)

  useEffect(() => {
    if (!import.meta.env.DEV || !client) return

    let cancelled = false
    client.auth.getSession().then(({ error }) => {
      if (!cancelled && !error) setAuthReady(true)
    })

    return () => {
      cancelled = true
    }
  }, [client])

  if (!import.meta.env.DEV) return null

  if (!isConfigured) {
    return (
      <span className="footer-supabase-hint" title="Copy .env.example to .env">
        Supabase: add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
      </span>
    )
  }

  return (
    <span className="footer-supabase-ok" title="Supabase JS client loaded">
      Supabase {authReady ? 'ready' : '…'}
    </span>
  )
}
