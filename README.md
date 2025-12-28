# Dashboard ความปลอดภัยทางถนน 7 วันอันตรายปีใหม่ 2569

## อำเภอพนา จังหวัดอำนาจเจริญ

### 📚 คู่มือสำหรับผู้เริ่มต้น

**สำหรับผู้ที่เพิ่งเริ่มต้น - อ่านคู่มือนี้ก่อน:**
- 📖 **[คู่มือติดตั้งแบบละเอียด.md](./คู่มือติดตั้งแบบละเอียด.md)** - สอนติดตั้งแบบละเอียดทุกขั้นตอน เหมาะสำหรับผู้เริ่มต้น
- 📖 **[คู่มือใช้งานแอดมิน.md](./คู่มือใช้งานแอดมิน.md)** - สอนใช้งานระบบแอดมินแบบละเอียด

### ข้อมูลโปรเจกต์
- **ช่วงเวลา**: 30 ธันวาคม 2568 - 5 มกราคม 2569
- **Frontend**: Next.js 14 + TypeScript + Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth

### ฟีเจอร์
- 📊 Dashboard แสดงสถิติแบบ Real-time
- 📈 กราฟและแผนภูมิข้อมูล
- 👥 ระบบแอดมินหลายคน
- 📱 Responsive Design (รองรับทุกอุปกรณ์)
- 🔐 ระบบ Authentication

### การติดตั้งแบบย่อ

1. ติดตั้ง dependencies:
```bash
npm install
```

2. สร้างไฟล์ `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. รันโปรเจกต์:
```bash
npm run dev
```

### การตั้งค่า Supabase

1. สร้างโปรเจกต์ที่ [supabase.com](https://supabase.com)
2. สร้างตารางตาม schema ใน `supabase/schema.sql`
3. ตั้งค่า Authentication providers
4. เพิ่ม environment variables

**📖 อ่านคู่มือแบบละเอียด:** [คู่มือติดตั้งแบบละเอียด.md](./คู่มือติดตั้งแบบละเอียด.md)

### 🚀 การ Deploy ขึ้นเว็บ

**สำหรับอัพโหลดขึ้นเว็บให้คนอื่นใช้ได้:**
- 📖 **[คู่มืออัพโหลดขึ้นเว็บ.md](./คู่มืออัพโหลดขึ้นเว็บ.md)** - สอนอัพโหลดขึ้น GitHub + Vercel แบบละเอียด
- 📖 **[DEPLOY.md](./DEPLOY.md)** - คู่มือ Deploy แบบย่อ

**Quick Deploy:**
1. Push โค้ดขึ้น GitHub
2. Import project ใน Vercel
3. เพิ่ม Environment Variables
4. Deploy!

