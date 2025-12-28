# สถาปัตยกรรมระบบ

## ภาพรวม

Dashboard ความปลอดภัยทางถนน 7 วันอันตรายปีใหม่ 2569 สำหรับอำเภอพนา จังหวัดอำนาจเจริญ

## เทคโนโลยีที่ใช้

### Frontend
- **Next.js 14** - React Framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Chart library
- **Lucide React** - Icon library

### Backend
- **Next.js API Routes** - Serverless API
- **Supabase** - Backend as a Service
  - PostgreSQL Database
  - Authentication
  - Real-time subscriptions
  - Row Level Security (RLS)

### Hosting
- **Vercel** (แนะนำ) - Serverless hosting
- หรือ Platform อื่นที่รองรับ Next.js

## โครงสร้างโปรเจกต์

```
dashboard/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── admin/             # Admin pages
│   │   └── page.tsx       # Admin dashboard
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx         # Header component
│   ├── Dashboard.tsx      # Dashboard hero
│   ├── StatsCards.tsx     # Statistics cards
│   ├── DailyChart.tsx     # Daily charts
│   ├── AccidentList.tsx   # Accident list
│   ├── Footer.tsx         # Footer
│   └── admin/             # Admin components
│       ├── AdminLogin.tsx
│       ├── AdminDashboard.tsx
│       ├── AccidentForm.tsx
│       └── AccidentTable.tsx
├── lib/                   # Utilities
│   ├── supabase.ts        # Supabase client
│   └── dateUtils.ts       # Date formatting
├── supabase/              # Database schema
│   └── schema.sql         # SQL schema
└── public/                # Static files
```

## โครงสร้างฐานข้อมูล

### ตาราง `accidents`
เก็บข้อมูลอุบัติเหตุแต่ละครั้ง

- `id` (UUID) - Primary key
- `date` (DATE) - วันที่เกิดเหตุ
- `time` (TIME) - เวลาเกิดเหตุ
- `location` (TEXT) - สถานที่เกิดเหตุ
- `latitude` (DECIMAL) - ละติจูด
- `longitude` (DECIMAL) - ลองจิจูด
- `accident_type` (TEXT) - ประเภทอุบัติเหตุ
- `injured_count` (INTEGER) - จำนวนผู้บาดเจ็บ
- `death_count` (INTEGER) - จำนวนผู้เสียชีวิต
- `description` (TEXT) - รายละเอียดเพิ่มเติม
- `created_by` (UUID) - ผู้สร้างข้อมูล
- `created_at` (TIMESTAMP) - วันที่สร้าง
- `updated_at` (TIMESTAMP) - วันที่อัพเดท

### ตาราง `daily_statistics`
เก็บสถิติสรุปรายวัน (สำหรับอนาคต)

### ตาราง `admin_users`
เก็บข้อมูลเพิ่มเติมของแอดมิน

## Security

### Row Level Security (RLS)
- **Public Read**: ทุกคนอ่านข้อมูลได้
- **Authenticated Write**: เฉพาะผู้ที่ login เท่านั้นที่เขียนได้

### Authentication
- ใช้ Supabase Auth
- Email/Password authentication
- Session management อัตโนมัติ

## Real-time Features

ใช้ Supabase Realtime subscriptions:
- Dashboard อัพเดทอัตโนมัติเมื่อมีข้อมูลใหม่
- Admin panel แสดงข้อมูลล่าสุดทันที

## Performance

- **Static Generation**: หน้าหลักใช้ SSG
- **Client-side Rendering**: Dashboard components
- **Optimistic Updates**: UI อัพเดททันที
- **Lazy Loading**: Components โหลดตามต้องการ

## Design System

### สี
- **Primary**: น้ำเงิน (#3b82f6 - #1e3a8a)
- **Gray**: เทา (#f9fafb - #111827)
- **Accent**: ส้ม (ผู้บาดเจ็บ), แดง (เสียชีวิต)

### Typography
- **Font**: Sarabun (Google Fonts)
- **Sizes**: Responsive text sizes

### Components
- **Cards**: Rounded corners, shadows
- **Buttons**: Primary, Secondary, Danger
- **Forms**: Clean, accessible inputs

## การขยายระบบ

### เพิ่มฟีเจอร์
1. Export reports (PDF/Excel)
2. Map visualization
3. Notifications
4. Analytics dashboard
5. Mobile app

### เพิ่มข้อมูล
- เพิ่มตารางใหม่ใน `schema.sql`
- สร้าง components ใหม่
- เพิ่ม API routes (ถ้าจำเป็น)

## Best Practices

1. **Type Safety**: ใช้ TypeScript ทุกที่
2. **Error Handling**: จัดการ errors อย่างเหมาะสม
3. **Loading States**: แสดง loading states
4. **Responsive Design**: รองรับทุกอุปกรณ์
5. **Accessibility**: ใช้ semantic HTML
6. **Performance**: Optimize images และ assets
7. **Security**: ใช้ RLS และ validate inputs





