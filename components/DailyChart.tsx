'use client'

import { useEffect, useState } from 'react'
import { supabase, Accident } from '@/lib/supabase'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { format, parseISO } from 'date-fns'
import { formatThaiDateShort } from '@/lib/dateUtils'

interface DailyData {
  date: string
  accidents: number
  injured: number
  deaths: number
}

export default function DailyChart() {
  const [dailyData, setDailyData] = useState<DailyData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchDailyData() {
      try {
        const { data: accidents, error } = await supabase
          .from('accidents')
          .select('date, injured_count, death_count')
          .gte('date', '2025-12-30')
          .lte('date', '2026-01-05')
          .order('date', { ascending: true })

        if (error) throw error

        // จัดกลุ่มข้อมูลตามวัน
        const grouped: { [key: string]: DailyData } = {}

        // สร้างข้อมูลสำหรับทุกวันในช่วงเวลา
        const startDate = new Date('2025-12-30')
        const endDate = new Date('2026-01-05')
        for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
          const dateStr = format(d, 'yyyy-MM-dd')
          grouped[dateStr] = {
            date: dateStr,
            accidents: 0,
            injured: 0,
            deaths: 0,
          }
        }

        // นับข้อมูลจากฐานข้อมูล
        accidents?.forEach((accident) => {
          const dateStr = accident.date
          if (grouped[dateStr]) {
            grouped[dateStr].accidents += 1
            grouped[dateStr].injured += accident.injured_count || 0
            grouped[dateStr].deaths += accident.death_count || 0
          }
        })

        const result = Object.values(grouped).map((item) => ({
          ...item,
          date: formatThaiDateShort(item.date),
        }))

        setDailyData(result)
      } catch (error) {
        console.error('Error fetching daily data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDailyData()

    // Real-time subscription
    const channel = supabase
      .channel('daily-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'accidents',
        },
        () => {
          fetchDailyData()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="h-64 bg-gray-200 rounded animate-pulse"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6 mb-8">
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">สถิติรายวัน - จำนวนอุบัติเหตุ</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={dailyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Bar dataKey="accidents" fill="#3b82f6" name="จำนวนอุบัติเหตุ" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">สถิติรายวัน - ผู้บาดเจ็บและเสียชีวิต</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={dailyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="injured"
              stroke="#f97316"
              strokeWidth={3}
              name="ผู้บาดเจ็บ"
              dot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="deaths"
              stroke="#ef4444"
              strokeWidth={3}
              name="ผู้เสียชีวิต"
              dot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

