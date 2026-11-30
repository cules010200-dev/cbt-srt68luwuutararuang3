-- ============================================================================
-- SEED BAGIAN 1: PENGATURAN, KELAS, PENGGUNA & SESI — SMP Kelas 8B
-- Total: 1 Kelas | 1 Wali Kelas | 15 Guru | 20 Siswa | 1 Proktor | 11 Sesi
-- Jalankan di Supabase -> SQL Editor -> New Query -> Run (setelah supabase-schema.sql)
-- ============================================================================

INSERT INTO public.cbt_settings (id, exam_title, subject, duration_minutes, active_token, subjects_list, active_subjects, subjects_meta) VALUES (
  1, 'ASAS CBT SRT 68 — SMP Kelas 8B', 'IPA SMP 8', 90, 'SMP8B26',
  '["IPA SMP 8", "Informatika SMP 8", "Bahasa Inggris SMP 8", "PJOK SMP 8", "Matematika SMP 8", "KKA SMP 8", "IPS 8", "Seni Budaya", "Prakarya 8", "Bahasa Indonesia SMP 8", "Pendidikan Pancasila SMP 8", "Pendidikan Agama Islam SMP", "Pendidikan Agama Kristen", "Pendidikan Agama Hindu"]'::jsonb,
  '["IPA SMP 8"]'::jsonb,
  '{"IPA SMP 8": {"code": "20261101-08", "level": "SMP Kelas 8"}, "Informatika SMP 8": {"code": "20261104-08", "level": "SMP Kelas 8"}, "Bahasa Inggris SMP 8": {"code": "20261106-08", "level": "SMP Kelas 8"}, "PJOK SMP 8": {"code": "20261108-08", "level": "SMP Kelas 8"}, "Matematika SMP 8": {"code": "20261110-08", "level": "SMP Kelas 8"}, "KKA SMP 8": {"code": "20261112-08", "level": "SMP Kelas 8"}, "IPS 8": {"code": "20261113-08", "level": "SMP Kelas 8"}, "Seni Budaya": {"code": "20261114", "level": "Semua Jenjang"}, "Prakarya 8": {"code": "20261115-08", "level": "SMP Kelas 8"}, "Bahasa Indonesia SMP 8": {"code": "20261117-08", "level": "SMP Kelas 8"}, "Pendidikan Pancasila SMP 8": {"code": "20261119-08", "level": "SMP Kelas 8"}, "Pendidikan Agama Islam SMP": {"code": "20261121", "level": "SMP (Kelas 7-9)"}, "Pendidikan Agama Kristen": {"code": "20261122", "level": "Semua Jenjang"}, "Pendidikan Agama Hindu": {"code": "20261123", "level": "Semua Jenjang"}}'::jsonb
) ON CONFLICT (id) DO UPDATE SET exam_title=EXCLUDED.exam_title, subject=EXCLUDED.subject, active_token=EXCLUDED.active_token, subjects_list=EXCLUDED.subjects_list, active_subjects=EXCLUDED.active_subjects, subjects_meta=EXCLUDED.subjects_meta;

-- Master Kelas
INSERT INTO public.cbt_classes (id_kelas, nama_kelas, wali_kelas_username, wali_kelas_name, keterangan) VALUES
  ('KLS-SMP-KELAS-8B', 'SMP Kelas 8B', 'SMP199907262025212088', 'Fitriani, S.Pd., Gr.', 'SMP Kelas 8B')
ON CONFLICT (id_kelas) DO UPDATE SET nama_kelas=EXCLUDED.nama_kelas, wali_kelas_username=EXCLUDED.wali_kelas_username, wali_kelas_name=EXCLUDED.wali_kelas_name, keterangan=EXCLUDED.keterangan;

