import { createClient } from '@supabase/supabase-js'

// Use your actual Supabase project credentials
const supabaseUrl = 'https://lgjtwgatqoefcrlvcbwu.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxnanR3Z2F0cW9lZmNybHZjYnd1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MTY5MzIsImV4cCI6MjA3NjM5MjkzMn0.FlX9-Npd2IigXV5Knvuc-6njnuJx3iY-p7hs6wf0oXQ'

// Create the Supabase client
const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Optionally export a Vue plugin wrapper (for $supabase global access)
export default {
    install(Vue) {
        Vue.prototype.$supabase = supabase
    }
}

// Also export the client directly (for imports in non-Vue files)
export { supabase }