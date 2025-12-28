# 🚀 คู่มือ Deploy Dashboard ขึ้นเว็บ

## ภาพรวม

คู่มือนี้จะสอนวิธีอัพโหลด Dashboard ขึ้นเว็บให้คนอื่นใช้ได้ โดยใช้:
- **GitHub** - เก็บโค้ด
- **Vercel** - Hosting (ฟรี)
- **Supabase** - ฐานข้อมูล (ฟรี)

## 📖 คู่มือแบบละเอียด

**อ่านคู่มือแบบละเอียด:** [คู่มืออัพโหลดขึ้นเว็บ.md](./คู่มืออัพโหลดขึ้นเว็บ.md)

## ⚡ Quick Start (สรุปเร็ว)

### 1. อัพโหลดขึ้น GitHub

```bash
# ในโฟลเดอร์โปรเจกต์
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourname/repository-name.git
git push -u origin main
```

### 2. Deploy บน Vercel

1. ไปที่ https://vercel.com
2. Sign up with GitHub
3. Import project จาก GitHub
4. เพิ่ม Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. คลิก Deploy

### 3. เสร็จแล้ว!

Dashboard จะมี URL ของตัวเอง เช่น `https://your-project.vercel.app`

## 🔑 Environment Variables

ต้องเพิ่มใน Vercel:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

หาได้จาก: Supabase Dashboard → Settings → API

## 📝 Checklist

- [ ] อัพโหลดโค้ดขึ้น GitHub
- [ ] สร้างบัญชี Vercel
- [ ] Import project จาก GitHub
- [ ] เพิ่ม Environment Variables
- [ ] Deploy สำเร็จ
- [ ] ทดสอบเว็บไซต์

## 🆘 ปัญหาที่พบบ่อย

### git push ไม่ได้
- ใช้ Personal Access Token (ไม่ใช่รหัสผ่าน)
- สร้าง Token ที่: GitHub → Settings → Developer settings

### Vercel Deploy ไม่สำเร็จ
- ตรวจสอบ Environment Variables
- ดู Logs ใน Vercel Dashboard

### เปิดเว็บแล้ว Error
- ตรวจสอบ Environment Variables
- ตรวจสอบ Supabase connection

## 📚 เอกสารเพิ่มเติม

- [คู่มืออัพโหลดขึ้นเว็บ.md](./คู่มืออัพโหลดขึ้นเว็บ.md) - คู่มือแบบละเอียด
- [SETUP.md](./SETUP.md) - คู่มือติดตั้ง
- [ARCHITECTURE.md](./ARCHITECTURE.md) - สถาปัตยกรรมระบบ





