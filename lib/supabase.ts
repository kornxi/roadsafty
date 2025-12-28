import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types
export interface Accident {
  id: string
  date: string
  time: string
  location: string
  latitude?: number
  longitude?: number
  accident_type: string
  injured_count: number
  death_count: number
  description?: string
  created_by?: string
  created_at: string
  updated_at: string
}

export interface DailyStatistics {
  id: string
  date: string
  total_accidents: number
  total_injured: number
  total_deaths: number
  created_at: string
  updated_at: string
}

export interface StatisticsSummary {
  total_accidents: number
  total_injured: number
  total_deaths: number
  days_with_accidents: number
}





