import { createClient } from '@supabase/supabase-js'
const SUPABASE_URL = 'https://zqlvrqtsugscaiczorry.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_QxPXGj8dsZu0FN4pDfTLAQ_FFt8sDX0' 
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
})
