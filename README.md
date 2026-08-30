# 🌳 Silsilah & Arsip Warisan Keluarga Besar ("Warm Heritage Archive")

Aplikasi web interaktif silsilah keluarga modern dengan nuansa hangat (*Javanese Heritage*), visualisasi pohon dinamis (*canvas pan & zoom*), mode daftar Buku Trah, manajemen pengurus (Admin PIN), upload foto profil ke Supabase Storage, serta sinkronisasi data cloud real-time dengan Supabase dan Vercel.

---

## 🚀 Panduan Setup & Deploy

### 1. Setup Database di Supabase

1. Buka [https://supabase.com](https://supabase.com) dan buat project baru (atau login ke akun Anda).
2. Setelah project siap, buka menu **SQL Editor** di sidebar kiri.
3. Klik tombol **New Query**, lalu salin seluruh isi file [`supabase_schema.sql`](./supabase_schema.sql) dan tempel ke editor.
4. Klik tombol **Run** (skrip akan otomatis membuat tabel `family_config`, `members`, `marriages`, `relationships`, bucket penyimpanan `family-avatars`, dan kebijakan keamanan RLS).
5. Buka menu **Project Settings** (ikon gerigi) -> **API**.
6. Catat 2 nilai berikut:
   - **Project URL** (contoh: `https://xyzcompany.supabase.co`)
   - **Project API Keys -> `anon` / `public`** (contoh: `eyJhbGciOi...`)

---

### 2. Setup di Vercel

1. Push repository ini ke GitHub / GitLab / Bitbucket.
2. Buka [https://vercel.com](https://vercel.com) dan klik **Add New Project** -> **Import** repository Anda.
3. Pada bagian **Environment Variables**, tambahkan 2 variabel berikut:
   - `NEXT_PUBLIC_SUPABASE_URL` = (Project URL dari Supabase)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = (Anon Key dari Supabase)
4. Klik **Deploy**.
5. Tunggu proses build selesai (~1 menit), dan website silsilah keluarga Anda sudah online! 🎉

---

### 3. Menjalankan di Komputer Lokal (Localhost)

1. Duplikasi file `.env.example` menjadi `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Isi nilai `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` dengan kredensial Supabase Anda.
3. Jalankan server pengembangan:
   ```bash
   npm install
   npm run dev
   ```
4. Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

---

## 🛡️ Fitur Utama

- **Dual-Mode Visualization**:
  - *Mode Pohon Silsilah*: Kanvas interaktif dengan zoom, pan, minimap, dan highlight relasi keluarga.
  - *Mode Buku Trah*: Daftar urut generasi & cabang keluarga yang rapi dan mudah dibaca.
- **Manajemen Pengurus (Admin PIN)**:
  - PIN default: `1945` (dapat diubah di menu Pengaturan).
  - Tambah, edit, dan hapus data anggota keluarga dengan aman.
  - Hubungan otomatis antar orang tua-anak dan pasangan.
- **Upload Foto Profil**: Upload langsung foto anggota dari HP/Laptop ke Supabase Storage (`family-avatars`) atau gunakan URL / avatar preset.
- **Privasi Kontak**: Opsi untuk menyembunyikan nomor telepon & tombol WhatsApp dari publik hingga pengurus login.
- **Backup & Restore**: Unduh dan pulihkan data lengkap dalam format JSON kapan saja.
- **Offline Fallback**: Aplikasi tetap berfungsi menggunakan penyimpanan lokal (LocalStorage) meskipun koneksi Supabase terputus.