-- Akun Pengguna (Admin, Proktor, Guru, Wali Kelas, Siswa)
INSERT INTO public.cbt_users (id, username, password, name, role, kelas, id_kelas, sesi, ruang) VALUES
  ('USR_ADMIN_1', 'admin', '123', 'Administrator Utama', 'Admin', 'Panitia SMP Kelas 8B', '-', '-', '-'),
  ('USR_ADMIN_FAJAR', 'Fajar', '123', 'Fajar Jamal, S.T., Gr.', 'Admin', 'Admin & Proktor SMP Kelas 8B', '-', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_PROK_8B', 'proktor.8b', '123', 'Proktor Ruang SMP 8B', 'Proktor', 'Pengawas SMP Kelas 8B', '-', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_GURU_199710282026211032', '199710282026211032', 'cbt123', 'Fajar Jamal, S.T., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_200103272025212044', '200103272025212044', 'cbt123', 'Ikha Indawati, S.Pd. Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199810282026211021', '199810282026211021', 'cbt123', 'Dandi Makmur, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_200007242026212005', '200007242026212005', 'cbt123', 'Dewa Agung Ayu Parwati, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199804032026211016', '199804032026211016', 'cbt124', 'Rabyeliya Ari Permana, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_200103122025211029', '200103122025211029', 'cbt123', 'M. Naimul Masykuri, S.Psi., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_200002012025211054', '200002012025211054', 'cbt126', 'Muhammad Muchlis Zakki Anwar, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199709172025212107', '199709172025212107', 'cbt127', 'Septi Dwi Alifah, S.Si., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_200004242025212113', '200004242025212113', 'cbt128', 'Wahdania Rawiona, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199708282025212127', '199708282025212127', 'cbt129', 'Irmawati, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199907222026212001', '199907222026212001', 'cbt130', 'Ine Suari, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199907262025212088', '199907262025212088', 'cbt131', 'Fitriani, S.Pd., Gr', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199511052025212123', '199511052025212123', 'cbt132', 'Muallimatun Nisa'', S. Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199803072025212097', '199803072025212097', 'cbt133', 'Marni Marlince Lakapu, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_GURU_199808152025212103', '199808152025212103', 'cbt134', 'Anggi Agustin Wahyundari, S.Pd., Gr.', 'Guru', '-', '-', '-', '-'),
  ('USR_WALI_SMP199907262025212088', 'SMP199907262025212088', 'cbt1240', 'Fitriani, S.Pd., Gr.', 'Wali Kelas', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', '-', '-'),
  ('USR_SISWA_20261143', '20261143', '12345643', 'AHMAD AKBAR', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261144', '20261144', '12345644', 'ANDI SYAPUTRA', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261145', '20261145', '12345645', 'ASMAWATI', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261146', '20261146', '12345646', 'AZKALILA YUSRA', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261147', '20261147', '12345647', 'FAISYA', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261148', '20261148', '12345648', 'IRSAD', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261149', '20261149', '12345649', 'LINDA', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261150', '20261150', '12345650', 'MUDMA INNA', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261151', '20261151', '12345651', 'MUH. DAFA PRATAMA', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261152', '20261152', '12345652', 'MUH. FAJAR', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261153', '20261153', '12345653', 'MUH. RIFKI', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261154', '20261154', '12345654', 'MUHAMMAD HERI', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261155', '20261155', '12345655', 'NAILA NUR ANISA', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261156', '20261156', '12345656', 'NANDA SUCI SURA AL WADYA', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261157', '20261157', '12345657', 'NUR ANUGRAH SITAPPA', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261158', '20261158', '12345658', 'RAHMA', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261159', '20261159', '12345659', 'SAFAH', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261160', '20261160', '12345660', 'SULKIFLI BAEBUNTA', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261161', '20261161', '12345661', 'SYARIFAH UMI KALSUM', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B'),
  ('USR_SISWA_20261162', '20261162', '12345662', 'WINDI BUNTU LOBO', 'Siswa', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)', 'Ruang Ujian SMP 8B')
ON CONFLICT (username) DO UPDATE SET password=EXCLUDED.password, name=EXCLUDED.name, role=EXCLUDED.role, kelas=EXCLUDED.kelas, id_kelas=EXCLUDED.id_kelas, sesi=EXCLUDED.sesi, ruang=EXCLUDED.ruang;

-- Sesi & Ruang Ujian
INSERT INTO public.cbt_exam_spaces (id, category, name, exam_date, exam_day, start_time, end_time, capacity, note, kelas_akses, active_subjects) VALUES
  ('S_SMP8B_20261130_01', 'SESSION', 'Sesi 1', '2026-11-30', 'Senin', '07:30', '09:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP8B_20261130_02', 'SESSION', 'Sesi 2', '2026-11-30', 'Senin', '09:30', '11:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP8B_20261201_03', 'SESSION', 'Sesi 1', '2026-12-01', 'Selasa', '07:00', '08:30', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP8B_20261201_04', 'SESSION', 'Sesi 2', '2026-12-01', 'Selasa', '08:30', '10:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP8B_20261201_05', 'SESSION', 'Sesi 3', '2026-12-01', 'Selasa', '10:15', '11:45', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP8B_20261202_06', 'SESSION', 'Sesi 1', '2026-12-02', 'Rabu', '07:30', '09:30', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP8B_20261202_07', 'SESSION', 'Sesi 2', '2026-12-02', 'Rabu', '10:00', '11:30', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP8B_20261203_08', 'SESSION', 'Sesi 1', '2026-12-03', 'Kamis', '07:30', '09:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP8B_20261203_09', 'SESSION', 'Sesi 2', '2026-12-03', 'Kamis', '09:30', '11:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP8B_20261204_10', 'SESSION', 'Sesi 1', '2026-12-04', 'Jumat', '07:30', '09:00', 0, '-', 'ALL', '[]'::jsonb),
  ('S_SMP8B_20261204_11', 'SESSION', 'Sesi 2', '2026-12-04', 'Jumat', '09:30', '11:00', 0, '-', 'ALL', '[]'::jsonb),
  ('R_8B_1', 'ROOM', 'Ruang Ujian SMP 8B', NULL, NULL, NULL, NULL, 30, 'Khusus SMP Kelas 8B', 'ALL', '[]'::jsonb)
ON CONFLICT (id) DO UPDATE SET name=EXCLUDED.name, exam_date=EXCLUDED.exam_date, exam_day=EXCLUDED.exam_day, start_time=EXCLUDED.start_time, end_time=EXCLUDED.end_time, capacity=EXCLUDED.capacity, note=EXCLUDED.note, kelas_akses=EXCLUDED.kelas_akses;

-- Inisialisasi Sesi Ujian Peserta (20 Siswa - Status Siap Ujian)
INSERT INTO public.cbt_sessions (student_id, name, kelas, id_kelas, ruang, status) VALUES
  ('20261143', 'AHMAD AKBAR', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261144', 'ANDI SYAPUTRA', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261145', 'ASMAWATI', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261146', 'AZKALILA YUSRA', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261147', 'FAISYA', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261148', 'IRSAD', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261149', 'LINDA', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261150', 'MUDMA INNA', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261151', 'MUH. DAFA PRATAMA', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261152', 'MUH. FAJAR', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261153', 'MUH. RIFKI', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261154', 'MUHAMMAD HERI', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261155', 'NAILA NUR ANISA', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261156', 'NANDA SUCI SURA AL WADYA', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261157', 'NUR ANUGRAH SITAPPA', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261158', 'RAHMA', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261159', 'SAFAH', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261160', 'SULKIFLI BAEBUNTA', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261161', 'SYARIFAH UMI KALSUM', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian'),
  ('20261162', 'WINDI BUNTU LOBO', 'SMP Kelas 8B', 'KLS-SMP-KELAS-8B', 'Ruang Ujian SMP 8B', 'Siap Ujian')
ON CONFLICT (student_id) DO UPDATE SET name=EXCLUDED.name, kelas=EXCLUDED.kelas, id_kelas=EXCLUDED.id_kelas, ruang=EXCLUDED.ruang;
