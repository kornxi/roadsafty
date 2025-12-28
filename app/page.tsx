import { Suspense } from 'react'
import Dashboard from '@/components/Dashboard'
import Header from '@/components/Header'
import StatsCards from '@/components/StatsCards'
import DailyChart from '@/components/DailyChart'
import AccidentList from '@/components/AccidentList'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Dashboard />
        <Suspense fallback={<div className="text-center py-8">กำลังโหลด...</div>}>
          <StatsCards />
        </Suspense>
        <Suspense fallback={<div className="text-center py-8">กำลังโหลดกราฟ...</div>}>
          <DailyChart />
        </Suspense>
        <Suspense fallback={<div className="text-center py-8">กำลังโหลดข้อมูล...</div>}>
          <AccidentList />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}





