'use client'

import { useState } from 'react'
import { supabase, Accident } from '@/lib/supabase'
import { Save, AlertCircle, CheckCircle } from 'lucide-react'

interface AccidentFormProps {
  user: any
}

export default function AccidentForm({ user }: AccidentFormProps) {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    location: '',
    latitude: '',
    longitude: '',
    accident_type: 'ชน',
    injured_count: 0,
    death_count: 0,
    description: '',
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  )

  const accidentTypes = ['ชน', 'พลิกคว่ำ', 'ตกถนน', 'อื่นๆ']

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      const { error } = await supabase.from('accidents').insert({
        date: formData.date,
        time: formData.time,
        location: formData.location,
        latitude: formData.latitude ? parseFloat(formData.latitude) : null,
        longitude: formData.longitude ? parseFloat(formData.longitude) : null,
        accident_type: formData.accident_type,
        injured_count: formData.injured_count,
        death_count: formData.death_count,
        description: formData.description || null,
        created_by: user.id,
      })

      if (error) throw error

      setMessage({ type: 'success', text: 'บันทึกข้อมูลสำเร็จ' })
      setFormData({
        date: '',
        time: '',
        location: '',
        latitude: '',
        longitude: '',
        accident_type: 'ชน',
        injured_count: 0,
        death_count: 0,
        description: '',
      })
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h3 className="text-xl font-bold text-gray-900 mb-6">เพิ่มข้อมูลอุบัติเหตุ</h3>

      {message && (
        <div
          className={`mb-6 p-4 rounded-lg flex items-start gap-3 ${
            message.type === 'success'
              ? 'bg-green-50 border border-green-200'
              : 'bg-red-50 border border-red-200'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          )}
          <p
            className={
              message.type === 'success' ? 'text-green-800 text-sm' : 'text-red-800 text-sm'
            }
          >
            {message.text}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
              วันที่เกิดเหตุ <span className="text-red-500">*</span>
            </label>
            <input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
              min="2025-12-30"
              max="2026-01-05"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">
              เวลาเกิดเหตุ <span className="text-red-500">*</span>
            </label>
            <input
              id="time"
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
            สถานที่เกิดเหตุ <span className="text-red-500">*</span>
          </label>
          <input
            id="location"
            type="text"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="เช่น ถนนมิตรภาพ ตำบลพนา อำเภอพนา"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="latitude" className="block text-sm font-medium text-gray-700 mb-2">
              ละติจูด (ไม่บังคับ)
            </label>
            <input
              id="latitude"
              type="number"
              step="any"
              value={formData.latitude}
              onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="15.123456"
            />
          </div>

          <div>
            <label htmlFor="longitude" className="block text-sm font-medium text-gray-700 mb-2">
              ลองจิจูด (ไม่บังคับ)
            </label>
            <input
              id="longitude"
              type="number"
              step="any"
              value={formData.longitude}
              onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="104.123456"
            />
          </div>
        </div>

        <div>
          <label htmlFor="accident_type" className="block text-sm font-medium text-gray-700 mb-2">
            ประเภทอุบัติเหตุ <span className="text-red-500">*</span>
          </label>
          <select
            id="accident_type"
            value={formData.accident_type}
            onChange={(e) => setFormData({ ...formData, accident_type: e.target.value })}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {accidentTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="injured_count" className="block text-sm font-medium text-gray-700 mb-2">
              จำนวนผู้บาดเจ็บ
            </label>
            <input
              id="injured_count"
              type="number"
              min="0"
              value={formData.injured_count}
              onChange={(e) =>
                setFormData({ ...formData, injured_count: parseInt(e.target.value) || 0 })
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="death_count" className="block text-sm font-medium text-gray-700 mb-2">
              จำนวนผู้เสียชีวิต
            </label>
            <input
              id="death_count"
              type="number"
              min="0"
              value={formData.death_count}
              onChange={(e) =>
                setFormData({ ...formData, death_count: parseInt(e.target.value) || 0 })
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            รายละเอียดเพิ่มเติม
          </label>
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="รายละเอียดเพิ่มเติมเกี่ยวกับอุบัติเหตุ..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full md:w-auto px-8 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Save className="w-5 h-5" />
          {loading ? 'กำลังบันทึก...' : 'บันทึกข้อมูล'}
        </button>
      </form>
    </div>
  )
}





