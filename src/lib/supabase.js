import { createClient } from '@supabase/supabase-js'

// Clés publiques du projet Supabase NOVA.
// La clé "anon" est publique par conception (protégée par les règles RLS) —
// la clé secrète "service_role" ne doit JAMAIS apparaître ici.
const DEFAULT_URL = 'https://hnqmwohpbgftxavpspxl.supabase.co'
const DEFAULT_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhucW13b2hwYmdmdHhhdnBzcHhsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQyOTk1MzksImV4cCI6MjA5OTg3NTUzOX0.b8ioDwpkUMebFbq5sdyAQRmC-pb4XSOBrZCP7oS7cBM'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || DEFAULT_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || DEFAULT_ANON_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null
