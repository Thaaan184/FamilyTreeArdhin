-- ==============================================================================
-- SKEMA DATABASE SILSILAH & ARSIP KELUARGA BESAR ("Warm Heritage Archive")
-- Jalankan seluruh skrip ini di: Supabase Dashboard -> SQL Editor -> New Query -> Run
-- ==============================================================================

-- 1. TABEL KONFIGURASI TRAH (family_config)
CREATE TABLE IF NOT EXISTS family_config (
    id VARCHAR(50) PRIMARY KEY DEFAULT 'default',
    family_title TEXT NOT NULL DEFAULT 'Keluarga Besar [Nama Trah / Kakek]',
    family_subtitle TEXT NOT NULL DEFAULT 'Merekam jejak silsilah, merawat memori leluhur, & menjaga simpul silaturahmi',
    established_year INT DEFAULT 1948,
    origin_city TEXT DEFAULT '[Kota / Daerah Asal Asli Trah]',
    generation_terms TEXT[] DEFAULT ARRAY[
        'Generasi 1 (Sesepuh / Simbah)',
        'Generasi 2 (Anak & Menantu)',
        'Generasi 3 (Cucu)',
        'Generasi 4 (Cicit)',
        'Generasi 5 (Canggah)'
    ],
    contact_privacy BOOLEAN DEFAULT false,
    admin_pin VARCHAR(20) DEFAULT '1945',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. TABEL ANGGOTA KELUARGA (members)
CREATE TABLE IF NOT EXISTS members (
    id VARCHAR(100) PRIMARY KEY,
    full_name TEXT NOT NULL,
    nickname TEXT,
    gender VARCHAR(2) NOT NULL CHECK (gender IN ('M', 'F')),
    birth_date VARCHAR(30) NOT NULL,
    birth_place TEXT,
    death_date VARCHAR(30),
    is_alive BOOLEAN DEFAULT true,
    photo_url TEXT,
    bio TEXT,
    phone VARCHAR(50),
    city TEXT,
    generation_level INT NOT NULL DEFAULT 3,
    occupation TEXT,
    education TEXT,
    notes TEXT,
    branch_name TEXT,
    order_in_generation INT DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. TABEL PERNIKAHAN (marriages)
CREATE TABLE IF NOT EXISTS marriages (
    id VARCHAR(100) PRIMARY KEY,
    spouse1_id VARCHAR(100) NOT NULL REFERENCES members(id) ON DELETE CASCADE,
    spouse2_id VARCHAR(100) NOT NULL REFERENCES members(id) ON DELETE CASCADE,
    marriage_date VARCHAR(30),
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'widowed', 'divorced')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. TABEL HUBUNGAN ORANG TUA - ANAK (relationships)
CREATE TABLE IF NOT EXISTS relationships (
    id VARCHAR(100) PRIMARY KEY,
    parent_id VARCHAR(100) NOT NULL REFERENCES members(id) ON DELETE CASCADE,
    child_id VARCHAR(100) NOT NULL REFERENCES members(id) ON DELETE CASCADE,
    type VARCHAR(20) DEFAULT 'biological' CHECK (type IN ('biological', 'adopted')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ==============================================================================
-- INDEXING UNTUK QUERY CEPAT
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_members_generation ON members(generation_level);
CREATE INDEX IF NOT EXISTS idx_members_gender ON members(gender);
CREATE INDEX IF NOT EXISTS idx_marriages_spouse1 ON marriages(spouse1_id);
CREATE INDEX IF NOT EXISTS idx_marriages_spouse2 ON marriages(spouse2_id);
CREATE INDEX IF NOT EXISTS idx_relationships_parent ON relationships(parent_id);
CREATE INDEX IF NOT EXISTS idx_relationships_child ON relationships(child_id);

-- ==============================================================================
-- KEBIJAKAN KEAMANAN (ROW LEVEL SECURITY / RLS)
-- Mengizinkan pembacaan publik (Read-Only) dan operasi modifikasi dari aplikasi web
-- ==============================================================================

ALTER TABLE family_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE marriages ENABLE ROW LEVEL SECURITY;
ALTER TABLE relationships ENABLE ROW LEVEL SECURITY;

-- Kebijakan Tabel family_config
DROP POLICY IF EXISTS "Public Read Config" ON family_config;
CREATE POLICY "Public Read Config" ON family_config FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow All Modify Config" ON family_config;
CREATE POLICY "Allow All Modify Config" ON family_config FOR ALL USING (true) WITH CHECK (true);

-- Kebijakan Tabel members
DROP POLICY IF EXISTS "Public Read Members" ON members;
CREATE POLICY "Public Read Members" ON members FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow All Modify Members" ON members;
CREATE POLICY "Allow All Modify Members" ON members FOR ALL USING (true) WITH CHECK (true);

-- Kebijakan Tabel marriages
DROP POLICY IF EXISTS "Public Read Marriages" ON marriages;
CREATE POLICY "Public Read Marriages" ON marriages FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow All Modify Marriages" ON marriages;
CREATE POLICY "Allow All Modify Marriages" ON marriages FOR ALL USING (true) WITH CHECK (true);

-- Kebijakan Tabel relationships
DROP POLICY IF EXISTS "Public Read Relationships" ON relationships;
CREATE POLICY "Public Read Relationships" ON relationships FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow All Modify Relationships" ON relationships;
CREATE POLICY "Allow All Modify Relationships" ON relationships FOR ALL USING (true) WITH CHECK (true);

-- ==============================================================================
-- 5. KONFIGURASI SUPABASE STORAGE (Untuk Upload Foto Avatar Keluarga)
-- ==============================================================================

-- Buat bucket penyimpanan 'family-avatars' publik jika belum ada
INSERT INTO storage.buckets (id, name, public) 
VALUES ('family-avatars', 'family-avatars', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Hapus kebijakan lama jika ada
DROP POLICY IF EXISTS "Public Access Family Avatars" ON storage.objects;
DROP POLICY IF EXISTS "Public Read Avatars" ON storage.objects;
DROP POLICY IF EXISTS "Public Upload Avatars" ON storage.objects;
DROP POLICY IF EXISTS "Public Update Avatars" ON storage.objects;
DROP POLICY IF EXISTS "Public Delete Avatars" ON storage.objects;

-- Kebijakan Akses Penuh Bucket Storage 'family-avatars' untuk Publik & Web App
CREATE POLICY "Public Access Family Avatars" ON storage.objects
FOR ALL
USING (bucket_id = 'family-avatars')
WITH CHECK (bucket_id = 'family-avatars');


-- ==============================================================================
-- DATA AWAL (SEED DATA 3 GENERASI LENGKAP)
-- ==============================================================================

-- Inisialisasi Konfigurasi Trah
INSERT INTO family_config (id, family_title, family_subtitle, established_year, origin_city, admin_pin)
VALUES (
    'default',
    'Keluarga Besar [Nama Trah / Kakek]',
    'Merekam jejak silsilah, merawat memori leluhur, & menjaga simpul silaturahmi',
    1948,
    '[Kota / Daerah Asal Asli Trah]',
    '1945'
) ON CONFLICT (id) DO NOTHING;

-- Inisialisasi Anggota Generasi 1 (Sesepuh)
INSERT INTO members (id, full_name, nickname, gender, birth_date, birth_place, death_date, is_alive, photo_url, bio, city, generation_level, occupation, education, notes)
VALUES 
('gen1-kakek', 'Kakek [Nama Sesepuh Laki-laki]', 'Mbah Kakung', 'M', '1928-05-12', 'Yogyakarta', '2012-10-18', false, 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80', 'Sesepuh dan perintis garis keturunan keluarga besar [Nama Trah]. Beliau dikenal bersahaja, gemar bercocok tanam, berjiwa pengayom, dan selalu menanamkan nilai kerukunan serta gotong royong kepada seluruh anak cucu.', 'Yogyakarta', 1, 'Pamong Praja & Pengajar (Purnatugas)', 'Pendidikan Guru & Sekolah Menengah Klasik', 'Pesan beliau: ''Rukun agawe santosa, crah agawe bubrah''.'),
('gen1-nenek', 'Nenek [Nama Sesepuh Perempuan]', 'Mbah Putri', 'F', '1934-08-20', 'Surakarta (Solo)', '2018-04-05', false, 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80', 'Pendamping setia sesepuh, sosok ibu yang penuh kelembutan dan kebijaksanaan. Terkenal mahir membatik, memasak kuliner tradisional keluarga, dan selalu menyambut hangat kepulangan setiap sanak famili.', 'Yogyakarta', 1, 'Ibu Rumah Tangga & Pengrajin Batik Tradisional', 'Sekolah Keputrian', 'Selalu mengingatkan pentingnya menjaga silaturahmi saat momen Idul Fitri.')
ON CONFLICT (id) DO NOTHING;

-- Inisialisasi Anggota Generasi 2 (Anak & Menantu)
INSERT INTO members (id, full_name, nickname, gender, birth_date, birth_place, is_alive, photo_url, bio, phone, city, generation_level, occupation, education, branch_name, order_in_generation)
VALUES 
('gen2-anak1', 'Anak Sulung [Nama Lengkap]', 'Pakde Sulung', 'M', '1958-03-14', 'Yogyakarta', true, 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80', 'Anak pertama yang mengemban peran sebagai teladan bagi adik-adiknya. Berpengalaman di bidang teknik sipil dan gemar mendokumentasikan catatan silsilah trah sejak muda.', '081234567801', 'Jakarta Selatan', 2, 'Insinyur Sipil (Purnatugas)', 'S1 Teknik Sipil', 'Cabang 1 (Sulung)', 1),
('gen2-menantu1', 'Menantu 1 [Nama Lengkap]', 'Bude Ratna', 'F', '1962-09-08', 'Semarang', true, 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80', 'Menantu dari cabang sulung. Sosok yang ramah, gemar berkebun, dan aktif mengkoordinir arisan keluarga trah per tiga bulan sekali.', '081234567802', 'Jakarta Selatan', 2, 'Pendidik & Aktivis Komunitas', 'S1 Sastra & Pendidikan', 'Cabang 1 (Sulung)', 1),

('gen2-anak2', 'Anak Kedua [Nama Lengkap]', 'Budhe Endang', 'F', '1964-11-25', 'Yogyakarta', true, 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80', 'Anak kedua yang berprofesi di bidang kesehatan. Dikenal sangat perhatian terhadap kesehatan seluruh anggota trah serta selalu menjadi tuan rumah yang hangat di Surabaya.', '081234567803', 'Surabaya', 2, 'Dokter Spesialis Anak', 'Spesialis Kedokteran Anak', 'Cabang 2 (Tengah)', 2),
('gen2-menantu2', 'Menantu 2 [Nama Lengkap]', 'Pakde Agus', 'M', '1961-06-17', 'Madiun', true, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80', 'Menantu dari cabang kedua. Dosen senior yang menggemari diskusi sejarah Nusantara dan rajin mengabadikan foto pada setiap reuni keluarga.', '081234567804', 'Surabaya', 2, 'Dosen & Peneliti Universitas', 'Doktor Ilmu Teknik', 'Cabang 2 (Tengah)', 2),

('gen2-anak3', 'Anak Ketiga / Bungsu [Nama Lengkap]', 'Om Hendra', 'M', '1972-02-19', 'Yogyakarta', true, 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80', 'Anak bungsu yang berjiwa dinamis dan kreatif. Aktif di sektor wirausaha serta menjadi inisiator digitalisasi buku silsilah trah agar mudah dibaca di smartphone.', '081234567805', 'Bandung', 2, 'Wirausahawan & Konsultan Bisnis', 'Magister Manajemen', 'Cabang 3 (Bungsu)', 3),
('gen2-menantu3', 'Menantu 3 [Nama Lengkap]', 'Tante Novi', 'F', '1975-07-30', 'Bandung', true, 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=400&auto=format&fit=crop&q=80', 'Menantu dari cabang bungsu. Gemar membuat kreasi kue tradisional dan modern yang sering menjadi hidangan favorit saat syawalan keluarga besar.', '081234567806', 'Bandung', 2, 'Praktisi Pendidikan & Kuliner', 'S1 Pendidikan', 'Cabang 3 (Bungsu)', 3)
ON CONFLICT (id) DO NOTHING;

-- Inisialisasi Anggota Generasi 3 (Cucu-Cucu)
INSERT INTO members (id, full_name, nickname, gender, birth_date, birth_place, is_alive, photo_url, bio, phone, city, generation_level, occupation, education, branch_name, order_in_generation)
VALUES 
('gen3-cucu1-1', 'Cucu 1 (Cabang 1) [Nama Lengkap]', 'Mas Dimas', 'M', '1989-01-22', 'Jakarta', true, 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80', 'Cucu pertama dari cabang sulung. Berkarir di bidang rekayasa perangkat lunak dan mengelola website silsilah keluarga besar ini.', '081234567811', 'Jakarta Selatan', 3, 'Senior Software Engineer', 'S1 Ilmu Komputer', 'Cabang 1 (Sulung)', 1),
('gen3-cucu1-2', 'Cucu 2 (Cabang 1) [Nama Lengkap]', 'Mbak Anisa', 'F', '1994-08-16', 'Jakarta', true, 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80', 'Cucu kedua dari cabang sulung. Berprofesi sebagai perancang tata kota dan arsitektur lansekap, hobi fotografi analog dan melukis.', '081234567812', 'Tangerang Selatan', 3, 'Arsitek & Desainer Urban', 'S1 Arsitektur Lansekap', 'Cabang 1 (Sulung)', 2),

('gen3-cucu2-1', 'Cucu 3 (Cabang 2) [Nama Lengkap]', 'Mas Farhan', 'M', '1992-04-10', 'Surabaya', true, 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80', 'Cucu pertama dari cabang kedua. Meneruskan jejak di dunia medis sebagai dokter umum di rumah sakit daerah Surabaya.', '081234567813', 'Surabaya', 3, 'Dokter Umum', 'Profesi Dokter', 'Cabang 2 (Tengah)', 1),
('gen3-cucu2-2', 'Cucu 4 (Cabang 2) [Nama Lengkap]', 'Mbak Nadia', 'F', '1997-12-05', 'Surabaya', true, 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80', 'Cucu kedua dari cabang kedua. Berkarir di bidang desain komunikasi visual dan riset warisan budaya daerah.', '081234567814', 'Malang', 3, 'Creative Content Strategist', 'S1 Desain Komunikasi Visual', 'Cabang 2 (Tengah)', 2),

('gen3-cucu3-1', 'Cucu 5 (Cabang 3) [Nama Lengkap]', 'Mas Rizky', 'M', '1999-06-28', 'Bandung', true, 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80', 'Cucu pertama dari cabang bungsu. Bekerja sebagai analis data dan aktif mengabadikan dokumentasi video aerial keluarga saat liburan bersama.', '081234567815', 'Bandung', 3, 'Data Analyst', 'S1 Statistika & Sains Data', 'Cabang 3 (Bungsu)', 1),
('gen3-cucu3-2', 'Cucu 6 (Cabang 3) [Nama Lengkap]', 'Dek Kayla', 'F', '2004-10-15', 'Bandung', true, 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80', 'Cucu bungsu dari cabang ketiga. Mahasiswi yang aktif di organisasi kemahasiswaan dan hobi fotografi potret.', '081234567816', 'Yogyakarta', 3, 'Mahasiswi Ilmu Komunikasi', 'Sedang Menempuh S1', 'Cabang 3 (Bungsu)', 2)
ON CONFLICT (id) DO NOTHING;

-- Inisialisasi Pernikahan
INSERT INTO marriages (id, spouse1_id, spouse2_id, marriage_date, status)
VALUES 
('m-gen1', 'gen1-kakek', 'gen1-nenek', '1954-07-12', 'widowed'),
('m-gen2-c1', 'gen2-anak1', 'gen2-menantu1', '1987-05-20', 'active'),
('m-gen2-c2', 'gen2-anak2', 'gen2-menantu2', '1990-09-15', 'active'),
('m-gen2-c3', 'gen2-anak3', 'gen2-menantu3', '1998-03-29', 'active')
ON CONFLICT (id) DO NOTHING;

-- Inisialisasi Hubungan Orang Tua - Anak
INSERT INTO relationships (id, parent_id, child_id, type)
VALUES 
('r-kakek-anak1', 'gen1-kakek', 'gen2-anak1', 'biological'),
('r-nenek-anak1', 'gen1-nenek', 'gen2-anak1', 'biological'),
('r-kakek-anak2', 'gen1-kakek', 'gen2-anak2', 'biological'),
('r-nenek-anak2', 'gen1-nenek', 'gen2-anak2', 'biological'),
('r-kakek-anak3', 'gen1-kakek', 'gen2-anak3', 'biological'),
('r-nenek-anak3', 'gen1-nenek', 'gen2-anak3', 'biological'),

('r-anak1-cucu11', 'gen2-anak1', 'gen3-cucu1-1', 'biological'),
('r-menantu1-cucu11', 'gen2-menantu1', 'gen3-cucu1-1', 'biological'),
('r-anak1-cucu12', 'gen2-anak1', 'gen3-cucu1-2', 'biological'),
('r-menantu1-cucu12', 'gen2-menantu1', 'gen3-cucu1-2', 'biological'),

('r-anak2-cucu21', 'gen2-anak2', 'gen3-cucu2-1', 'biological'),
('r-menantu2-cucu21', 'gen2-menantu2', 'gen3-cucu2-1', 'biological'),
('r-anak2-cucu22', 'gen2-anak2', 'gen3-cucu2-2', 'biological'),
('r-menantu2-cucu22', 'gen2-menantu2', 'gen3-cucu2-2', 'biological'),

('r-anak3-cucu31', 'gen2-anak3', 'gen3-cucu3-1', 'biological'),
('r-menantu3-cucu31', 'gen2-menantu3', 'gen3-cucu3-1', 'biological'),
('r-anak3-cucu32', 'gen2-anak3', 'gen3-cucu3-2', 'biological'),
('r-menantu3-cucu32', 'gen2-menantu3', 'gen3-cucu3-2', 'biological')
ON CONFLICT (id) DO NOTHING;

