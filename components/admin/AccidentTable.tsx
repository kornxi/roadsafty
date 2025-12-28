'use client'

import { useEffect, useState } from 'react'
import { supabase, Accident } from '@/lib/supabase'
import { formatThaiDate } from '@/lib/dateUtils'
import { Edit, Trash2, AlertCircle } from 'lucide-react'

export default function AccidentTable() {
  const [accidents, setAccidents] = useState<Accident[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<Partial<Accident>>({})

  useEffect(() => {
    fetchAccidents()

    const channel = supabase
      .channel('admin-accidents')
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

  async function fetchAccidents() {
    try {
      const { data, error } = await supabase
        .from('accidents')
        .select('*')
        .gte('date', '2025-12-30')
        .lte('date', '2026-01-05')
        .order('date', { ascending: false })
        .order('time', { ascending: false })

      if (error) throw error
      setAccidents(data || [])
    } catch (error) {
      console.error('Error fetching accidents:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('คุณต้องการลบข้อมูลนี้หรือไม่?')) return

    try {
      const { error } = await supabase.from('accidents').delete().eq('id', id)
      if (error) throw error
      fetchAccidents()
    } catch (error) {
      alert('เกิดข้อผิดพลาดในการลบข้อมูล')
    }
  }

  async function handleUpdate(id: string) {
    try {
      const { error } = await supabase.from('accidents').update(editForm).eq('id', id)
      if (error) throw error
      setEditingId(null)
      setEditForm({})
      fetchAccidents()
    } catch (error) {
      alert('เกิดข้อผิดพลาดในการอัพเดทข้อมูล')
    }
  }

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">กำลังโหลดข้อมูล...</p>
      </div>
    )
  }

  if (accidents.length === 0) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600">ยังไม่มีข้อมูลอุบัติเหตุ</p>
      </div>
    )
  }

  return (
    <div>
      <h3 className="text-xl font-bold text-gray-900 mb-6">รายการข้อมูลอุบัติเหตุทั้งหมด</h3>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">วันที่/เวลา</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">สถานที่</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">ประเภท</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">บาดเจ็บ</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">เสียชีวิต</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {accidents.map((accident) => (
              <tr key={accident.id} className="border-b border-gray-200 hover:bg-gray-50">
                {editingId === accident.id ? (
                  <>
                    <td className="px-4 py-3">
                      <input
                        type="date"
                        value={editForm.date || accident.date}
                        onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                      <input
                        type="time"
                        value={editForm.time || accident.time}
                        onChange={(e) => setEditForm({ ...editForm, time: e.target.value })}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm mt-1"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={editForm.location || accident.location}
                        onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={editForm.accident_type || accident.accident_type}
                        onChange={(e) =>
                          setEditForm({ ...editForm, accident_type: e.target.value })
                        }
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      >
                        <option value="ชน">ชน</option>
                        <option value="พลิกคว่ำ">พลิกคว่ำ</option>
                        <option value="ตกถนน">ตกถนน</option>
                        <option value="อื่นๆ">อื่นๆ</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        value={editForm.injured_count ?? accident.injured_count}
                        onChange={(e) =>
                          setEditForm({ ...editForm, injured_count: parseInt(e.target.value) || 0 })
                        }
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        value={editForm.death_count ?? accident.death_count}
                        onChange={(e) =>
                          setEditForm({ ...editForm, death_count: parseInt(e.target.value) || 0 })
                        }
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleUpdate(accident.id)}
                          className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                        >
                          บันทึก
                        </button>
                        <button
                          onClick={() => {
                            setEditingId(null)
                            setEditForm({})
                          }}
                          className="px-3 py-1 bg-gray-400 text-white rounded text-sm hover:bg-gray-500"
                        >
                          ยกเลิก
                        </button>
                      </div>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {formatThaiDate(accident.date, 'short')}
                      <br />
                      <span className="text-gray-500">{accident.time.substring(0, 5)} น.</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">{accident.location}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                        {accident.accident_type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">{accident.injured_count}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{accident.death_count}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingId(accident.id)
                            setEditForm({
                              date: accident.date,
                              time: accident.time,
                              location: accident.location,
                              accident_type: accident.accident_type,
                              injured_count: accident.injured_count,
                              death_count: accident.death_count,
                            })
                          }}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(accident.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

