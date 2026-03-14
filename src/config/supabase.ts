import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const rawUrl = import.meta.env.VITE_SUPABASE_URL || ''
const rawKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

const isValidUrl = rawUrl.startsWith('http://') || rawUrl.startsWith('https://')
export const supabaseConfigured = isValidUrl && rawKey.length > 10

let _supabase: SupabaseClient

if (supabaseConfigured) {
  _supabase = createClient(rawUrl, rawKey)
} else {
  console.warn('Supabase not configured — running in dev mode.')
  // Dummy JWT-shaped key so createClient doesn't reject it
  _supabase = createClient(
    'http://localhost:54321',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBsYWNlaG9sZGVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE2MDAwMDAwMDAsImV4cCI6MTkwMDAwMDAwMH0.placeholder'
  )
}

export const supabase = _supabase
