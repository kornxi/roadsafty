-- สร้างตาราง users สำหรับแอดมิน (ใช้ Supabase Auth)
-- ตารางนี้จะถูกสร้างอัตโนมัติโดย Supabase Auth

-- ตาราง accidents (อุบัติเหตุ)
CREATE TABLE IF NOT EXISTS accidents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  date DATE NOT NULL,
  time TIME NOT NULL,
  location TEXT NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  accident_type TEXT NOT NULL, -- 'ชน', 'พลิกคว่ำ', 'ตกถนน', 'อื่นๆ'
  injured_count INTEGER DEFAULT 0,
  death_count INTEGER DEFAULT 0,
  description TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ตาราง daily_statistics (สถิติรายวัน)
CREATE TABLE IF NOT EXISTS daily_statistics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  date DATE NOT NULL UNIQUE,
  total_accidents INTEGER DEFAULT 0,
  total_injured INTEGER DEFAULT 0,
  total_deaths INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ตาราง admin_users (ข้อมูลเพิ่มเติมของแอดมิน)
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT DEFAULT 'admin', -- 'admin', 'super_admin'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- สร้าง Indexes สำหรับการค้นหาที่เร็วขึ้น
CREATE INDEX IF NOT EXISTS idx_accidents_date ON accidents(date);
CREATE INDEX IF NOT EXISTS idx_accidents_location ON accidents(location);
CREATE INDEX IF NOT EXISTS idx_daily_statistics_date ON daily_statistics(date);

-- สร้าง Function สำหรับอัพเดท updated_at อัตโนมัติ
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- สร้าง Triggers
CREATE TRIGGER update_accidents_updated_at BEFORE UPDATE ON accidents
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_daily_statistics_updated_at BEFORE UPDATE ON daily_statistics
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- สร้าง View สำหรับสรุปสถิติ
CREATE OR REPLACE VIEW statistics_summary AS
SELECT 
  COUNT(*) as total_accidents,
  SUM(injured_count) as total_injured,
  SUM(death_count) as total_deaths,
  COUNT(DISTINCT date) as days_with_accidents
FROM accidents
WHERE date >= '2025-12-30' AND date <= '2026-01-05';

-- Row Level Security (RLS) Policies
ALTER TABLE accidents ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_statistics ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Policy: ทุกคนอ่านข้อมูลได้ (public read)
CREATE POLICY "Public read access" ON accidents
  FOR SELECT USING (true);

CREATE POLICY "Public read access" ON daily_statistics
  FOR SELECT USING (true);

-- Policy: เฉพาะ authenticated users เท่านั้นที่เขียนได้
CREATE POLICY "Authenticated users can insert" ON accidents
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update" ON accidents
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete" ON accidents
  FOR DELETE USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert" ON daily_statistics
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update" ON daily_statistics
  FOR UPDATE USING (auth.role() = 'authenticated');





