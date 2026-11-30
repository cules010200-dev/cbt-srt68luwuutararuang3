# ASAS CBT SRT 68 — SMP Kelas 8B (V4.5)

Aplikasi CBT khusus jenjang **SMP Kelas 8B** untuk mempermudah pengawasan Proktor, pemisahan akses siswa, serta rekap nilai Wali Kelas.

## Ringkasan Data Terintegrasi
- **Kelas:** SMP Kelas 8B (1 kelas)
- **Jumlah Siswa:** 20 peserta
- **Wali Kelas:** 1 akun
- **Guru:** 15 akun
- **Akun Proktor Khusus:** `proktor.8b` / password `123`
- **Akun Admin:** `admin` / `123` dan `Fajar` / `123`
- **Token Default:** `SMP8B26`
- **Jadwal Sesi:** 11 sesi ujian + 1 ruang (`Ruang Ujian SMP 8B`)
- **Bank Soal:** 14 mata pelajaran (490 butir soal + 14 file gambar)
- **Rumus Penilaian:** `Nilai Akhir = (Total Poin Didapat / Poin Keseluruhan) × 100`

## Cara Deploy (Supabase + Vercel / GitHub)
1. Buat project Supabase khusus untuk **SMP Kelas 8B** (agar database terpisah dari 3 jenjang lainnya).
2. Buka **Supabase -> Project Settings -> API**, salin `Project URL` dan `anon public key`, lalu masukkan ke baris 5–6 file **`shared-cbt.js`**.
3. Buka **Supabase -> SQL Editor -> New Query**, jalankan berurutan:
   - `supabase-schema.sql`
   - `seed-1-master-3-smp-kelas-8b.sql`
   - Semua file `seed-2-soal-3-smp-kelas-8b-bagian-*.sql` (2 file)
4. Unggah seluruh folder ini ke repositori GitHub dan hubungkan ke **Vercel** (1 project Vercel per jenjang).
