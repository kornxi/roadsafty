'use client'

import { useEffect, useState } from 'react'
import { supabase, StatisticsSummary } from '@/lib/supabase'
import { AlertTriangle, Users, Skull, Calendar } from 'lucide-react'

export default function StatsCards() {
  const [stats, setStats] = useState<StatisticsSummary | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      try {
        // ดึงข้อมูลจาก view statistics_summary
        const { data: accidents, error } = await supabase
          .from('accidents')
          .select('injured_count, death_count')
          .gte('date', '2025-12-30')
          .lte('date', '2026-01-05')

        if (error) throw error

        const totalAccidents = accidents?.length || 0
        const totalInjured = accidents?.reduce((sum, acc) => sum + (acc.injured_count || 0), 0) || 0
        const totalDeaths = accidents?.reduce((sum, acc) => sum + (acc.death_count || 0), 0) || 0

        setStats({
          total_accidents: totalAccidents,
          total_injured: totalInjured,
          total_deaths: totalDeaths,
          days_with_accidents: 0,
        })
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()

    // Real-time subscription
    const channel = supabase
      .channel('accidents-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'accidents',
        },
        () => {
          fetchStats()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white rounded-xl shadow-md p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-8 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    )
  }

  const cards = [
    {
      title: 'จำนวนอุบัติเหตุทั้งหมด',
      value: stats?.total_accidents || 0,
      icon: AlertTriangle,
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'จำนวนผู้บาดเจ็บ',
      value: stats?.total_injured || 0,
      icon: Users,
      color: 'bg-orange-500',
      textColor: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      title: 'จำนวนผู้เสียชีวิต',
      value: stats?.total_deaths || 0,
      icon: Skull,
      color: 'bg-red-500',
      textColor: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      title: 'วันที่มีอุบัติเหตุ',
      value: stats?.days_with_accidents || 0,
      icon: Calendar,
      color: 'bg-gray-500',
      textColor: 'text-gray-600',
      bgColor: 'bg-gray-50',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <div
            key={index}
            className={`${card.bgColor} rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600 text-sm font-medium">{card.title}</h3>
              <div className={`${card.color} p-2 rounded-lg`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className={`text-3xl font-bold ${card.textColor}`}>
              {card.value.toLocaleString('th-TH')}
            </p>
          </div>
        )
      })}
    </div>
  )
}





