import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
    // Warn only, don't crash dev if envs are missing yet (workshop mode)
    console.warn('Missing Supabase Environment Variables')
}

export const supabase = createClient(
    supabaseUrl || '',
    supabaseAnonKey || ''
)
