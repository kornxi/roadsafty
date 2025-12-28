'use client'

import { Calendar, Clock } from 'lucide-react'

export default function Dashboard() {
  const startDate = '30 ธันวาคม 2568'
  const endDate = '5 มกราคม 2569'

  return (
    <div className="mb-8">
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl shadow-xl p-8 text-white">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              ระบบติดตามความปลอดภัยทางถนน
            </h2>
            <p className="text-primary-100 text-lg">
              ข้อมูลแบบ Real-time สำหรับช่วง 7 วันอันตรายปีใหม่
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-4 md:gap-6">
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3">
              <Calendar className="w-5 h-5" />
              <div>
                <p className="text-sm text-primary-200">เริ่มต้น</p>
                <p className="font-semibold">{startDate}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3">
              <Clock className="w-5 h-5" />
              <div>
                <p className="text-sm text-primary-200">สิ้นสุด</p>
                <p className="font-semibold">{endDate}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}





