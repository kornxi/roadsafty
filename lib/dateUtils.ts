// Utility functions for Thai date formatting

const thaiMonths = [
  'มกราคม',
  'กุมภาพันธ์',
  'มีนาคม',
  'เมษายน',
  'พฤษภาคม',
  'มิถุนายน',
  'กรกฎาคม',
  'สิงหาคม',
  'กันยายน',
  'ตุลาคม',
  'พฤศจิกายน',
  'ธันวาคม',
]

const thaiMonthsShort = [
  'ม.ค.',
  'ก.พ.',
  'มี.ค.',
  'เม.ย.',
  'พ.ค.',
  'มิ.ย.',
  'ก.ค.',
  'ส.ค.',
  'ก.ย.',
  'ต.ค.',
  'พ.ย.',
  'ธ.ค.',
]

export function formatThaiDate(date: string | Date, format: 'full' | 'short' = 'full'): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const day = d.getDate()
  const month = d.getMonth()
  const year = d.getFullYear() + 543 // Convert to Buddhist Era

  if (format === 'short') {
    return `${day} ${thaiMonthsShort[month]} ${year}`
  }
  return `${day} ${thaiMonths[month]} ${year}`
}

export function formatThaiDateShort(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const day = d.getDate()
  const month = d.getMonth()
  return `${day} ${thaiMonthsShort[month]}`
}





