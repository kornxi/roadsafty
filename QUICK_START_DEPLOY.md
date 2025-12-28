# ⚡ Quick Start: Deploy ขึ้นเว็บใน 5 นาที

## 🎯 เป้าหมาย
อัพโหลด Dashboard ขึ้นเว็บให้คนอื่นใช้ได้

## 📋 Checklist

### ✅ 1. เตรียม Supabase (ถ้ายังไม่มี)
- [ ] สร้างโปรเจกต์ Supabase
- [ ] รัน SQL schema
- [ ] สร้างบัญชีแอดมิน
- [ ] คัดลอก URL และ Anon Key

### ✅ 2. อัพโหลดขึ้น GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourname/repo-name.git
git push -u origin main
```

### ✅ 3. Deploy บน Vercel
1. ไปที่ https://vercel.com
2. Sign up with GitHub
3. Import project
4. เพิ่ม Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy!

### ✅ 4. เสร็จแล้ว!
Dashboard จะมี URL ของตัวเอง เช่น `https://your-project.vercel.app`

## 📖 คู่มือแบบละเอียด

อ่านคู่มือแบบละเอียด: [คู่มืออัพโหลดขึ้นเว็บ.md](./คู่มืออัพโหลดขึ้นเว็บ.md)





