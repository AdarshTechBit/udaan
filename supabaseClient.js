// supabaseClient.js
import { createClient } from '@supabase/supabase-js'

// Paste your Project URL and Anon Key here
const supabaseUrl = 'https://gxuxccikauuatzspxkxe.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd4dXhjY2lrYXV1YXR6c3B4a3hlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY3NjU4MjgsImV4cCI6MjA4MjM0MTgyOH0.w1e1dY-TJ3LDEVZ4fjIuV4vhiDLCC1QYCi-AgsGyc9o'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)