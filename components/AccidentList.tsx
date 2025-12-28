'use client'

import { useEffect, useState } from 'react'
import { supabase, Accident } from '@/lib/supabase'
import { MapPin, Clock, AlertCircle, Users, Skull } from 'lucide-react'
import { formatThaiDate } from '@/lib/dateUtils'

export default function AccidentList() {
  const [accidents, setAccidents] = useState<Accident[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchAccidents() {
      try {
        const { data, error } = await supabase
          .from('accidents')
          .select('*')
          .gte('date', '2025-12-30')
          .lte('date', '2026-01-05')
          .order('date', { ascending: false })
          .order('time', { ascending: false })
          .limit(50)

        if (error) throw error
        setAccidents(data || [])
      } catch (error) {
        console.error('Error fetching accidents:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAccidents()

    // Real-time subscription
    const channel = supabase
      .channel('accidents-list')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'accidents',
        },
        () => {
          fetchAccidents()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-4 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (accidents.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-8 text-center">
        <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600 text-lg">ยังไม่มีข้อมูลอุบัติเหตุ</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-6">รายการอุบัติเหตุล่าสุด</h3>
      <div className="space-y-4">
        {accidents.map((accident) => (
          <div
            key={accident.id}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">
                    {formatThaiDate(accident.date)} เวลา {accident.time.substring(0, 5)} น.
                  </span>
                </div>
                <div className="flex items-start gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-gray-500 mt-1" />
                  <span className="text-gray-900 font-medium">{accident.location}</span>
                </div>
                <div className="flex items-center gap-4 mt-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {accident.accident_type}
                  </span>
                  {accident.injured_count > 0 && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-orange-100 text-orange-800">
                      <Users className="w-4 h-4 mr-1" />
                      บาดเจ็บ {accident.injured_count} คน
                    </span>
                  )}
                  {accident.death_count > 0 && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-red-100 text-red-800">
                      <Skull className="w-4 h-4 mr-1" />
                      เสียชีวิต {accident.death_count} คน
                    </span>
                  )}
                </div>
                {accident.description && (
                  <p className="text-gray-600 text-sm mt-2">{accident.description}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

