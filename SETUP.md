# คู่มือการติดตั้งและใช้งาน

## ขั้นตอนการติดตั้ง

### 1. ติดตั้ง Dependencies

```bash
npm install
```

### 2. ตั้งค่า Supabase

#### 2.1 สร้างโปรเจกต์ Supabase

1. ไปที่ [https://supabase.com](https://supabase.com)
2. สร้างบัญชี (ฟรี)
3. สร้างโปรเจกต์ใหม่
4. เลือก Region ที่ใกล้ที่สุด (แนะนำ: Southeast Asia)
5. รอให้โปรเจกต์สร้างเสร็จ (ประมาณ 2-3 นาที)

#### 2.2 ตั้งค่าฐานข้อมูล

1. ไปที่ **SQL Editor** ใน Supabase Dashboard
2. คัดลอกเนื้อหาจากไฟล์ `supabase/schema.sql`
3. วางและรัน SQL script
4. ตรวจสอบว่าตารางถูกสร้างแล้วที่ **Table Editor**

#### 2.3 ตั้งค่า Authentication

1. ไปที่ **Authentication** > **Providers**
2. เปิดใช้งาน **Email** provider
3. ตั้งค่า Email templates (ถ้าต้องการ)

#### 2.4 สร้างบัญชีแอดมิน

1. ไปที่ **Authentication** > **Users**
2. คลิก **Add user** > **Create new user**
3. ใส่ Email และ Password
4. คลิก **Create user**

#### 2.5 ดึง API Keys

1. ไปที่ **Settings** > **API**
2. คัดลอก:
   - **Project URL** (NEXT_PUBLIC_SUPABASE_URL)
   - **anon public** key (NEXT_PUBLIC_SUPABASE_ANON_KEY)

### 3. ตั้งค่า Environment Variables

1. สร้างไฟล์ `.env.local` ในโฟลเดอร์ root
2. เพิ่มข้อมูลต่อไปนี้:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. รันโปรเจกต์

```bash
npm run dev
```

เปิดเบราว์เซอร์ที่ [http://localhost:3000](http://localhost:3000)

## การใช้งาน

### หน้าบ้าน (Public Dashboard)

- แสดงสถิติแบบ Real-time
- กราฟและแผนภูมิข้อมูลรายวัน
- รายการอุบัติเหตุล่าสุด
- Responsive design รองรับทุกอุปกรณ์

### หลังบ้าน (Admin Panel)

1. ไปที่ `/admin`
2. เข้าสู่ระบบด้วย Email และ Password ที่สร้างไว้
3. **เพิ่มข้อมูลอุบัติเหตุ**: กรอกฟอร์มและบันทึก
4. **จัดการข้อมูล**: แก้ไขหรือลบข้อมูลในตาราง

## การ Deploy

### Deploy บน Vercel (แนะนำ - ฟรี)

1. Push โค้ดไปยัง GitHub
2. ไปที่ [https://vercel.com](https://vercel.com)
3. Import project จาก GitHub
4. เพิ่ม Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy

### Deploy บน Platform อื่น

โปรเจกต์นี้ใช้ Next.js ซึ่งสามารถ deploy ได้บน:
- Vercel (แนะนำ)
- Netlify
- Railway
- Render
- หรือ VPS/Server ใดๆ

## ฟีเจอร์

✅ Dashboard แสดงสถิติแบบ Real-time  
✅ กราฟและแผนภูมิข้อมูล  
✅ ระบบแอดมินหลายคน  
✅ CRUD operations (Create, Read, Update, Delete)  
✅ Responsive Design  
✅ Real-time updates  
✅ Authentication & Authorization  
✅ ฟรีทุกอย่าง (Supabase + Vercel)  

## การแก้ไขปัญหา

### ปัญหา: ไม่สามารถเชื่อมต่อ Supabase

- ตรวจสอบ Environment Variables
- ตรวจสอบว่า Supabase project ยัง active อยู่
- ตรวจสอบ Network connection

### ปัญหา: ไม่สามารถเข้าสู่ระบบ

- ตรวจสอบว่า Email provider เปิดใช้งานแล้ว
- ตรวจสอบว่า User ถูกสร้างใน Supabase
- ลอง Reset password

### ปัญหา: ไม่สามารถ Insert ข้อมูล

- ตรวจสอบ RLS (Row Level Security) policies
- ตรวจสอบว่า User มีสิทธิ์ในการเขียนข้อมูล
- ตรวจสอบ Console สำหรับ error messages

## สนับสนุน

หากมีปัญหาหรือคำถาม กรุณาติดต่อทีมพัฒนา





