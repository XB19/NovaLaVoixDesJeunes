import { createClient } from '@supabase/supabase-js'

// Clés publiques du projet Supabase NOVA.
// La clé "anon" est publique par conception (protégée par les règles RLS) —
// la clé secrète "service_role" ne doit JAMAIS apparaître ici.
const DEFAULT_URL = 'https://tlszagrcrgsgslouqynl.supabase.co'
const DEFAULT_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRsc3phZ3JjcmdzZ3Nsb3VxeW5sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ1NTk1MjcsImV4cCI6MjEwMDEzNTUyN30.XDf9qfsEo-y1UitUhE0wYJaOWe0hKgdKnlDfyYG4-2w'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || DEFAULT_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || DEFAULT_ANON_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null
