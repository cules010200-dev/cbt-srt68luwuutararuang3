// ============================================================================
// shared-cbt.js - Koneksi Cloud Real-Time Vercel <-> Supabase PostgreSQL
// ============================================================================
// ISI KREDENSIAL SUPABASE ANDA DI BAWAH INI (Dari Supabase: Project Settings -> API)
const SUPABASE_URL = 'https://ytwldnkemikoqoreffez.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl0d2xkbmtlbWlrb3FvcmVmZmV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMDA4MDcsImV4cCI6MjExMTU3NjgwN30.WkJ0kkwq62StgIKOGJ_lZhPoSY9TtcJqdLHppwAMvqg';

const CACHE_KEY = 'CBT_SRT68_SMP_8B_V4_6';
const CLASSES_META_KEY = 'CBT_SRT68_SMP_8B_V4_5_CLASSES';
const IS_CONFIGURED = SUPABASE_URL.startsWith('https://') && !SUPABASE_URL.includes('GANTI-DENGAN');

const DEFAULT_CLASSES_LIST = [{"idKelas": "KLS-SMP-KELAS-8B", "namaKelas": "SMP Kelas 8B", "waliKelasUsername": "SMP199907262025212088", "waliKelasName": "Fitriani, S.Pd., Gr.", "keterangan": "SMP Kelas 8B"}];

const DEFAULT_OFFICIAL_SUBJECTS = ["IPA SMP 8", "Informatika SMP 8", "Bahasa Inggris SMP 8", "PJOK SMP 8", "Matematika SMP 8", "KKA SMP 8", "IPS 8", "Seni Budaya", "Prakarya 8", "Bahasa Indonesia SMP 8", "Pendidikan Pancasila SMP 8", "Pendidikan Agama Islam SMP", "Pendidikan Agama Kristen", "Pendidikan Agama Hindu"];
const DEFAULT_OFFICIAL_SUBJECTS_META = {"IPA SMP 8": {"code": "20261101-08", "level": "SMP Kelas 8"}, "Informatika SMP 8": {"code": "20261104-08", "level": "SMP Kelas 8"}, "Bahasa Inggris SMP 8": {"code": "20261106-08", "level": "SMP Kelas 8"}, "PJOK SMP 8": {"code": "20261108-08", "level": "SMP Kelas 8"}, "Matematika SMP 8": {"code": "20261110-08", "level": "SMP Kelas 8"}, "KKA SMP 8": {"code": "20261112-08", "level": "SMP Kelas 8"}, "IPS 8": {"code": "20261113-08", "level": "SMP Kelas 8"}, "Seni Budaya": {"code": "20261114", "level": "Semua Jenjang"}, "Prakarya 8": {"code": "20261115-08", "level": "SMP Kelas 8"}, "Bahasa Indonesia SMP 8": {"code": "20261117-08", "level": "SMP Kelas 8"}, "Pendidikan Pancasila SMP 8": {"code": "20261119-08", "level": "SMP Kelas 8"}, "Pendidikan Agama Islam SMP": {"code": "20261121", "level": "SMP (Kelas 7-9)"}, "Pendidikan Agama Kristen": {"code": "20261122", "level": "Semua Jenjang"}, "Pendidikan Agama Hindu": {"code": "20261123", "level": "Semua Jenjang"}};
const DEFAULT_GURU_USERS = [{"id": "USR_GURU_199710282026211032", "username": "199710282026211032", "password": "cbt123", "name": "Fajar Jamal, S.T., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_200103272025212044", "username": "200103272025212044", "password": "cbt123", "name": "Ikha Indawati, S.Pd. Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199810282026211021", "username": "199810282026211021", "password": "cbt123", "name": "Dandi Makmur, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_200007242026212005", "username": "200007242026212005", "password": "cbt123", "name": "Dewa Agung Ayu Parwati, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199804032026211016", "username": "199804032026211016", "password": "cbt124", "name": "Rabyeliya Ari Permana, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_200103122025211029", "username": "200103122025211029", "password": "cbt123", "name": "M. Naimul Masykuri, S.Psi., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_200002012025211054", "username": "200002012025211054", "password": "cbt126", "name": "Muhammad Muchlis Zakki Anwar, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199709172025212107", "username": "199709172025212107", "password": "cbt127", "name": "Septi Dwi Alifah, S.Si., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_200004242025212113", "username": "200004242025212113", "password": "cbt128", "name": "Wahdania Rawiona, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199708282025212127", "username": "199708282025212127", "password": "cbt129", "name": "Irmawati, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199907222026212001", "username": "199907222026212001", "password": "cbt130", "name": "Ine Suari, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199907262025212088", "username": "199907262025212088", "password": "cbt131", "name": "Fitriani, S.Pd., Gr", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199511052025212123", "username": "199511052025212123", "password": "cbt132", "name": "Muallimatun Nisa', S. Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199803072025212097", "username": "199803072025212097", "password": "cbt133", "name": "Marni Marlince Lakapu, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}, {"id": "USR_GURU_199808152025212103", "username": "199808152025212103", "password": "cbt134", "name": "Anggi Agustin Wahyundari, S.Pd., Gr.", "role": "Guru", "kelas": "-", "idKelas": "-", "sesi": "-", "ruang": "-"}];
const DEFAULT_WALI_USERS = [{"id": "USR_WALI_SMP199907262025212088", "username": "SMP199907262025212088", "password": "cbt1240", "name": "Fitriani, S.Pd., Gr.", "role": "Wali Kelas", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "-", "ruang": "-"}];
const DEFAULT_SISWA_USERS = [{"id": "USR_SISWA_20261143", "username": "20261143", "password": "12345643", "name": "AHMAD AKBAR", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261144", "username": "20261144", "password": "12345644", "name": "ANDI SYAPUTRA", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261145", "username": "20261145", "password": "12345645", "name": "ASMAWATI", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261146", "username": "20261146", "password": "12345646", "name": "AZKALILA YUSRA", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261147", "username": "20261147", "password": "12345647", "name": "FAISYA", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261148", "username": "20261148", "password": "12345648", "name": "IRSAD", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261149", "username": "20261149", "password": "12345649", "name": "LINDA", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261150", "username": "20261150", "password": "12345650", "name": "MUDMA INNA", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261151", "username": "20261151", "password": "12345651", "name": "MUH. DAFA PRATAMA", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261152", "username": "20261152", "password": "12345652", "name": "MUH. FAJAR", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261153", "username": "20261153", "password": "12345653", "name": "MUH. RIFKI", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261154", "username": "20261154", "password": "12345654", "name": "MUHAMMAD HERI", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261155", "username": "20261155", "password": "12345655", "name": "NAILA NUR ANISA", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261156", "username": "20261156", "password": "12345656", "name": "NANDA SUCI SURA AL WADYA", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261157", "username": "20261157", "password": "12345657", "name": "NUR ANUGRAH SITAPPA", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261158", "username": "20261158", "password": "12345658", "name": "RAHMA", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261159", "username": "20261159", "password": "12345659", "name": "SAFAH", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261160", "username": "20261160", "password": "12345660", "name": "SULKIFLI BAEBUNTA", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261161", "username": "20261161", "password": "12345661", "name": "SYARIFAH UMI KALSUM", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}, {"id": "USR_SISWA_20261162", "username": "20261162", "password": "12345662", "name": "WINDI BUNTU LOBO", "role": "Siswa", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}];
const DEFAULT_PROKTOR_USERS = [{"id": "USR_PROK_8B", "username": "proktor.8b", "password": "123", "name": "Proktor Ruang SMP 8B", "role": "Proktor", "kelas": "Pengawas SMP Kelas 8B", "idKelas": "-", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"}];
const DEFAULT_OFFICIAL_QUESTIONS = [{"id": "Q_20261114_01", "type": "PG", "subject": "Seni Budaya", "text": "Seni rupa merupakan karya seni yang dapat dinikmati melalui indra ....", "mediaType": "none", "mediaUrl": "", "options": ["pendengaran dan penciuman", "penglihatan dan memiliki nilai keindahan", "perasa dan pendengaran", "penciuman dan peraba"], "pairs": [], "answer": "penglihatan dan memiliki nilai keindahan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_02", "type": "PG", "subject": "Seni Budaya", "text": "Unsur seni rupa yang merupakan bagian paling kecil dan menjadi awal terbentuknya garis adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["bidang", "warna", "titik", "tekstur"], "pairs": [], "answer": "titik", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_03", "type": "PG", "subject": "Seni Budaya", "text": "Kumpulan titik yang memanjang dan memiliki arah tertentu disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["garis", "bidang", "bentuk", "ruang"], "pairs": [], "answer": "garis", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_04", "type": "PG", "subject": "Seni Budaya", "text": "Berikut ini yang termasuk unsur seni rupa adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["keseimbangan", "kesatuan", "penekanan", "tekstur"], "pairs": [], "answer": "tekstur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_05", "type": "PG", "subject": "Seni Budaya", "text": "Permukaan benda yang memberikan kesan kasar, halus, atau licin disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["warna", "tekstur", "bidang", "bentuk"], "pairs": [], "answer": "tekstur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_06", "type": "PG", "subject": "Seni Budaya", "text": "Prinsip seni rupa yang menunjukkan pengulangan unsur secara teratur sehingga menghasilkan kesan gerak dan irama disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["proporsi", "kesatuan", "ritme", "penekanan"], "pairs": [], "answer": "ritme", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_07", "type": "PG", "subject": "Seni Budaya", "text": "Contoh penerapan ritme dalam kehidupan sehari-hari adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["sebuah meja tanpa hiasan", "susunan ubin lantai yang memiliki pola berulang", "sebuah gelas bening", "sebuah batu yang tidak beraturan"], "pairs": [], "answer": "susunan ubin lantai yang memiliki pola berulang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_08", "type": "PG", "subject": "Seni Budaya", "text": "Pengulangan bentuk, garis, warna, dan ukuran secara teratur dapat menciptakan ....", "mediaType": "none", "mediaUrl": "", "options": ["ritme", "kerusakan", "ketidakteraturan", "kekacauan"], "pairs": [], "answer": "ritme", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_09", "type": "PG", "subject": "Seni Budaya", "text": "Langkah pertama dalam strategi menciptakan gambar dengan ritme adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["memilih warna", "membuat sketsa", "mengamati objek di sekitar", "menyusun pola pengulangan"], "pairs": [], "answer": "mengamati objek di sekitar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_10", "type": "PG", "subject": "Seni Budaya", "text": "Karya seni yang menggunakan prinsip ritme adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["motif batik yang berulang", "kertas kosong", "gambar tanpa pola", "benda yang tidak memiliki hiasan"], "pairs": [], "answer": "motif batik yang berulang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_11", "type": "PG", "subject": "Seni Budaya", "text": "Perbandingan ukuran antara satu bagian dengan bagian lainnya agar terlihat sesuai dan serasi disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["komposisi", "proporsi", "tekstur", "ritme"], "pairs": [], "answer": "proporsi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_12", "type": "PG", "subject": "Seni Budaya", "text": "Cara menyusun atau menata objek dalam bidang gambar agar terlihat seimbang, rapi, dan menarik disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["komposisi", "proporsi", "garis", "bentuk"], "pairs": [], "answer": "komposisi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_13", "type": "PG", "subject": "Seni Budaya", "text": "Dalam menggambar pohon, ukuran batang dan daun harus disesuaikan agar terlihat ....", "mediaType": "none", "mediaUrl": "", "options": ["berbeda warna", "tidak beraturan", "proporsional", "berantakan"], "pairs": [], "answer": "proporsional", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_14", "type": "PG", "subject": "Seni Budaya", "text": "Komposisi yang menempatkan objek sama atau hampir sama pada kedua sisi disebut komposisi ....", "mediaType": "none", "mediaUrl": "", "options": ["asimetris", "simetris", "terpusat", "bebas"], "pairs": [], "answer": "simetris", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_15", "type": "PG", "subject": "Seni Budaya", "text": "Komposisi yang menempatkan objek utama di bagian tengah sehingga menjadi pusat perhatian disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["komposisi simetris", "komposisi asimetris", "komposisi terpusat", "komposisi acak"], "pairs": [], "answer": "komposisi terpusat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_16", "type": "PG", "subject": "Seni Budaya", "text": "Komposisi yang menggunakan objek berbeda tetapi tetap terlihat seimbang disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["simetris", "asimetris", "terpusat", "tidak beraturan"], "pairs": [], "answer": "asimetris", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_17", "type": "PG", "subject": "Seni Budaya", "text": "Salah satu cara menciptakan keseimbangan visual dalam menggambar adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["meletakkan semua objek di satu sisi", "menggunakan ukuran objek secara sembarangan", "mengatur ukuran objek agar sesuai", "menghilangkan semua objek utama"], "pairs": [], "answer": "mengatur ukuran objek agar sesuai", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_18", "type": "PG", "subject": "Seni Budaya", "text": "Langkah pertama dalam menggambar objek sederhana dengan memperhatikan proporsi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["menghapus gambar", "memberikan warna", "mengamati bentuk objek dengan teliti", "menambahkan hiasan"], "pairs": [], "answer": "mengamati bentuk objek dengan teliti", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_19", "type": "PG", "subject": "Seni Budaya", "text": "Makrame merupakan seni membuat karya dengan cara ....", "mediaType": "none", "mediaUrl": "", "options": ["melukis menggunakan cat air", "mengikat atau menyimpulkan tali", "memotong kertas menjadi bentuk tertentu", "menyusun batu menjadi gambar"], "pairs": [], "answer": "mengikat atau menyimpulkan tali", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_20", "type": "PG", "subject": "Seni Budaya", "text": "Berikut ini yang merupakan contoh produk karya seni makrame adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["lukisan pemandangan", "vas bunga dari tanah liat", "gantungan pot tanaman", "patung dari kayu"], "pairs": [], "answer": "gantungan pot tanaman", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_21", "type": "PG", "subject": "Seni Budaya", "text": "Simpul yang merupakan simpul awal dalam proses pembuatan makrame disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["simpul ganda", "simpul kepala", "simpul tunggal", "simpul mati"], "pairs": [], "answer": "simpul kepala", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_22", "type": "PG", "subject": "Seni Budaya", "text": "Proses pembuatan simpul tunggal diawali dengan simpul kepala dan variasinya dapat diputar ke arah ....", "mediaType": "none", "mediaUrl": "", "options": ["atas dan bawah", "depan dan belakang", "kiri dan kanan", "dalam dan luar"], "pairs": [], "answer": "kiri dan kanan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_23", "type": "PG", "subject": "Seni Budaya", "text": "Berikut ini yang termasuk bahan utama dalam pembuatan makrame adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["cat air", "tali katun", "kertas gambar", "pensil warna"], "pairs": [], "answer": "tali katun", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_24", "type": "PG", "subject": "Seni Budaya", "text": "Alat yang digunakan untuk memotong tali saat membuat makrame adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["penggaris", "kuas", "gunting", "pensil"], "pairs": [], "answer": "gunting", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_25", "type": "PG", "subject": "Seni Budaya", "text": "Bahan pelengkap yang dapat digunakan dalam pembuatan karya makrame adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["manik-manik", "cat minyak", "krayon", "spidol"], "pairs": [], "answer": "manik-manik", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_26", "type": "PG", "subject": "Seni Budaya", "text": "<b>Alfajrin</b><b> membuat gambar taman. Ia menggambar dua pohon dengan ukuran yang sama di sisi kiri dan kanan rumah. Susunan tersebut membuat gambar terlihat seimbang. Prinsip komposisi yang digunakan </b><b>Alfajrin</b><b> adalah ....</b>", "mediaType": "none", "mediaUrl": "", "options": ["asimetris", "simetris", "terpusat", "ritme"], "pairs": [], "answer": "simetris", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_27", "type": "PG", "subject": "Seni Budaya", "text": "<b>Azzam</b><b> ingin membuat gambar hiasan dengan pola daun yang berulang. Namun, ia menggambar daun dengan jarak yang tidak teratur sehingga hasilnya terlihat kurang rapi. Hal yang sebaiknya dilakukan </b><b>Azzam</b><b> adalah ....</b>", "mediaType": "none", "mediaUrl": "", "options": ["menghapus seluruh gambar dan menggantinya dengan warna hitam", "memperbesar semua gambar daun", "mengatur pengulangan bentuk dan jarak daun secara teratur", "menggambar daun dengan bentuk berbeda-beda tanpa pola"], "pairs": [], "answer": "mengatur pengulangan bentuk dan jarak daun secara teratur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_28", "type": "PG", "subject": "Seni Budaya", "text": "<b>Fadil</b><b> ingin menggambar sebuah meja dan gelas yang berada di atasnya. Ia menggambar gelas lebih besar daripada meja sehingga terlihat tidak sesuai dengan keadaan sebenarnya. Kesalahan yang dilakukan </b><b>Fadil</b><b> berkaitan dengan prinsip ....</b>", "mediaType": "none", "mediaUrl": "", "options": ["ritme", "proporsi", "tekstur", "warna"], "pairs": [], "answer": "proporsi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_29", "type": "PG", "subject": "Seni Budaya", "text": "<b>Riswan</b><b> ingin membuat gantungan pot tanaman menggunakan teknik makrame. Ia memiliki tali katun, gunting, manik-manik, dan penggaris. Agar dapat menghasilkan karya yang kuat dan menarik, tindakan yang paling tepat adalah ....</b>", "mediaType": "none", "mediaUrl": "", "options": ["memotong tali tanpa mengukur panjangnya", "mengikat tali secara sembarangan tanpa pola", "mengukur tali, membuat simpul dengan benar, dan menambahkan hiasan seperlunya", "menempelkan semua tali menggunakan cat air"], "pairs": [], "answer": "mengukur tali, membuat simpul dengan benar, dan menambahkan hiasan seperlunya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261114_30", "type": "PG", "subject": "Seni Budaya", "text": "Kelompok siswa <b>SD</b><b> membuat hiasan dinding dari tali. Hasil karya mereka terlihat kurang rapi karena simpul yang dibuat tidak sama dan jarak antarbagian tidak teratur. Agar hasil karya menjadi lebih baik, mereka sebaiknya ....</b>", "mediaType": "none", "mediaUrl": "", "options": ["menggunakan tali sebanyak mungkin", "memperbaiki susunan simpul dan mengatur jarak setiap bagian dengan teratur", "mengganti semua tali dengan kertas", "menambahkan warna sebanyak-banyaknya tanpa memperbaiki simpul<br><b>SELAMAT MENGERJAKAN!</b><br>Jadilah siswa yang kreatif, teliti, dan selalu semangat berkarya."], "pairs": [], "answer": "memperbaiki susunan simpul dan mengatur jarak setiap bagian dengan teratur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_01", "type": "PG", "subject": "IPA SMP 8", "text": "Dalam sistem tata surya, terdapat planet yang memiliki ukuran paling besar, tersusun sebagian besar atas gas hidrogen dan helium, serta memiliki Bintik Merah Raksasa yang merupakan badai antisiklon abadi. Planet yang dimaksud adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Saturnus", "Jupiter", "Uranus", "Neptunus"], "pairs": [], "answer": "Jupiter", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_02", "type": "PG", "subject": "IPA SMP 8", "text": "Bumi bergerak mengelilingi Matahari pada orbitnya yang berbentuk elips dalam waktu sekitar 365¼ hari. Pergerakan Bumi ini dikenal sebagai revolusi Bumi yang secara langsung mengakibatkan terjadinya ....", "mediaType": "none", "mediaUrl": "", "options": ["pergantian siang dan malam secara teratur", "pembelokan arah angin di belahan Bumi", "perubahan lamanya waktu siang dan malam di berbagai belahan Bumi", "gerak semu harian benda-benda langit dari timur ke barat"], "pairs": [], "answer": "pembelokan arah angin di belahan Bumi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_03", "type": "PG", "subject": "IPA SMP 8", "text": "Efek rumah kaca sering disalahartikan sebagai fenomena yang sepenuhnya merugikan. Padahal, secara alami efek rumah kaca sangat diperlukan oleh makhluk hidup di Bumi karena berfungsi untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["menjaga suhu rata-rata permukaan Bumi tetap hangat sehingga layak huni", "menyaring seluruh radiasi sinar ultraviolet yang dipancarkan oleh Matahari", "mencegah masuknya meteorit berukuran kecil menembus lapisan atmosfer", "mempercepat proses pendinginan suhu permukaan Bumi pada malam hari"], "pairs": [], "answer": "menyaring seluruh radiasi sinar ultraviolet yang dipancarkan oleh Matahari", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_04", "type": "PG", "subject": "IPA SMP 8", "text": "Perhatikan urutan fase-fase Bulan berikut ini!<br>1. Bulan sabit awal<br>2. Bulan baru<br>3. Bulan purnama<br>4. Bulan kuartir pertama<br>5. Bulan cembung awal<br>Urutan fase Bulan yang benar dari awal siklus sinodis hingga purnama adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["2 – 1 – 5 – 4 – 3", "1 – 2 – 4 – 5 – 3", "2 – 4 – 1 – 5 – 3", "2 – 1 – 4 – 5 – 3"], "pairs": [], "answer": "1 – 2 – 4 – 5 – 3", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_05", "type": "PG", "subject": "IPA SMP 8", "text": "Peningkatan suhu rata-rata atmosfer Bumi dalam beberapa dekade terakhir dipicu oleh meningkatnya konsentrasi gas rumah kaca akibat pembakaran bahan bakar fosil. Gas rumah kaca yang memiliki kontribusi paling besar terhadap pemanasan global akibat aktivitas industri dan transportasi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["oksigen (O₂)", "karbon dioksida (CO₂)", "nitrogen (N₂)", "helium (He)"], "pairs": [], "answer": "karbon dioksida (CO₂)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_06", "type": "PG", "subject": "IPA SMP 8", "text": "Pertandingan sepak bola Liga Indonesia dijadwalkan disiarkan secara langsung dari Stadion Lukas Enembe, Jayapura (WIT) pada pukul 19.00 waktu setempat. Seorang siswa yang tinggal di Kota Bandung (WIB) ingin menonton pertandingan tersebut sejak menit awal. Pada pukul berapakah siswa tersebut harus menyalakan televisinya, dan fenomena apa yang mendasari perbedaan waktu tersebut?", "mediaType": "none", "mediaUrl": "", "options": ["Pukul 21.00 WIB, karena Bumi berevolusi mengelilingi Matahari dari barat ke timur.", "Pukul 18.00 WIB, karena kemiringan sumbu rotasi Bumi sebesar 23,5°.", "Pukul 17.00 WIB, karena Bumi berotasi pada porosnya dari barat ke timur.", "Pukul 19.00 WIB, karena letak Indonesia berada tepat di garis khatulistiwa."], "pairs": [], "answer": "Pukul 18.00 WIB, karena kemiringan sumbu rotasi Bumi sebesar 23,5°.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_07", "type": "PG", "subject": "IPA SMP 8", "text": "Pada bulan Desember, wilayah Australia bagian selatan mengalami musim panas dengan durasi siang hari yang lebih panjang daripada malam hari, sementara wilayah Jepang di belahan Bumi utara mengalami musim dingin. Kondisi ini terjadi karena ....", "mediaType": "none", "mediaUrl": "", "options": ["kutub selatan Bumi condong ke arah Matahari saat Bumi berevolusi dengan kemiringan sumbu 23,5°", "jarak antara Bumi dan Matahari pada bulan Desember berada pada titik terdekatnya (perihelion)", "kecepatan rotasi Bumi di belahan selatan lebih lambat dibandingkan belahan utara pada akhir tahun", "kutub utara Bumi menerima pancaran sinar Matahari secara tegak lurus pada bulan Desember"], "pairs": [], "answer": "jarak antara Bumi dan Matahari pada bulan Desember berada pada titik terdekatnya (perihelion)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_08", "type": "PG", "subject": "IPA SMP 8", "text": "Gerhana matahari total merupakan fenomena langka ketika piringan Matahari tertutup sepenuhnya oleh piringan Bulan bagi pengamat di wilayah tertentu di Bumi. Konfigurasi posisi benda langit dan bagian bayangan Bulan yang tepat saat peristiwa ini terjadi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Matahari – Bumi – Bulan berada pada satu garis lurus, dan pengamat berada di daerah penumbra", "Matahari – Bulan – Bumi berada pada satu garis lurus, dan pengamat berada di daerah umbra", "Bulan – Matahari – Bumi berada pada satu garis lurus, dan pengamat berada di daerah antumbra", "Matahari – Bulan – Bumi membentuk sudut 90°, dan pengamat berada di daerah umbra"], "pairs": [], "answer": "Matahari – Bulan – Bumi berada pada satu garis lurus, dan pengamat berada di daerah umbra", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_09", "type": "PG", "subject": "IPA SMP 8", "text": "Seorang nelayan mengamati bahwa ketinggian pasang air laut mencapai titik maksimum yang jauh lebih tinggi daripada hari-hari biasanya, diikuti surut yang sangat rendah. Berdasarkan pemahaman tentang interaksi gravitasi dalam sistem Bumi–Bulan–Matahari, fenomena pasang purnama (spring tide) ini terjadi ketika Bulan berada pada fase ....", "mediaType": "none", "mediaUrl": "", "options": ["kuartir pertama atau kuartir ketiga", "sabit awal atau sabit akhir", "cembung awal atau cembung akhir", "bulan baru atau bulan purnama"], "pairs": [], "answer": "sabit awal atau sabit akhir", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_10", "type": "PG", "subject": "IPA SMP 8", "text": "Jika kita mengamati Bulan dari malam ke malam menggunakan teleskop, fitur kawah dan dataran gelap (maria) yang terlihat dari permukaan Bumi selalu merupakan sisi yang sama. Penyebab utama terjadinya fenomena ini adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["periode rotasi Bulan pada porosnya sama dengan periode revolusinya mengelilingi Bumi", "Bulan tidak melakukan gerak rotasi pada porosnya selama mengelilingi Bumi", "gaya gravitasi Bumi mengunci posisi Bulan sehingga tidak dapat bergerak sama sekali", "kecepatan revolusi Bulan mengelilingi Bumi sama dengan kecepatan rotasi Bumi"], "pairs": [], "answer": "Bulan tidak melakukan gerak rotasi pada porosnya selama mengelilingi Bumi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_11", "type": "PG", "subject": "IPA SMP 8", "text": "Upaya menekan emisi gas rumah kaca tidak hanya berfokus pada sektor industri dan transportasi, tetapi juga sektor pertanian dan peternakan. Pengelolaan limbah kotoran ternak sapi yang menumpuk tanpa diolah dapat memperparah efek rumah kaca karena proses penguraian anaerobik menghasilkan gas ....", "mediaType": "none", "mediaUrl": "", "options": ["karbon monoksida (CO) yang merusak lapisan stratosfer", "klorofluorokarbon (CFC) yang memerangkap panas di atmosfer", "metana (CH₄) yang memiliki daya ikat panas jauh lebih kuat daripada CO₂", "sulfur dioksida (SO₂) yang memicu terjadinya hujan asam"], "pairs": [], "answer": "klorofluorokarbon (CFC) yang memerangkap panas di atmosfer", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_12", "type": "PG", "subject": "IPA SMP 8", "text": "Pemanasan global menyebabkan mencairnya lapisan es daratan di Greenland dan Antarktika dalam volume besar. Selain menaikkan permukaan air laut, masuknya air tawar dalam jumlah masif ke samudra dapat mengganggu keseimbangan iklim global karena ....", "mediaType": "none", "mediaUrl": "", "options": ["meningkatkan kadar garam (salinitas) air laut sehingga memicu penguapan ekstrem", "menurunkan salinitas air laut sehingga menghambat sirkulasi arus laut global (thermohaline)", "mempercepat pembekuan air laut di sekitar garis khatulistiwa pada malam hari", "mengurangi kemampuan lautan dalam memantulkan radiasi panas Matahari ke angkasa"], "pairs": [], "answer": "menurunkan salinitas air laut sehingga menghambat sirkulasi arus laut global (thermohaline)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_13", "type": "PG", "subject": "IPA SMP 8", "text": "Kota-kota besar di Indonesia mengalami peningkatan suhu udara perkotaan (urban heat island) dan polusi udara akibat tingginya penggunaan kendaraan bermotor pribadi. Strategi mitigasi paling efektif untuk menurunkan emisi karbon di sektor transportasi perkotaan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["mewajibkan penggunaan pendingin udara (AC) ramah lingkungan di setiap mobil pribadi", "memperlebar seluruh jalan raya agar kendaraan pribadi dapat melaju tanpa kemacetan", "mengganti bahan bakar bensin beroktan rendah menjadi bensin beroktan tinggi pada semua kendaraan", "mengembangkan sistem transportasi massal terintegrasi berbasis energi listrik dan jalur pedestrian"], "pairs": [], "answer": "memperlebar seluruh jalan raya agar kendaraan pribadi dapat melaju tanpa kemacetan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_14", "type": "PG", "subject": "IPA SMP 8", "text": "Penggunaan senyawa Klorofluorokarbon (CFC) pada lemari es dan pendingin ruangan lawas telah dilarang secara internasional melalui Protokol Montreal. Dampak utama pelepasan senyawa CFC ke lapisan stratosfer adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["bereaksi dengan molekul ozon (O₃) sehingga mengurangi kemampuan atmosfer menyerap sinar ultraviolet", "menghalangi pantulan sinar inframerah dari Bumi sehingga suhu troposfer turun drastis", "meningkatkan kadar oksigen di lapisan termosfer yang memicu badai geomagnetik", "membentuk awan tebal di stratosfer yang menghalangi cahaya tampak Matahari ke Bumi"], "pairs": [], "answer": "menghalangi pantulan sinar inframerah dari Bumi sehingga suhu troposfer turun drastis", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_15", "type": "PG", "subject": "IPA SMP 8", "text": "Seorang siswa di Kota Pontianak yang dilalui garis khatulistiwa melakukan pengamatan panjang bayangan tiang bendera tepat pada pukul 12.00 waktu setempat di tanggal-tanggal tertentu. Pada tanggal 21 Maret dan 23 September, tiang bendera tersebut hampir tidak memiliki bayangan karena ....", "mediaType": "none", "mediaUrl": "", "options": ["jarak antara Bumi dan Matahari berada pada titik terjauh (aphelion)", "Matahari tepat berada di garis balik utara (23,5° LU)", "posisi Matahari tepat berada di atas garis ekuator (khatulistiwa)", "kemiringan sumbu rotasi Bumi sedang berada pada sudut 0°"], "pairs": [], "answer": "Matahari tepat berada di garis balik utara (23,5° LU)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_16", "type": "PG", "subject": "IPA SMP 8", "text": "Perhatikan data anomali suhu permukaan laut (SPL) di Samudra Pasifik bagian tengah dan timur berikut ini!<br>• Tahun X: Anomali SPL sebesar +2,1°C (lebih hangat dari rata-rata normal).<br>• Tahun Y: Anomali SPL sebesar -1,8°C (lebih dingin dari rata-rata normal).<br>Berdasarkan data tersebut, dampak fenomena iklim yang paling tepat terjadi di sebagian besar wilayah Indonesia pada Tahun X beserta langkah adaptasi bagi petani adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Terjadi fenomena La Niña yang memicu curah hujan ekstrem; petani disarankan membuat saluran drainase dan menanam padi tahan rendaman.", "Terjadi fenomena El Niño yang memicu kemarau panjang dan kekeringan; petani disarankan beralih sementara ke tanaman palawija yang hemat air.", "Terjadi fenomena El Niño yang meningkatkan potensi banjir bandang; petani disarankan mempercepat masa panen sebelum puncak musim hujan.", "Terjadi fenomena La Niña yang menyebabkan gagal panen akibat kekeringan; petani disarankan membangun embung penampung air hujan."], "pairs": [], "answer": "Terjadi fenomena El Niño yang memicu kemarau panjang dan kekeringan; petani disarankan beralih sementara ke tanaman palawija yang hemat air.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_17", "type": "PG", "subject": "IPA SMP 8", "text": "Perhatikan ringkasan data pengamatan atmosfer dari stasiun pemantau global (Mauna Loa) berikut ini:<br>• Tahun 1980: Konsentrasi CO₂ = 338 ppm | Anomali Suhu Global = +0,26°C<br>• Tahun 2000: Konsentrasi CO₂ = 369 ppm | Anomali Suhu Global = +0,40°C<br>• Tahun 2020: Konsentrasi CO₂ = 414 ppm | Anomali Suhu Global = +1,02°C<br>Kesimpulan yang paling tepat berdasarkan analisis hubungan kedua variabel dalam data tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Kenaikan suhu global berbanding terbalik dengan konsentrasi gas karbon dioksida di atmosfer.", "Peningkatan konsentrasi CO₂ sebesar 31 ppm selalu menyebabkan kenaikan suhu tepat sebesar 0,14°C.", "Laju kenaikan anomali suhu global melambat setelah konsentrasi karbon dioksida melampaui 400 ppm.", "Peningkatan konsentrasi CO₂ berkorelasi positif dengan kenaikan anomali suhu global, dengan lonjakan suhu yang semakin tajam pada dua dekade terakhir."], "pairs": [], "answer": "Peningkatan konsentrasi CO₂ sebesar 31 ppm selalu menyebabkan kenaikan suhu tepat sebesar 0,14°C.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_18", "type": "PG", "subject": "IPA SMP 8", "text": "Fase bulan baru dan bulan purnama terjadi setiap sekitar 29,5 hari sekali. Namun, gerhana matahari maupun gerhana bulan tidak terjadi setiap bulan. Penyebab astronomis yang paling akurat untuk menjelaskan fenomena tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["bidang orbit Bulan mengelilingi Bumi membentuk sudut kemiringan sekitar 5° terhadap bidang ekliptika sehingga bayangan Bulan sering meleset dari Bumi", "ukuran diameter Bulan terlalu kecil dibandingkan diameter Bumi sehingga bayangan umbra Bulan jarang mencapai permukaan Bumi", "kecepatan revolusi Bulan berubah-ubah secara drastis setiap bulan akibat pengaruh gaya tarik planet Jupiter", "sumbu rotasi Bumi yang miring 23,5° menyebabkan posisi Bumi selalu bergeser menjauhi garis lurus Matahari–Bulan"], "pairs": [], "answer": "ukuran diameter Bulan terlalu kecil dibandingkan diameter Bumi sehingga bayangan umbra Bulan jarang mencapai permukaan Bumi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_19", "type": "PG", "subject": "IPA SMP 8", "text": "Pemerintah daerah di sebuah pulau kecil yang memiliki paparan sinar matahari sepanjang tahun dan hembusan angin laut yang stabil berencana mengganti pembangkit listrik tenaga diesel (PLTD) berbahan bakar solar untuk menekan emisi karbon. Evaluasi kebijakan transisi energi yang paling tepat untuk kondisi geografis wilayah tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Membangun Pembangkit Listrik Tenaga Uap (PLTU) berbahan bakar batu bara karena biaya operasionalnya paling murah bagi pulau kecil.", "Mempertahankan PLTD namun mengganti solar dengan biosolar campuran 10% karena tidak memerlukan investasi infrastruktur baru.", "Membangun sistem pembangkit listrik hibrida tenaga surya (PLTS) dan tenaga bayu (PLTB) yang dilengkapi baterai penyimpanan energi.", "Mengimpor listrik menggunakan kabel bawah laut sepanjang ratusan kilometer dari pulau utama yang masih menggunakan pembangkit berbahan bakar fosil."], "pairs": [], "answer": "Mempertahankan PLTD namun mengganti solar dengan biosolar campuran 10% karena tidak memerlukan investasi infrastruktur baru.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_20", "type": "PG", "subject": "IPA SMP 8", "text": "Pemutihan terumbu karang (coral bleaching) semakin sering dilaporkan terjadi di perairan tropis Indonesia. Peristiwa ini terjadi ketika hewan karang mengeluarkan alga simbiotik (zooxanthellae) dari jaringannya hingga karang tampak memutih dan rentan mati. Keterkaitan antara perubahan iklim global dengan fenomena ini adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Penurunan suhu air laut akibat mencairnya es kutub membunuh alga simbiotik yang hidup di dalam jaringan terumbu karang.", "Peningkatan suhu permukaan laut dan pengasaman laut akibat penyerapan CO₂ berlebih memicu stres fisiologis pada karang sehingga melepaskan zooxanthellae.", "Meningkatnya radiasi sinar ultraviolet akibat penipisan ozon mempercepat fotosintesis zooxanthellae hingga merusak struktur kapur karang.", "Kenaikan permukaan air laut menghalangi cahaya Matahari menembus dasar laut sehingga karang kekurangan nutrisi dari udara."], "pairs": [], "answer": "Peningkatan suhu permukaan laut dan pengasaman laut akibat penyerapan CO₂ berlebih memicu stres fisiologis pada karang sehingga melepaskan zooxanthellae.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_21", "type": "PG", "subject": "IPA SMP 8", "text": "Dalam kajian biologi, tubuh makhluk hidup multiseluler tersusun atas tingkatan struktur dari unit terkecil hingga membentuk individu utuh. Urutan hierarki organisasi kehidupan yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Sel → Organ → Jaringan → Sistem Organ → Organisme", "Jaringan → Sel → Organ → Sistem Organ → Organisme", "Sel → Jaringan → Organ → Sistem Organ → Organisme", "Sel → Jaringan → Sistem Organ → Organ → Organisme"], "pairs": [], "answer": "Jaringan → Sel → Organ → Sistem Organ → Organisme", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_22", "type": "PG", "subject": "IPA SMP 8", "text": "Sel otot jantung dan sel hati memiliki jumlah organel tertentu yang jauh lebih banyak dibandingkan sel lemak karena kedua sel tersebut membutuhkan energi dalam jumlah besar secara terus-menerus. Organel sel yang berfungsi sebagai tempat berlangsungnya respirasi seluler untuk menghasilkan energi (ATP) adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mitokondria", "Ribosom", "Badan Golgi", "Lisosom"], "pairs": [], "answer": "Ribosom", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_23", "type": "PG", "subject": "IPA SMP 8", "text": "Ketika mengamati preparat sel epitel pipi manusia dan sel daun Hydrilla di bawah mikroskop cahaya, struktur yang hanya ditemukan pada sel daun Hydrilla tetapi tidak dimiliki oleh sel epitel pipi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["membran sel dan sitoplasma", "inti sel (nukleus) dan mitokondria", "ribosom dan retikulum endoplasma", "dinding sel dan kloroplas"], "pairs": [], "answer": "inti sel (nukleus) dan mitokondria", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_24", "type": "PG", "subject": "IPA SMP 8", "text": "Makanan yang masuk ke dalam lambung akan mengalami pencernaan secara mekanis oleh otot dinding lambung serta pencernaan secara kimiawi dengan bantuan getah lambung. Enzim yang dihasilkan oleh kelenjar di dinding lambung beserta fungsinya yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Amilase, mengubah amilum menjadi maltosa", "Pepsin, memecah protein menjadi pepton", "Lipase, mengemulsikan lemak menjadi asam lemak", "Tripsin, mengubah pepton menjadi asam amino"], "pairs": [], "answer": "Pepsin, memecah protein menjadi pepton", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_25", "type": "PG", "subject": "IPA SMP 8", "text": "Proses metabolisme di dalam sel-sel tubuh menghasilkan zat sisa yang bersifat racun jika menumpuk. Organ ekskresi yang berfungsi menyaring darah untuk membuang sisa metabolisme berupa urea, kelebihan air, dan garam mineral dalam bentuk urine adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Hati", "Paru-paru", "Ginjal", "Kulit"], "pairs": [], "answer": "Paru-paru", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_26", "type": "PG", "subject": "IPA SMP 8", "text": "Alveolus pada paru-paru tersusun atas jaringan epitel pipih selapis yang sangat tipis serta dikelilingi oleh jaringan pembuluh darah kapiler yang rapat. Keterkaitan antara struktur jaringan penyusun alveolus tersebut dengan fungsinya adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["memperpendek jarak difusi sehingga pertukaran gas oksigen dan karbon dioksida berlangsung cepat dan efisien", "menahan tekanan udara yang sangat tinggi saat seseorang menahan napas dalam waktu lama", "menghasilkan lendir dalam jumlah banyak untuk menyaring debu dan bakteri yang masuk bersama udara", "memperkuat struktur paru-paru agar tidak mengempis saat fase ekspirasi berlangsung"], "pairs": [], "answer": "menahan tekanan udara yang sangat tinggi saat seseorang menahan napas dalam waktu lama", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_27", "type": "PG", "subject": "IPA SMP 8", "text": "Sistem peredaran darah manusia merupakan sistem peredaran darah ganda yang terdiri atas peredaran darah kecil dan peredaran darah besar. Urutan aliran darah pada sistem peredaran darah kecil yang benar adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bilik kiri → Aorta → Seluruh tubuh → Vena kava → Serambi kanan", "Bilik kanan → Vena pulmonalis → Paru-paru → Arteri pulmonalis → Serambi kiri", "Serambi kanan → Bilik kanan → Aorta → Paru-paru → Serambi kiri", "Bilik kanan → Arteri pulmonalis → Paru-paru → Vena pulmonalis → Serambi kiri"], "pairs": [], "answer": "Bilik kanan → Vena pulmonalis → Paru-paru → Arteri pulmonalis → Serambi kiri", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_28", "type": "PG", "subject": "IPA SMP 8", "text": "Saat seseorang menarik napas dalam-dalam menggunakan mekanisme pernapasan dada, terjadi serangkaian perubahan pada otot dan rongga dada. Mekanisme fase inspirasi pada pernapasan dada yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["otot antartulang rusuk relaksasi → tulang rusuk turun → volume rongga dada mengecil → udara masuk", "otot antartulang rusuk berkontraksi → tulang rusuk terangkat → volume rongga dada membesar → tekanan udara paru-paru mengecil → udara masuk", "otot diafragma berkontraksi → diafragma mendatar → tekanan udara rongga dada membesar → udara masuk", "otot antartulang rusuk berkontraksi → tulang rusuk turun → tekanan udara paru-paru membesar → udara keluar"], "pairs": [], "answer": "otot antartulang rusuk berkontraksi → tulang rusuk terangkat → volume rongga dada membesar → tekanan udara paru-paru mengecil → udara masuk", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_29", "type": "PG", "subject": "IPA SMP 8", "text": "Seorang siswa mengonsumsi suplemen vitamin C dosis tinggi melebihi kebutuhan harian tubuhnya. Kelebihan vitamin yang larut dalam air tersebut akan dibuang bersama urine melalui tahapan pembentukan urine di nefron ginjal, khususnya pada tahap augmentasi. Proses yang terjadi pada tahap augmentasi di tubulus kontortus distal adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["penyaringan sel-sel darah dan protein berukuran besar dari glomerulus ke kapsula Bowman", "penyerapan kembali seluruh glukosa dan asam amino yang masih dibutuhkan tubuh ke pembuluh darah", "penambahan zat-zat sisa yang tidak dibutuhkan tubuh seperti ion hidrogen (H⁺), kalium (K⁺), dan sisa obat/vitamin ke dalam urine sekunder", "penampungan sementara urine sesungguhnya sebelum dialirkan menuju ureter dan kandung kemih"], "pairs": [], "answer": "penyerapan kembali seluruh glukosa dan asam amino yang masih dibutuhkan tubuh ke pembuluh darah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_30", "type": "PG", "subject": "IPA SMP 8", "text": "Remaja yang gemar mengonsumsi makanan cepat saji (fast food), jarang makan sayur dan buah, serta kurang minum air putih sering mengalami gangguan pencernaan berupa feses yang keras dan sulit dikeluarkan (sembelit/konstipasi). Gangguan ini terjadi karena ....", "mediaType": "none", "mediaUrl": "", "options": ["kurangnya serat makanan menyebabkan gerakan peristaltik usus besar melambat sehingga penyerapan air dari sisa makanan terjadi secara berlebihan", "dinding lambung memproduksi asam klorida (HCl) secara berlebihan sehingga merusak lapisan mukosa usus halus", "infeksi bakteri pada usus besar menghambat penyerapan air sehingga sisa makanan menjadi terlalu padat", "kelenjar pankreas gagal menghasilkan enzim amilase dan lipase untuk mencerna karbohidrat serta lemak"], "pairs": [], "answer": "dinding lambung memproduksi asam klorida (HCl) secara berlebihan sehingga merusak lapisan mukosa usus halus", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_31", "type": "PG", "subject": "IPA SMP 8", "text": "Perhatikan karakteristik dua jenis pembuluh darah berikut ini:<br>• Pembuluh X: Dinding tebal dan elastis, letak agak tersembunyi di dalam, denyut terasa kuat, memiliki satu katup di pangkal jantung.<br>• Pembuluh Y: Dinding tipis dan kurang elastis, letak dekat permukaan kulit, denyut tidak terasa, memiliki banyak katup di sepanjang pembuluh.<br>Berdasarkan karakteristik tersebut, fungsi yang tepat untuk Pembuluh Y adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["mengalirkan darah kaya oksigen keluar dari bilik kiri jantung menuju seluruh jaringan tubuh", "mengalirkan darah bertekanan sangat tinggi dari jantung menuju kapiler di seluruh organ", "mengalirkan darah kaya oksigen dari bilik kanan jantung menuju paru-paru untuk pertukaran gas", "mengalirkan darah kembali menuju serambi jantung dengan bantuan kontraksi otot rangka dan katup pencegah aliran balik"], "pairs": [], "answer": "mengalirkan darah bertekanan sangat tinggi dari jantung menuju kapiler di seluruh organ", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_32", "type": "PG", "subject": "IPA SMP 8", "text": "Pada batang tumbuhan dikotil, terdapat jaringan pembuluh yang tersusun dalam berkas pengangkut. Apabila kulit batang tumbuhan dikotil dikelupas melingkar hingga menghilangkan jaringan floemnya, bagian atas sayatan akan membengkak setelah beberapa minggu karena ....", "mediaType": "none", "mediaUrl": "", "options": ["pengangkutan air dan garam mineral dari akar menuju daun terhenti total", "hasil fotosintesis dari daun tidak dapat diedarkan menuju bagian akar sehingga menumpuk di bagian atas sayatan", "jaringan xilem mengalami pertumbuhan sekunder yang tidak terkendali di bagian atas luka", "proses transpirasi pada daun meningkat drastis akibat terputusnya aliran hormon dari akar"], "pairs": [], "answer": "hasil fotosintesis dari daun tidak dapat diedarkan menuju bagian akar sehingga menumpuk di bagian atas sayatan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_33", "type": "PG", "subject": "IPA SMP 8", "text": "Penyakit batu ginjal ditandai dengan nyeri hebat pada pinggang bagian bawah dan kesulitan buang air kecil. Secara fisiologis, terbentuknya endapan kristal keras di dalam rongga ginjal atau saluran kemih paling sering dipicu oleh ....", "mediaType": "none", "mediaUrl": "", "options": ["infeksi virus yang menyerang glomerulus sehingga sel darah merah lolos ke dalam urine", "kerusakan sel beta pankreas yang menyebabkan kadar glukosa dalam darah meningkat drastis", "kebiasaan kurang minum air putih disertai konsumsi makanan tinggi kalsium, oksalat, atau asam urat yang memicu kristalisasi garam mineral", "penyumbatan saluran empedu oleh kolesterol sehingga zat warna empedu masuk ke peredaran darah"], "pairs": [], "answer": "kerusakan sel beta pankreas yang menyebabkan kadar glukosa dalam darah meningkat drastis", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_34", "type": "PG", "subject": "IPA SMP 8", "text": "Perokok aktif maupun perokok pasif yang terpapar asap rokok dalam jangka panjang sangat rentan mengalami bronkitis kronis dan infeksi saluran pernapasan berulang. Hal ini disebabkan oleh kandungan tar dan zat kimia berbahaya dalam asap rokok yang mengakibatkan ....", "mediaType": "none", "mediaUrl": "", "options": ["kelumpuhan dan kerusakan silia pada epitel trakea serta bronkus sehingga lendir dan debu gagal disapu keluar", "pelebaran alveoli secara permanen sehingga kapasitas total paru-paru meningkat melebihi batas normal", "peningkatan jumlah sel darah merah secara drastis yang menyumbat pembuluh kapiler di sekitar alveolus", "pengikatan gas oksigen secara permanen oleh hemoglobin sehingga jaringan tubuh kekurangan karbon dioksida"], "pairs": [], "answer": "pelebaran alveoli secara permanen sehingga kapasitas total paru-paru meningkat melebihi batas normal", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_35", "type": "PG", "subject": "IPA SMP 8", "text": "Hati merupakan kelenjar terbesar di dalam tubuh manusia yang berperan dalam sistem pencernaan sekaligus sistem ekskresi. Peran utama hati dalam membantu proses pencernaan makanan di usus dua belas jari (duodenum) adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["menghasilkan enzim lipase untuk memecah lemak secara kimiawi menjadi asam lemak dan gliserol", "menetralkan asam lambung menggunakan senyawa natrium bikarbonat sebelum makanan masuk ke usus halus", "menyerap sari-sari makanan berupa glukosa dan asam amino untuk diedarkan ke seluruh tubuh", "menghasilkan cairan empedu yang mengandung garam empedu untuk mengemulsikan lemak menjadi butiran-butiran halus"], "pairs": [], "answer": "menetralkan asam lambung menggunakan senyawa natrium bikarbonat sebelum makanan masuk ke usus halus", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_36", "type": "PG", "subject": "IPA SMP 8", "text": "Perhatikan data hasil pemeriksaan laboratorium sampel urine dari dua orang pasien berikut ini!<br><table style=\"border-collapse:collapse; width:100%; margin:8px 0; font-size:0.88rem;\"><tr><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Komponen Uji</th><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Nilai Normal</th><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Pasien A</th><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Pasien B</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Protein (Albumin)</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Negatif (-)</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Positif (++)</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Negatif (-)</td></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Glukosa</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Negatif (-)</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Negatif (-)</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Positif (+++)</td></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Warna Urine</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Kuning jernih</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Kuning keruh</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Kuning jernih</td></tr></table><br>Berdasarkan hasil uji laboratorium tersebut, analisis kelainan struktur nefron dan diagnosis yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Pasien A mengalami kerusakan pada tubulus kontortus proksimal sehingga gagal menyerap kembali protein; Pasien B mengalami infeksi pada kandung kemih.", "Pasien A mengalami kerusakan pada glomerulus (albuminuria) sehingga protein lolos saat filtrasi; Pasien B mengalami gangguan reabsorpsi glukosa atau diabetes melitus.", "Pasien A mengalami kelebihan hormon insulin dalam darah; Pasien B mengalami kerusakan pada lengkung Henle sehingga gagal menyerap air.", "Pasien A dan Pasien B sama-sama mengalami penyumbatan pada ureter akibat endapan batu kalsium oksalat."], "pairs": [], "answer": "Pasien A mengalami kerusakan pada glomerulus (albuminuria) sehingga protein lolos saat filtrasi; Pasien B mengalami gangguan reabsorpsi glukosa atau diabetes melitus.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_37", "type": "PG", "subject": "IPA SMP 8", "text": "Seorang pekerja kantoran berusia 40 tahun memiliki kebiasaan mengonsumsi makanan tinggi lemak jenuh dan kolesterol, merokok, serta jarang berolahraga. Hasil pemeriksaan medis menunjukkan adanya penumpukan plak lemak pada dinding dalam arteri koroner (aterosklerosis). Evaluasi dampak jangka panjang kondisi tersebut terhadap kinerja jantung dan sistem organ lainnya adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Elastisitas arteri meningkat sehingga tekanan darah menurun drastis dan menyebabkan pembengkakan pada pembuluh vena kaki.", "Aliran darah menuju paru-paru terhenti sepenuhnya sehingga tubuh beralih menggunakan respirasi anaerob secara permanen.", "Lumen arteri menyempit sehingga suplai oksigen dan nutrisi ke otot jantung berkurang drastis, memicu nyeri dada (angina) hingga risiko serangan jantung (infark miokard).", "Jantung memompa darah lebih lambat untuk menghemat energi sehingga kadar oksigen di otak meningkat tajam."], "pairs": [], "answer": "Aliran darah menuju paru-paru terhenti sepenuhnya sehingga tubuh beralih menggunakan respirasi anaerob secara permanen.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_38", "type": "PG", "subject": "IPA SMP 8", "text": "Seorang pasien didiagnosis menderita peradangan hati (hepatitis) akut yang menyebabkan pembengkakan pada jaringan hati dan penyumbatan saluran empedu. Dokter menyarankan pasien tersebut untuk membatasi konsumsi makanan berlemak (seperti gorengan dan santan) selama masa pemulihan. Alasan ilmiah di balik saran medis tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["gangguan sekresi cairan empedu ke usus halus menghambat proses emulsifikasi lemak sehingga lemak sulit dicerna oleh enzim lipase dan memicu mual serta diare berlemak", "hati tidak mampu memproduksi enzim pepsin dan tripsin sehingga lemak akan menumpuk dan merusak dinding lambung", "penyumbatan saluran empedu menyebabkan asam lambung naik ke kerongkongan setiap kali pasien mengonsumsi makanan berlemak", "jaringan hati yang meradang akan mengubah lemak menjadi zat racun amonia yang langsung merusak sel-sel saraf otak"], "pairs": [], "answer": "hati tidak mampu memproduksi enzim pepsin dan tripsin sehingga lemak akan menumpuk dan merusak dinding lambung", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_39", "type": "PG", "subject": "IPA SMP 8", "text": "Seorang ahli gizi melakukan uji kandungan nutrisi pada empat jenis bahan makanan (P, Q, R, dan S) untuk menyusun menu diet bagi pasien penderita diabetes melitus tipe 2 yang memerlukan asupan protein tinggi namun harus membatasi karbohidrat sederhana (gula). Berikut adalah hasil pengujiannya:<br><table style=\"border-collapse:collapse; width:100%; margin:8px 0; font-size:0.88rem;\"><tr><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Bahan Makanan</th><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Uji Lugol (Amilum)</th><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Uji Benedict (Glukosa)</th><th style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Uji Biuret (Protein)</th></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">P</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Biru kehitaman</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Merah bata</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Biru muda</td></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Q</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Cokelat kekuningan</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Biru muda</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Ungu pekat</td></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">R</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Biru kehitaman</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Hijau kekuningan</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Ungu muda</td></tr><tr><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">S</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Cokelat kekuningan</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Merah bata</td><td style=\"border:1px solid #cbd5e1; padding:6px 8px; text-align:left;\">Biru muda</td></tr></table><br>Berdasarkan data uji bahan makanan tersebut, pilihan bahan makanan yang paling tepat direkomendasikan sebagai sumber nutrisi utama pasien adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bahan P, karena mengandung amilum dan glukosa tinggi sebagai sumber energi instan", "Bahan S, karena bebas dari amilum dan protein sehingga tidak membebani kerja ginjal", "Bahan R, karena mengandung kombinasi seimbang antara glukosa, amilum, dan sedikit protein", "Bahan Q, karena terbukti mengandung protein tinggi (uji Biuret ungu pekat) serta bebas dari amilum dan glukosa"], "pairs": [], "answer": "Bahan S, karena bebas dari amilum dan protein sehingga tidak membebani kerja ginjal", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261101_08_40", "type": "PG", "subject": "IPA SMP 8", "text": "Para atlet lari jarak jauh sering melakukan pemusatan latihan (<i>training camp</i>) di wilayah dataran tinggi (seperti Pangalengan atau Dieng) yang memiliki tekanan parsial oksigen lebih rendah dibandingkan dataran rendah. Setelah beberapa minggu berlatih di dataran tinggi, tubuh atlet mengalami aklimatisasi fisiologis yang meningkatkan performa mereka saat bertanding kembali di dataran rendah. Mekanisme adaptasi antara sistem pernapasan dan sistem peredaran darah yang terjadi pada atlet tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["ukuran alveolus paru-paru membesar dua kali lipat sehingga atlet tidak perlu bernapas saat berlari cepat di dataran rendah", "hipoksia ringan merangsang ginjal memproduksi hormon eritropoietin yang memicu sumsum tulang meningkatkan produksi sel darah merah (eritrosit) dan hemoglobin sehingga kapasitas pengangkutan oksigen meningkat", "frekuensi denyut jantung menurun secara permanen sehingga darah mengalir lebih lambat dan oksigen lebih banyak diserap oleh jaringan otot", "pembuluh darah arteri berubah struktur menjadi lebih tipis seperti vena agar pertukaran oksigen dapat terjadi langsung di sepanjang pembuluh darah"], "pairs": [], "answer": "hipoksia ringan merangsang ginjal memproduksi hormon eritropoietin yang memicu sumsum tulang meningkatkan produksi sel darah merah (eritrosit) dan hemoglobin sehingga kapasitas pengangkutan oksigen meningkat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_01", "type": "PG", "subject": "Informatika SMP 8", "text": "Dalam pengolahan data, tabel digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["memperindah tampilan komputer", "mengorganisasi data agar mudah dibaca dan dianalisis", "menghapus data yang tidak diperlukan", "mengganti semua data menjadi gambar"], "pairs": [], "answer": "mengorganisasi data agar mudah dibaca dan dianalisis", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_02", "type": "PG", "subject": "Informatika SMP 8", "text": "Saat membuat tabel di Microsoft Excel, langkah yang tepat agar data dapat diubah menjadi tabel adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["memblok seluruh data, kemudian menggunakan fitur Table", "menghapus seluruh data, kemudian membuat grafik", "mencetak data terlebih dahulu", "membuat grafik sebelum memasukkan data"], "pairs": [], "answer": "memblok seluruh data, kemudian menggunakan fitur Table", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_03", "type": "PG", "subject": "Informatika SMP 8", "text": "Pada fitur Table di Microsoft Excel, kolom bertipe angka seperti kolom Jumlah memiliki pilihan pengurutan ....", "mediaType": "none", "mediaUrl": "", "options": ["dari A ke Z", "hanya dari terkecil ke terbesar", "dari terkecil ke terbesar atau dari terbesar ke terkecil", "hanya berdasarkan warna sel"], "pairs": [], "answer": "dari terkecil ke terbesar atau dari terbesar ke terkecil", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_04", "type": "PG", "subject": "Informatika SMP 8", "text": "Fungsi tanda sama dengan (=) di awal rumus adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["menghapus data yang telah dimasukkan pada lembar kerja", "memberi warna sel", "menandakan bahwa isi sel adalah perintah yang harus dihitung", "mengunci sel yang akan dihitung"], "pairs": [], "answer": "menandakan bahwa isi sel adalah perintah yang harus dihitung", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_05", "type": "PG", "subject": "Informatika SMP 8", "text": "Perhatikan data jumlah keaktifan murid kelas VII berikut!<br>Hasil rumus =SUM(C2:C5) adalah ....", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0034.jpg", "options": ["39", "46", "51", "58"], "pairs": [], "answer": "58", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_06", "type": "PG", "subject": "Informatika SMP 8", "text": "Perhatikan data jumlah keaktifan murid kelas VII berikut!<br>Hasil rumus =COUNT(C2:C5) adalah ....", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0034.jpg", "options": ["1", "2", "3", "4"], "pairs": [], "answer": "4", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_07", "type": "PG", "subject": "Informatika SMP 8", "text": "Perbedaan fungsi SUMIF dan SUMIFS adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["SUMIF memiliki satu kondisi, sedangkan SUMIFS dapat memiliki lebih dari satu kondisi", "SUMIF memiliki lebih dari satu kondisi, sedangkan SUMIFS hanya memiliki satu kondisi", "SUMIF menghitung banyak data, sedangkan SUMIFS menjumlahkan data", "keduanya sama persis dan tidak ada perbedaan"], "pairs": [], "answer": "SUMIF memiliki satu kondisi, sedangkan SUMIFS dapat memiliki lebih dari satu kondisi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_08", "type": "PG", "subject": "Informatika SMP 8", "text": "Perhatikan data jumlah keaktifan murid kelas VII berikut!<br>Hasil rumus =SUMIF(B2:B5;“Adhi”;C2:C5) adalah ....", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0034.jpg", "options": ["39", "46", "51", "58"], "pairs": [], "answer": "51", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_09", "type": "PG", "subject": "Informatika SMP 8", "text": "Perhatikan data jumlah keaktifan murid kelas VII berikut!<br>Untuk mengetahui banyaknya data pada bulan Januari, rumus yang tepat adalah ....", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0034.jpg", "options": ["=SUMIF(B2:B5;“Adhi”;C2:C5)", "=SUMIF(B2:B5;“Januari”;C2:C5)", "=COUNT(B2:B5;“Januari”)", "=COUNTIF(A2:A5;“Januari”)"], "pairs": [], "answer": "=COUNTIF(A2:A5;“Januari”)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_10", "type": "PG", "subject": "Informatika SMP 8", "text": "Fungsi pencarian data pada lembar kerja terdiri atas dua kelompok, yaitu fungsi lookup dan fungsi ....", "mediaType": "none", "mediaUrl": "", "options": ["reference, seperti MATCH", "pivot table", "chart", "filter"], "pairs": [], "answer": "reference, seperti MATCH", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_11", "type": "PG", "subject": "Informatika SMP 8", "text": "Fungsi INDEX digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["mencari posisi suatu data dalam grafik di Microsoft Excel", "mengambil isi sel berdasarkan nomor baris dan/atau kolom", "menghitung rata-rata", "menghapus data duplikat"], "pairs": [], "answer": "mengambil isi sel berdasarkan nomor baris dan/atau kolom", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_12", "type": "PG", "subject": "Informatika SMP 8", "text": "Perhatikan tabel berikut.<br>Jika terdapat data yang berbentuk seperti tabel di atas, rumus yang digunakan untuk pencarian data yang sesuai adalah ....", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0035.jpg", "options": ["VLOOKUP", "HLOOKUP", "MATCH", "INDEX"], "pairs": [], "answer": "HLOOKUP", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_13", "type": "PG", "subject": "Informatika SMP 8", "text": "Perhatikan rumus =VLOOKUP(A2;D1:F11;2;FALSE). Angka 2 pada rumus tersebut menunjukkan ....", "mediaType": "none", "mediaUrl": "", "options": ["kolom ke-2 dari table array yang hasilnya akan ditampilkan", "baris ke-2 dari table array yang hasilnya akan ditampilkan", "jumlah data yang dicari ada dua", "nilai yang dicari berada pada sel ke-2"], "pairs": [], "answer": "kolom ke-2 dari table array yang hasilnya akan ditampilkan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_14", "type": "PG", "subject": "Informatika SMP 8", "text": "Perhatikan tabel berikut.<br>Hasil dari =INDEX(C2:C6;3) adalah ....", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0036.jpg", "options": ["1500", "3000", "4000", "5000"], "pairs": [], "answer": "3000", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_15", "type": "PG", "subject": "Informatika SMP 8", "text": "Perhatikan tabel berikut.<br>Hasil dari =MATCH(“K03”;A2:A6;0) adalah ....", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0036.jpg", "options": ["2", "3", "4", "#N/A"], "pairs": [], "answer": "3", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_16", "type": "PG", "subject": "Informatika SMP 8", "text": "Rudi akan menyalin rumus VLOOKUP ke sepuluh sel di bawahnya. Agar range tabel pencarian tidak bergeser, Rudi harus ....", "mediaType": "none", "mediaUrl": "", "options": ["mengetik ulang rumus pada setiap sel", "memakai alamat absolut pada range tabel, misalnya $D$1:$F$11", "mengurutkan data dari terbesar ke terkecil", "mengganti FALSE dengan TRUE"], "pairs": [], "answer": "memakai alamat absolut pada range tabel, misalnya $D$1:$F$11", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_17", "type": "PG", "subject": "Informatika SMP 8", "text": "Perhatikan tabel berikut.<br>Rumus yang tepat untuk memilih nama barang urutan ke-3 pada data tersebut adalah ....", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0036.jpg", "options": ["=CHOOSE(3;B2;B3;B4;B5;B6)", "=CHOOSE(2;B2;B3;B4;B5;B6)", "=INDEX(3;B2;B3;B4;B5;B6)", "=INDEX(3;A2;A3;A4;A5;A6)"], "pairs": [], "answer": "=CHOOSE(3;B2;B3;B4;B5;B6)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_18", "type": "PG", "subject": "Informatika SMP 8", "text": "Perhatikan tabel berikut.<br>Jika kode barang yang dicari, yaitu B03, terdapat pada sel E2, rumus yang tepat untuk mencari Nama Barang adalah ....", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0037.jpg", "options": ["=VLOOKUP(E2;A2:C5;2;FALSE)", "=VLOOKUP(E2;A2:C5;3;FALSE)", "=HLOOKUP(E2;A2:C5;2;FALSE)", "=VLOOKUP(A2;E2:C5;2;FALSE)"], "pairs": [], "answer": "=VLOOKUP(E2;A2:C5;2;FALSE)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_19", "type": "PG", "subject": "Informatika SMP 8", "text": "Perhatikan tabel berikut.<br>Jika kode B03 yang akan dicari berada pada sel E2, rumus untuk mencari harga adalah ....", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0035.jpg", "options": ["=HLOOKUP(E2;A1:D3;2;FALSE)", "=HLOOKUP(E2;A1:D3;3;FALSE)", "=VLOOKUP(E2;A1:D3;3;FALSE)", "=VLOOKUP(E2;A1:D3;2;FALSE)"], "pairs": [], "answer": "=HLOOKUP(E2;A1:D3;3;FALSE)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_20", "type": "PG", "subject": "Informatika SMP 8", "text": "Rumus =VLOOKUP(“JAM”;D1:F11;2;FALSE) menghasilkan #N/A. Penyebab yang paling mungkin adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["kode JAM tidak ditemukan pada kolom paling kiri tabel pencarian", "nomor kolom yang diminta bernilai 0", "fungsi VLOOKUP hanya dapat mencari angka", "tabel pencarian belum diberi warna"], "pairs": [], "answer": "kode JAM tidak ditemukan pada kolom paling kiri tabel pencarian", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_21", "type": "PG", "subject": "Informatika SMP 8", "text": "Jenis grafik yang menampilkan kontribusi setiap nilai terhadap keseluruhan dan hanya dapat dipakai untuk satu kelompok data adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["grafik garis (line chart)", "grafik lingkaran (pie chart)", "grafik kolom (column chart)", "grafik batang (bar chart)"], "pairs": [], "answer": "grafik lingkaran (pie chart)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_22", "type": "PG", "subject": "Informatika SMP 8", "text": "Perhatikan grafik berikut!<br>Grafik tersebut merupakan grafik kolom. Informasi yang dapat diketahui dari grafik tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["perbandingan jumlah murid untuk setiap ekstrakurikuler", "jumlah keseluruhan murid yang mengikuti ekstrakurikuler", "tren perubahan data pada setiap ekstrakurikuler selama setahun", "jumlah murid yang mengikuti ekstrakurikuler futsal terhadap keseluruhan murid"], "pairs": [], "answer": "perbandingan jumlah murid untuk setiap ekstrakurikuler", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_23", "type": "PG", "subject": "Informatika SMP 8", "text": "Seorang siswa memiliki data nilai dan ingin membuat grafik untuk membandingkan nilai setiap siswa. Urutan pekerjaan yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["membuat grafik → memasukkan data → membuat tabel", "memasukkan dan menyusun data → membuat tabel → memilih data → membuat grafik", "membuat grafik → menggunakan VLOOKUP → memasukkan data", "menggunakan HLOOKUP → membuat grafik → memasukkan data"], "pairs": [], "answer": "memasukkan dan menyusun data → membuat tabel → memilih data → membuat grafik", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_24", "type": "PG", "subject": "Informatika SMP 8", "text": "Jejak data yang tertinggal ketika seseorang menggunakan internet disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["firewall", "jaringan lokal", "jejak digital", "perangkat keras"], "pairs": [], "answer": "jejak digital", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_25", "type": "PG", "subject": "Informatika SMP 8", "text": "Jejak digital pasif adalah jejak yang ....", "mediaType": "none", "mediaUrl": "", "options": ["sengaja dibagikan pengguna melalui unggahan", "hanya muncul pada media tradisional", "dapat dihapus total tanpa ada sisa", "ditinggalkan tanpa disadari pengguna, misalnya alamat IP dan riwayat pencarian"], "pairs": [], "answer": "ditinggalkan tanpa disadari pengguna, misalnya alamat IP dan riwayat pencarian", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_26", "type": "PG", "subject": "Informatika SMP 8", "text": "Contoh jejak digital aktif adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["server mencatat alamat IP kunjungan pengguna", "riwayat pencarian yang tersimpan otomatis", "lokasi yang terekam saat berselancar", "mengunggah foto ke media social"], "pairs": [], "answer": "mengunggah foto ke media social", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_27", "type": "PG", "subject": "Informatika SMP 8", "text": "Salah satu alasan jejak digital perlu dijaga adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["jejak digital hanya berguna untuk menambah kuota internet", "jejak digital tidak dapat disalin oleh orang lain", "jejak digital dapat menentukan reputasi profil digital seseorang", "jejak digital tidak memengaruhi reputasi di dunia nyata"], "pairs": [], "answer": "jejak digital dapat menentukan reputasi profil digital seseorang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_28", "type": "PG", "subject": "Informatika SMP 8", "text": "Jejak digital yang sudah tersebar luas sulit dilindungi karena data tersebut ....", "mediaType": "none", "mediaUrl": "", "options": ["otomatis terhapus setelah satu hari", "hanya tersimpan di perangkat sendiri", "tidak dapat dilihat oleh siapa pun", "dapat disalin dan disebarluaskan oleh orang lain"], "pairs": [], "answer": "dapat disalin dan disebarluaskan oleh orang lain", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_29", "type": "PG", "subject": "Informatika SMP 8", "text": "Dito akan mengisi formulir online di sebuah situs. Agar lebih aman, Dito sebaiknya memastikan alamat situs tersebut diawali ....", "mediaType": "none", "mediaUrl": "", "options": ["https://", "http:// tanpa huruf s", "ftp://", "www saja"], "pairs": [], "answer": "https://", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_30", "type": "PG", "subject": "Informatika SMP 8", "text": "Siska menyadari bahwa ia terlalu sering membagikan alamat rumah dan nama sekolah, serta masih memiliki akun lama yang jarang dipakai. Langkah yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["menghapus atau menonaktifkan akun yang jarang dipakai dan mengurangi berbagi informasi pribadi", "menambah unggahan agar semua akun tetap aktif", "mengganti nama akun saja", "membiarkan karena unggahan lama otomatis hilang"], "pairs": [], "answer": "menghapus atau menonaktifkan akun yang jarang dipakai dan mengurangi berbagi informasi pribadi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_31", "type": "PG", "subject": "Informatika SMP 8", "text": "Informasi yang secara fakta tidak benar dan dapat menyesatkan pembacanya disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["berita bohong (hoaks)", "opini pribadi", "berita utama", "iklan layanan Masyarakat"], "pairs": [], "answer": "berita bohong (hoaks)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_32", "type": "PG", "subject": "Informatika SMP 8", "text": "Empat ruang lingkup etika bermedia digital adalah kesadaran, tanggung jawab, integritas, dan ....", "mediaType": "none", "mediaUrl": "", "options": ["kecepatan", "popularitas", "anonimitas", "Kebajikan"], "pairs": [], "answer": "Kebajikan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_33", "type": "PG", "subject": "Informatika SMP 8", "text": "Perbedaan paling penting antara media sosial dan media tradisional, seperti televisi dan koran, terletak pada ....", "mediaType": "none", "mediaUrl": "", "options": ["media sosial hanya berhubungan dari satu sumber ke banyak penerima", "media sosial tidak memerlukan perangkat apa pun", "media tradisional selalu memiliki jangkauan lebih luas", "sifat interaktifnya, yaitu pengguna dapat berdialog dan berbalas komentar"], "pairs": [], "answer": "sifat interaktifnya, yaitu pengguna dapat berdialog dan berbalas komentar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_34", "type": "PG", "subject": "Informatika SMP 8", "text": "Dina ingin mengetahui dari mana sebuah foto yang dikaitkan dengan peristiwa terbaru berasal. Alat yang dapat ia gunakan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["aplikasi pengolah angka", "aplikasi pemutar musik", "kamera ponsel", "pencarian gambar, seperti Google Images"], "pairs": [], "answer": "pencarian gambar, seperti Google Images", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_35", "type": "PG", "subject": "Informatika SMP 8", "text": "Rina menerima pesan berantai berisi berita mengejutkan dari sumber yang belum pernah ia dengar. Langkah awal yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["memeriksa alamat web dan mencari liputan di media lain atau situs pengecek berita, seperti turnbackhoax.id", "segera meneruskan pesan ke grup agar semua orang tahu dan berita menjadi viral di media social", "mempercayainya karena banyak yang sudah membagikan", "membalas pesan dengan menyertakan data pribadi"], "pairs": [], "answer": "memeriksa alamat web dan mencari liputan di media lain atau situs pengecek berita, seperti turnbackhoax.id", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_36", "type": "PG", "subject": "Informatika SMP 8", "text": "Perundungan di dunia maya yang dilakukan dengan memakai media digital disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["hacking", "cyberbullying", "phishing", "spamming"], "pairs": [], "answer": "cyberbullying", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_37", "type": "PG", "subject": "Informatika SMP 8", "text": "Berikut ini yang merupakan contoh cyberbullying adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["mengirim ucapan selamat ulang tahun", "membagikan materi pelajaran kepada teman", "menyebarkan foto memalukan seseorang di media sosial", "melaporkan komentar kasar kepada pihak aplikasi"], "pairs": [], "answer": "menyebarkan foto memalukan seseorang di media sosial", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_38", "type": "PG", "subject": "Informatika SMP 8", "text": "Perbedaan cyberbullying dengan bullying di dunia nyata adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["perundung dapat anonim dan dapat beraksi setiap saat tanpa batas lokasi", "perundung selalu berhadapan langsung dengan korban", "korban mudah mencari tempat aman untuk melarikan diri", "perundungan tidak meninggalkan jejak apa pun"], "pairs": [], "answer": "perundung dapat anonim dan dapat beraksi setiap saat tanpa batas lokasi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_39", "type": "PG", "subject": "Informatika SMP 8", "text": "Sahabat Lia dirundung lewat kolom komentar media sosial. Langkah yang paling tepat untuk membantunya adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["membalas komentar tersebut dengan kata-kata kasar", "menyarankan berhenti memakai internet selamanya", "membiarkan saja sampai perundung berhenti sendiri", "menyarankan tidak membalas, menyimpan bukti, memblokir perundung, dan melapor kepada guru atau orang tua"], "pairs": [], "answer": "menyarankan tidak membalas, menyimpan bukti, memblokir perundung, dan melapor kepada guru atau orang tua", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261104_08_40", "type": "PG", "subject": "Informatika SMP 8", "text": "Di sebuah grup game online, beberapa pemain terus mengejek Dika dan mengucilkannya. Beberapa pemain lain hanya ikut tertawa. Dika merasa tertekan, padahal pelaku menyebutnya “hanya bercanda”. Evaluasi yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["kejadian itu hanya candaan karena pelaku merasa bercanda", "kejadian itu cyberbullying; Dika sebaiknya menyimpan bukti dan melapor kepada guru atau orang tua, sedangkan saksi tidak boleh membiarkan atau ikut menertawakan", "Dika sebaiknya berhenti memakai internet selamanya", "saksi sebaiknya ikut bergabung agar tidak menjadi korban berikutnya"], "pairs": [], "answer": "kejadian itu cyberbullying; Dika sebaiknya menyimpan bukti dan melapor kepada guru atau orang tua, sedangkan saksi tidak boleh membiarkan atau ikut menertawakan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_01", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "What do you say when you meet your teacher in the morning?", "mediaType": "none", "mediaUrl": "", "options": ["Good night", "Good morning", "Goodbye", "Good evening"], "pairs": [], "answer": "Good morning", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_02", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "You want to enter the classroom. What do you say?", "mediaType": "none", "mediaUrl": "", "options": ["May I come in?", "May I sleep?", "Thank you", "Good night"], "pairs": [], "answer": "May I come in?", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_03", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "&quot;Please open your book!&quot; means ....", "mediaType": "none", "mediaUrl": "", "options": ["Tutup bukumu", "Baca bukumu", "Bukalah bukumu", "Simpan bukumu"], "pairs": [], "answer": "Bukalah bukumu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_04", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "What do you say when you do not understand the lesson?", "mediaType": "none", "mediaUrl": "", "options": ["I am happy", "I don&#x27;t understand", "I am hungry", "Thank you"], "pairs": [], "answer": "I don&#x27;t understand", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_05", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "Your teacher is explaining the lesson. You should ....", "mediaType": "none", "mediaUrl": "", "options": ["Sleep", "Talk loudly", "Listen carefully", "Play"], "pairs": [], "answer": "Listen carefully", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_06", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "&quot;Be quiet, please!&quot; means ....", "mediaType": "none", "mediaUrl": "", "options": ["Tolong diam", "Tolong berdiri", "Tolong duduk", "Tolong keluar"], "pairs": [], "answer": "Tolong diam", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_07", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "What do you say when you need help?", "mediaType": "none", "mediaUrl": "", "options": ["Please help me", "Good night", "See you", "I am fine"], "pairs": [], "answer": "Please help me", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_08", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "The teacher says, &quot;Stand up, please!&quot; Students should ....", "mediaType": "none", "mediaUrl": "", "options": ["Sit down", "Stand up", "Go home", "Open the book"], "pairs": [], "answer": "Stand up", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_09", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "What do you say when you want to go to the toilet?", "mediaType": "none", "mediaUrl": "", "options": ["May I go to the toilet?", "May I read a book?", "Can you sit down?", "Good morning"], "pairs": [], "answer": "May I go to the toilet?", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_10", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "&quot;Raise your hand!&quot; means ....", "mediaType": "none", "mediaUrl": "", "options": ["Turunkan tanganmu", "Angkat tanganmu", "Cuci tanganmu", "Lipat tanganmu"], "pairs": [], "answer": "Turunkan tanganmu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_11", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "If you want your teacher to repeat something, you say ....", "mediaType": "none", "mediaUrl": "", "options": ["Can you repeat, please?", "I am sleepy", "Thank you", "Goodbye"], "pairs": [], "answer": "Can you repeat, please?", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_12", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "The teacher says, &quot;Close your book!&quot; It means ....", "mediaType": "none", "mediaUrl": "", "options": ["Buka bukumu", "Tutup bukumu", "Tulis bukumu", "Beli bukumu"], "pairs": [], "answer": "Tutup bukumu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_13", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "What do you say after receiving help?", "mediaType": "none", "mediaUrl": "", "options": ["Sorry", "Thank you", "Goodbye", "Good night"], "pairs": [], "answer": "Thank you", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_14", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "&quot;Sit down, please!&quot; means ....", "mediaType": "none", "mediaUrl": "", "options": ["Silakan duduk", "Silakan berdiri", "Silakan berlari", "Silakan pulang"], "pairs": [], "answer": "Silakan duduk", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_15", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "When the teacher says, &quot;Listen, please!&quot; students should ....", "mediaType": "none", "mediaUrl": "", "options": ["Speak", "Run", "Listen", "Sleep"], "pairs": [], "answer": "Listen", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_16", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "The weather is ....", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0038.jpg", "options": ["Rainy", "Sunny", "Stormy", "Foggy"], "pairs": [], "answer": "Stormy", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_17", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "What is the weather?", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0039.jpg", "options": ["Sunny", "Windy", "Rainy", "Hot"], "pairs": [], "answer": "Rainy", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_18", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "&quot;Cloudy&quot; means ....", "mediaType": "none", "mediaUrl": "", "options": ["Berawan", "Cerah", "Panas", "Bersalju"], "pairs": [], "answer": "Berawan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_19", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "When the weather is very cold, we feel ....", "mediaType": "image", "mediaUrl": "assets/soal/20261106-08/image1.jpeg", "options": ["Hot", "Cold", "Happy", "Thirsty"], "pairs": [], "answer": "Cold", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_20", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "&quot;Windy&quot; means ....", "mediaType": "none", "mediaUrl": "", "options": ["Hujan", "Berangin", "Panas", "Bersalju"], "pairs": [], "answer": "Berangin", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_21", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "What is the English word for &quot;panas&quot;?", "mediaType": "none", "mediaUrl": "", "options": ["Cold", "Hot", "Rainy", "Cloudy"], "pairs": [], "answer": "Hot", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_22", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "How do you ask about the weather?", "mediaType": "none", "mediaUrl": "", "options": ["How old are you?", "What is your name?", "How is the weather?", "Where do you live?"], "pairs": [], "answer": "How is the weather?", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_23", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "The answer to &quot;How is the weather?&quot; is ....", "mediaType": "none", "mediaUrl": "", "options": ["I am twelve", "It is sunny", "My name is Ana", "I am fine"], "pairs": [], "answer": "It is sunny", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_24", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "Which one is a season?", "mediaType": "none", "mediaUrl": "", "options": ["Monday", "January", "Summer", "Morning"], "pairs": [], "answer": "Summer", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_25", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "How many season in this world?", "mediaType": "none", "mediaUrl": "", "options": ["Two", "Three", "Four", "Five"], "pairs": [], "answer": "Four", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_26", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "Spring means ....", "mediaType": "none", "mediaUrl": "", "options": ["Musim semi", "Musim panas", "Musim gugur", "Musim dingin"], "pairs": [], "answer": "Musim semi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_27", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "Summer is usually ....", "mediaType": "none", "mediaUrl": "", "options": ["Very cold", "Hot", "Snowy", "Foggy"], "pairs": [], "answer": "Hot", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_28", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "Winter means ....", "mediaType": "none", "mediaUrl": "", "options": ["Musim hujan", "Musim kemarau", "Musim dingin", "Musim gugur"], "pairs": [], "answer": "Musim dingin", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_29", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "Autumn is also called ....", "mediaType": "none", "mediaUrl": "", "options": ["Spring", "Fall", "Summer", "Winter"], "pairs": [], "answer": "Fall", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_30", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "Indonesia has two main seasons. They are ....", "mediaType": "none", "mediaUrl": "", "options": ["Spring and Winter", "Summer and Autumn", "Rainy and Dry seasons", "Rainy and Summer"], "pairs": [], "answer": "Rainy and Summer", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_31", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "Your teacher says, &quot;Could you turn off the fan, please?&quot; What should you do?", "mediaType": "none", "mediaUrl": "", "options": ["Menyalakan kipas angin", "Mematikan kipas angin", "Membuka jendela", "Menutup pintu"], "pairs": [], "answer": "Mematikan kipas angin", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_32", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "Rina cannot hear the teacher clearly. What should she say?", "mediaType": "none", "mediaUrl": "", "options": ["May I go home, please?", "Can you speak louder, please?", "Please close your book.", "I am very happy."], "pairs": [], "answer": "Can you speak louder, please?", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_33", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "33<b>.</b> The sky is full of dark clouds. The wind is blowing strongly. What is the most likely weather?", "mediaType": "none", "mediaUrl": "", "options": ["Sunny", "Windy and cloudy", "Snowy", "Hot and sunny"], "pairs": [], "answer": "Windy and cloudy", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_34", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "34<b>.</b> In winter, people usually wear ....", "mediaType": "none", "mediaUrl": "", "options": ["T-shirts and shorts", "Swimsuits", "jackets and Scarft", "Thin summer clothes"], "pairs": [], "answer": "jackets and Scarft", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_35", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "35<b>.</b> The weather is very hot and the sun shines brightly. Which activity is suitable?", "mediaType": "none", "mediaUrl": "", "options": ["Wearing a thick jacket", "Making a snowman", "Swimming and eat ice cream", "Playing in the snow"], "pairs": [], "answer": "Swimming and eat ice cream", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_36", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "&quot;May I borrow your Eraser?&quot; What does the sentence mean?", "mediaType": "none", "mediaUrl": "", "options": ["Bolehkah saya membeli Bulpenmu?", "Bolehkah saya meminjam Penghapusmu?", "Bolehkah saya membuang Pensilmu?", "Bolehkah saya mengambil bukumu?"], "pairs": [], "answer": "Bolehkah saya meminjam Penghapusmu?", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_37", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "Your teacher says, &quot;Be quiet, please!&quot; What should you do?", "mediaType": "none", "mediaUrl": "", "options": ["Speak loudly", "Run in the classroom", "Stop talking", "Play with friends"], "pairs": [], "answer": "Stop talking", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_38", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "When the teacher says &quot;Pay attention!&quot;, students should ....", "mediaType": "none", "mediaUrl": "", "options": ["Sleep in the classroom", "Listen carefully", "Go outside", "Talk to friends"], "pairs": [], "answer": "Listen carefully", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_39", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "Which sentence is used to ask permission to go to the toilet?", "mediaType": "none", "mediaUrl": "", "options": ["I want to drink.", "May I go to the toilet?", "Please open your book.", "What is your name?"], "pairs": [], "answer": "May I go to the toilet?", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_40", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "What does &quot;I don&#x27;t understand&quot; mean?", "mediaType": "none", "mediaUrl": "", "options": ["Saya mengerti", "Saya senang", "Saya tidak mengerti", "Saya sudah selesai"], "pairs": [], "answer": "Saya tidak mengerti", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_41", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "In the morning, the road is covered with thick fog. It is difficult to see things clearly. What is the weather?", "mediaType": "image", "mediaUrl": "assets/soal/20261106-08/image2.jpeg", "options": ["Sunny", "Rainy", "Foggy", "Windy"], "pairs": [], "answer": "Foggy", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_42", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "When we use umbrella?", "mediaType": "none", "mediaUrl": "", "options": ["Sunny", "Cloudy", "Snowy", "Rainy"], "pairs": [], "answer": "Rainy", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_43", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "I wear Coat in….?", "mediaType": "none", "mediaUrl": "", "options": ["Summer", "Spring", "Autumn", "Winter"], "pairs": [], "answer": "Winter", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_44", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "The leaves are moving. It is…..?", "mediaType": "none", "mediaUrl": "", "options": ["Summer", "Fall", "Spring", "Windy"], "pairs": [], "answer": "Windy", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_45", "type": "PG", "subject": "Bahasa Inggris SMP 8", "text": "The season with beautiful flowers is?", "mediaType": "none", "mediaUrl": "", "options": ["Spring", "Summer", "Rainy", "Winter"], "pairs": [], "answer": "Spring", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_46", "type": "BS", "subject": "Bahasa Inggris SMP 8", "text": "B. <b>BENAR dan SALAH (</b><b>4</b><b>6-50)</b><b>. </b><br>Tulislah TRUE jika pernyataan benar dan FALSE jika pernyataan salah!<br>46. Sunny means cerah. ( .... )", "mediaType": "none", "mediaUrl": "", "options": ["Benar", "Salah"], "pairs": [], "answer": "Benar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_47", "type": "BS", "subject": "Bahasa Inggris SMP 8", "text": "Rainy means berangin. ( .... )", "mediaType": "none", "mediaUrl": "", "options": ["Benar", "Salah"], "pairs": [], "answer": "Salah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_48", "type": "BS", "subject": "Bahasa Inggris SMP 8", "text": "Winter is a season. ( .... )", "mediaType": "none", "mediaUrl": "", "options": ["Benar", "Salah"], "pairs": [], "answer": "Benar", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_49", "type": "BS", "subject": "Bahasa Inggris SMP 8", "text": "&quot;Open your book&quot; means tutup bukumu. ( .... )", "mediaType": "none", "mediaUrl": "", "options": ["Benar", "Salah"], "pairs": [], "answer": "Salah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261106_08_50", "type": "BS", "subject": "Bahasa Inggris SMP 8", "text": "Snowy means berkabut. ( .... )", "mediaType": "none", "mediaUrl": "", "options": ["Benar", "Salah"], "pairs": [], "answer": "Salah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_01", "type": "PG", "subject": "Matematika SMP 8", "text": "<b>MATEMATIKA KELAS 8</b><br>Pada bilangan berpangkat 3<sup>5</sup>, angka 3 disebut …. dan angka 5 disebut …", "mediaType": "none", "mediaUrl": "", "options": ["Eksponen, basis", "Basis, eksponen", "Pangkat, eksponen", "Eksponen, pangkat"], "pairs": [], "answer": "Basis, eksponen", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_02", "type": "PG", "subject": "Matematika SMP 8", "text": "Bilangan berpangkat adalah bentuk perkalian berulang dari ....", "mediaType": "none", "mediaUrl": "", "options": ["bilangan yang berbeda", "bilangan yang sama", "bilangan yang dijumlahkan", "bilangan yang dikurangkan"], "pairs": [], "answer": "bilangan yang sama", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_03", "type": "PG", "subject": "Matematika SMP 8", "text": "Bentuk bilangan berpangkat yang sesuai dengan perkalian<br>(-5) × (-5) × (-5) × (-5) × (-5) adalah…", "mediaType": "none", "mediaUrl": "", "options": ["5<sup>6</sup>", "-(5)<sup>6</sup>", "(-5)<sup>5</sup>", "(-5)<sup>6</sup>"], "pairs": [], "answer": "(-5)<sup>5</sup>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_04", "type": "PG", "subject": "Matematika SMP 8", "text": "Arti dari 3<sup>6</sup> adalah ...", "mediaType": "none", "mediaUrl": "", "options": ["3 + 3 + 3 + 3 + 3 + 3", "6 + 6 + 6", "6 × 6 × 6", "3 × 3 × 3 × 3 × 3 × 3"], "pairs": [], "answer": "3 × 3 × 3 × 3 × 3 × 3", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_05", "type": "PG", "subject": "Matematika SMP 8", "text": "Bentuk bilangan berpangkat dari perkalian 2 × 2 × 2 × 3 × 3 × 3 × 3 × 4 × 4 adalah…", "mediaType": "none", "mediaUrl": "", "options": ["2<sup>3 + 4</sup>", "2<sup>2</sup>×3<sup>3</sup>×4<sup>4</sup>", "2<sup>3</sup>×3<sup>4</sup>×4<sup>2</sup>", "2<sup>2</sup>×3<sup>4</sup>×4<sup>3</sup>"], "pairs": [], "answer": "2<sup>3</sup>×3<sup>4</sup>×4<sup>2</sup>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_06", "type": "PG", "subject": "Matematika SMP 8", "text": "Nilai dari (−2)<sup>6 </sup>adalah….", "mediaType": "none", "mediaUrl": "", "options": ["64", "−64", "−12", "12"], "pairs": [], "answer": "64", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_07", "type": "PG", "subject": "Matematika SMP 8", "text": "Nilai dari 2<sup>-3</sup> adalah….", "mediaType": "none", "mediaUrl": "", "options": ["-8", "8", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">1</span><span class=\"cbt-frac-den\">8</span></span>", "-<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">1</span><span class=\"cbt-frac-den\">8</span></span>"], "pairs": [], "answer": "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">1</span><span class=\"cbt-frac-den\">8</span></span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_08", "type": "PG", "subject": "Matematika SMP 8", "text": "Nilai dari 10<sup>0</sup> adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["0", "1", "10", "100"], "pairs": [], "answer": "1", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_09", "type": "PG", "subject": "Matematika SMP 8", "text": "Nilai dari 9<sup>6 </sup> × 9<sup>5</sup> adalah….", "mediaType": "none", "mediaUrl": "", "options": ["9<sup>11</sup>", "9<sup>30</sup>", "18<sup>11</sup>", "9<sup>1</sup>"], "pairs": [], "answer": "9<sup>11</sup>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_10", "type": "PG", "subject": "Matematika SMP 8", "text": "Hasil dari 7<sup>5</sup><sup> </sup> : 7<sup>2</sup> adalah….", "mediaType": "none", "mediaUrl": "", "options": ["7<sup>7</sup>", "7<sup>1</sup><sup>0</sup>", "7<sup>3</sup>", "7<sup>2</sup>"], "pairs": [], "answer": "7<sup>3</sup>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_11", "type": "PG", "subject": "Matematika SMP 8", "text": "Jika (7ˣ)² = 7¹⁸, maka nilai x adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["12", "9", "8", "6"], "pairs": [], "answer": "9", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_12", "type": "PG", "subject": "Matematika SMP 8", "text": "Hasil dari (45)<sup>2</sup>) adalah …", "mediaType": "none", "mediaUrl": "", "options": ["20", "80", "100", "400"], "pairs": [], "answer": "400", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_13", "type": "PG", "subject": "Matematika SMP 8", "text": "Penyelesaian hasil yang tepat dari bilangan (<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">2</span><span class=\"cbt-frac-den\">3</span></span>)<sup>3</sup> adalah ...", "mediaType": "none", "mediaUrl": "", "options": ["<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">8</span><span class=\"cbt-frac-den\">27</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">6</span><span class=\"cbt-frac-den\">27</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">8</span><span class=\"cbt-frac-den\">9</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">6</span><span class=\"cbt-frac-den\">9</span></span>"], "pairs": [], "answer": "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">8</span><span class=\"cbt-frac-den\">27</span></span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_14", "type": "PG", "subject": "Matematika SMP 8", "text": "Bentuk sederhana dari  8<sup>19</sup>÷ 8<sup>5</sup>÷8<sup>3</sup>  adalah . . . .", "mediaType": "none", "mediaUrl": "", "options": ["8<sup>0</sup>", "8<sup>7</sup>", "8<sup>11</sup>", "8<sup>12</sup>"], "pairs": [], "answer": "8<sup>11</sup>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_15", "type": "PG", "subject": "Matematika SMP 8", "text": "Hasil dari 2<sup>0</sup><sup> </sup> +  2<sup>3</sup> adalah….", "mediaType": "none", "mediaUrl": "", "options": ["12", "5", "8", "9"], "pairs": [], "answer": "9", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_16", "type": "PG", "subject": "Matematika SMP 8", "text": "Tentukan nilai dari<br><span class=\"cbt-frac\"><span class=\"cbt-frac-num\">2<sup>5</sup>× 3<sup>7</sup></span><span class=\"cbt-frac-den\">2<sup>3</sup>× 3<sup>4</sup></span></span>", "mediaType": "none", "mediaUrl": "", "options": ["2<sup>2</sup>× 3<sup>3</sup>", "2<sup>3</sup>× 3<sup>3</sup>", "2<sup>2</sup>× 3<sup>4</sup>", "2<sup>3</sup>× 3<sup>4</sup>"], "pairs": [], "answer": "2<sup>2</sup>× 3<sup>3</sup>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_17", "type": "PG", "subject": "Matematika SMP 8", "text": "Sebuah lapangan futsal berbentuk persegi memiliki panjang sisi 8 meter. Berapakah luas lapangan futsal tersebut?", "mediaType": "none", "mediaUrl": "", "options": ["24 m²", "48 m²", "64 m²", "144 m²"], "pairs": [], "answer": "64 m²", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_18", "type": "PG", "subject": "Matematika SMP 8", "text": "Bentuk baku dari 5.000 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["5 × 10²", "5 × 10³", "5 × 10⁴", "50 × 10³"], "pairs": [], "answer": "5 × 10³", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_19", "type": "PG", "subject": "Matematika SMP 8", "text": "Bentuk baku dari 76.500.000 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["7,65 × 10⁶", "7,65 × 10⁷", "76,5 × 10⁶", "76,5 × 10⁷"], "pairs": [], "answer": "7,65 × 10⁷", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_20", "type": "PG", "subject": "Matematika SMP 8", "text": "Bentuk baku dari 0,000123 adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["1,23 × 10⁻⁴", "1,23 × 10⁻⁵", "1,23 × 10⁻⁶", "12,3 × 10⁻<sup>4</sup>"], "pairs": [], "answer": "1,23 × 10⁻⁴", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_21", "type": "PG", "subject": "Matematika SMP 8", "text": "Bilangan 8,25 × 10³ jika ditulis dalam bentuk biasa menjadi ....", "mediaType": "none", "mediaUrl": "", "options": ["825", "8.250", "82.500", "825.000"], "pairs": [], "answer": "8.250", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_22", "type": "PG", "subject": "Matematika SMP 8", "text": "Bilangan 3,25 × 10⁻⁵ jika ditulis dalam bentuk biasa menjadi ....", "mediaType": "none", "mediaUrl": "", "options": ["0,00325", "0,000325", "0,0000325", "0,00000325"], "pairs": [], "answer": "0,0000325", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_23", "type": "PG", "subject": "Matematika SMP 8", "text": "Pernyataan yang benar adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["0,00072 = 7,2 × 10⁻⁴", "0,00072 = 7,2 × 10⁻³", "0,00072 = 72 × 10⁻⁴", "0,00072 = 0,72 × 10⁻⁴"], "pairs": [], "answer": "0,00072 = 7,2 × 10⁻⁴", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_24", "type": "PG", "subject": "Matematika SMP 8", "text": "Jarak Kota A ke Kota B adalah 18.000.000 meter. Jika jarak tersebut ditulis dalam bentuk baku, hasil yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["1,8 × 10<sup>6</sup> meter", "1,8 × 10<sup>7</sup> meter", "1,8 × 10<sup>8</sup> meter", "18 × 10<sup>7</sup> meter"], "pairs": [], "answer": "1,8 × 10<sup>7</sup> meter", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_25", "type": "PG", "subject": "Matematika SMP 8", "text": "Nilai dari &radic;<span style=\"text-decoration:overline;\">49</span> adalah …", "mediaType": "none", "mediaUrl": "", "options": ["6", "7", "8", "9"], "pairs": [], "answer": "7", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_26", "type": "PG", "subject": "Matematika SMP 8", "text": "Bentuk sederhana dari &radic;<span style=\"text-decoration:overline;\">75</span>", "mediaType": "none", "mediaUrl": "", "options": ["5&radic;<span style=\"text-decoration:overline;\">3</span>", "3&radic;<span style=\"text-decoration:overline;\">5</span>", "15&radic;<span style=\"text-decoration:overline;\">3</span>", "25&radic;<span style=\"text-decoration:overline;\">3</span>"], "pairs": [], "answer": "5&radic;<span style=\"text-decoration:overline;\">3</span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_27", "type": "PG", "subject": "Matematika SMP 8", "text": "Hasil dari &radic;<span style=\"text-decoration:overline;\">25 </span>+ &radic;<span style=\"text-decoration:overline;\">9</span> adalah . . .", "mediaType": "none", "mediaUrl": "", "options": ["6", "8", "5", "14"], "pairs": [], "answer": "8", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_28", "type": "PG", "subject": "Matematika SMP 8", "text": "Bentuk sederhana dari &radic;<span style=\"text-decoration:overline;\">200</span> adalah . . .", "mediaType": "none", "mediaUrl": "", "options": ["10&radic;<span style=\"text-decoration:overline;\">2</span>", "20&radic;<span style=\"text-decoration:overline;\">2</span>", "5&radic;<span style=\"text-decoration:overline;\">8</span>", "25&radic;<span style=\"text-decoration:overline;\">2</span>"], "pairs": [], "answer": "10&radic;<span style=\"text-decoration:overline;\">2</span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_29", "type": "PG", "subject": "Matematika SMP 8", "text": "Hasil dari  2&radic;<span style=\"text-decoration:overline;\">5</span>+3&radic;<span style=\"text-decoration:overline;\">5</span> adalah . . .", "mediaType": "none", "mediaUrl": "", "options": ["5&radic;<span style=\"text-decoration:overline;\">10</span>", "6&radic;<span style=\"text-decoration:overline;\">10</span>", "5&radic;<span style=\"text-decoration:overline;\">5</span>", "6&radic;<span style=\"text-decoration:overline;\">5</span>"], "pairs": [], "answer": "5&radic;<span style=\"text-decoration:overline;\">5</span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_30", "type": "PG", "subject": "Matematika SMP 8", "text": "Hasil dari 9&radic;<span style=\"text-decoration:overline;\">6</span>-5&radic;<span style=\"text-decoration:overline;\">6</span> adalah . . .", "mediaType": "none", "mediaUrl": "", "options": ["4&radic;<span style=\"text-decoration:overline;\">6</span>", "14&radic;<span style=\"text-decoration:overline;\">6</span>", "4&radic;<span style=\"text-decoration:overline;\">12</span>", "14&radic;<span style=\"text-decoration:overline;\">12</span>"], "pairs": [], "answer": "4&radic;<span style=\"text-decoration:overline;\">6</span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_31", "type": "PG", "subject": "Matematika SMP 8", "text": "Hasil dari 3&radic;<span style=\"text-decoration:overline;\">2</span>+&radic;<span style=\"text-decoration:overline;\">8</span> adalah. . . .", "mediaType": "none", "mediaUrl": "", "options": ["7&radic;<span style=\"text-decoration:overline;\">2</span>", "6&radic;<span style=\"text-decoration:overline;\">2</span>", "5&radic;<span style=\"text-decoration:overline;\">2</span>", "4&radic;<span style=\"text-decoration:overline;\">2</span>"], "pairs": [], "answer": "5&radic;<span style=\"text-decoration:overline;\">2</span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_32", "type": "PG", "subject": "Matematika SMP 8", "text": "Hasil dari &radic;<span style=\"text-decoration:overline;\">4</span> ×&radic;<span style=\"text-decoration:overline;\">9</span> adalah . . .", "mediaType": "none", "mediaUrl": "", "options": ["6", "12", "18", "36"], "pairs": [], "answer": "6", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_33", "type": "PG", "subject": "Matematika SMP 8", "text": "Bentuk sederhana dari (2<i>a</i><sup>3</sup>b<sup>2</sup>)<sup>3</sup> adalah . . .", "mediaType": "none", "mediaUrl": "", "options": ["2<i>a</i><sup>9</sup>b<sup>6</sup>", "4<i>a</i><sup>9</sup>b<sup>6</sup>", "6<i> </i><i>a</i><sup>6</sup>b<sup>5</sup>", "8<i>a</i><sup>9</sup>b<sup>6</sup>"], "pairs": [], "answer": "8<i>a</i><sup>9</sup>b<sup>6</sup>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_34", "type": "PG", "subject": "Matematika SMP 8", "text": "Hasil dari <span class=\"cbt-frac\"><span class=\"cbt-frac-num\">&radic;<span style=\"text-decoration:overline;\">8</span></span><span class=\"cbt-frac-den\">&radic;<span style=\"text-decoration:overline;\">2</span></span></span> adalah . . .", "mediaType": "none", "mediaUrl": "", "options": ["2", "4", "6", "8"], "pairs": [], "answer": "2", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_35", "type": "PG", "subject": "Matematika SMP 8", "text": "Hasil dari 2&radic;<span style=\"text-decoration:overline;\">3</span> ×3&radic;<span style=\"text-decoration:overline;\">2</span> adalah . . .", "mediaType": "none", "mediaUrl": "", "options": ["5&radic;<span style=\"text-decoration:overline;\">6</span>", "6&radic;<span style=\"text-decoration:overline;\">4</span>", "6&radic;<span style=\"text-decoration:overline;\">5</span>", "6&radic;<span style=\"text-decoration:overline;\">6</span>"], "pairs": [], "answer": "6&radic;<span style=\"text-decoration:overline;\">6</span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_36", "type": "PG", "subject": "Matematika SMP 8", "text": "Hasil dari <span class=\"cbt-frac\"><span class=\"cbt-frac-num\">10&radic;<span style=\"text-decoration:overline;\">8</span></span><span class=\"cbt-frac-den\">5&radic;<span style=\"text-decoration:overline;\">2</span></span></span> adalah . . .", "mediaType": "none", "mediaUrl": "", "options": ["2", "4", "2&radic;<span style=\"text-decoration:overline;\">2</span>", "4&radic;<span style=\"text-decoration:overline;\">2</span>"], "pairs": [], "answer": "4", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_37", "type": "PG", "subject": "Matematika SMP 8", "text": "Bentuk rasional dari <span class=\"cbt-frac\"><span class=\"cbt-frac-num\">7</span><span class=\"cbt-frac-den\">&radic;<span style=\"text-decoration:overline;\">2</span></span></span>  adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">7√2</span><span class=\"cbt-frac-den\">2</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">7√2</span><span class=\"cbt-frac-den\">7</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">7</span><span class=\"cbt-frac-den\">2</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">√2</span><span class=\"cbt-frac-den\">7</span></span>"], "pairs": [], "answer": "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">7√2</span><span class=\"cbt-frac-den\">2</span></span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_38", "type": "PG", "subject": "Matematika SMP 8", "text": "Bentuk rasional dari <span class=\"cbt-frac\"><span class=\"cbt-frac-num\">3&radic;<span style=\"text-decoration:overline;\">5</span></span><span class=\"cbt-frac-den\">4&radic;<span style=\"text-decoration:overline;\">20</span></span></span> adalah ….", "mediaType": "none", "mediaUrl": "", "options": ["<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">3</span><span class=\"cbt-frac-den\">16</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">3</span><span class=\"cbt-frac-den\">8</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">3</span><span class=\"cbt-frac-den\">4</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">5</span><span class=\"cbt-frac-den\">16</span></span>"], "pairs": [], "answer": "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">3</span><span class=\"cbt-frac-den\">8</span></span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_39", "type": "PG", "subject": "Matematika SMP 8", "text": "Bentuk rasional dari <span class=\"cbt-frac\"><span class=\"cbt-frac-num\">&radic;<span style=\"text-decoration:overline;\">3</span></span><span class=\"cbt-frac-den\">&radic;<span style=\"text-decoration:overline;\">5</span> + &radic;<span style=\"text-decoration:overline;\">2</span></span></span> adalah….", "mediaType": "none", "mediaUrl": "", "options": ["<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">&radic;<span style=\"text-decoration:overline;\">15</span> + &radic;<span style=\"text-decoration:overline;\">6</span> </span><span class=\"cbt-frac-den\">3</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">&radic;<span style=\"text-decoration:overline;\">15</span> - &radic;<span style=\"text-decoration:overline;\">6</span> </span><span class=\"cbt-frac-den\">3</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">&radic;<span style=\"text-decoration:overline;\">15</span> - &radic;<span style=\"text-decoration:overline;\">6</span> </span><span class=\"cbt-frac-den\">7</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">&radic;<span style=\"text-decoration:overline;\">15</span> + &radic;<span style=\"text-decoration:overline;\">6</span> </span><span class=\"cbt-frac-den\">7</span></span>"], "pairs": [], "answer": "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">&radic;<span style=\"text-decoration:overline;\">15</span> - &radic;<span style=\"text-decoration:overline;\">6</span> </span><span class=\"cbt-frac-den\">3</span></span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261110_08_40", "type": "PG", "subject": "Matematika SMP 8", "text": "Bentuk rasional dari <span class=\"cbt-frac\"><span class=\"cbt-frac-num\">8</span><span class=\"cbt-frac-den\">&radic;<span style=\"text-decoration:overline;\">3</span></span></span> adalah", "mediaType": "none", "mediaUrl": "", "options": ["<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">8&radic;<span style=\"text-decoration:overline;\">3</span></span><span class=\"cbt-frac-den\">3</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">8&radic;<span style=\"text-decoration:overline;\">3</span></span><span class=\"cbt-frac-den\">8</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">8</span><span class=\"cbt-frac-den\">3</span></span>", "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">3&radic;<span style=\"text-decoration:overline;\">8</span></span><span class=\"cbt-frac-den\">3</span></span>"], "pairs": [], "answer": "<span class=\"cbt-frac\"><span class=\"cbt-frac-num\">8&radic;<span style=\"text-decoration:overline;\">3</span></span><span class=\"cbt-frac-den\">3</span></span>", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_01", "type": "PG", "subject": "KKA SMP 8", "text": "Kecerdasan Artifisial (AI) merupakan teknologi yang memungkinkan komputer untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Menggantikan seluruh pekerjaan manusia", "Melakukan tugas yang membutuhkan kemampuan kecerdasan tertentu", "Menghilangkan semua data", "Memperbaiki perangkat keras secara otomatis"], "pairs": [], "answer": "Melakukan tugas yang membutuhkan kemampuan kecerdasan tertentu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_02", "type": "PG", "subject": "KKA SMP 8", "text": "Machine Learning merupakan bagian dari AI yang memungkinkan komputer ....", "mediaType": "none", "mediaUrl": "", "options": ["Bekerja tanpa listrik", "Menghapus semua informasi", "Belajar mengenali pola dari data", "Menggantikan seluruh perangkat komputer"], "pairs": [], "answer": "Belajar mengenali pola dari data", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_03", "type": "PG", "subject": "KKA SMP 8", "text": "Kecerdasan Artifisial atau Artificial Intelligence adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Teknologi untuk memperbaiki komputer", "Teknologi yang memungkinkan komputer melakukan tugas yang membutuhkan kecerdasan tertentu", "Alat untuk mencetak dokumen", "Program untuk menghapus file"], "pairs": [], "answer": "Teknologi yang memungkinkan komputer melakukan tugas yang membutuhkan kecerdasan tertentu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_04", "type": "PG", "subject": "KKA SMP 8", "text": "Data sangat penting dalam pengembangan AI karena ....", "mediaType": "none", "mediaUrl": "", "options": ["Data digunakan untuk menghias aplikasi", "Data membuat komputer lebih besar", "Data menggantikan seluruh perangkat keras", "Data membantu AI mempelajari pola dan membuat prediksi"], "pairs": [], "answer": "Data membantu AI mempelajari pola dan membuat prediksi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_05", "type": "PG", "subject": "KKA SMP 8", "text": "Berikut yang merupakan contoh penerapan AI adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Penggaris", "Meja belajar", "Pengenalan wajah pada smartphone", "Buku tulis"], "pairs": [], "answer": "Pengenalan wajah pada smartphone", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_06", "type": "PG", "subject": "KKA SMP 8", "text": "Teknologi AI yang dapat memahami dan menghasilkan teks disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Chatbot AI", "Printer", "Scanner", "Kalkulator"], "pairs": [], "answer": "Chatbot AI", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_07", "type": "PG", "subject": "KKA SMP 8", "text": "Salah satu contoh aplikasi AI generatif adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Notepad", "Paint", "Calculator", "ChatGPT"], "pairs": [], "answer": "ChatGPT", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_08", "type": "PG", "subject": "KKA SMP 8", "text": "AI dapat membantu manusia dalam bidang pendidikan dengan cara ....", "mediaType": "none", "mediaUrl": "", "options": ["Menghilangkan kegiatan belajar", "Membantu menjelaskan materi pembelajaran", "Menggantikan seluruh guru", "Menghapus tugas sekolah"], "pairs": [], "answer": "Membantu menjelaskan materi pembelajaran", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_09", "type": "PG", "subject": "KKA SMP 8", "text": "AI dapat mengenali wajah manusia menggunakan teknologi ....", "mediaType": "none", "mediaUrl": "", "options": ["Face Recognition", "Spreadsheet", "Word Processing", "Printing"], "pairs": [], "answer": "Face Recognition", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_10", "type": "PG", "subject": "KKA SMP 8", "text": "Sistem rekomendasi pada aplikasi belanja online biasanya bekerja berdasarkan ....", "mediaType": "none", "mediaUrl": "", "options": ["Warna perangkat", "Ukuran layar", "Riwayat pencarian dan kebiasaan pengguna", "Jenis keyboard"], "pairs": [], "answer": "Riwayat pencarian dan kebiasaan pengguna", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_11", "type": "PG", "subject": "KKA SMP 8", "text": "Salah satu kelemahan AI adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Selalu memberikan jawaban benar", "Tidak membutuhkan data", "Dapat menghasilkan informasi yang keliru", "Tidak dapat digunakan untuk belajar"], "pairs": [], "answer": "Dapat menghasilkan informasi yang keliru", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_12", "type": "PG", "subject": "KKA SMP 8", "text": "Jika data pelatihan AI tidak beragam, kemungkinan yang terjadi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["AI selalu memberikan jawaban benar", "AI tidak membutuhkan proses pelatihan", "AI menjadi perangkat keras", "Hasil prediksi AI dapat kurang akurat pada kondisi tertentu"], "pairs": [], "answer": "Hasil prediksi AI dapat kurang akurat pada kondisi tertentu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_13", "type": "PG", "subject": "KKA SMP 8", "text": "Ketika menggunakan AI untuk mengerjakan tugas, sebaiknya ....", "mediaType": "none", "mediaUrl": "", "options": ["Menyalin semua jawaban", "Tidak membaca hasilnya", "Mempercayai seluruh jawaban", "Memeriksa dan memahami kembali hasilnya"], "pairs": [], "answer": "Memeriksa dan memahami kembali hasilnya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_14", "type": "PG", "subject": "KKA SMP 8", "text": "Data adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Kumpulan fakta yang dapat diolah menjadi informasi", "Perangkat keras komputer", "Aplikasi untuk menggambar", "Sistem operasi komputer"], "pairs": [], "answer": "Kumpulan fakta yang dapat diolah menjadi informasi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_15", "type": "PG", "subject": "KKA SMP 8", "text": "Berikut yang termasuk data berupa gambar adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Rekaman suara", "Foto", "Nomor telepon", "Kalimat"], "pairs": [], "answer": "Foto", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_16", "type": "PG", "subject": "KKA SMP 8", "text": "Contoh aplikasi AI generatif yang dapat membantu membuat teks adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Paint", "Calculator", "Notepad", "ChatGPT"], "pairs": [], "answer": "ChatGPT", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_17", "type": "PG", "subject": "KKA SMP 8", "text": "Data yang telah diolah sehingga memiliki makna disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Hardware", "Program", "Informasi", "Jaringan"], "pairs": [], "answer": "Informasi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_18", "type": "PG", "subject": "KKA SMP 8", "text": "Dalam pembelajaran AI, data digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Menghias tampilan komputer", "Mematikan perangkat", "Menghapus aplikasi", "Membantu AI mempelajari pola"], "pairs": [], "answer": "Membantu AI mempelajari pola", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_19", "type": "PG", "subject": "KKA SMP 8", "text": "Jika ingin AI membuat rangkuman materi tentang lingkungan, prompt yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["&quot;Buatkan rangkuman tentang pencemaran lingkungan dalam 3 paragraf dengan bahasa sederhana.&quot;", "&quot;Buat sesuatu.&quot;", "&quot;Tolong.&quot;", "&quot;Apa saja?&quot;"], "pairs": [], "answer": "&quot;Buatkan rangkuman tentang pencemaran lingkungan dalam 3 paragraf dengan bahasa sederhana.&quot;", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_20", "type": "PG", "subject": "KKA SMP 8", "text": "Hasil jawaban AI sebaiknya diperiksa kembali karena ....", "mediaType": "none", "mediaUrl": "", "options": ["AI tidak bisa menghasilkan teks", "Semua informasi AI selalu salah", "AI tidak bisa mengolah data", "AI dapat menghasilkan informasi yang keliru"], "pairs": [], "answer": "AI dapat menghasilkan informasi yang keliru", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_21", "type": "PG", "subject": "KKA SMP 8", "text": "Algoritma adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Aplikasi untuk membuat gambar", "Urutan langkah logis untuk menyelesaikan masalah", "Perangkat untuk mengakses internet", "Sistem penyimpanan komputer"], "pairs": [], "answer": "Urutan langkah logis untuk menyelesaikan masalah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_22", "type": "PG", "subject": "KKA SMP 8", "text": "Dalam berpikir komputasional, dekomposisi berarti ....", "mediaType": "none", "mediaUrl": "", "options": ["Menggabungkan seluruh masalah", "Menghapus informasi", "Memecah masalah besar menjadi bagian yang lebih kecil", "Mengulang instruksi tanpa batas"], "pairs": [], "answer": "Memecah masalah besar menjadi bagian yang lebih kecil", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_23", "type": "PG", "subject": "KKA SMP 8", "text": "Pengenalan pola bertujuan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Menemukan kesamaan atau keteraturan dalam data", "Menghapus semua informasi", "Mengganti sistem operasi", "Menambah kapasitas komputer"], "pairs": [], "answer": "Menemukan kesamaan atau keteraturan dalam data", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_24", "type": "PG", "subject": "KKA SMP 8", "text": "Abstraksi adalah proses ....", "mediaType": "none", "mediaUrl": "", "options": ["Menyimpan seluruh informasi", "Menggabungkan perangkat keras", "Mengulang perintah", "Memilih informasi penting dan mengabaikan hal yang tidak relevan"], "pairs": [], "answer": "Memilih informasi penting dan mengabaikan hal yang tidak relevan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_25", "type": "PG", "subject": "KKA SMP 8", "text": "Contoh data berupa suara adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Rekaman percakapan", "Foto pemandangan", "Gambar bangunan", "Tabel angka"], "pairs": [], "answer": "Rekaman percakapan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_26", "type": "PG", "subject": "KKA SMP 8", "text": "Berpikir komputasional merupakan cara menyelesaikan masalah secara ....", "mediaType": "none", "mediaUrl": "", "options": ["Acak", "Logis dan sistematis", "Tidak beraturan", "Berdasarkan keberuntungan"], "pairs": [], "answer": "Logis dan sistematis", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_27", "type": "PG", "subject": "KKA SMP 8", "text": "Memecah masalah besar menjadi bagian kecil disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Abstraksi", "Simulasi", "Dekomposisi", "Evaluasi"], "pairs": [], "answer": "Dekomposisi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_28", "type": "PG", "subject": "KKA SMP 8", "text": "Menemukan kesamaan dari beberapa permasalahan disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Pengenalan pola", "Penghapusan", "Penyimpanan", "Pengurutan"], "pairs": [], "answer": "Pengenalan pola", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_29", "type": "PG", "subject": "KKA SMP 8", "text": "Mengambil informasi penting dan mengabaikan informasi yang tidak diperlukan disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Dekomposisi", "Perulangan", "Percabangan", "Abstraksi"], "pairs": [], "answer": "Abstraksi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_30", "type": "PG", "subject": "KKA SMP 8", "text": "Urutan langkah logis untuk menyelesaikan masalah disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Database", "Algoritma", "Hardware", "Software"], "pairs": [], "answer": "Algoritma", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_31", "type": "PG", "subject": "KKA SMP 8", "text": "Contoh penerapan algoritma dalam kehidupan sehari-hari adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bermain tanpa aturan", "Tidur sepanjang hari", "Mengikuti langkah-langkah memasak nasi", "Menonton televisi"], "pairs": [], "answer": "Mengikuti langkah-langkah memasak nasi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_32", "type": "PG", "subject": "KKA SMP 8", "text": "Dalam membuat algoritma, langkah-langkah harus disusun secara ....", "mediaType": "none", "mediaUrl": "", "options": ["Logis dan berurutan", "Acak", "Tidak teratur", "Bebas tanpa aturan"], "pairs": [], "answer": "Logis dan berurutan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_33", "type": "PG", "subject": "KKA SMP 8", "text": "Koding adalah kegiatan ....", "mediaType": "none", "mediaUrl": "", "options": ["Menggambar di kertas", "Memperbaiki perangkat keras", "Menonton video", "Menulis instruksi agar komputer melakukan tugas"], "pairs": [], "answer": "Menulis instruksi agar komputer melakukan tugas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_34", "type": "PG", "subject": "KKA SMP 8", "text": "Orang yang membuat program komputer disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Operator", "Programmer", "Pengguna", "Teknisi jaringan"], "pairs": [], "answer": "Programmer", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_35", "type": "PG", "subject": "KKA SMP 8", "text": "Bahasa pemrograman digunakan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Membersihkan komputer", "Mencetak dokumen", "Memberikan instruksi kepada komputer", "Memperbaiki monitor"], "pairs": [], "answer": "Memberikan instruksi kepada komputer", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_36", "type": "PG", "subject": "KKA SMP 8", "text": "Salah satu risiko penggunaan AI generatif adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Membantu membuat rangkuman", "Membantu menerjemahkan bahasa", "Menghasilkan konten palsu atau menyesatkan", "Membantu mencari ide"], "pairs": [], "answer": "Menghasilkan konten palsu atau menyesatkan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_37", "type": "PG", "subject": "KKA SMP 8", "text": "Penggunaan AI secara bertanggung jawab berarti ....", "mediaType": "none", "mediaUrl": "", "options": ["Menyalin seluruh hasil AI tanpa pemeriksaan", "Memeriksa hasil dan memperhatikan etika penggunaannya", "Membagikan data pribadi kepada AI", "Mempercayai seluruh informasi tanpa pengecekan"], "pairs": [], "answer": "Memeriksa hasil dan memperhatikan etika penggunaannya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_38", "type": "PG", "subject": "KKA SMP 8", "text": "Ketika menggunakan AI untuk membuat tugas sekolah, siswa sebaiknya ....", "mediaType": "none", "mediaUrl": "", "options": ["Tidak perlu memahami isi tugas", "Menyerahkan seluruh proses berpikir kepada AI", "Menyalin jawaban tanpa membaca", "Memanfaatkan AI sebagai alat bantu belajar dan mengembangkan pemahaman sendiri"], "pairs": [], "answer": "Memanfaatkan AI sebagai alat bantu belajar dan mengembangkan pemahaman sendiri", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_39", "type": "PG", "subject": "KKA SMP 8", "text": "Salah satu contoh pelanggaran etika dalam penggunaan AI adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Membuat informasi palsu untuk merugikan orang lain", "Menggunakan AI untuk memahami pelajaran", "Memeriksa informasi dari beberapa sumber", "Menggunakan AI untuk mencari ide belajar"], "pairs": [], "answer": "Membuat informasi palsu untuk merugikan orang lain", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261112_08_40", "type": "PG", "subject": "KKA SMP 8", "text": "Tujuan mempelajari KKA adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menggunakan teknologi tanpa aturan", "Menghindari perkembangan teknologi", "Memahami koding dan AI serta menggunakannya secara kritis dan bertanggung jawab", "Menggantikan seluruh pekerjaan manusia dengan komputer"], "pairs": [], "answer": "Memahami koding dan AI serta menggunakannya secara kritis dan bertanggung jawab", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_01", "type": "PG", "subject": "IPS 8", "text": "Secara astronomis, sebagian besar wilayah Benua Asia terletak di belahan bumi ....", "mediaType": "none", "mediaUrl": "", "options": ["utara dan timur", "utara dan barat", "selatan dan timur", "selatan dan barat"], "pairs": [], "answer": "utara dan timur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_02", "type": "PG", "subject": "IPS 8", "text": "Samudra yang berbatasan dengan Benua Asia di sebelah selatan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Samudra Pasifik", "Samudra Hindia", "Samudra Atlantik", "Samudra Arktik"], "pairs": [], "answer": "Samudra Hindia", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_03", "type": "PG", "subject": "IPS 8", "text": "Selat yang memisahkan Benua Asia dengan Benua Amerika Utara adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Selat Gibraltar", "Selat Malaka", "Selat Bering", "Selat Hormuz"], "pairs": [], "answer": "Selat Bering", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_04", "type": "PG", "subject": "IPS 8", "text": "Terusan yang menjadi batas antara Benua Asia dan Benua Afrika adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Terusan Suez", "Terusan Panama", "Terusan Kiel", "Terusan Korintus"], "pairs": [], "answer": "Terusan Suez", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_05", "type": "PG", "subject": "IPS 8", "text": "Pegunungan yang menjadi batas alam antara Benua Asia dan Benua Eropa adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Pegunungan Alpen", "Pegunungan Ural", "Pegunungan Andes", "Pegunungan Himalaya"], "pairs": [], "answer": "Pegunungan Ural", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_06", "type": "PG", "subject": "IPS 8", "text": "Letak Asia Tenggara dianggap strategis karena berada di antara ....", "mediaType": "none", "mediaUrl": "", "options": ["dua gurun dan dua dataran tinggi", "dua benua dan satu samudra", "dua kutub dan dua benua", "dua benua (Asia dan Australia) dan dua samudra (Hindia dan Pasifik)"], "pairs": [], "answer": "dua benua (Asia dan Australia) dan dua samudra (Hindia dan Pasifik)", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_07", "type": "PG", "subject": "IPS 8", "text": "Letak suatu wilayah berdasarkan kenampakan alam dan keadaan sosial budaya di sekitarnya disebut letak ....", "mediaType": "none", "mediaUrl": "", "options": ["astronomis", "geografis", "geologis", "ekonomis"], "pairs": [], "answer": "geografis", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_08", "type": "PG", "subject": "IPS 8", "text": "Berikut ini yang <b>buka</b><b>n</b> termasuk faktor geografis adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["iklim", "bentuk muka bumi", "jenis tanah", "kebijakan pajak"], "pairs": [], "answer": "kebijakan pajak", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_09", "type": "PG", "subject": "IPS 8", "text": "Angin muson di Asia Selatan dan Asia Tenggara berpengaruh terhadap kehidupan masyarakat, terutama dalam hal ....", "mediaType": "none", "mediaUrl": "", "options": ["terjadinya salju sepanjang tahun", "terjadinya gurun pasir", "pergantian musim hujan dan kemarau yang menentukan pola tanam", "berkurangnya jumlah penduduk"], "pairs": [], "answer": "pergantian musim hujan dan kemarau yang menentukan pola tanam", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_10", "type": "PG", "subject": "IPS 8", "text": "Jepang, Filipina, dan Indonesia sering mengalami gempa bumi dan letusan gunung api karena berada di jalur ....", "mediaType": "none", "mediaUrl": "", "options": ["Sirkum Mediterania", "Cincin Api Pasifik", "Dataran Tinggi Tibet", "Gurun Gobi"], "pairs": [], "answer": "Cincin Api Pasifik", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_11", "type": "PG", "subject": "IPS 8", "text": "Dataran rendah di sekitar Sungai Gangga, Yangtze, dan Huang He berpenduduk padat karena ....", "mediaType": "none", "mediaUrl": "", "options": ["udaranya sangat dingin", "banyak terdapat gurun", "sulit dijangkau transportasi", "tanahnya subur dan air tersedia untuk pertanian"], "pairs": [], "answer": "tanahnya subur dan air tersedia untuk pertanian", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_12", "type": "PG", "subject": "IPS 8", "text": "Kawasan Asia Barat dan Asia Tengah yang sebagian besar berupa gurun memiliki ciri penduduk yang ....", "mediaType": "none", "mediaUrl": "", "options": ["jarang dan banyak tinggal di sekitar oasis", "sangat padat di seluruh wilayah", "bermata pencaharian utama nelayan", "seluruhnya bertani padi"], "pairs": [], "answer": "jarang dan banyak tinggal di sekitar oasis", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_13", "type": "PG", "subject": "IPS 8", "text": "Pegunungan Himalaya berpengaruh terhadap iklim India karena berfungsi sebagai penghalang ....", "mediaType": "none", "mediaUrl": "", "options": ["angin muson dari Samudra Hindia", "hujan dari Teluk Benggala", "angin dingin dari wilayah utara", "sinar matahari dari selatan"], "pairs": [], "answer": "angin dingin dari wilayah utara", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_14", "type": "PG", "subject": "IPS 8", "text": "Wilayah Siberia di Asia Utara berpenduduk jarang karena ....", "mediaType": "none", "mediaUrl": "", "options": ["banyak gunung berapi aktif", "iklimnya sangat dingin dan sulit untuk bertani", "sering terjadi banjir tahunan", "tanahnya terlalu subur"], "pairs": [], "answer": "iklimnya sangat dingin dan sulit untuk bertani", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_15", "type": "PG", "subject": "IPS 8", "text": "Penduduk yang tinggal di daerah pesisir pada umumnya bermata pencaharian sebagai ....", "mediaType": "none", "mediaUrl": "", "options": ["penambang batu bara", "peternak domba", "petani gandum", "nelayan dan pelaku perdagangan laut"], "pairs": [], "answer": "nelayan dan pelaku perdagangan laut", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_16", "type": "PG", "subject": "IPS 8", "text": "Negara berikut yang termasuk wilayah Asia Barat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["India", "Thailand", "Arab Saudi", "Jepang"], "pairs": [], "answer": "Arab Saudi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_17", "type": "PG", "subject": "IPS 8", "text": "Kazakhstan, Uzbekistan, dan Turkmenistan termasuk wilayah Asia ....", "mediaType": "none", "mediaUrl": "", "options": ["Tengah", "Utara", "Timur", "Selatan"], "pairs": [], "answer": "Tengah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_18", "type": "PG", "subject": "IPS 8", "text": "Negara berikut yang termasuk wilayah Asia Selatan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mongolia", "Vietnam", "Iran", "Bangladesh"], "pairs": [], "answer": "Bangladesh", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_19", "type": "PG", "subject": "IPS 8", "text": "Jepang, Korea Selatan, dan Tiongkok termasuk wilayah Asia ....", "mediaType": "none", "mediaUrl": "", "options": ["Tenggara", "Timur", "Barat", "Tengah"], "pairs": [], "answer": "Timur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_20", "type": "PG", "subject": "IPS 8", "text": "Negara di Asia Tenggara yang tidak memiliki wilayah laut (terkurung daratan) adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Vietnam", "Filipina", "Laos", "Brunei Darussalam"], "pairs": [], "answer": "Laos", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_21", "type": "PG", "subject": "IPS 8", "text": "Negara dengan ibu kota Hanoi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Vietnam", "Thailand", "Myanmar", "Kamboja"], "pairs": [], "answer": "Vietnam", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_22", "type": "PG", "subject": "IPS 8", "text": "Wilayah Siberia yang termasuk Asia Utara merupakan bagian dari negara ....", "mediaType": "none", "mediaUrl": "", "options": ["Kazakhstan", "Mongolia", "Tiongkok", "Rusia"], "pairs": [], "answer": "Rusia", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_23", "type": "PG", "subject": "IPS 8", "text": "Negara kerajaan di Pegunungan Himalaya yang beribu kota Kathmandu adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bhutan", "Nepal", "Sri Lanka", "Pakistan"], "pairs": [], "answer": "Nepal", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_24", "type": "PG", "subject": "IPS 8", "text": "Sumber daya alam yang dapat diperbarui adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["batu bara", "hutan", "timah", "gas alam"], "pairs": [], "answer": "hutan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_25", "type": "PG", "subject": "IPS 8", "text": "Sumber daya alam yang tidak dapat diperbarui adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["ikan", "air", "minyak bumi", "tumbuhan"], "pairs": [], "answer": "minyak bumi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_26", "type": "PG", "subject": "IPS 8", "text": "Kawasan penghasil minyak bumi terbesar di Asia Barat terdapat di sekitar ....", "mediaType": "none", "mediaUrl": "", "options": ["Teluk Persia", "Laut Kaspia", "Selat Bering", "Laut Cina Selatan"], "pairs": [], "answer": "Teluk Persia", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_27", "type": "PG", "subject": "IPS 8", "text": "Dua negara Asia Tenggara yang dikenal sebagai pengekspor beras utama dunia adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Indonesia dan Filipina", "Malaysia dan Singapura", "Laos dan Myanmar", "Thailand dan Vietnam"], "pairs": [], "answer": "Thailand dan Vietnam", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_28", "type": "PG", "subject": "IPS 8", "text": "Negara penghasil batu bara terbesar di Asia adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Jepang", "Tiongkok", "Arab Saudi", "Singapura"], "pairs": [], "answer": "Tiongkok", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_29", "type": "PG", "subject": "IPS 8", "text": "Negara Asia Tenggara penghasil karet alam terbesar adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Filipina dan Laos", "Brunei dan Singapura", "Thailand dan Indonesia", "Kamboja dan Timor Leste"], "pairs": [], "answer": "Thailand dan Indonesia", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_30", "type": "PG", "subject": "IPS 8", "text": "Timah di Asia Tenggara banyak dihasilkan oleh ....", "mediaType": "none", "mediaUrl": "", "options": ["Indonesia dan Malaysia", "Thailand dan Laos", "Filipina dan Brunei", "Singapura dan Vietnam"], "pairs": [], "answer": "Indonesia dan Malaysia", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_31", "type": "PG", "subject": "IPS 8", "text": "Dua negara berpenduduk terbanyak di Asia adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Jepang dan Indonesia", "Pakistan dan Bangladesh", "Tiongkok dan Jepang", "India dan Tiongkok"], "pairs": [], "answer": "India dan Tiongkok", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_32", "type": "PG", "subject": "IPS 8", "text": "Kualitas sumber daya manusia ditentukan oleh tingkat ....", "mediaType": "none", "mediaUrl": "", "options": ["pendidikan, kesehatan, dan keterampilan", "jumlah penduduk saja", "luas wilayah negara", "jumlah gunung berapi"], "pairs": [], "answer": "pendidikan, kesehatan, dan keterampilan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_33", "type": "PG", "subject": "IPS 8", "text": "Jepang memiliki sumber daya alam terbatas, tetapi menjadi negara maju karena ....", "mediaType": "none", "mediaUrl": "", "options": ["memiliki banyak minyak bumi", "memiliki lahan pertanian terluas", "memiliki SDM berkualitas dan menguasai teknologi", "memiliki hutan terbesar di dunia"], "pairs": [], "answer": "memiliki SDM berkualitas dan menguasai teknologi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_34", "type": "PG", "subject": "IPS 8", "text": "Keadaan ketika jumlah penduduk usia produktif lebih banyak daripada usia nonproduktif disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["urbanisasi", "bonus demografi", "transmigrasi", "migrasi internasional"], "pairs": [], "answer": "bonus demografi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_35", "type": "PG", "subject": "IPS 8", "text": "Pertumbuhan penduduk yang tinggi tanpa diimbangi lapangan kerja dapat menimbulkan ....", "mediaType": "none", "mediaUrl": "", "options": ["peningkatan kesejahteraan", "surplus pangan", "berkurangnya kebutuhan permukiman", "meningkatnya pengangguran"], "pairs": [], "answer": "meningkatnya pengangguran", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_36", "type": "PG", "subject": "IPS 8", "text": "Salah satu faktor penarik terjadinya urbanisasi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["tersedianya lapangan kerja dan fasilitas di kota", "lahan pertanian yang luas di desa", "udara yang sejuk di desa", "biaya hidup yang murah di desa"], "pairs": [], "answer": "tersedianya lapangan kerja dan fasilitas di kota", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_37", "type": "PG", "subject": "IPS 8", "text": "Jepang memanfaatkan SDM berkualitasnya untuk mengembangkan industri ....", "mediaType": "none", "mediaUrl": "", "options": ["pertambangan minyak", "otomotif dan elektronik", "perkebunan karet", "kehutanan"], "pairs": [], "answer": "otomotif dan elektronik", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_38", "type": "PG", "subject": "IPS 8", "text": "Korea Selatan berhasil menjadi negara maju dengan memanfaatkan ....", "mediaType": "none", "mediaUrl": "", "options": ["kekayaan minyak bumi", "luasnya lahan pertanian", "pendidikan dan penguasaan teknologi", "hasil tambang batu bara"], "pairs": [], "answer": "pendidikan dan penguasaan teknologi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_39", "type": "PG", "subject": "IPS 8", "text": "Pembuatan terasering pada lereng pegunungan merupakan cara pemanfaatan lahan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["pertambangan", "permukiman padat", "peternakan", "pertanian dan mencegah erosi"], "pairs": [], "answer": "pertanian dan mencegah erosi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_40", "type": "PG", "subject": "IPS 8", "text": "Reboisasi merupakan upaya pemanfaatan SDA yang bertujuan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["melestarikan hutan dengan menanam kembali", "menebang hutan secara besar-besaran", "membuka lahan tambang", "mengurangi daerah resapan air"], "pairs": [], "answer": "melestarikan hutan dengan menanam kembali", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_41", "type": "PG", "subject": "IPS 8", "text": "Singapura menjadi pusat perdagangan, jasa, dan keuangan dunia dengan memanfaatkan ....", "mediaType": "none", "mediaUrl": "", "options": ["kekayaan tambang emas", "luasnya lahan pertanian", "letak strategis dan SDM yang berkualitas", "hutan tropis yang luas"], "pairs": [], "answer": "letak strategis dan SDM yang berkualitas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_42", "type": "PG", "subject": "IPS 8", "text": "Negara-negara di Asia Barat memanfaatkan minyak bumi terutama dengan cara ....", "mediaType": "none", "mediaUrl": "", "options": ["menjadikannya sebagai bahan makanan", "mengekspor dan hasilnya digunakan untuk pembangunan", "membiarkannya tidak diolah", "menukar dengan beras"], "pairs": [], "answer": "mengekspor dan hasilnya digunakan untuk pembangunan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_43", "type": "PG", "subject": "IPS 8", "text": "Prinsip pemanfaatan SDA yang berkelanjutan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["mengeksploitasi sebanyak-banyaknya", "menggunakan SDA hanya untuk ekspor", "mengutamakan keuntungan jangka pendek", "memenuhi kebutuhan sekarang tanpa mengurangi hak generasi mendatang"], "pairs": [], "answer": "memenuhi kebutuhan sekarang tanpa mengurangi hak generasi mendatang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_44", "type": "PG", "subject": "IPS 8", "text": "Lembaga pendidikan Islam tradisional yang santrinya tinggal di asrama disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["pesantren", "pasraman", "seminari", "vihara"], "pairs": [], "answer": "pesantren", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_45", "type": "PG", "subject": "IPS 8", "text": "Lembaga pendidikan agama Hindu disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["madrasah", "sekolah minggu", "pasraman", "pabbajja"], "pairs": [], "answer": "pasraman", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_46", "type": "PG", "subject": "IPS 8", "text": "Kegiatan pendidikan agama bagi anak-anak umat Kristen yang biasa dilaksanakan di gereja disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["madrasah diniyah", "sekolah minggu", "pasraman", "majelis taklim"], "pairs": [], "answer": "sekolah minggu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_47", "type": "PG", "subject": "IPS 8", "text": "Madrasah adalah lembaga pendidikan yang ....", "mediaType": "none", "mediaUrl": "", "options": ["hanya mengajarkan keterampilan teknik", "tidak mengajarkan ilmu umum", "khusus untuk pendidikan militer", "mengajarkan ilmu agama Islam sekaligus ilmu umum"], "pairs": [], "answer": "mengajarkan ilmu agama Islam sekaligus ilmu umum", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_48", "type": "PG", "subject": "IPS 8", "text": "Palang Merah Indonesia (PMI) merupakan lembaga sosial yang bergerak di bidang ....", "mediaType": "none", "mediaUrl": "", "options": ["kemanusiaan dan kepalangmerahan", "perdagangan internasional", "pendidikan keagamaan", "olahraga profesional"], "pairs": [], "answer": "kemanusiaan dan kepalangmerahan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_49", "type": "PG", "subject": "IPS 8", "text": "Lembaga sosial yang bertugas mengasuh dan mendidik anak yatim, piatu, dan terlantar adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["koperasi", "karang taruna", "panti asuhan", "posyandu"], "pairs": [], "answer": "panti asuhan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261113_08_50", "type": "PG", "subject": "IPS 8", "text": "Organisasi sosial kepemudaan di tingkat desa atau kelurahan yang bergerak dalam kesejahteraan sosial adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["PKK", "karang taruna", "koperasi", "RT/RW"], "pairs": [], "answer": "karang taruna", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_01", "type": "PG", "subject": "Prakarya 8", "text": "Limbah organik adalah sisa bahan atau sampah yang sudah tidak terpakai dan ....", "mediaType": "none", "mediaUrl": "", "options": ["dapat terurai secara alami oleh organisme", "tidak dapat terurai oleh organisme", "hanya dapat Dibakar", "terbuat dari bahan pabrik"], "pairs": [], "answer": "dapat terurai secara alami oleh organisme", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_02", "type": "PG", "subject": "Prakarya 8", "text": "Berikut ini yang termasuk limbah organik dari dapur adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["botol plastic", "kaleng bekas", "kulit telur", "kantong kresek"], "pairs": [], "answer": "kulit telur", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_03", "type": "PG", "subject": "Prakarya 8", "text": "Limbah organik dari tempat produksi yang banyak ditemukan di rumah produksi perkayuan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["kulit bawang", "serbuk kayu", "kulit jagung", "tulang sapi"], "pairs": [], "answer": "serbuk kayu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_04", "type": "PG", "subject": "Prakarya 8", "text": "Kepanjangan dari 3R dalam gaya hidup ramah lingkungan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Reuse, Repair, Return", "Reduce, Repair, Recycle", "Reuse, Return, Recycle", "Reduce, Reuse, Recycle"], "pairs": [], "answer": "Reduce, Reuse, Recycle", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_05", "type": "PG", "subject": "Prakarya 8", "text": "Teknik yang dilakukan dengan menggulung bahan seperti jerami atau batang eceng gondok menyerupai tali disebut teknik ....", "mediaType": "none", "mediaUrl": "", "options": ["pilin", "ukir", "tempel", "rangkai"], "pairs": [], "answer": "pilin", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_06", "type": "PG", "subject": "Prakarya 8", "text": "Kegiatan menyilang-nyilangkan dan menumpang tindihkan bahan sehingga membentuk bentuk tertentu yang kuat disebut teknik ....", "mediaType": "none", "mediaUrl": "", "options": ["tempel", "potong", "anyam", "ukir"], "pairs": [], "answer": "anyam", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_07", "type": "PG", "subject": "Prakarya 8", "text": "Energi yang digunakan untuk menjemur bahan limbah organik sebelum diolah adalah energi ....", "mediaType": "none", "mediaUrl": "", "options": ["Mesin", "Matahari", "Listrik", "manusia"], "pairs": [], "answer": "Matahari", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_08", "type": "PG", "subject": "Prakarya 8", "text": "Teknik yang paling dasar dalam proses pembuatan produk kerajinan adalah teknik ....", "mediaType": "none", "mediaUrl": "", "options": ["Ukir", "Anyam", "Pilin", "memotong/menggunting"], "pairs": [], "answer": "memotong/menggunting", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_09", "type": "PG", "subject": "Prakarya 8", "text": "Berikut yang termasuk limbah organik keras adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["kulit buah yang masih segar", "daun kering", "tempurung kelapa", "sisa sayuran"], "pairs": [], "answer": "tempurung kelapa", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_10", "type": "PG", "subject": "Prakarya 8", "text": "Salah satu kriteria bahan limbah organik yang baik untuk dijadikan produk kerajinan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["mudah didapat", "mudah busuk", "sulit diolah", "jumlahnya sedikit"], "pairs": [], "answer": "mudah didapat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_11", "type": "PG", "subject": "Prakarya 8", "text": "Langkah pertama dalam mempersiapkan cangkang telur sebagai bahan praktikum adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["memberi varnish", "mengecat dengan pewarna", "mengumpulkan cangkang telur secukupnya", "menempelkan cangkang telur pada karton"], "pairs": [], "answer": "mengumpulkan cangkang telur secukupnya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_12", "type": "PG", "subject": "Prakarya 8", "text": "Penerapan nilai ergonomis dalam desain produk kerajinan berarti produk tersebut ...", "mediaType": "none", "mediaUrl": "", "options": ["harganya mahal", "bahannya langka", "warnanya mencolok", "nyaman digunakan"], "pairs": [], "answer": "nyaman digunakan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_13", "type": "PG", "subject": "Prakarya 8", "text": "Bahan alternatif pengganti clay bagi sekolah yang sulit membeli clay adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["sisa adonan tepung", "cangkang telur", "serbuk kayu", "ampas kopi"], "pairs": [], "answer": "sisa adonan tepung", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_14", "type": "PG", "subject": "Prakarya 8", "text": "Kain tile pada produk kerajinan yang sudah jadi digunakan sebagai ....", "mediaType": "none", "mediaUrl": "", "options": ["bahan utama", "bahan finishing", "bahan kemasan", "bahan pewarna"], "pairs": [], "answer": "bahan kemasan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_15", "type": "PG", "subject": "Prakarya 8", "text": "Kegiatan menciptakan, menawarkan, dan menukarkan produk yang bernilai dengan pihak lain disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Produksi", "Pemasaran", "Promosi", "distribusi"], "pairs": [], "answer": "Pemasaran", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_16", "type": "PG", "subject": "Prakarya 8", "text": "Kulit telur yang semula tidak bernilai ekonomis menjadi bernilai ekonomis setelah dibuat kerajinan. Hal ini disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["biaya produksi", "harga pokok", "modal usaha", "nilai tambah"], "pairs": [], "answer": "nilai tambah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_17", "type": "PG", "subject": "Prakarya 8", "text": "Berikut ini yang bukan termasuk limbah organik dari tempat produksi adalah…", "mediaType": "none", "mediaUrl": "", "options": ["jerami", "bambu", "Kulit bawang", "serbu kayu"], "pairs": [], "answer": "Kulit bawang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_18", "type": "PG", "subject": "Prakarya 8", "text": "Perhatikan gambar berikut!<br>Kerajinan gelang seperti gambar tersebut dapat dibuat dari limbah organik….", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0040.jpg", "options": ["akar-akaran", "tempurung kelapa", "daun mangga", "jerami"], "pairs": [], "answer": "akar-akaran", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_19", "type": "PG", "subject": "Prakarya 8", "text": "Perhatikan gambar berikut!<br>Kerajinan gantungan kepala monyet yang memanfaatkan limbah kelapa kosong dan serabut kelapa adalah kerajinan yang dihasilkan oleh pengrajin yang berasal dari….", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0041.jpg", "options": ["Bandung-Jawa Barat", "Toraja-Sulawesi Selatan", "Bantul-Yogyakarta", "Balikpapan-Kalimantan Timur"], "pairs": [], "answer": "Bantul-Yogyakarta", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_20", "type": "PG", "subject": "Prakarya 8", "text": "Sebelum digunakan sebagai bahan kerajinan, limbah organik sebaiknya ....", "mediaType": "none", "mediaUrl": "", "options": ["dibiarkan dalam keadaan kotor", "dibersihkan dan dikeringkan", "direndam selamanya", "dibuang Kembali"], "pairs": [], "answer": "dibersihkan dan dikeringkan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_21", "type": "PG", "subject": "Prakarya 8", "text": "Kulit bawang harus dikeringkan terlebih dahulu sebelum dikreasikan karena kulit bawang ....", "mediaType": "none", "mediaUrl": "", "options": ["sangat keras dan sulit dipotong", "sangat mudah busuk jika basah", "tidak dapat ditempel", "mudah pecah dan sulit dibentuk"], "pairs": [], "answer": "sangat mudah busuk jika basah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_22", "type": "PG", "subject": "Prakarya 8", "text": "Daun mangga dapat diolah menjadi kerajinan….", "mediaType": "none", "mediaUrl": "", "options": ["tas, tempat pensil", "meja", "kursi", "lemari"], "pairs": [], "answer": "tas, tempat pensil", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_23", "type": "PG", "subject": "Prakarya 8", "text": "Limbah organik yang keras, tidak mudah terbakar, dan dapat dikikir atau diamplas menjadi kalung dan tasbih adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["kulit jagung", "pelepah pisang", "tulang sapi", "kulit bawang"], "pairs": [], "answer": "tulang sapi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_24", "type": "PG", "subject": "Prakarya 8", "text": "Untuk produksi kerajinan yang massal dan berskala besar di pabrik, jenis energi yang sangat dibutuhkan adalah energi ....", "mediaType": "none", "mediaUrl": "", "options": ["Manusia", "Matahari", "Air", "mesin"], "pairs": [], "answer": "mesin", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_25", "type": "PG", "subject": "Prakarya 8", "text": "Tahap pertama yang perlu diperhatikan dalam membuat kerajinan dari limbah organik adalah ...", "mediaType": "none", "mediaUrl": "", "options": ["menentukan harga jual", "menentukan ide dan bahan", "melakukan pengemasan", "memasarkan produk"], "pairs": [], "answer": "menentukan ide dan bahan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_26", "type": "PG", "subject": "Prakarya 8", "text": "Agar kerajinan dari limbah organik memiliki nilai estetika, pembuat perlu memperhatikan ....", "mediaType": "none", "mediaUrl": "", "options": ["bentuk, warna, dan kerapian", "jumlah sampah", "berat limbah saja", "ukuran tempat sampah"], "pairs": [], "answer": "bentuk, warna, dan kerapian", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_27", "type": "PG", "subject": "Prakarya 8", "text": "Contoh penerapan prinsip Reduce dalam kehidupan sehari-hari adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["mengolah kembali sampah menjadi kerajinan", "memakai ulang botol bekas", "tidak meminta kantong plastik jika barang masih dapat dibawa dengan tangan", "membuang sampah pada tempatnya"], "pairs": [], "answer": "tidak meminta kantong plastik jika barang masih dapat dibawa dengan tangan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_28", "type": "PG", "subject": "Prakarya 8", "text": "Daur ulang limbah organik memberikan keuntungan dari aspek ekonomi, yaitu ....", "mediaType": "none", "mediaUrl": "", "options": ["mengurangi polusi udara", "mengurangi tumpukan sampah", "mencegah bencana alam", "menciptakan lapangan kerja"], "pairs": [], "answer": "menciptakan lapangan kerja", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_29", "type": "PG", "subject": "Prakarya 8", "text": "Salah satu kerugian daur ulang limbah organik dari segi higienitas adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["keadaan kotor dapat membahayakan kesehatan", "waktu pengerjaan lebih lama", "biaya pengolahan limbah yang tinggi sekali", "bahan baku sulit ditemukan"], "pairs": [], "answer": "keadaan kotor dapat membahayakan kesehatan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_30", "type": "PG", "subject": "Prakarya 8", "text": "Sebuah kerajinan membutuhkan 10 cangkang telur, tetapi Dina dapat menyiapkan 20 cangkang untuk mengantisipasi jika ada cangkang yang ternyata tidak layak pakai. Tindakan Dina sesuai dengan kriteria....", "mediaType": "none", "mediaUrl": "", "options": ["mudah didapat", "ketersediaan jumlah", "tidak mudah busuk", "mampu diolah"], "pairs": [], "answer": "ketersediaan jumlah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_31", "type": "PG", "subject": "Prakarya 8", "text": "Perhatikan gambar desain vas bunga berikut!<br>Desain vas bunga tersebut dibuat tampak dari…", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0042.jpg", "options": ["depan", "atas", "samping", "bawah"], "pairs": [], "answer": "samping", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_32", "type": "PG", "subject": "Prakarya 8", "text": "Salah satu tujuan pemberian bahan pelapis atau finishing pada produk kerajinan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Membuat produk mudah rusak", "Menghilangkan bentuk produk yang kasar dan tidak beraturan", "Mengurangi nilai estetika", "Memperindah dan melindungi permukaan produk"], "pairs": [], "answer": "Memperindah dan melindungi permukaan produk", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_33", "type": "PG", "subject": "Prakarya 8", "text": "Salah satu contoh limbah organik yang berasal dari pertanian adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Kaca", "Plastik", "Aluminium", "jerami"], "pairs": [], "answer": "jerami", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_34", "type": "PG", "subject": "Prakarya 8", "text": "Setelah sisik ikan direndam dengan deterjen selama 5-10 menit, langkah selanjutnya adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["dibilas dengan air bersih", "dijemur di bawah terik matahari", "langsung dirangkai", "dikeringkan dengan setrika"], "pairs": [], "answer": "dibilas dengan air bersih", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_35", "type": "PG", "subject": "Prakarya 8", "text": "Ukuran produk 10 cm x 5 cm akan dikemas dengan kertas duplek yang dilebihkan 3 cm di setiap sisinya. Ukuran kertas duplek yang dipotong adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["10 cm x 5 cm", "12 cm x 7 cm", "13 cm x 8 cm", "16 cm x 11 cm"], "pairs": [], "answer": "16 cm x 11 cm", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_36", "type": "PG", "subject": "Prakarya 8", "text": "Desain produk kerajinan pada kegiatan perencanaan dibuat dengan tampilan ....", "mediaType": "none", "mediaUrl": "", "options": ["depan saja", "atas dan bawah", "belakang dan samping", "depan, atas, dan samping"], "pairs": [], "answer": "depan, atas, dan samping", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_37", "type": "PG", "subject": "Prakarya 8", "text": "Jika tidak tersedia bahan finishing seperti varnish dan lem kayu, maka alternatif bahan finishsing yang dapat digunakan adalah....", "mediaType": "none", "mediaUrl": "", "options": ["lem kanji", "lem tembak", "lem lilin", "lem alteco"], "pairs": [], "answer": "lem kanji", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_38", "type": "PG", "subject": "Prakarya 8", "text": "Teknik yang dapat digunakan untuk menyatukan bahan dalam pembuatan kerajinan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menggunting bahan", "menempel dan mengikat", "merendam bahan", "menghancurkan bahan"], "pairs": [], "answer": "menempel dan mengikat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_39", "type": "PG", "subject": "Prakarya 8", "text": "Kartu kecil pada kemasan yang menjelaskan bahwa produk dibuat dari limbah sisa produksi merupakan contoh nilai tambah berupa ....", "mediaType": "none", "mediaUrl": "", "options": ["nilai historis", "merek produk", "nilai bahan", "nilai estetis"], "pairs": [], "answer": "nilai bahan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_40", "type": "PG", "subject": "Prakarya 8", "text": "Modal pembuatan sebuah kerajinan Rp50.000,00 dan pengrajin menginginkan laba 30%. Harga jual yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Rp55.000,00", "Rp60.000,00", "Rp63.000,00", "Rp65.000,00"], "pairs": [], "answer": "Rp65.000,00", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_41", "type": "PG", "subject": "Prakarya 8", "text": "Seorang murid ingin membuat kerajinan dari biji-bijian. Agar produk memiliki nilai estetis tinggi, langkah yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["membuat desain terlebih dahulu dan memilih biji berdasarkan warna", "menggunakan biji secara acak tanpa rancangan", "menggunakan semua biji tanpa membersihkannya", "mencampurkan biji dengan sampah plastik"], "pairs": [], "answer": "membuat desain terlebih dahulu dan memilih biji berdasarkan warna", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_42", "type": "PG", "subject": "Prakarya 8", "text": "Singkatan ATM dalam mengembangkan promosi berarti ....", "mediaType": "none", "mediaUrl": "", "options": ["Atur, Tata, Mulai", "Amati, Tiru, Modifikasi", "Ambil, Tukar, Manfaatkan", "Analisis, Tulis, Mengulas"], "pairs": [], "answer": "Amati, Tiru, Modifikasi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_43", "type": "PG", "subject": "Prakarya 8", "text": "Pemasaran online (e-commerce) hanya dapat dilakukan apabila suatu daerah ....", "mediaType": "none", "mediaUrl": "", "options": ["memiliki pameran tahunan", "memiliki toko kerajinan", "terhubung dengan jaringan internet", "memiliki pabrik besar"], "pairs": [], "answer": "terhubung dengan jaringan internet", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_44", "type": "PG", "subject": "Prakarya 8", "text": "Dalam presentasi, guru dan peserta didik yang mendengarkan disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Presenter", "Media", "Moderator", "audiens"], "pairs": [], "answer": "audiens", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_45", "type": "PG", "subject": "Prakarya 8", "text": "Perhatikan kondisi berikut!<br><b>Sebuah</b><b> </b><b>daerah</b><b> </b><b>menghasilkan</b><b> </b><b>banyak</b><b> </b><b>tempurung</b><b> </b><b>kelapa</b><b> </b><b>dari</b><b> </b><b>usaha</b><b> </b><b>pengolahan</b><b> </b><b>kelapa</b><b>. Selama </b><b>ini</b><b> </b><b>tempurung</b><b> </b><b>tersebut</b><b> </b><b>hanya</b><b> </b><b>dibakar</b><b> </b><b>atau</b><b> </b><b>dibuang</b><b>.</b><br>Jika ingin meningkatkan nilai guna limbah tersebut, rancangan produk yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["membuat mangkuk, lampu hias, atau aksesori dari tempurung", "membakar seluruh tempurung hingga menjadi abu", "menjadikannya bahan bakar tanpa pengolahan", "mencampurkannya dengan sampah plastik"], "pairs": [], "answer": "membuat mangkuk, lampu hias, atau aksesori dari tempurung", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_46", "type": "PG", "subject": "Prakarya 8", "text": "Sekolah Bima berada di daerah pantai yang jauh dari kota sehingga clay sulit didapat, tetapi sisik ikan dan sisa tepung banyak tersedia. Bima ingin membuat aksesori bernilai jual dengan modal terjangkau. Keputusan yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["membeli clay dari kota agar hasil sama dengan contoh yang diinginkan", "membuat gantungan kunci dari sisa tepung dan bros dari sisik ikan yang sudah dibersihkan", "menggunakan plastik bekas karena lebih awet dan tahan air", "membatalkan proyek karena bahan tidak lengkap"], "pairs": [], "answer": "membuat gantungan kunci dari sisa tepung dan bros dari sisik ikan yang sudah dibersihkan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_47", "type": "PG", "subject": "Prakarya 8", "text": "Dua pengrajin membuat vas dari cangkang telur dengan kualitas sama. Pengrajin A menjual dengan kemasan biasa seharga Rp40.000,00. Pengrajin B menambahkan merek, kemasan kain tile, dan kartu cerita bahan limbah, lalu menjual seharga Rp55.000,00 dan tetap laku.<br>Pernyataan yang paling tepat menjelaskan hal tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Pengrajin B menggunakan bahan yang lebih mahal tetapi kualitasnya kerajinannya buruk", "Merek, kemasan, dan kartu cerita memberi nilai tambah sehingga harga jual dapat lebih tinggi", "Pembeli tidak memperhatikan harga walaupun mahal", "Pengrajin A menggunakan teknik yang salah"], "pairs": [], "answer": "Merek, kemasan, dan kartu cerita memberi nilai tambah sehingga harga jual dapat lebih tinggi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_48", "type": "PG", "subject": "Prakarya 8", "text": "Perhatikan langkah berikut!<br>1)	Menyiapkan alat dan bahan<br>2)	Membuat desain<br>3)	Finishing dan pengemasan<br>4)	Membuat produk<br>Urutan yang tepat dalam pembuatan kerajinan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["1-2-3-4", "2-4-1-3", "1-4-2-3", "2-1-4-3"], "pairs": [], "answer": "2-1-4-3", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_49", "type": "PG", "subject": "Prakarya 8", "text": "Pada bazar kelas, produk tempat pensil dari serbuk kayu milik Sari kurang diminati. Hasil evaluasi menunjukkan bentuknya kurang sesuai selera teman-temannya, sedangkan harganya sudah wajar. Langkah perbaikan yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["menyesuaikan desain, warna, dan fungsi dengan selera target pasar, serta memperkuat promosi", "menurunkan harga di bawah modal agar produk kerajinan laku terjual banyak", "mengganti seluruh bahan dengan bahan impor", "menghentikan penjualan dan tidak membuat produk lagi"], "pairs": [], "answer": "menyesuaikan desain, warna, dan fungsi dengan selera target pasar, serta memperkuat promosi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261115_08_50", "type": "PG", "subject": "Prakarya 8", "text": "Saat kegiatan alternatif membuat mandala motif ornamen nusantara, Dito memetik daun dan bunga yang masih hidup dari pohon sekolah. Menurut prinsip kegiatan tersebut, penilaian terhadap tindakan Dito yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["benar, karena daun segar menghasilkan warna lebih bagus walaupun harus memanjat pohon", "salah, karena seharusnya memakai material alam yang sudah jatuh dan mati agar tidak mengganggu ekosistem", "benar, karena tumbuhan akan tumbuh kembali dengan cepat", "salah, karena mandala hanya boleh dibuat dengan bahan plastik"], "pairs": [], "answer": "salah, karena seharusnya memakai material alam yang sudah jatuh dan mati agar tidak mengganggu ekosistem", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_01", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Teks tersebut termasuk jenis teks ....", "mediaType": "none", "mediaUrl": "", "options": ["Cerita fantasi", "Laporan hasil observasi", "Teks prosedur", "Teks persuasi"], "pairs": [], "answer": "Laporan hasil observasi", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_02", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Objek yang dibahas dalam teks tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bunga mawar", "Bunga melati", "Bunga matahari", "Bunga anggrek"], "pairs": [], "answer": "Bunga matahari", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_03", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Bagaimana bentuk daun bunga matahari berdasarkan teks?", "mediaType": "none", "mediaUrl": "", "options": ["Kecil dan bulat", "Lebar berbentuk hati", "Panjang dan runcing", "Tipis berbentuk jarum"], "pairs": [], "answer": "Lebar berbentuk hati", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_04", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Mengapa bunga matahari membutuhkan cukup cahaya matahari?", "mediaType": "none", "mediaUrl": "", "options": ["Agar dapat tumbuh dengan baik", "Agar daunnya berubah warna", "Agar batangnya menjadi pendek", "Agar akarnya tidak tumbuh"], "pairs": [], "answer": "Agar dapat tumbuh dengan baik", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_05", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Informasi yang sesuai dengan teks adalah ....<br>Teks 2 untuk soal nomor 6–10<br>Iklan Minuman Sehat<br>SEGARKAN HARIMU!<br>JUS BUAH ALAMI<br>Dibuat dari buah pilihan, tanpa tambahan pemanis buatan.<br>Sehat, Segar, dan Nikmat!<br>Ayo konsumsi buah setiap hari!", "mediaType": "none", "mediaUrl": "", "options": ["Bunga matahari hanya tumbuh di dalam ruangan.", "Biji bunga matahari dapat diolah menjadi kuaci.", "Bunga matahari memiliki bunga berwarna merah.", "Daun bunga matahari berbentuk panjang dan runcing."], "pairs": [], "answer": "Biji bunga matahari dapat diolah menjadi kuaci.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_06", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Tujuan utama iklan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengajak masyarakat mengonsumsi jus buah", "Memberitahukan cara menanam buah", "Menjelaskan proses pembuatan minuman", "Melaporkan hasil penelitian buah"], "pairs": [], "answer": "Mengajak masyarakat mengonsumsi jus buah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_07", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Kalimat yang menjadi slogan dalam iklan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Dibuat dari buah pilihan", "Sehat, Segar, dan Nikmat!", "Ayo konsumsi buah setiap hari!", "Jus buah alami"], "pairs": [], "answer": "Sehat, Segar, dan Nikmat!", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_08", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Keunggulan produk yang ditawarkan berdasarkan iklan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengandung pewarna buatan", "Dibuat dari buah pilihan tanpa tambahan pemanis buatan", "Hanya tersedia dalam satu rasa", "Mengandung banyak bahan pengawet"], "pairs": [], "answer": "Dibuat dari buah pilihan tanpa tambahan pemanis buatan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_09", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Sasaran utama iklan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Orang yang ingin mengonsumsi minuman sehat", "Orang yang ingin membeli kendaraan", "Petani yang ingin menjual tanah", "Siswa yang ingin membeli buku"], "pairs": [], "answer": "Orang yang ingin mengonsumsi minuman sehat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_10", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Jika iklan tersebut ingin dibuat lebih menarik, hal yang paling tepat dilakukan adalah ....<br>Teks 3 untuk soal nomor 11–15<br>Hutan Mangrove<br>Hutan mangrove merupakan ekosistem tumbuhan yang hidup di wilayah pesisir pantai. Tumbuhan mangrove memiliki akar yang khas dan mampu bertahan di lingkungan berlumpur serta air yang dipengaruhi pasang surut.<br>Hutan mangrove memiliki peran penting bagi lingkungan. Akar-akarnya dapat membantu mengurangi abrasi pantai dan menjadi tempat hidup berbagai jenis hewan, seperti ikan kecil, kepiting, dan udang.<br>Selain itu, hutan mangrove membantu menjaga keseimbangan ekosistem pesisir. Kerusakan hutan mangrove dapat menyebabkan berkurangnya habitat hewan dan meningkatnya risiko kerusakan pantai.", "mediaType": "none", "mediaUrl": "", "options": ["Menghilangkan nama produk", "Menggunakan gambar buah yang menarik dan informasi produk yang jelas", "Menggunakan tulisan yang sangat kecil", "Menghilangkan kalimat ajakan"], "pairs": [], "answer": "Menggunakan gambar buah yang menarik dan informasi produk yang jelas", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_11", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Hutan mangrove biasanya ditemukan di ....", "mediaType": "none", "mediaUrl": "", "options": ["Pegunungan tinggi", "Wilayah pesisir pantai", "Padang pasir", "Daerah perkotaan"], "pairs": [], "answer": "Wilayah pesisir pantai", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_12", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Fungsi akar mangrove berdasarkan teks adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menghasilkan buah yang manis", "Membantu mengurangi abrasi pantai", "Mengubah air laut menjadi air tawar", "Menghasilkan oksigen paling banyak di dunia"], "pairs": [], "answer": "Membantu mengurangi abrasi pantai", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_13", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Hewan yang dapat hidup di kawasan hutan mangrove adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Harimau dan gajah", "Kambing dan sapi", "Ikan kecil, kepiting, dan udang", "Unta dan kuda"], "pairs": [], "answer": "Ikan kecil, kepiting, dan udang", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_14", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Apa kemungkinan yang terjadi jika hutan mangrove mengalami kerusakan?", "mediaType": "none", "mediaUrl": "", "options": ["Habitat hewan semakin bertambah", "Risiko kerusakan pantai meningkat", "Air laut menjadi lebih jernih", "Semua hewan berpindah ke pegunungan"], "pairs": [], "answer": "Risiko kerusakan pantai meningkat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_15", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Gagasan utama paragraf kedua adalah ....<br>Teks 4 untuk soal nomor 16–20", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0043.jpg", "options": ["Bentuk akar tumbuhan mangrove", "Jenis tanah di wilayah pesisir", "Peran hutan mangrove bagi lingkungan", "Cara menanam pohon mangrove"], "pairs": [], "answer": "Peran hutan mangrove bagi lingkungan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_16", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Tema utama poster tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Kebersihan sekolah", "Penghematan air", "Kesehatan tubuh", "Pelestarian hewan"], "pairs": [], "answer": "Penghematan air", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_17", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Kalimat ajakan yang terdapat pada poster adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Setiap tetes air sangat berharga", "Perbaiki keran yang bocor", "Ayo, Bijak Menggunakan Air!", "Matikan keran setelah digunakan"], "pairs": [], "answer": "Ayo, Bijak Menggunakan Air!", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_18", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Mengapa masyarakat perlu menghemat air?", "mediaType": "none", "mediaUrl": "", "options": ["Karena air tidak memiliki manfaat", "Karena air merupakan sumber daya yang perlu dijaga", "Karena air hanya digunakan untuk mandi", "Karena air dapat dibuat kapan saja tanpa batas"], "pairs": [], "answer": "Karena air merupakan sumber daya yang perlu dijaga", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_19", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Poster tersebut termasuk poster ....", "mediaType": "none", "mediaUrl": "", "options": ["Niaga", "Pendidikan", "Layanan masyarakat", "Hiburan"], "pairs": [], "answer": "Layanan masyarakat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_20", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Jika poster tersebut ditempel di sekolah, perilaku yang sesuai dengan pesan poster adalah ....<br>Teks 5 untuk soal nomor 21–25<br>Lebah<br>Lebah merupakan serangga yang memiliki peran penting dalam kehidupan tumbuhan. Tubuh lebah terdiri atas kepala, dada, dan perut. Lebah memiliki dua pasang sayap serta tiga pasang kaki.<br>Lebah dikenal sebagai serangga yang membantu proses penyerbukan bunga. Ketika lebah mengambil nektar, serbuk sari dapat menempel pada tubuhnya dan berpindah ke bunga lain.<br>Sebagian jenis lebah hidup berkelompok dalam sebuah koloni. Dalam koloni terdapat ratu lebah, lebah pekerja, dan lebah jantan. Setiap anggota memiliki tugas yang berbeda.", "mediaType": "none", "mediaUrl": "", "options": ["Membiarkan keran air terus mengalir", "Menggunakan air sebanyak mungkin", "Menutup keran setelah mencuci tangan", "Bermain air di kamar mandi"], "pairs": [], "answer": "Menutup keran setelah mencuci tangan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_21", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Berdasarkan teks, lebah termasuk kelompok ....", "mediaType": "none", "mediaUrl": "", "options": ["Mamalia", "Reptil", "Serangga", "Amfibi"], "pairs": [], "answer": "Serangga", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_22", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Tubuh lebah terdiri atas ....", "mediaType": "none", "mediaUrl": "", "options": ["Kepala, dada, dan perut", "Kepala, leher, dan ekor", "Kepala, sayap, dan ekor", "Dada, kaki, dan ekor"], "pairs": [], "answer": "Kepala, dada, dan perut", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_23", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Apa peran lebah bagi tumbuhan?", "mediaType": "none", "mediaUrl": "", "options": ["Merusak akar tumbuhan", "Membantu proses penyerbukan bunga", "Mengeringkan tanah", "Menghambat pertumbuhan bunga"], "pairs": [], "answer": "Membantu proses penyerbukan bunga", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_24", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Dalam koloni lebah terdapat ....", "mediaType": "none", "mediaUrl": "", "options": ["Raja, prajurit, dan rakyat", "Ratu lebah, lebah pekerja, dan lebah jantan", "Induk, anak, dan penjaga", "Pemimpin, pemburu, dan petani"], "pairs": [], "answer": "Ratu lebah, lebah pekerja, dan lebah jantan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_25", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Tujuan penulisan teks tersebut adalah ....<br>Teks 6 untuk soal nomor 26–30", "mediaType": "image", "mediaUrl": "./assets/soal/soal-0044.jpg", "options": ["Menghibur pembaca dengan kisah lebah", "Mengajak pembaca memelihara lebah", "Memberikan informasi faktual tentang lebah", "Menjelaskan langkah membuat sarang lebah"], "pairs": [], "answer": "Memberikan informasi faktual tentang lebah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_26", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Pesan utama iklan layanan masyarakat tersebut adalah ....", "mediaType": "image", "mediaUrl": "assets/soal/20261117-08/image2.jpeg", "options": ["Mengajak siswa membeli perlengkapan sekolah", "Mengajak siswa menghentikan tindakan perundungan", "Mengajak siswa mengikuti perlombaan", "Mengajak siswa belajar lebih lama"], "pairs": [], "answer": "Mengajak siswa menghentikan tindakan perundungan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_27", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Kalimat yang paling tepat menunjukkan ajakan dalam iklan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Sekolah Aman, Belajar Nyaman", "Hargai teman, jangan menyakiti.", "Stop Perundungan!", "Belajar di sekolah setiap hari."], "pairs": [], "answer": "Stop Perundungan!", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_28", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Siapakah sasaran utama iklan tersebut?", "mediaType": "none", "mediaUrl": "", "options": ["Siswa dan warga sekolah", "Pedagang di pasar", "Pengunjung tempat wisata", "Petani di desa"], "pairs": [], "answer": "Siswa dan warga sekolah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_29", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Tindakan yang sesuai dengan pesan iklan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengejek teman yang berbeda", "Mengucilkan teman sekelas", "Melaporkan tindakan perundungan kepada guru", "Membiarkan teman mengalami perundungan"], "pairs": [], "answer": "Melaporkan tindakan perundungan kepada guru", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_30", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Mengapa kalimat &quot;Sekolah Aman, Belajar Nyaman&quot; tepat digunakan dalam iklan tersebut?", "mediaType": "none", "mediaUrl": "", "options": ["Karena menggambarkan harapan dari lingkungan sekolah tanpa perundungan", "Karena menjelaskan harga perlengkapan sekolah", "Karena menunjukkan jadwal kegiatan sekolah", "Karena memberikan informasi tentang mata pelajaran"], "pairs": [], "answer": "Karena menggambarkan harapan dari lingkungan sekolah tanpa perundungan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_31", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Teks Laporan Hasil Observasi (LHO) adalah teks yang berisi ....", "mediaType": "none", "mediaUrl": "", "options": ["Cerita khayalan penulis", "Hasil pengamatan terhadap suatu objek secara sistematis", "Pengalaman pribadi seseorang", "Langkah-langkah melakukan kegiatan"], "pairs": [], "answer": "Hasil pengamatan terhadap suatu objek secara sistematis", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_32", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Salah satu ciri utama teks LHO adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bersifat objektif dan berdasarkan fakta", "Berisi pendapat pribadi tanpa bukti", "Mengandung banyak peristiwa khayalan", "Selalu menggunakan bahasa percakapan"], "pairs": [], "answer": "Bersifat objektif dan berdasarkan fakta", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_33", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Struktur teks LHO yang berisi pengenalan atau definisi umum objek disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Deskripsi manfaat", "Deskripsi bagian", "Pernyataan umum", "Kesimpulan cerita"], "pairs": [], "answer": "Pernyataan umum", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_34", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Bagian teks LHO yang menjelaskan ciri-ciri atau bagian-bagian objek disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Deskripsi bagian", "Orientasi", "Komplikasi", "Resolusi"], "pairs": [], "answer": "Deskripsi bagian", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_35", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Berikut ini yang merupakan kalimat fakta adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bunga mawar adalah bunga paling indah di dunia.", "Menurut saya, kucing merupakan hewan paling lucu.", "Lebah memiliki tiga pasang kaki.", "Pantai itu sangat menakjubkan."], "pairs": [], "answer": "Lebah memiliki tiga pasang kaki.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_36", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Bahasa yang digunakan dalam teks LHO sebaiknya ....", "mediaType": "none", "mediaUrl": "", "options": ["Tidak baku dan penuh singkatan", "Jelas, baku, dan objektif", "Berlebihan dan emosional", "Menggunakan bahasa khayalan"], "pairs": [], "answer": "Jelas, baku, dan objektif", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_37", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Tujuan utama teks iklan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menyampaikan cerita rakyat", "Memberikan informasi dan memengaruhi masyarakat", "Menjelaskan hasil penelitian", "Menggambarkan suatu tempat"], "pairs": [], "answer": "Memberikan informasi dan memengaruhi masyarakat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_38", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Iklan yang bertujuan menawarkan barang atau jasa disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Iklan niaga", "Iklan layanan masyarakat", "Iklan pengumuman", "Iklan pendidikan"], "pairs": [], "answer": "Iklan niaga", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_39", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Iklan yang bertujuan mengajak masyarakat melakukan tindakan positif tanpa berorientasi pada keuntungan disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Iklan produk", "Iklan niaga", "Iklan layanan masyarakat", "Iklan penawaran"], "pairs": [], "answer": "Iklan layanan masyarakat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_40", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Kalimat iklan yang baik seharusnya ....", "mediaType": "none", "mediaUrl": "", "options": ["Panjang dan sulit dipahami", "Singkat, jelas, dan menarik", "Menggunakan banyak istilah asing", "Tidak mencantumkan informasi produk"], "pairs": [], "answer": "Singkat, jelas, dan menarik", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_41", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Slogan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Kalimat singkat, menarik, dan mudah diingat yang berisi pesan tertentu", "Teks panjang yang berisi laporan penelitian", "Cerita yang mengandung unsur khayalan", "Kalimat yang berisi petunjuk penggunaan alat"], "pairs": [], "answer": "Kalimat singkat, menarik, dan mudah diingat yang berisi pesan tertentu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_42", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Berikut ini yang merupakan contoh slogan pendidikan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Murah, cepat, dan berkualitas!", "Rajin Membaca, Luas Wawasan!", "Nikmati Liburan Bersama Kami!", "Belanja Hemat Setiap Hari!"], "pairs": [], "answer": "Rajin Membaca, Luas Wawasan!", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_43", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Tujuan utama pembuatan poster adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menyampaikan pesan melalui perpaduan gambar dan tulisan", "Menceritakan pengalaman pribadi", "Menjelaskan hasil observasi secara lengkap", "Menyampaikan percakapan antartokoh"], "pairs": [], "answer": "Menyampaikan pesan melalui perpaduan gambar dan tulisan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_44", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Poster yang berisi ajakan menjaga kebersihan lingkungan termasuk poster ....", "mediaType": "none", "mediaUrl": "", "options": ["Niaga", "Layanan masyarakat", "Hiburan", "Komersial"], "pairs": [], "answer": "Layanan masyarakat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_45", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Salah satu ciri poster yang baik adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Tulisan terlalu kecil dan sulit dibaca", "Menggunakan kalimat panjang", "Memiliki gambar menarik dan pesan yang mudah dipahami", "Menggunakan banyak warna tanpa tujuan"], "pairs": [], "answer": "Memiliki gambar menarik dan pesan yang mudah dipahami", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_46", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Perbedaan iklan dan slogan yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Iklan berisi penawaran atau informasi, sedangkan slogan berupa kalimat singkat yang mudah diingat.", "Iklan hanya menggunakan gambar, sedangkan slogan hanya menggunakan angka.", "Iklan selalu panjang, sedangkan slogan selalu berbentuk paragraf.", "Iklan dan slogan tidak memiliki perbedaan."], "pairs": [], "answer": "Iklan berisi penawaran atau informasi, sedangkan slogan berupa kalimat singkat yang mudah diingat.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_47", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Berikut ini yang merupakan contoh kalimat persuasif adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Sampah terdiri atas sampah organik dan anorganik.", "Ayo, buanglah sampah pada tempatnya!", "Sungai mengalir dari hulu ke hilir.", "Bumi merupakan tempat tinggal manusia."], "pairs": [], "answer": "Ayo, buanglah sampah pada tempatnya!", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_48", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Perhatikan slogan berikut!<br>&quot;Buku adalah Jendela Dunia.&quot;<br>Makna slogan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Buku digunakan untuk melihat pemandangan", "Membaca buku dapat menambah pengetahuan dan wawasan", "Buku harus selalu dibawa ke mana saja", "Buku hanya digunakan oleh pelajar"], "pairs": [], "answer": "Membaca buku dapat menambah pengetahuan dan wawasan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_49", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Jika ingin membuat poster tentang bahaya narkoba, kalimat yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Narkoba Membuat Hidup Lebih Menarik!", "Nikmati Hidup Tanpa Aturan!", "Katakan Tidak pada Narkoba, Selamatkan Masa Depan!", "Cobalah Sesuatu yang Baru!"], "pairs": [], "answer": "Katakan Tidak pada Narkoba, Selamatkan Masa Depan!", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261117_08_50", "type": "PG", "subject": "Bahasa Indonesia SMP 8", "text": "Perbedaan utama teks LHO dengan iklan, slogan, dan poster adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Teks LHO menyajikan informasi berdasarkan hasil pengamatan, sedangkan iklan, slogan, dan poster umumnya bertujuan menyampaikan pesan atau memengaruhi pembaca.", "Teks LHO selalu berisi ajakan, sedangkan iklan selalu berisi fakta ilmiah.", "Teks LHO hanya menggunakan gambar, sedangkan poster hanya menggunakan tulisan.", "Semua jenis teks tersebut memiliki tujuan dan struktur yang sama."], "pairs": [], "answer": "Teks LHO menyajikan informasi berdasarkan hasil pengamatan, sedangkan iklan, slogan, dan poster umumnya bertujuan menyampaikan pesan atau memengaruhi pembaca.", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_01", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Pancasila sebagai dasar negara berarti Pancasila menjadi...", "mediaType": "none", "mediaUrl": "", "options": ["Lagu kebangsaan", "Sumber dari segala sumber hukum di Indonesia", "Simbol negara saja", "Peraturan sekolah"], "pairs": [], "answer": "Sumber dari segala sumber hukum di Indonesia", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_02", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Pancasila sebagai dasar negara tercantum secara resmi dalam...", "mediaType": "none", "mediaUrl": "", "options": ["Sumpah Pemuda", "Pembukaan UUD NRI Tahun 1945 alinea ke-4", "Proklamasi Kemerdekaan", "Batang Tubuh UUD 1945 Pasal 1"], "pairs": [], "answer": "Pembukaan UUD NRI Tahun 1945 alinea ke-4", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_03", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Istilah Pancasila pertama kali diperkenalkan oleh Soekarno pada sidang BPUPKI tanggal...", "mediaType": "none", "mediaUrl": "", "options": ["29 Mei 1945", "1 Juni 1945", "22 Juni 1945", "18 Agustus 1945"], "pairs": [], "answer": "1 Juni 1945", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_04", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Panitia yang merumuskan Piagam Jakarta adalah...", "mediaType": "none", "mediaUrl": "", "options": ["BPUPKI", "PPKI", "Panitia Sembilan", "KNIP"], "pairs": [], "answer": "Panitia Sembilan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_05", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Dalam Piagam Jakarta, bunyi sila pertama semula adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Ketuhanan Yang Maha Esa", "Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluknya", "Ketuhanan Yang Berkebudayaan", "Persatuan Indonesia"], "pairs": [], "answer": "Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluknya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_06", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Sila pertama Piagam Jakarta diubah menjadi &quot;Ketuhanan Yang Maha Esa&quot; atas dasar...", "mediaType": "none", "mediaUrl": "", "options": ["Perintah penjajah Jepang", "Menjaga persatuan dan toleransi antar umat beragama", "Usulan dari golongan muda saja", "Agar Indonesia menjadi negara sekuler"], "pairs": [], "answer": "Menjaga persatuan dan toleransi antar umat beragama", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_07", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Nilai-nilai Pancasila pada dasarnya bersumber dari...", "mediaType": "none", "mediaUrl": "", "options": ["Budaya Barat", "Nilai-nilai luhur bangsa Indonesia sendiri", "Undang-undang negara lain", "Ajaran penjajah"], "pairs": [], "answer": "Nilai-nilai luhur bangsa Indonesia sendiri", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_08", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Asal usul Pancasila secara material berasal dari...", "mediaType": "none", "mediaUrl": "", "options": ["Hasil rapat BPUPKI saja", "Kepribadian, budaya, dan adat istiadat bangsa Indonesia", "Buku-buku asing", "Hasil penjajahan Belanda"], "pairs": [], "answer": "Kepribadian, budaya, dan adat istiadat bangsa Indonesia", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_09", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Asal usul Pancasila secara formal adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Nilai budaya masyarakat", "Proses perumusan dan pengesahan oleh BPUPKI dan PPKI", "Tradisi kerajaan Majapahit", "Sumpah Pemuda"], "pairs": [], "answer": "Proses perumusan dan pengesahan oleh BPUPKI dan PPKI", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_10", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Pancasila sebagai ideologi negara berarti Pancasila menjadi...", "mediaType": "none", "mediaUrl": "", "options": ["Cita-cita dan sistem keyakinan yang menjadi pedoman hidup berbangsa", "Lagu wajib nasional", "Aturan yang hanya berlaku di Jawa", "Lambang negara yang tidak boleh diubah gambarnya"], "pairs": [], "answer": "Cita-cita dan sistem keyakinan yang menjadi pedoman hidup berbangsa", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_11", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Ciri ideologi Pancasila yang membedakannya dengan ideologi liberal dan komunis adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Mengutamakan kebebasan individu tanpa batas", "Bersifat terbuka, menghargai keberagaman dan musyawarah", "Menghapus agama dalam kehidupan negara", "Menolak semua perubahan zaman"], "pairs": [], "answer": "Bersifat terbuka, menghargai keberagaman dan musyawarah", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_12", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Pancasila disebut ideologi terbuka karena...", "mediaType": "none", "mediaUrl": "", "options": ["Bisa diganti kapan saja", "Nilai dasarnya tetap, tetapi penjabarannya dapat menyesuaikan perkembangan zaman", "Tidak memiliki nilai yang pasti", "Mengikuti ideologi negara lain"], "pairs": [], "answer": "Nilai dasarnya tetap, tetapi penjabarannya dapat menyesuaikan perkembangan zaman", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_13", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Pancasila sebagai pandangan hidup bangsa berarti...", "mediaType": "none", "mediaUrl": "", "options": ["Hanya dihafalkan saat upacara", "Menjadi pedoman dan arah dalam menjalani kehidupan bermasyarakat, berbangsa, dan bernegara", "Hanya untuk pejabat negara", "Hanya berlaku saat pemilu"], "pairs": [], "answer": "Menjadi pedoman dan arah dalam menjalani kehidupan bermasyarakat, berbangsa, dan bernegara", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_14", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Contoh Pancasila sebagai pandangan hidup dalam kehidupan sehari-hari adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Membantu tetangga yang kesusahan tanpa membeda-bedakan agama", "Menghafal Pancasila untuk ujian saja", "Memajang lambang Garuda di rumah", "Bernyanyi lagu Garuda Pancasila"], "pairs": [], "answer": "Membantu tetangga yang kesusahan tanpa membeda-bedakan agama", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_15", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Pancasila sebagai pedoman dalam berpikir berarti...", "mediaType": "none", "mediaUrl": "", "options": ["Berpikir hanya untuk kepentingan diri sendiri", "Setiap keputusan dan pemikiran didasarkan pada nilai-nilai Pancasila", "Berpikir bebas tanpa aturan", "Meniru pemikiran negara lain"], "pairs": [], "answer": "Setiap keputusan dan pemikiran didasarkan pada nilai-nilai Pancasila", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_16", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Seorang siswa yang tidak menyontek saat ujian telah mengamalkan Pancasila sebagai pedoman dalam...", "mediaType": "none", "mediaUrl": "", "options": ["Berpikir saja", "Bersikap dan bertindak jujur sesuai nilai Ketuhanan dan Kemanusiaan", "Bernyanyi", "Berolahraga"], "pairs": [], "answer": "Bersikap dan bertindak jujur sesuai nilai Ketuhanan dan Kemanusiaan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_17", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Nilai Ketuhanan Yang Maha Esa sebagai pandangan hidup mengajarkan agar kita...", "mediaType": "none", "mediaUrl": "", "options": ["Memaksakan agama kepada orang lain", "Saling menghormati antar pemeluk agama dan beribadah sesuai agama masing-masing", "Tidak perlu beribadah", "Menganggap agama sendiri paling benar dan merendahkan agama lain"], "pairs": [], "answer": "Saling menghormati antar pemeluk agama dan beribadah sesuai agama masing-masing", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_18", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Nilai Kemanusiaan yang Adil dan Beradab mengajarkan...", "mediaType": "none", "mediaUrl": "", "options": ["Manusia boleh berbuat semena-mena", "Memperlakukan manusia secara adil, beradab, dan tidak merendahkan martabat orang lain", "Hanya menghormati orang kaya", "Membeda-bedakan suku"], "pairs": [], "answer": "Memperlakukan manusia secara adil, beradab, dan tidak merendahkan martabat orang lain", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_19", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Nilai Persatuan Indonesia tercermin dalam sikap...", "mediaType": "none", "mediaUrl": "", "options": ["Mengutamakan kepentingan daerah sendiri", "Rela berkorban untuk kepentingan bangsa dan menjaga persatuan", "Tawuran antar sekolah", "Tidak mau bergaul dengan suku lain"], "pairs": [], "answer": "Rela berkorban untuk kepentingan bangsa dan menjaga persatuan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_20", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Nilai Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan mengajarkan...", "mediaType": "none", "mediaUrl": "", "options": ["Keputusan diambil oleh satu orang saja", "Musyawarah untuk mufakat dan menghargai pendapat orang lain", "Suara terbanyak selalu benar tanpa musyawarah", "Demokrasi tanpa aturan"], "pairs": [], "answer": "Musyawarah untuk mufakat dan menghargai pendapat orang lain", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_21", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Nilai Keadilan Sosial bagi Seluruh Rakyat Indonesia mengajarkan...", "mediaType": "none", "mediaUrl": "", "options": ["Kekayaan hanya untuk golongan tertentu", "Setiap warga negara berhak mendapatkan kesejahteraan secara adil dan merata", "Membeda-bedakan dalam pemberian bantuan", "Orang miskin tidak perlu dibantu"], "pairs": [], "answer": "Setiap warga negara berhak mendapatkan kesejahteraan secara adil dan merata", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_22", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Jika ada teman berbeda agama sedang beribadah, sikap yang sesuai nilai Pancasila adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Mengganggu ibadahnya", "Menghormati dan tidak mengganggunya", "Mengejeknya", "Memaksanya pindah agama"], "pairs": [], "answer": "Menghormati dan tidak mengganggunya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_23", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Perwujudan nilai Pancasila dalam bidang politik adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Pemilihan umum yang langsung, umum, bebas, rahasia, jujur, dan adil", "Menolak pemilu", "Kekuasaan hanya untuk satu kelompok", "Membayar pajak"], "pairs": [], "answer": "Pemilihan umum yang langsung, umum, bebas, rahasia, jujur, dan adil", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_24", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Perwujudan nilai Pancasila dalam bidang ekonomi adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Monopoli oleh orang kaya", "Gotong royong, koperasi, dan ekonomi kerakyatan untuk kesejahteraan bersama", "Menimbun barang", "Persaingan tidak sehat"], "pairs": [], "answer": "Gotong royong, koperasi, dan ekonomi kerakyatan untuk kesejahteraan bersama", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_25", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Perwujudan nilai Pancasila dalam bidang hukum adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Hukum tajam ke bawah tumpul ke atas", "Semua warga negara sama di hadapan hukum tanpa pandang bulu", "Hukum hanya berlaku untuk rakyat kecil", "Pejabat kebal hukum"], "pairs": [], "answer": "Semua warga negara sama di hadapan hukum tanpa pandang bulu", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_26", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Perwujudan nilai Pancasila dalam bidang sosial budaya adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Menolak budaya daerah", "Melestarikan budaya daerah dan menghargai keberagaman budaya", "Menganggap budaya asing lebih hebat", "Menghilangkan bahasa daerah"], "pairs": [], "answer": "Melestarikan budaya daerah dan menghargai keberagaman budaya", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_27", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Perwujudan nilai Pancasila dalam bidang pertahanan dan keamanan adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Hanya tugas TNI dan Polri", "Bela negara menjadi tanggung jawab seluruh warga negara", "Menyerahkan negara kepada negara lain", "Tidak peduli pada keamanan lingkungan"], "pairs": [], "answer": "Bela negara menjadi tanggung jawab seluruh warga negara", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_28", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Tujuan negara Indonesia menurut Pembukaan UUD NRI Tahun 1945 adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia", "Menguasai negara lain", "Menjadi negara terkaya di dunia", "Menghapus keberagaman"], "pairs": [], "answer": "Melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_29", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Salah satu tujuan negara Indonesia adalah memajukan kesejahteraan umum. Contohnya adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Pemerintah membangun sekolah, rumah sakit, dan jalan", "Pemerintah menaikkan pajak tanpa manfaat", "Pemerintah melarang pendidikan", "Pemerintah hanya membangun di kota besar"], "pairs": [], "answer": "Pemerintah membangun sekolah, rumah sakit, dan jalan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_30", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Tujuan negara &quot;mencerdaskan kehidupan bangsa&quot; diwujudkan melalui...", "mediaType": "none", "mediaUrl": "", "options": ["Wajib belajar dan peningkatan kualitas pendidikan", "Membatasi akses pendidikan", "Melarang anak bersekolah", "Hanya pendidikan untuk orang kaya"], "pairs": [], "answer": "Wajib belajar dan peningkatan kualitas pendidikan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_31", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Tujuan negara &quot;ikut melaksanakan ketertiban dunia&quot; berarti Indonesia...", "mediaType": "none", "mediaUrl": "", "options": ["Diam saja jika ada perang", "Aktif dalam perdamaian dunia, misalnya mengirim pasukan perdamaian PBB", "Menjajah negara lain", "Memutus hubungan dengan semua negara"], "pairs": [], "answer": "Aktif dalam perdamaian dunia, misalnya mengirim pasukan perdamaian PBB", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_32", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Menjalankan UUD NRI Tahun 1945 di lingkungan sekolah dapat dilakukan dengan...", "mediaType": "none", "mediaUrl": "", "options": ["Melanggar tata tertib sekolah", "Menaati tata tertib, menghormati guru, dan mengikuti upacara", "Membully teman", "Tidak mengerjakan tugas"], "pairs": [], "answer": "Menaati tata tertib, menghormati guru, dan mengikuti upacara", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_33", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Contoh menjalankan UUD NRI Tahun 1945 di lingkungan keluarga adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Anak tidak menghormati orang tua", "Saling menghormati, membantu pekerjaan rumah, dan menghargai pendapat anggota keluarga", "Orang tua bersikap tidak adil kepada anak", "Tidak melaksanakan ibadah"], "pairs": [], "answer": "Saling menghormati, membantu pekerjaan rumah, dan menghargai pendapat anggota keluarga", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_34", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Contoh menjalankan UUD NRI Tahun 1945 di lingkungan masyarakat adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Gotong royong membersihkan lingkungan dan menaati peraturan desa", "Membuang sampah sembarangan", "Tidak ikut ronda malam", "Membuat keributan di lingkungan"], "pairs": [], "answer": "Gotong royong membersihkan lingkungan dan menaati peraturan desa", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_35", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Siswa yang membuang sampah pada tempatnya telah melaksanakan...", "mediaType": "none", "mediaUrl": "", "options": ["Kewajiban menjaga kebersihan lingkungan sebagai wujud cinta tanah air", "Hak untuk mengotori lingkungan", "Kewajiban untuk tidak belajar", "Hak untuk merusak fasilitas umum"], "pairs": [], "answer": "Kewajiban menjaga kebersihan lingkungan sebagai wujud cinta tanah air", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_36", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Pasal 27 ayat 1 UUD NRI Tahun 1945 menyatakan bahwa segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan dan wajib menjunjung hukum. Artinya...", "mediaType": "none", "mediaUrl": "", "options": ["Pejabat boleh melanggar hukum", "Semua warga negara sama di depan hukum", "Hukum hanya untuk rakyat miskin", "Warga negara bebas melanggar hukum"], "pairs": [], "answer": "Semua warga negara sama di depan hukum", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_37", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Pasal 28E UUD NRI Tahun 1945 menjamin kebebasan setiap orang untuk...", "mediaType": "none", "mediaUrl": "", "options": ["Berbuat semaunya", "Memeluk agama, beribadah, dan menyampaikan pendapat", "Menghina orang lain", "Melanggar hukum"], "pairs": [], "answer": "Memeluk agama, beribadah, dan menyampaikan pendapat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_38", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Berani mengeluarkan pendapat merupakan hak warga negara yang dijamin dalam...", "mediaType": "none", "mediaUrl": "", "options": ["Pasal 28 UUD NRI Tahun 1945", "Pasal 1 UUD NRI Tahun 1945", "Sumpah Pemuda", "Proklamasi"], "pairs": [], "answer": "Pasal 28 UUD NRI Tahun 1945", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_39", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Cara yang benar dalam mengeluarkan pendapat di kelas adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Berteriak dan memotong pembicaraan guru", "Mengangkat tangan, berbicara sopan, dan menghargai pendapat orang lain", "Mengejek pendapat teman", "Memaksakan pendapat sendiri agar diterima"], "pairs": [], "answer": "Mengangkat tangan, berbicara sopan, dan menghargai pendapat orang lain", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_40", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Jika pendapat kita berbeda dengan teman saat musyawarah, sikap yang sesuai Pancasila adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Marah dan meninggalkan musyawarah", "Tetap menghargai pendapat teman dan mencari mufakat", "Mengancam teman", "Tidak mau lagi bermusyawarah"], "pairs": [], "answer": "Tetap menghargai pendapat teman dan mencari mufakat", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_41", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Kebebasan mengeluarkan pendapat harus dibatasi oleh...", "mediaType": "none", "mediaUrl": "", "options": ["Kemauan sendiri", "Hukum, norma, dan hak orang lain", "Kekuasaan", "Uang"], "pairs": [], "answer": "Hukum, norma, dan hak orang lain", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_42", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Contoh berani mengeluarkan pendapat yang bertanggung jawab di media sosial adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Menyebarkan hoaks", "Menyampaikan kritik dengan sopan, jujur, dan berdasarkan fakta", "Menghujat orang lain", "Menyebarkan ujaran kebencian"], "pairs": [], "answer": "Menyampaikan kritik dengan sopan, jujur, dan berdasarkan fakta", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_43", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Seorang siswa menyampaikan usul agar jadwal piket kelas diperbaiki. Sikap ini menunjukkan...", "mediaType": "none", "mediaUrl": "", "options": ["Berani mengeluarkan pendapat untuk kebaikan bersama", "Melawan guru", "Suka mencari masalah", "Tidak taat aturan"], "pairs": [], "answer": "Berani mengeluarkan pendapat untuk kebaikan bersama", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_44", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Jika kita tidak setuju dengan peraturan sekolah, tindakan yang sesuai Pancasila adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Melanggar peraturan tersebut diam-diam", "Menyampaikan keberatan melalui OSIS atau musyawarah dengan sopan", "Mengajak teman demo anarkis", "Tidak masuk sekolah"], "pairs": [], "answer": "Menyampaikan keberatan melalui OSIS atau musyawarah dengan sopan", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_45", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Nilai Pancasila yang paling menonjol dalam kegiatan musyawarah adalah sila ke...", "mediaType": "none", "mediaUrl": "", "options": ["1", "2", "3", "4"], "pairs": [], "answer": "4", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_46", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Nilai Pancasila yang paling menonjol dalam kegiatan bakti sosial membantu korban bencana adalah sila ke...", "mediaType": "none", "mediaUrl": "", "options": ["1", "2", "3", "5"], "pairs": [], "answer": "2", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_47", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Nilai Pancasila yang paling menonjol dalam kegiatan gotong royong membangun jembatan desa adalah sila ke...", "mediaType": "none", "mediaUrl": "", "options": ["2", "3", "4", "5"], "pairs": [], "answer": "3", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_48", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Pancasila sebagai dasar negara dan pandangan hidup harus dijaga karena...", "mediaType": "none", "mediaUrl": "", "options": ["Agar Indonesia tetap bersatu, adil, dan beradab di tengah keberagaman", "Agar Indonesia sama dengan negara lain", "Agar tidak ada perubahan sama sekali", "Agar rakyat tidak boleh berpendapat"], "pairs": [], "answer": "Agar Indonesia tetap bersatu, adil, dan beradab di tengah keberagaman", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_49", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Tantangan dalam mengamalkan Pancasila di era globalisasi adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Masuknya budaya asing yang bertentangan dengan nilai Pancasila", "Tidak ada internet", "Tidak ada budaya asing", "Semua budaya asing baik"], "pairs": [], "answer": "Masuknya budaya asing yang bertentangan dengan nilai Pancasila", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261119_08_50", "type": "PG", "subject": "Pendidikan Pancasila SMP 8", "text": "Sikap terbaik sebagai pelajar dalam mengamalkan Pancasila di era digital adalah...", "mediaType": "none", "mediaUrl": "", "options": ["Menyaring informasi, tidak menyebarkan hoaks, dan menggunakan media sosial secara santun", "Mengikuti semua tren luar negeri tanpa saringan", "Tidak menggunakan internet sama sekali", "Membully teman di media sosial"], "pairs": [], "answer": "Menyaring informasi, tidak menyebarkan hoaks, dan menggunakan media sosial secara santun", "weight": 10, "explanation": "Sesuai kunci jawaban."}, {"id": "Q_20261108_08_01", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang pemain bola basket ingin mengoper bola kepada temannya yang berada di depannya dengan jarak dekat. Teknik operan yang paling tepat digunakan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bounce pass", "Chest pass", "Overhead pass", "Baseball pass"], "pairs": [], "answer": "Chest pass", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_08_02", "type": "PG", "subject": "PJOK SMP 8", "text": "Ketika seorang pemain dijaga ketat oleh lawan, ia melakukan operan dengan cara memantulkan bola ke lantai agar tidak mudah direbut. Teknik yang digunakan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Chest pass", "Overhead pass", "Bounce pass", "Shooting"], "pairs": [], "answer": "Bounce pass", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_08_03", "type": "PG", "subject": "PJOK SMP 8", "text": "Dalam melakukan chest pass, posisi kedua tangan yang benar ketika memegang bola adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Di depan dada dengan kedua siku ditekuk", "Di atas kepala dengan siku lurus", "Di samping pinggang dengan tangan terbuka", "Di belakang badan dengan kedua tangan lurus"], "pairs": [], "answer": "Di depan dada dengan kedua siku ditekuk", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_08_04", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang pemain menerima operan dari temannya, tetapi bola terlepas karena kedua tangannya kaku saat menangkap. Perbaikan teknik yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menutup mata saat bola datang", "Menangkap bola menggunakan satu tangan", "Menjauhkan kedua tangan dari arah bola", "Menyiapkan kedua tangan dan sedikit menariknya mengikuti arah datangnya bola"], "pairs": [], "answer": "Menyiapkan kedua tangan dan sedikit menariknya mengikuti arah datangnya bola", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_08_05", "type": "PG", "subject": "PJOK SMP 8", "text": "Dalam permainan bola basket, seorang pemain melakukan dribbling dengan posisi bola terlalu tinggi sehingga mudah direbut lawan. Cara memperbaiki gerakan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menghentikan gerakan menggiring bola", "Memantulkan bola lebih rendah dan menjaga bola tetap dekat dengan tubuh", "Menggiring bola menggunakan kedua tangan secara bersamaan", "Memukul bola sekuat-kuatnya ke lantai"], "pairs": [], "answer": "Memantulkan bola lebih rendah dan menjaga bola tetap dekat dengan tubuh", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_08_06", "type": "PG", "subject": "PJOK SMP 8", "text": "Ketika menggiring bola, seorang pemain melihat temannya berada dalam posisi bebas di dekat ring. Tindakan yang paling tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Terus menggiring bola tanpa memperhatikan teman", "Menghentikan permainan", "Mengoper bola kepada teman yang berada dalam posisi bebas", "Membawa bola kembali ke daerah sendiri"], "pairs": [], "answer": "Mengoper bola kepada teman yang berada dalam posisi bebas", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_08_07", "type": "PG", "subject": "PJOK SMP 8", "text": "Gerakan memutar badan dengan salah satu kaki tetap menjadi tumpuan dalam permainan bola basket disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Pivot", "Shooting", "Rebound", "Passing"], "pairs": [], "answer": "Pivot", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_08_08", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang pemain melakukan pivot untuk menghindari penjagaan lawan. Agar tidak terjadi pelanggaran, pemain harus ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengangkat kedua kaki secara bersamaan", "Memindahkan kedua kaki secara bergantian tanpa aturan", "Melompat sambil membawa bola", "Mempertahankan satu kaki sebagai poros saat berputar"], "pairs": [], "answer": "Mempertahankan satu kaki sebagai poros saat berputar", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_08_09", "type": "PG", "subject": "PJOK SMP 8", "text": "Saat melakukan shooting, seorang pemain sering gagal memasukkan bola karena arah lemparannya terlalu rendah. Hal yang perlu diperbaiki adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Posisi kaki dijauhkan dari ring", "Sudut dan arah lemparan bola menuju ring", "Pandangan diarahkan ke lantai", "Bola dilempar menggunakan dua tangan dari belakang badan"], "pairs": [], "answer": "Sudut dan arah lemparan bola menuju ring", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_08_10", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang pemain melakukan tembakan ke ring, tetapi bola memantul keluar. Pemain lain melompat dan menangkap bola tersebut. Gerakan yang dilakukan pemain kedua disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Pivot", "Dribbling", "Rebound", "Chest pass"], "pairs": [], "answer": "Rebound", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_08_11", "type": "PG", "subject": "PJOK SMP 8", "text": "Dalam permainan bola basket, seorang pemain melakukan operan kepada temannya yang berada di belakang pemain lawan. Operan tersebut bertujuan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Membuka peluang serangan", "Memperlambat permainan", "Menghentikan pergerakan teman", "Menghindari penguasaan bola"], "pairs": [], "answer": "Membuka peluang serangan", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_08_12", "type": "PG", "subject": "PJOK SMP 8", "text": "Perhatikan situasi berikut!<br>Seorang pemain menggiring bola dengan tangan kanan. Ketika lawan menghadang dari sebelah kanan, ia memindahkan pantulan bola ke tangan kiri.<br>Gerakan tersebut bertujuan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Menghentikan permainan", "Mengurangi kecepatan bola", "Melakukan tembakan ke ring", "Melindungi bola dari jangkauan lawan"], "pairs": [], "answer": "Melindungi bola dari jangkauan lawan", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_08_13", "type": "PG", "subject": "PJOK SMP 8", "text": "Ketika melakukan passing, seorang pemain mengoper bola terlalu keras sehingga sulit ditangkap oleh temannya. Kesalahan tersebut menunjukkan bahwa pemain belum mampu mengatur ....", "mediaType": "none", "mediaUrl": "", "options": ["Posisi ring", "Kekuatan dan ketepatan operan", "Jumlah pemain", "Ukuran lapangan"], "pairs": [], "answer": "Kekuatan dan ketepatan operan", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_08_14", "type": "PG", "subject": "PJOK SMP 8", "text": "Dalam pertandingan bola basket, seorang pemain mendapatkan bola pantul dari tembakan yang gagal masuk. Agar tim dapat melanjutkan serangan, tindakan yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Membiarkan bola jatuh", "Melempar bola keluar lapangan", "Mengamankan bola dan mengoper kepada teman yang berada dalam posisi baik", "Menghentikan permainan"], "pairs": [], "answer": "Mengamankan bola dan mengoper kepada teman yang berada dalam posisi baik", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_08_15", "type": "PG", "subject": "PJOK SMP 8", "text": "Sebuah tim sering kehilangan bola karena semua pemain ingin menggiring bola sendiri. Upaya terbaik untuk memperbaiki permainan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Meningkatkan kerja sama melalui passing dan pergerakan tanpa bola", "Mengurangi jumlah operan", "Membiarkan satu pemain menguasai bola", "Menghindari gerakan pivot"], "pairs": [], "answer": "Meningkatkan kerja sama melalui passing dan pergerakan tanpa bola", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_08_16", "type": "PG", "subject": "PJOK SMP 8", "text": "Dalam latihan bola basket, guru meminta peserta didik melakukan rangkaian passing, dribbling, pivot, dan shooting. Tujuan utama latihan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Menghafalkan nama teknik saja", "Meningkatkan kecepatan berlari saja", "Mengurangi keterampilan bermain", "Menggabungkan beberapa teknik dasar dalam permainan"], "pairs": [], "answer": "Menggabungkan beberapa teknik dasar dalam permainan", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_08_17", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang pemain menerima bola servis lawan yang datang rendah. Teknik yang paling tepat digunakan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Passing atas", "Passing bawah", "Spike", "Block"], "pairs": [], "answer": "Passing bawah", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_08_18", "type": "PG", "subject": "PJOK SMP 8", "text": "Ketika melakukan passing bawah, kedua lengan harus dirapatkan. Tujuannya adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mempercepat gerakan kaki", "Mengurangi pantulan bola", "Membentuk bidang pantul yang kuat dan terarah", "Membuat bola bergerak ke belakang"], "pairs": [], "answer": "Membentuk bidang pantul yang kuat dan terarah", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_08_19", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang pemain melakukan passing bawah, tetapi bola sering melambung terlalu jauh. Kesalahan yang mungkin terjadi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Ayunan lengan terlalu kuat", "Kedua tangan dirapatkan", "Lutut sedikit ditekuk", "Pandangan mengikuti arah bola"], "pairs": [], "answer": "Ayunan lengan terlalu kuat", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_08_20", "type": "PG", "subject": "PJOK SMP 8", "text": "Passing atas biasanya digunakan ketika pemain akan memberikan umpan kepada teman yang berada di dekat net. Bagian tubuh yang digunakan untuk melakukan gerakan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Telapak kaki", "Lengan bawah", "Kepalan tangan", "Jari-jari kedua tangan"], "pairs": [], "answer": "Jari-jari kedua tangan", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_08_21", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang pemain melakukan passing atas dengan posisi jari-jari tangan terlalu kaku. Akibat yang mungkin terjadi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bola selalu bergerak lurus", "Bola sulit diarahkan dan kontrol menjadi kurang baik", "Bola otomatis masuk ke daerah lawan", "Pemain lebih mudah melakukan block"], "pairs": [], "answer": "Bola sulit diarahkan dan kontrol menjadi kurang baik", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_08_22", "type": "PG", "subject": "PJOK SMP 8", "text": "Servis bawah dilakukan dengan cara memukul bola dari arah bawah. Agar bola melewati net, pemain harus ....", "mediaType": "none", "mediaUrl": "", "options": ["Memukul bola ke arah lantai", "Membelakangi net", "Mengayunkan tangan dari belakang ke depan dan mengenai bola dengan tepat", "Mengangkat kedua tangan tanpa memukul bola"], "pairs": [], "answer": "Mengayunkan tangan dari belakang ke depan dan mengenai bola dengan tepat", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_08_23", "type": "PG", "subject": "PJOK SMP 8", "text": "Ketika melakukan servis atas, bola dilambungkan ke atas sebelum dipukul. Tujuan lambungan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Memudahkan pemain melakukan pukulan dengan tepat", "Menghentikan permainan", "Membuat bola jatuh di belakang pemain", "Mengurangi jangkauan tangan"], "pairs": [], "answer": "Memudahkan pemain melakukan pukulan dengan tepat", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_08_24", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang pemain melakukan servis atas, tetapi bola sering keluar lapangan. Hal yang perlu diperbaiki adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Posisi kaki saat berdiri saja", "Tinggi net permainan", "Jumlah pemain dalam regu", "Arah dan kekuatan pukulan bola"], "pairs": [], "answer": "Arah dan kekuatan pukulan bola", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_08_25", "type": "PG", "subject": "PJOK SMP 8", "text": "Dalam permainan bola voli, pemain melakukan passing bawah kepada pengumpan, kemudian pengumpan memberikan bola kepada penyerang. Penyerang selanjutnya melakukan ....", "mediaType": "none", "mediaUrl": "", "options": ["Servis", "Spike", "Passing bawah", "Block"], "pairs": [], "answer": "Spike", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_08_26", "type": "PG", "subject": "PJOK SMP 8", "text": "Urutan gerakan spike yang benar adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mendarat, awalan, memukul bola, tolakan", "Tolakan, awalan, mendarat, memukul bola", "Awalan, tolakan, memukul bola, mendarat", "Memukul bola, mendarat, awalan, tolakan"], "pairs": [], "answer": "Awalan, tolakan, memukul bola, mendarat", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_08_27", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang pemain sering gagal melakukan spike karena melompat terlalu cepat sebelum bola datang. Hal yang harus diperbaiki adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Ketepatan waktu melakukan tolakan dan perkenaan bola", "Posisi berdiri setelah mendarat saja", "Cara melakukan servis bawah", "Jumlah langkah pemain lain"], "pairs": [], "answer": "Ketepatan waktu melakukan tolakan dan perkenaan bola", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_08_28", "type": "PG", "subject": "PJOK SMP 8", "text": "Ketika pemain lawan melakukan spike, seorang pemain melompat di dekat net dengan kedua tangan diangkat untuk membendung bola. Teknik tersebut disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Passing", "Servis", "Dribbling", "Block"], "pairs": [], "answer": "Block", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_08_29", "type": "PG", "subject": "PJOK SMP 8", "text": "Dalam melakukan block, pemain harus memperhatikan waktu lompatan. Jika pemain melompat terlalu cepat, akibatnya adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Bola akan berhenti di udara", "Tangan tidak berada pada posisi yang tepat saat bola datang", "Serangan lawan pasti gagal", "Pemain dapat melakukan servis langsung"], "pairs": [], "answer": "Tangan tidak berada pada posisi yang tepat saat bola datang", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_08_30", "type": "PG", "subject": "PJOK SMP 8", "text": "Sebuah tim bola voli sering gagal menerima servis lawan karena posisi pemain terlalu berdekatan. Perbaikan yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Semua pemain berdiri di depan net", "Semua pemain berada di belakang lapangan", "Mengatur posisi pemain agar wilayah penerimaan bola terbagi dengan baik", "Mengurangi komunikasi antarpemain"], "pairs": [], "answer": "Mengatur posisi pemain agar wilayah penerimaan bola terbagi dengan baik", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_08_31", "type": "PG", "subject": "PJOK SMP 8", "text": "Dalam pencak silat, kuda-kuda merupakan teknik dasar yang berfungsi untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Menjaga keseimbangan dan kekuatan posisi tubuh", "Mempercepat gerakan tangan", "Mengurangi kekuatan kaki", "Menghentikan pertandingan"], "pairs": [], "answer": "Menjaga keseimbangan dan kekuatan posisi tubuh", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_08_32", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang pesilat melakukan kuda-kuda depan dengan satu kaki ditekuk di depan dan kaki lainnya berada di belakang. Sikap tersebut berguna untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Menghindari seluruh gerakan lawan", "Melakukan gerakan melompat", "Mempercepat gerakan tangan saja", "Menjaga keseimbangan ketika melakukan serangan ke depan"], "pairs": [], "answer": "Menjaga keseimbangan ketika melakukan serangan ke depan", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_08_33", "type": "PG", "subject": "PJOK SMP 8", "text": "Ketika menghadapi lawan, seorang pesilat melakukan sikap pasang. Tujuan gerakan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Beristirahat sebelum pertandingan", "Mempersiapkan diri untuk menyerang dan bertahan", "Menghindari semua gerakan kaki", "Mengakhiri pertandingan"], "pairs": [], "answer": "Mempersiapkan diri untuk menyerang dan bertahan", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_08_34", "type": "PG", "subject": "PJOK SMP 8", "text": "Dalam pencak silat, pola langkah digunakan untuk mengatur perpindahan posisi kaki. Manfaat gerakan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Memperindah gerakan tanpa tujuan", "Mengurangi keseimbangan tubuh", "Memudahkan pesilat mengatur posisi saat menyerang dan bertahan", "Menghindari penggunaan teknik pukulan"], "pairs": [], "answer": "Memudahkan pesilat mengatur posisi saat menyerang dan bertahan", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_08_35", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang pesilat melakukan pukulan lurus ke arah depan dengan tangan mengepal. Agar pukulan memiliki kekuatan yang baik, pesilat perlu memperhatikan ....", "mediaType": "none", "mediaUrl": "", "options": ["Posisi kuda-kuda dan koordinasi gerakan tubuh", "Posisi kepala saja", "Gerakan kaki tanpa menggunakan tangan", "Kecepatan lawan"], "pairs": [], "answer": "Posisi kuda-kuda dan koordinasi gerakan tubuh", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_08_36", "type": "PG", "subject": "PJOK SMP 8", "text": "Tendangan sabit dalam pencak silat dilakukan dengan lintasan gerakan kaki ....", "mediaType": "none", "mediaUrl": "", "options": ["Lurus ke depan", "Lurus ke belakang", "Ke arah bawah", "Melengkung seperti sabit"], "pairs": [], "answer": "Melengkung seperti sabit", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_08_37", "type": "PG", "subject": "PJOK SMP 8", "text": "Ketika melakukan tendangan, seorang pesilat kehilangan keseimbangan setelah mengayunkan kaki. Hal yang perlu diperbaiki adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mempercepat gerakan kepala", "Posisi kaki tumpu dan keseimbangan tubuh", "Mengurangi gerakan tangan", "Menutup mata ketika menendang"], "pairs": [], "answer": "Posisi kaki tumpu dan keseimbangan tubuh", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_08_38", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang pesilat menggerakkan lengannya untuk menahan pukulan lawan. Teknik pembelaan yang dilakukan disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Tendangan", "Pukulan", "Tangkisan", "Pola langkah"], "pairs": [], "answer": "Tangkisan", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_08_39", "type": "PG", "subject": "PJOK SMP 8", "text": "Ketika lawan melakukan tendangan ke arah tubuh, seorang pesilat menggeser tubuh ke samping agar tidak terkena serangan. Gerakan tersebut disebut ....", "mediaType": "none", "mediaUrl": "", "options": ["Elakan", "Pukulan", "Tendangan", "Kuda-kuda"], "pairs": [], "answer": "Elakan", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_08_40", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang pesilat bergerak mundur untuk menjauh dari jangkauan serangan lawan. Teknik pembelaan tersebut termasuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Pukulan", "Tendangan", "Tangkisan", "Hindaran"], "pairs": [], "answer": "Hindaran", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_08_41", "type": "PG", "subject": "PJOK SMP 8", "text": "Perhatikan rangkaian gerakan berikut!<br>Mengambil sikap pasang.<br>Melakukan pola langkah ke samping.<br>Melakukan tangkisan terhadap serangan lawan.<br>Melakukan pukulan ke arah sasaran yang diperbolehkan.<br>Rangkaian tersebut menunjukkan ....", "mediaType": "none", "mediaUrl": "", "options": ["Gerakan pemanasan pencak silat", "Kombinasi gerakan menyerang dan membela diri", "Gerakan pendinginan", "Gerakan tanpa menggunakan teknik dasar"], "pairs": [], "answer": "Kombinasi gerakan menyerang dan membela diri", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_08_42", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang pesilat hanya mengandalkan pukulan tanpa memperhatikan kuda-kuda dan pola langkah. Akibat yang mungkin terjadi adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Gerakan semakin seimbang", "Pertahanan semakin kuat", "Tubuh mudah kehilangan keseimbangan", "Serangan selalu tepat sasaran"], "pairs": [], "answer": "Tubuh mudah kehilangan keseimbangan", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_08_43", "type": "PG", "subject": "PJOK SMP 8", "text": "Dalam pencak silat, tangkisan dan elakan sama-sama termasuk teknik belaan. Perbedaan keduanya adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Tangkisan membendung serangan, sedangkan elakan menghindari serangan dengan mengubah posisi tubuh", "Tangkisan menggunakan kaki, sedangkan elakan menggunakan kepala", "Tangkisan untuk menyerang, sedangkan elakan untuk memukul", "Keduanya hanya digunakan untuk melakukan tendangan"], "pairs": [], "answer": "Tangkisan membendung serangan, sedangkan elakan menghindari serangan dengan mengubah posisi tubuh", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_08_44", "type": "PG", "subject": "PJOK SMP 8", "text": "Lompat jauh merupakan salah satu cabang olahraga atletik yang bertujuan untuk ....", "mediaType": "none", "mediaUrl": "", "options": ["Melompat setinggi mungkin", "Berlari secepat mungkin", "Melempar sejauh mungkin", "Melompat sejauh mungkin dengan teknik yang benar"], "pairs": [], "answer": "Melompat sejauh mungkin dengan teknik yang benar", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_08_45", "type": "PG", "subject": "PJOK SMP 8", "text": "Tahapan pertama dalam melakukan lompat jauh adalah awalan. Tujuan melakukan awalan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengurangi kecepatan tubuh", "Mendapatkan kecepatan sebelum melakukan tolakan", "Menghentikan gerakan tubuh", "Memperpendek jarak lompatan"], "pairs": [], "answer": "Mendapatkan kecepatan sebelum melakukan tolakan", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_08_46", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang peserta didik melakukan awalan dengan berlari terlalu lambat sehingga hasil lompatannya kurang jauh. Hal yang perlu diperbaiki adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Posisi saat mendarat", "Gerakan tangan ketika melayang", "Kecepatan dan irama langkah saat awalan", "Posisi badan setelah mendarat"], "pairs": [], "answer": "Kecepatan dan irama langkah saat awalan", "weight": 10, "explanation": "Kunci jawaban: C."}, {"id": "Q_20261108_08_47", "type": "PG", "subject": "PJOK SMP 8", "text": "Dalam lompat jauh, tolakan dilakukan menggunakan salah satu kaki terkuat pada papan tolakan. Tujuan tolakan adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengubah kecepatan lari menjadi gerakan melompat ke depan dan ke atas", "Menghentikan gerakan tubuh", "Mengurangi jarak lompatan", "Membuat tubuh bergerak ke belakang"], "pairs": [], "answer": "Mengubah kecepatan lari menjadi gerakan melompat ke depan dan ke atas", "weight": 10, "explanation": "Kunci jawaban: A."}, {"id": "Q_20261108_08_48", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang pelompat melakukan tolakan dengan melewati papan tolakan. Akibatnya, lompatan tersebut dinyatakan tidak sah. Hal yang harus diperbaiki adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Cara menggerakkan tangan", "Posisi tubuh saat mendarat", "Cara mengayunkan kaki saat melayang", "Ketepatan langkah terakhir sebelum melakukan tolakan"], "pairs": [], "answer": "Ketepatan langkah terakhir sebelum melakukan tolakan", "weight": 10, "explanation": "Kunci jawaban: D."}, {"id": "Q_20261108_08_49", "type": "PG", "subject": "PJOK SMP 8", "text": "Saat melayang di udara, seorang pelompat mengayunkan kedua kaki ke depan sebelum mendarat. Tujuan gerakan tersebut adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mengurangi kecepatan awalan", "Mempersiapkan posisi tubuh untuk pendaratan", "Mengubah arah lompatan ke belakang", "Menghentikan gerakan tubuh"], "pairs": [], "answer": "Mempersiapkan posisi tubuh untuk pendaratan", "weight": 10, "explanation": "Kunci jawaban: B."}, {"id": "Q_20261108_08_50", "type": "PG", "subject": "PJOK SMP 8", "text": "Seorang peserta didik melakukan lompat jauh dengan awalan dan tolakan yang baik. Namun, saat mendarat, tubuhnya jatuh ke belakang sehingga hasil lompatan menjadi lebih pendek. Perbaikan yang tepat adalah ....", "mediaType": "none", "mediaUrl": "", "options": ["Mendarat menggunakan satu kaki", "Menarik kedua kaki ke belakang", "Menjulurkan kedua kaki ke depan dan membawa badan ke depan saat mendarat", "Menjatuhkan kedua tangan ke belakang tubuh"], "pairs": [], "answer": "Menjulurkan kedua kaki ke depan dan membawa badan ke depan saat mendarat", "weight": 10, "explanation": "Kunci jawaban: C."}];

(function bootstrapV37Defaults() {
  try {
    const existingList = JSON.parse(localStorage.getItem('CBT_MAPEL_LIST_V1_SMP8B') || 'null');
    if (!Array.isArray(existingList) || existingList.length < 10) {
      localStorage.setItem('CBT_MAPEL_LIST_V1_SMP8B', JSON.stringify(DEFAULT_OFFICIAL_SUBJECTS));
    }
    const existingMeta = JSON.parse(localStorage.getItem('CBT_MAPEL_META_V1_SMP8B') || 'null') || {};
    localStorage.setItem('CBT_MAPEL_META_V1_SMP8B', JSON.stringify({ ...DEFAULT_OFFICIAL_SUBJECTS_META, ...existingMeta }));
  } catch (e) {}
})();


function loadSavedClassesMeta() {
  try {
    const rawStr = localStorage.getItem(CLASSES_META_KEY);
    if (rawStr !== null) {
      const raw = JSON.parse(rawStr);
      if (Array.isArray(raw)) return raw;
    }
  } catch (e) {}
  return [];
}

let DB_CACHE = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null') || {
  settings: {
    examTitle: 'ASAS CBT SRT 68 — SMP Kelas 8B',
    subject: "IPA SMP 8",
    durationMinutes: 90,
    activeToken: 'SMP8B26',
    shuffleQuestions: true,
    shuffleOptions: true,
    showReviewAfterSubmit: true,
    maxViolations: 3,
    subjectsList: [...DEFAULT_OFFICIAL_SUBJECTS],
    subjectsMeta: { ...DEFAULT_OFFICIAL_SUBJECTS_META }
  },
  classesList: loadSavedClassesMeta(),
  users: [
    {
      id: 'USR_ADMIN_1',
      username: 'admin',
      password: '123',
      name: 'Administrator Utama',
      role: 'Admin',
      kelas: "Panitia SMP Kelas 8B",
      idKelas: '-',
      sesi: '-',
      ruang: '-'
    },
    {"id": "USR_ADMIN_FAJAR", "username": "Fajar", "password": "123", "name": "Fajar Jamal, S.T., Gr.", "role": "Admin", "kelas": "Admin & Proktor SMP Kelas 8B", "idKelas": "-", "sesi": "Sesi 1 - Senin, 30 November 2026 (07:30 - 09:00)", "ruang": "Ruang Ujian SMP 8B"},
    ...DEFAULT_PROKTOR_USERS,
    ...DEFAULT_GURU_USERS,
    ...DEFAULT_WALI_USERS,
    ...DEFAULT_SISWA_USERS
  ],
  questions: [...DEFAULT_OFFICIAL_QUESTIONS],
  sessionsList: [{"id": "S_SMP8B_20261130_01", "name": "Sesi 1", "examDate": "2026-11-30", "examDay": "Senin", "start": "07:30", "end": "09:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP8B_20261130_02", "name": "Sesi 2", "examDate": "2026-11-30", "examDay": "Senin", "start": "09:30", "end": "11:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP8B_20261201_03", "name": "Sesi 1", "examDate": "2026-12-01", "examDay": "Selasa", "start": "07:00", "end": "08:30", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP8B_20261201_04", "name": "Sesi 2", "examDate": "2026-12-01", "examDay": "Selasa", "start": "08:30", "end": "10:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP8B_20261201_05", "name": "Sesi 3", "examDate": "2026-12-01", "examDay": "Selasa", "start": "10:15", "end": "11:45", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP8B_20261202_06", "name": "Sesi 1", "examDate": "2026-12-02", "examDay": "Rabu", "start": "07:30", "end": "09:30", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP8B_20261202_07", "name": "Sesi 2", "examDate": "2026-12-02", "examDay": "Rabu", "start": "10:00", "end": "11:30", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP8B_20261203_08", "name": "Sesi 1", "examDate": "2026-12-03", "examDay": "Kamis", "start": "07:30", "end": "09:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP8B_20261203_09", "name": "Sesi 2", "examDate": "2026-12-03", "examDay": "Kamis", "start": "09:30", "end": "11:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP8B_20261204_10", "name": "Sesi 1", "examDate": "2026-12-04", "examDay": "Jumat", "start": "07:30", "end": "09:00", "kelasAkses": "ALL", "activeSubjects": []}, {"id": "S_SMP8B_20261204_11", "name": "Sesi 2", "examDate": "2026-12-04", "examDay": "Jumat", "start": "09:30", "end": "11:00", "kelasAkses": "ALL", "activeSubjects": []}],
  roomsList: [{"id": "R_8B_1", "name": "Ruang Ujian SMP 8B", "capacity": 30, "note": "Khusus SMP Kelas 8B", "kelasAkses": "ALL"}],
  sessions: {"20261143": {"studentId": "20261143", "name": "AHMAD AKBAR", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261144": {"studentId": "20261144", "name": "ANDI SYAPUTRA", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261145": {"studentId": "20261145", "name": "ASMAWATI", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261146": {"studentId": "20261146", "name": "AZKALILA YUSRA", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261147": {"studentId": "20261147", "name": "FAISYA", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261148": {"studentId": "20261148", "name": "IRSAD", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261149": {"studentId": "20261149", "name": "LINDA", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261150": {"studentId": "20261150", "name": "MUDMA INNA", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261151": {"studentId": "20261151", "name": "MUH. DAFA PRATAMA", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261152": {"studentId": "20261152", "name": "MUH. FAJAR", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261153": {"studentId": "20261153", "name": "MUH. RIFKI", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261154": {"studentId": "20261154", "name": "MUHAMMAD HERI", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261155": {"studentId": "20261155", "name": "NAILA NUR ANISA", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261156": {"studentId": "20261156", "name": "NANDA SUCI SURA AL WADYA", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261157": {"studentId": "20261157", "name": "NUR ANUGRAH SITAPPA", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261158": {"studentId": "20261158", "name": "RAHMA", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261159": {"studentId": "20261159", "name": "SAFAH", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261160": {"studentId": "20261160", "name": "SULKIFLI BAEBUNTA", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261161": {"studentId": "20261161", "name": "SYARIFAH UMI KALSUM", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}, "20261162": {"studentId": "20261162", "name": "WINDI BUNTU LOBO", "kelas": "SMP Kelas 8B", "idKelas": "KLS-SMP-KELAS-8B", "ruang": "Ruang Ujian SMP 8B", "status": "Siap Ujian", "progress": 0, "violations": 0, "violationLogs": [], "extraMinutes": 0, "broadcastMsg": "", "unblockToken": "", "answers": {}, "essayScores": {}, "autoScore": 0, "essayScore": 0, "finalScore": 0, "submittedAt": null, "subjectResults": {}}}
};

if (DB_CACHE && DB_CACHE.settings) {
  DB_CACHE.settings.maxViolations = 3;
}
if (!Array.isArray(DB_CACHE.classesList)) {
  DB_CACHE.classesList = loadSavedClassesMeta();
}
if (DB_CACHE && Array.isArray(DB_CACHE.users)) {
  if (!DB_CACHE.users.some(u => u.username === 'admin')) {
    DB_CACHE.users.unshift({
      id: 'USR_ADMIN_1',
      username: 'admin',
      password: '123',
      name: 'Administrator Utama',
      role: 'Admin',
      kelas: 'Panitia Ujian',
      idKelas: '-',
      sesi: '-',
      ruang: '-'
    });
  }
}

function generateCbtToken(len = 6) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let token = '';
  for (let i = 0; i < len; i++) token += chars[Math.floor(Math.random() * chars.length)];
  return token;
}

function sbHeaders(extra = {}) {
  return {
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    ...extra
  };
}

// Pengunci operasi mutasi cloud agar polling 3 detik tidak menimpa data yang baru dihapus/diubah
let _pendingCloudOps = 0;
let _lastMutationAt = 0;
let _mutationVersion = 0;

function trackCloudOp(promise) {
  _pendingCloudOps++;
  _lastMutationAt = Date.now();
  return Promise.resolve(promise).finally(() => {
    _pendingCloudOps = Math.max(0, _pendingCloudOps - 1);
    _lastMutationAt = Date.now();
  });
}

// Ambil seluruh baris dari tabel Supabase secara bertahap (mengatasi limit bawaan 1000 baris PostgREST)
async function sbFetchAll(table, queryParams = 'select=*', pageSize = 1000) {
  const allRows = [];
  let from = 0;

  while (true) {
    const to = from + pageSize - 1;
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${queryParams}`, {
      headers: sbHeaders({
        'Range-Unit': 'items',
        'Range': `${from}-${to}`
      })
    });

    if (!res.ok) {
      if (res.status === 416) break;
      throw new Error(`Gagal memuat ${table} (HTTP ${res.status})`);
    }

    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;

    allRows.push(...batch);
    if (batch.length < pageSize) break;
    from += pageSize;
  }

  return allRows;
}

// Sinkronisasi seluruh data dari Supabase PostgreSQL ke memori browser
async function syncFromMySQL(callback) {
  if (!IS_CONFIGURED) {
    console.warn('Supabase belum dikonfigurasi di shared-cbt.js. Berjalan dalam mode lokal sementara.');
    if (typeof callback === 'function') callback(DB_CACHE);
    return;
  }

  if (_cloudSaveTimer !== null || _pendingCloudOps > 0 || (Date.now() - _lastMutationAt) < 2000) return;
  const startMutationVersion = _mutationVersion;

  try {
    const [setRows, usrRows, queRows, sesRows] = await Promise.all([
      sbFetchAll('cbt_settings', 'id=eq.1&select=*'),
      sbFetchAll('cbt_users', 'select=*&order=created_at.asc,id.asc'),
      sbFetchAll('cbt_questions', 'select=*&order=created_at.asc,id.asc'),
      sbFetchAll('cbt_sessions', 'select=*&order=student_id.asc')
    ]);

    // Ambil cbt_classes jika tabel tersedia
    let classesList = loadSavedClassesMeta();
    try {
      const clsRows = await sbFetchAll('cbt_classes', 'select=*&order=created_at.asc,id_kelas.asc');
      if (Array.isArray(clsRows)) {
        classesList = clsRows.map(c => ({
          idKelas: c.id_kelas,
          namaKelas: c.nama_kelas,
          waliKelasUsername: c.wali_kelas_username || '-',
          waliKelasName: c.wali_kelas_name || '-',
          keterangan: c.keterangan || '-'
        }));
        try { localStorage.setItem(CLASSES_META_KEY, JSON.stringify(classesList)); } catch (e) {}
      }
    } catch (e) {}

    // Ambil cbt_exam_spaces (Sesi & Ruang Ujian)
    const savedMeta = JSON.parse(localStorage.getItem('CBT_SESI_RUANG_META_V1_SMP8B') || 'null');
    let sessionsList = (savedMeta && Array.isArray(savedMeta.sessionsList))
      ? savedMeta.sessionsList.map(s => ({ ...s, kelasAkses: s.kelasAkses || 'ALL' }))
      : DB_CACHE.sessionsList;
    let roomsList = (savedMeta && Array.isArray(savedMeta.roomsList))
      ? savedMeta.roomsList.map(r => ({ ...r, kelasAkses: r.kelasAkses || 'ALL' }))
      : DB_CACHE.roomsList;

    try {
      const spcRows = await sbFetchAll('cbt_exam_spaces', 'select=*&order=created_at.asc,id.asc');
      if (Array.isArray(spcRows) && spcRows.length > 0) {
          const dbSessions = spcRows.filter(x => x.category === 'SESSION').map(x => {
            let parsedSubjects = Array.isArray(x.active_subjects) ? x.active_subjects : [];
            if (parsedSubjects.length === 0 && typeof x.note === 'string' && x.note.startsWith('MAPEL:')) {
              try { parsedSubjects = JSON.parse(x.note.slice(6)); } catch (e) {}
            }
            const localSess = (savedMeta?.sessionsList || []).find(ls => ls.id === x.id || ls.name === x.name);
            if (parsedSubjects.length === 0 && localSess && Array.isArray(localSess.activeSubjects)) {
              parsedSubjects = localSess.activeSubjects;
            }
            const eDate = x.exam_date || (localSess?.examDate || '');
            const eDay = x.exam_day || getIndonesianDayName(eDate) || (localSess?.examDay || '');
            return {
              id: x.id,
              name: x.name,
              examDate: eDate,
              examDay: eDay,
              start: x.start_time || '07:30',
              end: x.end_time || '09:30',
              kelasAkses: x.kelas_akses || 'ALL',
              activeSubjects: parsedSubjects
            };
          });
          const dbRooms = spcRows.filter(x => x.category === 'ROOM').map(x => ({
            id: x.id,
            name: x.name,
            capacity: Number(x.capacity || 36),
            note: x.note || '-',
            kelasAkses: x.kelas_akses || 'ALL'
          }));
          if (dbSessions.length > 0) sessionsList = dbSessions;
          if (dbRooms.length > 0) roomsList = dbRooms;
          try { localStorage.setItem('CBT_SESI_RUANG_META_V1_SMP8B', JSON.stringify({ sessionsList, roomsList })); } catch (e) {}
      }
    } catch (e) {}

    const sRow = setRows[0] || {};
    if (!setRows || setRows.length === 0) {
      sbUpsert('cbt_settings', {
        id: 1,
        exam_title: DB_CACHE.settings.examTitle,
        subject: DB_CACHE.settings.subject,
        active_subjects: getGlobalActiveSubjects(DB_CACHE),
        subjects_meta: getSubjectsMetaMap(DB_CACHE),
        duration_minutes: DB_CACHE.settings.durationMinutes,
        active_token: DB_CACHE.settings.activeToken,
        shuffle_questions: DB_CACHE.settings.shuffleQuestions,
        shuffle_options: DB_CACHE.settings.shuffleOptions,
        show_review_after_submit: DB_CACHE.settings.showReviewAfterSubmit,
        max_violations: 3,
        subjects_list: getAllSubjectsList(DB_CACHE),
        updated_at: new Date().toISOString()
      });
    }
    const parsedDbSubjects = Array.isArray(sRow.subjects_list)
      ? sRow.subjects_list
      : (typeof sRow.subjects_list === 'string' ? (() => { try { return JSON.parse(sRow.subjects_list); } catch(e) { return []; } })() : []);
    const parsedDbActiveSubjects = Array.isArray(sRow.active_subjects)
      ? sRow.active_subjects
      : (typeof sRow.active_subjects === 'string' ? (() => { try { return JSON.parse(sRow.active_subjects); } catch(e) { return []; } })() : []);
    if (parsedDbActiveSubjects.length > 0) {
      DB_CACHE.settings.activeSubjects = parsedDbActiveSubjects;
      localStorage.setItem('CBT_ACTIVE_MAPELS_V1_SMP8B', JSON.stringify(parsedDbActiveSubjects));
    }
    const parsedDbSubjectsMeta = (sRow.subjects_meta && typeof sRow.subjects_meta === 'object')
      ? sRow.subjects_meta
      : (typeof sRow.subjects_meta === 'string' ? (() => { try { return JSON.parse(sRow.subjects_meta); } catch(e) { return {}; } })() : {});
    if (parsedDbSubjectsMeta && Object.keys(parsedDbSubjectsMeta).length > 0) {
      DB_CACHE.settings.subjectsMeta = parsedDbSubjectsMeta;
      try { localStorage.setItem('CBT_MAPEL_META_V1_SMP8B', JSON.stringify(parsedDbSubjectsMeta)); } catch (e) {}
    }
    const mergedMapelList = parsedDbSubjects.length > 0
      ? Array.from(new Set(parsedDbSubjects.filter(Boolean)))
      : Array.from(new Set([...DEFAULT_OFFICIAL_SUBJECTS, ...(sRow.subject ? [sRow.subject] : [])])).filter(Boolean);
    if (mergedMapelList.length > 0) {
      try { localStorage.setItem('CBT_MAPEL_LIST_V1_SMP8B', JSON.stringify(mergedMapelList)); } catch (e) {}
    }

    const sessionsMap = {};
    (sesRows || []).forEach(r => {
      sessionsMap[r.student_id] = {
        studentId: r.student_id,
        name: r.name,
        kelas: r.kelas,
        idKelas: r.id_kelas || resolveIdKelasFromName(r.kelas, classesList),
        ruang: r.ruang,
        status: r.status,
        progress: Number(r.progress || 0),
        violations: Number(r.violations || 0),
        violationLogs: r.violation_logs || [],
        extraMinutes: Number(r.extra_minutes || 0),
        broadcastMsg: r.broadcast_msg || '',
        unblockToken: r.unblock_token || (DB_CACHE.sessions[r.student_id]?.unblockToken || ''),
        answers: r.answers || {},
        essayScores: r.essay_scores || {},
        autoScore: Number(r.auto_score || 0),
        essayScore: Number(r.essay_score || 0),
        finalScore: Number(r.final_score || 0),
        submittedAt: r.submitted_at || null,
        subjectResults: r.subject_results || {}
      };
    });

    // Jika terjadi perubahan/penghapusan lokal saat fetch cloud berlangsung, batalkan penimpaan agar data yang dihapus tidak muncul lagi
    if (_mutationVersion !== startMutationVersion || _cloudSaveTimer !== null || _pendingCloudOps > 0) {
      return;
    }

    DB_CACHE = {
      settings: {
        examTitle: sRow.exam_title || DB_CACHE.settings.examTitle,
        subject: sRow.subject || DB_CACHE.settings.subject,
        activeSubjects: parsedDbActiveSubjects.length > 0
          ? parsedDbActiveSubjects
          : getGlobalActiveSubjects(DB_CACHE),
        subjectsMeta: (parsedDbSubjectsMeta && Object.keys(parsedDbSubjectsMeta).length > 0)
          ? parsedDbSubjectsMeta
          : getSubjectsMetaMap(DB_CACHE),
        durationMinutes: Number(sRow.duration_minutes || 45),
        activeToken: sRow.active_token || 'CBT2026',
        shuffleQuestions: sRow.shuffle_questions !== false,
        shuffleOptions: sRow.shuffle_options !== false,
        showReviewAfterSubmit: sRow.show_review_after_submit !== false,
        maxViolations: 3,
        subjectsList: mergedMapelList.length > 0 ? mergedMapelList : getAllSubjectsList(DB_CACHE)
      },
      classesList,
      users: (() => {
        const mappedCloudUsers = (usrRows || []).map(u => {
          const localUser = (DB_CACHE.users || []).find(x => x.id === u.id || x.username === u.username);
          const savedPhotos = getSavedUserPhotosMap();
          const resolvedPhoto = u.photo_url || savedPhotos[u.username] || (localUser && localUser.photoUrl) || '';
          return {
            id: u.id, username: u.username, password: u.password,
            name: u.name, role: u.role, kelas: u.kelas,
            idKelas: u.role === 'Guru'
              ? (u.id_kelas || '-')
              : (u.id_kelas || resolveIdKelasFromName(u.kelas, classesList)),
            sesi: u.sesi, ruang: u.ruang,
            photoUrl: resolvedPhoto
          };
        });
        if (!mappedCloudUsers.some(x => x.username === 'admin')) {
          mappedCloudUsers.unshift({
            id: 'USR_ADMIN_1', username: 'admin', password: '123',
            name: 'Administrator Utama', role: 'Admin', kelas: 'Panitia Ujian',
            idKelas: '-', sesi: '-', ruang: '-'
          });
        }
        return mappedCloudUsers;
      })(),
      questions: Array.isArray(queRows)
        ? queRows.map(q => ({
            id: q.id, type: q.type, subject: q.subject, text: q.text,
            mediaType: q.media_type || 'none', mediaUrl: q.media_url || '',
            options: q.options || [], pairs: q.pairs || [],
            answer: q.answer, weight: Number(q.weight || 10), explanation: q.explanation || ''
          }))
        : [],
      sessionsList,
      roomsList,
      sessions: sessionsMap
    };

    DB_LAST_SYNCED_SNAPSHOT = JSON.parse(JSON.stringify(DB_CACHE));
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(DB_CACHE)); } catch (e) {}
    if (typeof callback === 'function') callback(DB_CACHE);

    // Mode bersih tanpa auto-seed dummy (V2.5)
  } catch (err) {
    console.warn('Sinkronisasi Supabase tertunda:', err);
  }
}

// Sinkronisasi ringan khusus 1 sesi siswa (hemat bandwidth untuk 100+ peserta)
async function syncSessionOnly(studentId, callback) {
  if (!IS_CONFIGURED || !studentId) {
    if (typeof callback === 'function') callback(DB_CACHE.sessions[studentId] || null);
    return;
  }
  if (_cloudSaveTimer !== null) return;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/cbt_sessions?student_id=eq.${encodeURIComponent(studentId)}&select=*`, { headers: sbHeaders() });
    if (!res.ok) return;
    const rows = await res.json();
    if (Array.isArray(rows) && rows.length > 0) {
      const r = rows[0];
      const existing = DB_CACHE.sessions[studentId] || {};
      const merged = {
        ...existing,
        studentId: r.student_id,
        name: r.name,
        kelas: r.kelas,
        idKelas: r.id_kelas || existing.idKelas || '-',
        ruang: r.ruang,
        status: r.status,
        extraMinutes: Number(r.extra_minutes || 0),
        broadcastMsg: r.broadcast_msg || '',
        unblockToken: r.unblock_token || (DB_CACHE.sessions[r.student_id]?.unblockToken || ''),
        violations: Math.max(Number(r.violations || 0), Number(existing.violations || 0))
      };
      DB_CACHE.sessions[studentId] = merged;
      DB_LAST_SYNCED_SNAPSHOT.sessions = DB_LAST_SYNCED_SNAPSHOT.sessions || {};
      DB_LAST_SYNCED_SNAPSHOT.sessions[studentId] = JSON.parse(JSON.stringify(merged));
      localStorage.setItem(CACHE_KEY, JSON.stringify(DB_CACHE));
      if (typeof callback === 'function') callback(merged);
    }
  } catch (err) {
    console.warn('Polling sesi siswa tertunda:', err);
  }
}

// Sinkronisasi ringan seluruh sesi ujian + token untuk layar Proktor
async function syncSessionsForProctor(callback) {
  if (!IS_CONFIGURED) {
    if (typeof callback === 'function') callback(DB_CACHE);
    return;
  }
  if (_cloudSaveTimer !== null || _pendingCloudOps > 0 || (Date.now() - _lastMutationAt) < 2000) return;
  const startMutationVersion = _mutationVersion;
  try {
    const [setRows, sesRows] = await Promise.all([
      sbFetchAll('cbt_settings', 'id=eq.1&select=active_token,duration_minutes,max_violations'),
      sbFetchAll('cbt_sessions', 'select=*&order=student_id.asc')
    ]);
    if (_mutationVersion !== startMutationVersion || _cloudSaveTimer !== null || _pendingCloudOps > 0) return;
    if (setRows && setRows[0]) {
      DB_CACHE.settings.activeToken = setRows[0].active_token || DB_CACHE.settings.activeToken;
      DB_CACHE.settings.durationMinutes = Number(setRows[0].duration_minutes || DB_CACHE.settings.durationMinutes);
      DB_CACHE.settings.maxViolations = Number(setRows[0].max_violations || DB_CACHE.settings.maxViolations);
    }
    const classesList = getClassesList(DB_CACHE);
    const sessionsMap = {};
    (sesRows || []).forEach(r => {
      sessionsMap[r.student_id] = {
        studentId: r.student_id,
        name: r.name,
        kelas: r.kelas,
        idKelas: r.id_kelas || resolveIdKelasFromName(r.kelas, classesList),
        ruang: r.ruang,
        status: r.status,
        progress: Number(r.progress || 0),
        violations: Number(r.violations || 0),
        violationLogs: r.violation_logs || [],
        extraMinutes: Number(r.extra_minutes || 0),
        broadcastMsg: r.broadcast_msg || '',
        unblockToken: r.unblock_token || (DB_CACHE.sessions[r.student_id]?.unblockToken || ''),
        answers: r.answers || {},
        essayScores: r.essay_scores || {},
        autoScore: Number(r.auto_score || 0),
        essayScore: Number(r.essay_score || 0),
        finalScore: Number(r.final_score || 0),
        submittedAt: r.submitted_at || null,
        subjectResults: r.subject_results || {}
      };
    });
    DB_CACHE.sessions = sessionsMap;
    DB_LAST_SYNCED_SNAPSHOT = JSON.parse(JSON.stringify(DB_CACHE));
    localStorage.setItem(CACHE_KEY, JSON.stringify(DB_CACHE));
    if (typeof callback === 'function') callback(DB_CACHE);
  } catch (err) {
    console.warn('Polling proktor tertunda:', err);
  }
}

let DB_LAST_SYNCED_SNAPSHOT = JSON.parse(JSON.stringify(DB_CACHE));
let _cloudSaveTimer = null;

function getDB() {
  return DB_CACHE;
}

function getSavedUserPhotosMap() {
  try {
    return JSON.parse(localStorage.getItem('CBT_USER_PHOTOS_V1') || '{}');
  } catch (e) {
    return {};
  }
}

function setSavedUserPhoto(username, photoUrl) {
  if (!username) return;
  const map = getSavedUserPhotosMap();
  if (photoUrl) {
    map[username] = photoUrl;
  } else {
    delete map[username];
  }
  localStorage.setItem('CBT_USER_PHOTOS_V1', JSON.stringify(map));
}

async function sbUpsert(table, payload, keepalive = false) {
  if (!IS_CONFIGURED) return;
  return trackCloudOp((async () => {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: 'POST',
      headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
      body: JSON.stringify(payload),
      keepalive
    });
    if (!res.ok && table === 'cbt_users' && payload && Object.prototype.hasOwnProperty.call(payload, 'photo_url')) {
      const fallbackPayload = { ...payload };
      delete fallbackPayload.photo_url;
      await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
        method: 'POST',
        headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(fallbackPayload),
        keepalive
      });
    }
    if (!res.ok && table === 'cbt_sessions' && payload && Object.prototype.hasOwnProperty.call(payload, 'unblock_token')) {
      const fallbackSess = { ...payload };
      delete fallbackSess.unblock_token;
      await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
        method: 'POST',
        headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(fallbackSess),
        keepalive
      });
    }
    if (!res.ok && table === 'cbt_settings' && payload && (Object.prototype.hasOwnProperty.call(payload, 'active_subjects') || Object.prototype.hasOwnProperty.call(payload, 'subjects_meta'))) {
      const fallbackNoExtra = { ...payload };
      delete fallbackNoExtra.active_subjects;
      delete fallbackNoExtra.subjects_meta;
      const res2 = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
        method: 'POST',
        headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(fallbackNoExtra),
        keepalive
      });
      if (!res2.ok && Object.prototype.hasOwnProperty.call(fallbackNoExtra, 'subjects_list')) {
        const fallbackMinimal = { ...fallbackNoExtra };
        delete fallbackMinimal.subjects_list;
        await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
          method: 'POST',
          headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
          body: JSON.stringify(fallbackMinimal),
          keepalive
        });
      }
      return;
    }
    if (!res.ok && table === 'cbt_settings' && payload && Object.prototype.hasOwnProperty.call(payload, 'subjects_list')) {
      const fallbackSettings = { ...payload };
      delete fallbackSettings.subjects_list;
      await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
        method: 'POST',
        headers: sbHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(fallbackSettings),
        keepalive
      });
    }
  } catch (e) {
    console.error(`Gagal menyimpan ke Supabase (${table}):`, e);
  }
  })());
}

async function sbDelete(table, filterQuery) {
  if (!IS_CONFIGURED) return;
  return trackCloudOp((async () => {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${filterQuery}`, {
        method: 'DELETE',
        headers: sbHeaders({ 'Prefer': 'return=minimal' })
      });
      if (!res.ok) {
        console.error(`Supabase menolak DELETE pada ${table} (${filterQuery}): HTTP ${res.status}`);
      }
    } catch (e) {
      console.error(`Gagal menghapus dari Supabase (${table}):`, e);
    }
  })());
}

function flushCloudSave(keepalive = false) {
  if (_cloudSaveTimer !== null) {
    clearTimeout(_cloudSaveTimer);
    _cloudSaveTimer = null;
  }
  if (!IS_CONFIGURED) return;

  const db = DB_CACHE;
  const prev = DB_LAST_SYNCED_SNAPSHOT || {};

  // 1. Settings (termasuk subjects_list)
  const currentSubjectsList = Array.isArray(db.settings.subjectsList) ? db.settings.subjectsList : getAllSubjectsList(db);
  if (JSON.stringify(prev.settings) !== JSON.stringify(db.settings) || JSON.stringify(prev.settings?.subjectsList) !== JSON.stringify(currentSubjectsList)) {
    sbUpsert('cbt_settings', {
      id: 1,
      exam_title: db.settings.examTitle,
      subject: db.settings.subject,
      duration_minutes: db.settings.durationMinutes,
      active_token: db.settings.activeToken,
      shuffle_questions: db.settings.shuffleQuestions,
      shuffle_options: db.settings.shuffleOptions,
      show_review_after_submit: db.settings.showReviewAfterSubmit,
      max_violations: db.settings.maxViolations,
      subjects_list: currentSubjectsList,
      active_subjects: getGlobalActiveSubjects(db),
      subjects_meta: getSubjectsMetaMap(db),
      updated_at: new Date().toISOString()
    }, keepalive);
  }

  // 2. Users
  const prevUserIds = new Set((prev.users || []).map(u => u.id));
  const currUserIds = new Set((db.users || []).map(u => u.id));
  (db.users || []).forEach(u => {
    const oldU = (prev.users || []).find(x => x.id === u.id);
    if (!oldU || JSON.stringify(oldU) !== JSON.stringify(u)) {
      sbUpsert('cbt_users', {
        id: u.id,
        username: u.username,
        password: u.password,
        name: u.name,
        role: u.role,
        kelas: u.kelas || '-',
        id_kelas: u.idKelas || '-',
        sesi: u.sesi || '-',
        ruang: u.ruang || '-',
        photo_url: u.photoUrl || ''
      }, keepalive);
    }
  });
  prevUserIds.forEach(id => {
    if (!currUserIds.has(id)) sbDelete('cbt_users', `id=eq.${encodeURIComponent(id)}`);
  });

  // 3. Questions
  const prevQIds = new Set((prev.questions || []).map(q => q.id));
  const currQIds = new Set((db.questions || []).map(q => q.id));
  (db.questions || []).forEach(q => {
    const oldQ = (prev.questions || []).find(x => x.id === q.id);
    if (!oldQ || JSON.stringify(oldQ) !== JSON.stringify(q)) {
      sbUpsert('cbt_questions', {
        id: q.id,
        type: q.type,
        subject: q.subject || db.settings.subject,
        text: q.text,
        media_type: q.mediaType || 'none',
        media_url: q.mediaUrl || '',
        options: q.options || [],
        pairs: q.pairs || [],
        answer: q.answer,
        weight: q.weight || 10,
        explanation: q.explanation || ''
      }, keepalive);
    }
  });
  prevQIds.forEach(id => {
    if (!currQIds.has(id)) sbDelete('cbt_questions', `id=eq.${encodeURIComponent(id)}`);
  });

  // 4. Sessions (hanya baris siswa yang berubah dibanding snapshot terakhir)
  Object.keys(db.sessions || {}).forEach(sid => {
    const oldS = (prev.sessions || {})[sid];
    const newS = db.sessions[sid];
    if (!oldS || JSON.stringify(oldS) !== JSON.stringify(newS)) {
      sbUpsert('cbt_sessions', {
        student_id: newS.studentId,
        name: newS.name,
        kelas: newS.kelas || '-',
        id_kelas: newS.idKelas || '-',
        ruang: newS.ruang || '-',
        status: newS.status || 'Siap Ujian',
        progress: newS.progress || 0,
        violations: newS.violations || 0,
        violation_logs: newS.violationLogs || [],
        extra_minutes: newS.extraMinutes || 0,
        broadcast_msg: newS.broadcastMsg || '',
          unblock_token: newS.unblockToken || '',
        answers: newS.answers || {},
        essay_scores: newS.essayScores || {},
        auto_score: newS.autoScore || 0,
        essay_score: newS.essayScore || 0,
        final_score: newS.finalScore || 0,
        submitted_at: newS.submittedAt || null,
        subject_results: newS.subjectResults || {},
        updated_at: new Date().toISOString()
      }, keepalive);
    }
  });
  Object.keys(prev.sessions || {}).forEach(sid => {
    if (!db.sessions || !Object.prototype.hasOwnProperty.call(db.sessions, sid)) {
      sbDelete('cbt_sessions', `student_id=eq.${encodeURIComponent(sid)}`);
    }
  });

  // 5. Classes (cbt_classes)
  if (Array.isArray(db.classesList)) {
    const prevClsIds = new Set((prev.classesList || []).map(c => c.idKelas));
    const currClsIds = new Set(db.classesList.map(c => c.idKelas));
    db.classesList.forEach(c => {
      const oldC = (prev.classesList || []).find(x => x.idKelas === c.idKelas);
      if (!oldC || JSON.stringify(oldC) !== JSON.stringify(c)) {
        sbUpsert('cbt_classes', {
          id_kelas: c.idKelas,
          nama_kelas: c.namaKelas,
          wali_kelas_username: c.waliKelasUsername || '-',
          wali_kelas_name: c.waliKelasName || '-',
          keterangan: c.keterangan || '-'
        }, keepalive);
      }
    });
    prevClsIds.forEach(idK => {
      if (!currClsIds.has(idK)) sbDelete('cbt_classes', `id_kelas=eq.${encodeURIComponent(idK)}`);
    });
  }

  // 6. Exam Spaces (cbt_exam_spaces: Sesi & Ruang)
  if (Array.isArray(db.sessionsList) || Array.isArray(db.roomsList)) {
    const prevSpaceIds = new Set([
      ...(prev.sessionsList || []).map(s => s.id),
      ...(prev.roomsList || []).map(r => r.id)
    ]);
    const currSpaceIds = new Set([
      ...(db.sessionsList || []).map(s => s.id),
      ...(db.roomsList || []).map(r => r.id)
    ]);

    (db.sessionsList || []).forEach(s => {
      const oldS = (prev.sessionsList || []).find(x => x.id === s.id);
      if (!oldS || JSON.stringify(oldS) !== JSON.stringify(s)) {
        const subjs = Array.isArray(s.activeSubjects) ? s.activeSubjects : [];
        sbUpsert('cbt_exam_spaces', {
          id: s.id,
          category: 'SESSION',
          name: s.name,
          exam_date: s.examDate || null,
          exam_day: s.examDay || getIndonesianDayName(s.examDate) || null,
          start_time: s.start,
          end_time: s.end,
          capacity: 0,
          note: subjs.length > 0 ? ('MAPEL:' + JSON.stringify(subjs)) : '-',
          kelas_akses: s.kelasAkses || 'ALL'
        }, keepalive);
      }
    });

    (db.roomsList || []).forEach(r => {
      const oldR = (prev.roomsList || []).find(x => x.id === r.id);
      if (!oldR || JSON.stringify(oldR) !== JSON.stringify(r)) {
        sbUpsert('cbt_exam_spaces', {
          id: r.id,
          category: 'ROOM',
          name: r.name,
          start_time: null,
          end_time: null,
          capacity: Number(r.capacity || 36),
          note: r.note || '-',
          kelas_akses: r.kelasAkses || 'ALL'
        }, keepalive);
      }
    });

    prevSpaceIds.forEach(idSpc => {
      if (!currSpaceIds.has(idSpc)) sbDelete('cbt_exam_spaces', `id=eq.${encodeURIComponent(idSpc)}`);
    });
  }

  DB_LAST_SYNCED_SNAPSHOT = JSON.parse(JSON.stringify(db));
}

function saveDB(db, options = {}) {
  _mutationVersion++;
  _lastMutationAt = Date.now();
  DB_CACHE = db;
  if (Array.isArray(db.classesList)) {
    try { localStorage.setItem(CLASSES_META_KEY, JSON.stringify(db.classesList)); } catch (e) {}
  }
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(db)); } catch (e) {}
  if (!IS_CONFIGURED) return;

  const debounceMs = Number(options.debounceMs || 0);
  if (debounceMs > 0) {
    if (_cloudSaveTimer !== null) clearTimeout(_cloudSaveTimer);
    _cloudSaveTimer = setTimeout(() => {
      _cloudSaveTimer = null;
      flushCloudSave(false);
    }, debounceMs);
  } else {
    flushCloudSave(false);
  }
}

// Pastikan perubahan tertunda langsung terkirim saat tab ditutup/berpindah
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => flushCloudSave(true));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushCloudSave(true);
  });
}

// ============================================================================
// HELPER MASTER KELAS, ID KELAS & WALI KELAS
// ============================================================================
function getClassesList(db = getDB()) {
  if (Array.isArray(db.classesList)) return db.classesList;
  return loadSavedClassesMeta();
}

function resolveIdKelasFromName(namaKelas, classesList = getClassesList()) {
  if (!namaKelas || namaKelas === '-') return '-';
  const found = classesList.find(c => c.namaKelas.toLowerCase() === String(namaKelas).trim().toLowerCase());
  return found ? found.idKelas : '-';
}

function parseSubjectsString(rawStr) {
  if (!rawStr || rawStr === '-') return [];
  if (Array.isArray(rawStr)) {
    return rawStr.map(s => String(s || '').trim()).filter(s => s && s !== '-');
  }
  return String(rawStr)
    .split(/[,;|]+/)
    .map(s => s.trim())
    .filter(s => s && s !== '-');
}

function getAllSubjectsList(db = getDB()) {
  const saved = JSON.parse(localStorage.getItem('CBT_MAPEL_LIST_V1_SMP8B') || 'null');
  const set = new Set([
    ...(typeof DEFAULT_OFFICIAL_SUBJECTS !== 'undefined' ? DEFAULT_OFFICIAL_SUBJECTS : []),
    ...(Array.isArray(saved) ? saved : [])
  ]);
  if (db.settings && db.settings.subject) set.add(db.settings.subject);
  if (Array.isArray(db.settings?.subjectsList)) {
    db.settings.subjectsList.forEach(m => { if (m) set.add(m); });
  }
  (db.questions || []).forEach(q => { if (q.subject) set.add(q.subject); });
  (db.users || []).forEach(u => {
    if (u.role === 'Guru' && u.kelas && u.kelas !== '-') {
      parseSubjectsString(u.kelas).forEach(m => set.add(m));
    }
    if ((u.role === 'Guru' || u.role === 'Wali Kelas') && u.subject && u.subject !== '-') {
      parseSubjectsString(u.subject).forEach(m => set.add(m));
    }
  });
  Object.values(db.sessions || {}).forEach(s => {
    if (s.subjectResults) {
      Object.keys(s.subjectResults).forEach(m => set.add(m));
    }
  });
  return Array.from(set);
}

function inferJenjangFromClassName(namaKelas) {
  const info = parseStudentGradeInfo(namaKelas);
  if (info.gradeNum !== null) {
    if (info.gradeNum >= 1 && info.gradeNum <= 3) return 'SD Rendah (Kelas 1-3)';
    if (info.gradeNum >= 4 && info.gradeNum <= 6) return 'SD Tinggi (Kelas 4-6)';
    if (info.gradeNum === 7) return 'SMP Kelas 7';
    if (info.gradeNum === 8) return 'SMP Kelas 8';
    if (info.gradeNum === 9) return 'SMP Kelas 9';
    if (info.gradeNum >= 10 && info.gradeNum <= 12) return 'SMK (Kelas 10-12)';
  }
  if (info.jenjang === 'SD') return 'SD (Semua Kelas 1-6)';
  if (info.jenjang === 'SMP') return 'SMP (Kelas 7-9)';
  if (info.jenjang === 'SMK') return 'SMK (Kelas 10-12)';
  return '';
}

function getWaliHeldSubjects(clsOrIdKelas, db = getDB()) {
  const classes = getClassesList(db);
  const clsObj = (typeof clsOrIdKelas === 'object' && clsOrIdKelas !== null)
    ? clsOrIdKelas
    : classes.find(c => c.idKelas === clsOrIdKelas);
  if (!clsObj) return [];

  const held = new Set(parseSubjectsString(clsObj.waliMapelList || []));
  const waliUser = (db.users || []).find(u =>
    u.role === 'Wali Kelas' && (
      (clsObj.waliKelasUsername && u.username === clsObj.waliKelasUsername) ||
      (clsObj.idKelas && u.idKelas === clsObj.idKelas)
    )
  );
  if (waliUser && waliUser.subject && waliUser.subject !== '-') {
    parseSubjectsString(waliUser.subject).forEach(m => held.add(m));
  }
  return Array.from(held);
}

function getClassSubjectsList(clsOrIdKelas, db = getDB()) {
  const allSubjects = getAllSubjectsList(db);
  const classes = getClassesList(db);
  const clsObj = (typeof clsOrIdKelas === 'object' && clsOrIdKelas !== null)
    ? clsOrIdKelas
    : classes.find(c => c.idKelas === clsOrIdKelas);

  if (!clsObj) return allSubjects;

  const heldByWali = getWaliHeldSubjects(clsObj, db);
  const explicitClassMapels = parseSubjectsString(clsObj.subjectsList || []);

  // Jika admin sudah menetapkan daftar mapel khusus pada kelas ini
  if (explicitClassMapels.length > 0) {
    const merged = new Set(explicitClassMapels);
    heldByWali.forEach(m => merged.add(m));
    return Array.from(merged);
  }

  // Cocokkan berdasarkan jenjang kelas atau nama kelas
  const levelHint = (clsObj.jenjang && clsObj.jenjang !== '-' && clsObj.jenjang !== 'Semua Jenjang')
    ? clsObj.jenjang
    : (clsObj.namaKelas || '');

  if (!levelHint || levelHint === '-') {
    return allSubjects;
  }

  const matched = allSubjects.filter(subj => doesSubjectMatchStudentClass(subj, levelHint, db));
  const resultSet = new Set(matched.length > 0 ? matched : allSubjects);
  heldByWali.forEach(m => resultSet.add(m));
  return Array.from(resultSet);
}

function getStudentsByClassId(idKelas, db = getDB()) {
  const classes = getClassesList(db);
  const clsObj = classes.find(c => c.idKelas === idKelas);
  const targetNamaKelas = clsObj ? clsObj.namaKelas.toLowerCase() : '';

  const siswaUsers = (db.users || []).filter(u => {
    if (u.role !== 'Siswa') return false;
    if (u.idKelas && u.idKelas === idKelas) return true;
    if (targetNamaKelas && u.kelas && u.kelas.toLowerCase() === targetNamaKelas) return true;
    return false;
  });

  const seenIds = new Set();
  const result = [];

  siswaUsers.forEach(u => {
    seenIds.add(u.username);
    const sess = (db.sessions || {})[u.username] || {
      studentId: u.username,
      name: u.name,
      kelas: u.kelas,
      idKelas: u.idKelas || idKelas,
      ruang: u.ruang || '-',
      status: 'Belum Ujian',
      answers: {},
      essayScores: {},
      subjectResults: {}
    };
    result.push({
      studentId: u.username,
      name: u.name,
      kelas: u.kelas || (clsObj ? clsObj.namaKelas : '-'),
      idKelas: u.idKelas || idKelas,
      session: sess
    });
  });

  Object.values(db.sessions || {}).forEach(s => {
    if (seenIds.has(s.studentId)) return;
    const matchById = s.idKelas && s.idKelas === idKelas;
    const matchByName = targetNamaKelas && s.kelas && s.kelas.toLowerCase() === targetNamaKelas;
    if (matchById || matchByName) {
      seenIds.add(s.studentId);
      result.push({
        studentId: s.studentId,
        name: s.name,
        kelas: s.kelas,
        idKelas: s.idKelas || idKelas,
        session: s
      });
    }
  });

  return result;
}

// Helper: Hitung Nilai Akhir Skala 100 = (Total Poin Didapat / Total Poin Keseluruhan) x 100
function computeNormalizedFinalScore(earnedPoints, maxPoints) {
  const earned = Number(earnedPoints || 0);
  const total = Number(maxPoints || 0);
  if (total <= 0) return 0;
  return Math.round(((earned / total) * 100) * 100) / 100;
}

// Helper: Hitung & Ambil Rekap Nilai per Mata Pelajaran untuk setiap peserta
function getStudentSubjectMetrics(session, subjectName, db = getDB()) {
  const defaultSubj = db.settings?.subject || 'Informatika & Literasi Digital';
  const subjQuestions = (db.questions || []).filter(q => (q.subject || defaultSubj) === subjectName);

  const savedRes = (session.subjectResults && session.subjectResults[subjectName]) || null;
  const answers = session.answers || {};
  const essayScores = session.essayScores || {};

  let autoScore = 0;
  let essayScore = 0;
  let maxPoints = 0;
  let answeredCount = 0;

function isCbtAnswerCorrect(q, userRawAns) {
  if (!q) return false;
  const ans = String(userRawAns || '').trim();
  if (!ans) return false;
  if (q.type === 'ISIAN') {
    return stripHtmlToPlainText(ans).toLowerCase() === stripHtmlToPlainText(q.answer || '').toLowerCase();
  }
  if (q.type === 'PGK') {
    const userSet = Array.from(new Set(ans.split('||').map(x => normalizeAnswerValue(x)).filter(Boolean))).sort();
    const keySet = Array.from(new Set(String(q.answer || '').split('||').map(x => normalizeAnswerValue(x)).filter(Boolean))).sort();
    if (keySet.length === 0 || userSet.length !== keySet.length) return false;
    return userSet.every((val, idx) => val === keySet[idx]);
  }
  return normalizeAnswerValue(ans) === normalizeAnswerValue(q.answer);
}

  subjQuestions.forEach(q => {
    const w = Number(q.weight || 0);
    maxPoints += w;
    const ans = (answers[q.id] || '').trim();
    if (ans) answeredCount++;
    if (q.type === 'ESAI') {
      essayScore += Number(essayScores[q.id] || 0);
    } else if (ans) {
      if (isCbtAnswerCorrect(q, ans)) autoScore += w;
    }
  });

  if (subjQuestions.length > 0 && (answeredCount > 0 || essayScore > 0)) {
    const isCurrentActiveSubj = (db.settings?.subject === subjectName);
    const status = savedRes?.status || (isCurrentActiveSubj ? session.status : 'Selesai');
    const submittedAt = savedRes?.submittedAt || (isCurrentActiveSubj ? session.submittedAt : null);
    const earnedPoints = autoScore + essayScore;
    const finalScore = computeNormalizedFinalScore(earnedPoints, maxPoints);
    return {
      subject: subjectName,
      questionCount: subjQuestions.length,
      answeredCount,
      autoScore,
      essayScore,
      earnedPoints,
      maxPoints,
      finalScore,
      status,
      submittedAt
    };
  }

  if (savedRes) {
    const sAuto = Number(savedRes.autoScore || 0);
    const sEssay = Number(savedRes.essayScore || 0);
    const sEarned = savedRes.earnedPoints != null ? Number(savedRes.earnedPoints) : (sAuto + sEssay);
    const sMax = savedRes.maxPoints != null ? Number(savedRes.maxPoints) : maxPoints;
    const sFinal = sMax > 0
      ? computeNormalizedFinalScore(sEarned, sMax)
      : Number(savedRes.finalScore || 0);
    return {
      subject: subjectName,
      questionCount: subjQuestions.length,
      answeredCount: savedRes.answeredCount || 0,
      autoScore: sAuto,
      essayScore: sEssay,
      earnedPoints: sEarned,
      maxPoints: sMax,
      finalScore: sFinal,
      status: savedRes.status || 'Selesai',
      submittedAt: savedRes.submittedAt || null
    };
  }

  const isCurrentActiveSubj = (db.settings?.subject === subjectName);
  return {
    subject: subjectName,
    questionCount: subjQuestions.length,
    answeredCount: 0,
    autoScore: 0,
    essayScore: 0,
    earnedPoints: 0,
    maxPoints,
    finalScore: 0,
    status: isCurrentActiveSubj ? (session.status || 'Siap Ujian') : 'Belum Ujian',
    submittedAt: null
  };
}

function downloadCSV(filename, rows) {
  const csvContent = rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

// Helper Navigasi Dinamis Berdasarkan Peran Login (Admin / Guru / Wali Kelas / Proktor)
function getStaffAuth() {
  try {
    return JSON.parse(sessionStorage.getItem('CBT_STAFF_AUTH') || 'null');
  } catch (e) {
    return null;
  }
}

function logoutStaff() {
  const auth = getStaffAuth();
  const nama = auth ? auth.name : 'Pengguna';
  showCBTConfirm({
    type: 'warning',
    title: 'Konfirmasi Keluar (Logout)',
    message: `Apakah Anda yakin ingin keluar dari sesi akun "${nama}"?`,
    confirmText: 'Ya, Keluar Sekarang',
    cancelText: 'Batal'
  }).then(ok => {
    if (!ok) return;
    sessionStorage.removeItem('CBT_STAFF_AUTH');
    showCBTNotification('info', 'Berhasil Keluar', 'Sesi Anda telah diakhiri. Mengalihkan ke Portal Login...', 2000);
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 900);
  });
}

function applyRoleNavigation(activeFile) {
  const navEl = document.querySelector('.top-nav');
  const navLinksEl = document.querySelector('.top-nav .nav-links');
  if (!navEl || !navLinksEl) return;

  document.body.classList.add('has-sidebar');
  const auth = getStaffAuth();

  if (auth && auth.role === 'Guru') {
    const dbNow = getDB();
    const liveUser = (dbNow.users || []).find(u => u.id === auth.id || u.username === auth.username);
    const savedPhotos = getSavedUserPhotosMap();
    const photoSrc = (liveUser && liveUser.photoUrl) || auth.photoUrl || savedPhotos[auth.username] || '';
    const initials = (auth.name || 'GR')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(w => w[0].toUpperCase())
      .join('');
    const avatarHtml = photoSrc
      ? `<img src="${photoSrc}" alt="Foto ${auth.name}" class="sidebar-avatar">`
      : `<div class="sidebar-avatar">${initials || '<i class="fa-solid fa-user-tie"></i>'}</div>`;

    const guruMapels = parseSubjectsString((liveUser && liveUser.kelas) || auth.subject);
    const guruJenjang = parseSubjectsString((liveUser && liveUser.idKelas) || auth.idKelas);
    const mapelDisplay = guruMapels.length > 0
      ? guruMapels.map(m => `<div style="margin-top:2px;">• <strong style="color:#fff;">${m}</strong></div>`).join('')
      : '';
    const jenjangDisplay = guruJenjang.length > 0
      ? `<div style="margin-top:0.4rem; padding-top:0.35rem; border-top:1px dashed rgba(255,255,255,0.28);"><i class="fa-solid fa-layer-group" style="margin-right:5px;"></i>Kelas Mengajar:<br><strong style="color:#fde047;">${guruJenjang.join(', ')}</strong></div>`
      : '';
    const profileCard = `
      <div class="sidebar-profile-card">
        <div class="sidebar-profile-top">
          ${avatarHtml}
          <div style="min-width:0; flex:1;">
            <div style="font-weight:700; color:#fff; font-size:0.8rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${auth.name}</div>
            <div style="font-size:0.69rem; color:#fbcfe8;">NIP/User: ${auth.username}</div>
          </div>
        </div>
        ${guruMapels.length > 0 ? `<div><i class="fa-solid fa-book-bookmark" style="margin-right:5px;"></i>Mapel Guru (${guruMapels.length}):${mapelDisplay}</div>` : ''}
        ${jenjangDisplay}
      </div>
    `;
    navLinksEl.innerHTML = `
      ${profileCard}
      <a href="2a-mata-pelajaran.html" class="${activeFile === '2a-mata-pelajaran.html' ? 'active' : ''}"><i class="fa-solid fa-book-bookmark"></i><span>Input Mata Pelajaran</span></a>
      <a href="2-bank-soal.html" class="${activeFile === '2-bank-soal.html' ? 'active' : ''}"><i class="fa-solid fa-file-circle-question"></i><span>Buat Soal & Bank Soal</span></a>
      <a href="5-penilaian-analisis.html" class="${activeFile === '5-penilaian-analisis.html' ? 'active' : ''}"><i class="fa-solid fa-chart-column"></i><span>Penilaian & Rekap Nilai</span></a>
      <a href="7-pengaturan-guru.html" class="${activeFile === '7-pengaturan-guru.html' ? 'active' : ''}"><i class="fa-solid fa-user-gear"></i><span>Pengaturan Guru</span></a>
      <a href="8-panduan-alur.html" class="${activeFile === '8-panduan-alur.html' ? 'active' : ''}"><i class="fa-solid fa-circle-question"></i><span>Panduan & Alur CBT</span></a>
      <a href="#" class="logout-link" onclick="logoutStaff(); return false;"><i class="fa-solid fa-right-from-bracket"></i><span>Keluar (${auth.name})</span></a>
    `;
  } else if (auth && auth.role === 'Wali Kelas') {
    const dbNow = getDB();
    const classesNow = getClassesList(dbNow);
    const liveWali = (dbNow.users || []).find(u => u.username === auth.username);
    const matchedCls = classesNow.find(c => c.waliKelasUsername === auth.username)
      || classesNow.find(c => c.idKelas === (liveWali ? liveWali.idKelas : auth.idKelas));
    const idKls = matchedCls ? matchedCls.idKelas : ((liveWali && liveWali.idKelas) || auth.idKelas || '-');
    const nmKls = matchedCls ? matchedCls.namaKelas : ((liveWali && liveWali.kelas) || auth.kelas || auth.subject || 'Belum Ditugaskan');
    const waliInfo = `<div style="font-size:0.74rem; color:#fbcfe8; padding:0.5rem 0.75rem; background:rgba(219,39,119,0.38); border-radius:8px; margin-bottom:0.45rem;"><i class="fa-solid fa-id-badge" style="margin-right:6px;"></i>Wali Kelas (${auth.name}):<br><strong style="color:#fff;">${nmKls}</strong><br><span style="font-size:0.7rem; color:#fde047;">ID Kelas: ${idKls}</span></div>`;
    navLinksEl.innerHTML = `
      ${waliInfo}
      <a href="6-rekap-wali-kelas.html" class="${activeFile === '6-rekap-wali-kelas.html' ? 'active' : ''}"><i class="fa-solid fa-chalkboard-user"></i><span>Rekap Mapel Wali Kelas</span></a>
      <a href="8-panduan-alur.html" class="${activeFile === '8-panduan-alur.html' ? 'active' : ''}"><i class="fa-solid fa-circle-question"></i><span>Panduan & Alur CBT</span></a>
      <a href="#" class="logout-link" onclick="logoutStaff(); return false;"><i class="fa-solid fa-right-from-bracket"></i><span>Keluar (${auth.name})</span></a>
    `;
  } else {
    const labelOut = auth ? `Keluar (${auth.name})` : 'Portal Login';
    navLinksEl.innerHTML = `
      <a href="1-manajemen-data-pengguna.html" class="${activeFile === '1-manajemen-data-pengguna.html' ? 'active' : ''}"><i class="fa-solid fa-users-gear"></i><span>Data, Kelas & Pengguna</span></a>
      <a href="2a-mata-pelajaran.html" class="${activeFile === '2a-mata-pelajaran.html' ? 'active' : ''}"><i class="fa-solid fa-book-bookmark"></i><span>Input Mata Pelajaran</span></a>
      <a href="2-bank-soal.html" class="${activeFile === '2-bank-soal.html' ? 'active' : ''}"><i class="fa-solid fa-file-circle-question"></i><span>Buat Soal & Bank Soal</span></a>
      <a href="3-ujian-peserta.html" class="${activeFile === '3-ujian-peserta.html' ? 'active' : ''}"><i class="fa-solid fa-laptop-file"></i><span>Ujian Peserta</span></a>
      <a href="4-proctoring-pengawas.html" class="${activeFile === '4-proctoring-pengawas.html' ? 'active' : ''}"><i class="fa-solid fa-shield-halved"></i><span>Proctoring</span></a>
      <a href="5-penilaian-analisis.html" class="${activeFile === '5-penilaian-analisis.html' ? 'active' : ''}"><i class="fa-solid fa-chart-column"></i><span>Penilaian & Analisis</span></a>
      <a href="6-rekap-wali-kelas.html" class="${activeFile === '6-rekap-wali-kelas.html' ? 'active' : ''}"><i class="fa-solid fa-chalkboard-user"></i><span>Rekap Wali Kelas</span></a>
      <a href="8-panduan-alur.html" class="${activeFile === '8-panduan-alur.html' ? 'active' : ''}"><i class="fa-solid fa-circle-question"></i><span>Panduan & Alur CBT</span></a>
      <a href="#" class="logout-link" onclick="logoutStaff(); return false;"><i class="fa-solid fa-right-from-bracket"></i><span>${labelOut}</span></a>
    `;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const refreshAllViews = () => {
    if (typeof renderUsers === 'function') renderUsers();
    if (typeof renderClassesTable === 'function') renderClassesTable();
    if (typeof populateSesiAndRoomSelects === 'function') populateSesiAndRoomSelects();
    if (typeof renderSesiAndRooms === 'function') renderSesiAndRooms();
    const activeElId = document.activeElement ? document.activeElement.id : '';
    const isEditingCfg = ['cfgTitle', 'cfgDuration', 'cfgShuffleQ', 'cfgShuffleOpt'].includes(activeElId);
    if (typeof loadConfig === 'function' && !isEditingCfg) loadConfig();
    if (typeof populateMapelDropdowns === 'function') populateMapelDropdowns(true);
    if (typeof renderMapelTable === 'function') renderMapelTable();
    if (typeof renderQuestions === 'function') renderQuestions();
    if (typeof renderProctoring === 'function') renderProctoring();
    if (typeof renderGrades === 'function') renderGrades();
    if (typeof renderItemAnalysis === 'function') renderItemAnalysis();
    if (typeof renderWaliKelasRekap === 'function') renderWaliKelasRekap();
  };

  const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

  // Halaman ujian peserta & proctoring sudah memiliki mekanisme polling ringan tersendiri
  if (currentPage === '3-ujian-peserta.html' || currentPage === '4-proctoring-pengawas.html') {
    return;
  }

  // Muat data penuh 1x di awal, lalu polling ringan (hanya sesi & token) tiap 15 detik saat tab aktif
  syncFromMySQL(refreshAllViews);
  setInterval(() => {
    if (document.hidden) return;
    syncSessionsForProctor(() => {
      if (typeof renderProctoring === 'function') renderProctoring();
      if (typeof renderGrades === 'function') renderGrades();
      if (typeof renderItemAnalysis === 'function') renderItemAnalysis();
      if (typeof renderWaliKelasRekap === 'function') renderWaliKelasRekap();
    });
  }, 15000);
});

// ============================================================================
// HAK AKSES ADMIN & AKSES SEMUA KELAS UNTUK RUANG UJIAN & SESI UJIAN
// ============================================================================
function isCurrentUserAdmin() {
  const auth = getStaffAuth();
  return !!(auth && auth.role === 'Admin');
}

function getAllAvailableClasses(db = getDB()) {
  const classSet = new Set();
  getClassesList(db).forEach(c => {
    if (c.namaKelas && c.namaKelas !== '-') classSet.add(c.namaKelas.trim());
  });
  (db.users || []).forEach(u => {
    if (u.role === 'Siswa' && u.kelas && u.kelas !== '-') classSet.add(u.kelas.trim());
  });
  Object.values(db.sessions || {}).forEach(s => {
    if (s.kelas && s.kelas !== '-') classSet.add(s.kelas.trim());
  });
  return Array.from(classSet).sort();
}

function canClassAccessRoomOrSession(item, studentKelas) {
  if (!item) return true;
  const akses = item.kelasAkses || 'ALL';
  if (akses === 'ALL' || akses === 'Semua Kelas') return true;
  if (Array.isArray(akses)) return akses.includes('ALL') || akses.includes(studentKelas);
  return String(akses).split(',').map(x => x.trim()).includes(studentKelas);
}


// ============================================================================
// SISTEM NOTIFIKASI TOAST MODERN (OTOMATIS MENGGANTIKAN ALERT STANDAR)
// ============================================================================
function showCBTNotification(type = 'info', title = 'Informasi', message = '', duration = 4200) {
  const renderToast = () => {
    let container = document.getElementById('cbt-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'cbt-toast-container';
      document.body.appendChild(container);
    }

    const icons = {
      success: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
      warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
      error: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`,
      info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`
    };

    const toast = document.createElement('div');
    toast.className = `cbt-toast ${type}`;
    toast.style.setProperty('--duration', `${duration}ms`);

    toast.innerHTML = `
      <div class="cbt-toast-icon">${icons[type] || icons.info}</div>
      <div class="cbt-toast-body">
        <div class="cbt-toast-title">${title}</div>
        ${message ? `<div class="cbt-toast-msg">${message}</div>` : ''}
      </div>
      <button class="cbt-toast-close" aria-label="Tutup">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      <div class="cbt-toast-progress"></div>
    `;

    const removeToast = () => {
      if (toast.classList.contains('closing')) return;
      toast.classList.add('closing');
      setTimeout(() => toast.remove(), 350);
    };

    toast.querySelector('.cbt-toast-close').addEventListener('click', removeToast);

    let remaining = duration;
    let start = Date.now();
    let timer = setTimeout(removeToast, remaining);

    toast.addEventListener('mouseenter', () => {
      clearTimeout(timer);
      remaining -= Date.now() - start;
    });

    toast.addEventListener('mouseleave', () => {
      start = Date.now();
      timer = setTimeout(removeToast, remaining);
    });

    container.appendChild(toast);
  };

  if (document.body) {
    renderToast();
  } else {
    window.addEventListener('DOMContentLoaded', renderToast, { once: true });
  }
}

window.alert = function(rawMessage) {
  const msg = String(rawMessage || '');
  const lower = msg.toLowerCase();

  let type = 'info';
  let title = 'Informasi Sistem';

  if (
    lower.includes('diblokir') ||
    lower.includes('ditolak') ||
    lower.includes('salah') ||
    lower.includes('tidak valid') ||
    lower.includes('tidak sesuai') ||
    lower.includes('tidak dibuka') ||
    lower.includes('kosong') ||
    lower.includes('gagal')
  ) {
    type = 'error';
    title = 'Akses / Validasi Gagal';
  } else if (
    lower.includes('peringatan') ||
    lower.includes('minimal harus') ||
    lower.includes('harus lebih') ||
    lower.includes('sudah terdaftar') ||
    lower.includes('sudah digunakan') ||
    lower.includes('tuliskan isi') ||
    lower.includes('waktu ujian telah habis')
  ) {
    type = 'warning';
    title = 'Perhatian';
  } else if (
    lower.includes('berhasil') ||
    lower.includes('diperbarui') ||
    lower.includes('ditambahkan') ||
    lower.includes('disimpan') ||
    lower.includes('terkirim') ||
    lower.includes('dirilis') ||
    lower.includes('dibuka') ||
    lower.includes('selesai') ||
    lower.includes('dikonfirmasi')
  ) {
    type = 'success';
    title = 'Berhasil';
  }

  const duration = (type === 'error' || type === 'warning') ? 5200 : 4000;
  showCBTNotification(type, title, msg, duration);
};


// ============================================================================
// DIALOG KONFIRMASI MODERN
// ============================================================================
function showCBTConfirm({
  type = 'danger',
  title = 'Konfirmasi Tindakan',
  message = 'Apakah Anda yakin ingin melanjutkan?',
  confirmText = 'Ya, Lanjutkan',
  cancelText = 'Batal'
} = {}) {
  return new Promise((resolve) => {
    const icons = {
      danger: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`,
      warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>`,
      info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`
    };

    const backdrop = document.createElement('div');
    backdrop.className = 'cbt-modal-backdrop';
    backdrop.innerHTML = `
      <div class="cbt-modal-box" role="dialog" aria-modal="true">
        <div class="cbt-modal-icon ${type}">${icons[type] || icons.info}</div>
        <div class="cbt-modal-title">${title}</div>
        <div class="cbt-modal-msg">${message}</div>
        <div class="cbt-modal-actions">
          <button type="button" class="cbt-modal-btn cancel" id="cbtModalCancel">${cancelText}</button>
          <button type="button" class="cbt-modal-btn ${type}" id="cbtModalConfirm">${confirmText}</button>
        </div>
      </div>
    `;

    const closeModal = (result) => {
      document.removeEventListener('keydown', onKeyDown);
      backdrop.classList.add('closing');
      setTimeout(() => {
        backdrop.remove();
        resolve(result);
      }, 190);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal(false);
    };

    backdrop.querySelector('#cbtModalCancel').addEventListener('click', () => closeModal(false));
    backdrop.querySelector('#cbtModalConfirm').addEventListener('click', () => closeModal(true));
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(false);
    });
    document.addEventListener('keydown', onKeyDown);

    document.body.appendChild(backdrop);
    backdrop.querySelector('#cbtModalConfirm').focus();
  });
}


// ============================================================================
// UTILITAS IMPOR & TEMPLAT MICROSOFT WORD (.DOCX) TANPA DEPENDENSI EKSTERNAL
// ============================================================================
function _cbtCrc32(bytes) {
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) {
    crc ^= bytes[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc & 1) ? ((crc >>> 1) ^ 0xEDB88320) : (crc >>> 1);
    }
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function _cbtXmlEscape(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Membuat & mengunduh file Microsoft Word (.docx) valid berisi tabel terformat
 */
function downloadDOCX(filename, docTitle, docSubtitle, headers, rows) {
  const enc = new TextEncoder();

  const headerCellsXml = headers.map(h => `
    <w:tc>
      <w:tcPr>
        <w:shd w:val="clear" w:color="auto" w:fill="831843"/>
        <w:tcMar>
          <w:top w:w="100" w:type="dxa"/><w:bottom w:w="100" w:type="dxa"/>
          <w:left w:w="120" w:type="dxa"/><w:right w:w="120" w:type="dxa"/>
        </w:tcMar>
      </w:tcPr>
      <w:p><w:r><w:rPr><w:b/><w:color w:val="FFFFFF"/><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">${_cbtXmlEscape(h)}</w:t></w:r></w:p>
    </w:tc>`).join('');

  const dataRowsXml = rows.map(r => {
    const cellsXml = headers.map((_, idx) => {
      const val = r[idx] !== undefined ? r[idx] : '';
      return `
      <w:tc>
        <w:tcPr>
          <w:tcMar>
            <w:top w:w="80" w:type="dxa"/><w:bottom w:w="80" w:type="dxa"/>
            <w:left w:w="120" w:type="dxa"/><w:right w:w="120" w:type="dxa"/>
          </w:tcMar>
        </w:tcPr>
        <w:p><w:r><w:rPr><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">${_cbtXmlEscape(val)}</w:t></w:r></w:p>
      </w:tc>`;
    }).join('');
    return `<w:tr>${cellsXml}</w:tr>`;
  }).join('');

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    <w:p>
      <w:r>
        <w:rPr><w:b/><w:color w:val="831843"/><w:sz w:val="28"/></w:rPr>
        <w:t>${_cbtXmlEscape(docTitle)}</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:r>
        <w:rPr><w:i/><w:color w:val="475569"/><w:sz w:val="19"/></w:rPr>
        <w:t>${_cbtXmlEscape(docSubtitle)}</w:t>
      </w:r>
    </w:p>
    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="5000" w:type="pct"/>
        <w:tblBorders>
          <w:top w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:left w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:bottom w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:right w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>
          <w:insideH w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
          <w:insideV w:val="single" w:sz="4" w:space="0" w:color="CBD5E1"/>
        </w:tblBorders>
      </w:tblPr>
      <w:tr>${headerCellsXml}</w:tr>
      ${dataRowsXml}
    </w:tbl>
    <w:p/>
    <w:sectPr>
      <w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>
      <w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720"/>
    </w:sectPr>
  </w:body>
</w:document>`;

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

  const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

  const files = [
    { name: '[Content_Types].xml', data: enc.encode(contentTypesXml) },
    { name: '_rels/.rels', data: enc.encode(relsXml) },
    { name: 'word/document.xml', data: enc.encode(documentXml) }
  ];

  const blob = _cbtBuildZipBlob(files, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename.endsWith('.docx') ? filename : filename + '.docx';
  link.click();
}

function _cbtBuildZipBlob(files, mimeType) {
  const enc = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  files.forEach(f => {
    const nameBytes = enc.encode(f.name);
    const crc = _cbtCrc32(f.data);
    const size = f.data.length;

    const lfh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lfh.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    lfh.set(nameBytes, 30);

    localParts.push(lfh, f.data);

    const cdh = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(cdh.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    cdh.set(nameBytes, 46);

    centralParts.push(cdh);
    offset += lfh.length + size;
  });

  const cdOffset = offset;
  const cdSize = centralParts.reduce((acc, b) => acc + b.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, cdOffset, true);
  ev.setUint16(20, 0, true);

  return new Blob([...localParts, ...centralParts, eocd], { type: mimeType });
}

function _cbtExcelColName(colIdxZeroBased) {
  let n = colIdxZeroBased + 1;
  let name = '';
  while (n > 0) {
    const rem = (n - 1) % 26;
    name = String.fromCharCode(65 + rem) + name;
    n = Math.floor((n - 1) / 26);
  }
  return name;
}

/**
 * Membuat & mengunduh file Microsoft Excel (.xlsx) valid tanpa dependensi eksternal
 */
function downloadXLSX(filename, sheetName, headers, rows) {
  const enc = new TextEncoder();
  const safeSheetName = String(sheetName || 'Data')
    .replace(/[\\/?*\[\]:]/g, ' ')
    .trim()
    .slice(0, 31) || 'Data';

  const colWidths = headers.map((h, cIdx) => {
    let maxLen = String(h || '').length;
    rows.forEach(r => {
      const val = r[cIdx] !== undefined && r[cIdx] !== null ? String(r[cIdx]) : '';
      if (val.length > maxLen) maxLen = val.length;
    });
    return Math.min(48, Math.max(12, maxLen + 4));
  });

  const colsXml = colWidths.map((w, idx) =>
    `<col min="${idx + 1}" max="${idx + 1}" width="${w}" customWidth="1"/>`
  ).join('');

  const headerCellsXml = headers.map((h, cIdx) => {
    const ref = `${_cbtExcelColName(cIdx)}1`;
    return `<c r="${ref}" t="inlineStr" s="1"><is><t>${_cbtXmlEscape(h)}</t></is></c>`;
  }).join('');

  const dataRowsXml = rows.map((r, rIdx) => {
    const rowNum = rIdx + 2;
    const styleIdx = (rIdx % 2 === 1) ? '3' : '2';
    const cellsXml = headers.map((_, cIdx) => {
      const ref = `${_cbtExcelColName(cIdx)}${rowNum}`;
      const rawVal = r[cIdx];
      if (typeof rawVal === 'number' && Number.isFinite(rawVal)) {
        return `<c r="${ref}" s="${styleIdx}"><v>${rawVal}</v></c>`;
      }
      const strVal = rawVal !== undefined && rawVal !== null ? String(rawVal) : '';
      return `<c r="${ref}" t="inlineStr" s="${styleIdx}"><is><t xml:space="preserve">${_cbtXmlEscape(strVal)}</t></is></c>`;
    }).join('');
    return `<row r="${rowNum}" ht="20" customHeight="1">${cellsXml}</row>`;
  }).join('');

  const lastColRef = _cbtExcelColName(Math.max(0, headers.length - 1));
  const lastRowNum = Math.max(1, rows.length + 1);
  const dimensionRef = `A1:${lastColRef}${lastRowNum}`;

  const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <dimension ref="${dimensionRef}"/>
  <sheetViews>
    <sheetView workbookViewId="0">
      <pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>
    </sheetView>
  </sheetViews>
  <sheetFormatPr defaultRowHeight="20"/>
  <cols>${colsXml}</cols>
  <sheetData>
    <row r="1" ht="24" customHeight="1">${headerCellsXml}</row>
    ${dataRowsXml}
  </sheetData>
  <autoFilter ref="${dimensionRef}"/>
</worksheet>`;

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="2">
    <font><sz val="11"/><name val="Calibri"/><color rgb="FF1E293B"/></font>
    <font><b/><sz val="11"/><name val="Calibri"/><color rgb="FFFFFFFF"/></font>
  </fonts>
  <fills count="4">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF831843"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFDF2F8"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFCBD5E1"/></left>
      <right style="thin"><color rgb="FFCBD5E1"/></right>
      <top style="thin"><color rgb="FFCBD5E1"/></top>
      <bottom style="thin"><color rgb="FFCBD5E1"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="4">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">
      <alignment horizontal="center" vertical="center" wrapText="1"/>
    </xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1">
      <alignment vertical="center"/>
    </xf>
    <xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1">
      <alignment vertical="center"/>
    </xf>
  </cellXfs>
</styleSheet>`;

  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${_cbtXmlEscape(safeSheetName)}" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>`;

  const workbookRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

  const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;

  const files = [
    { name: '[Content_Types].xml', data: enc.encode(contentTypesXml) },
    { name: '_rels/.rels', data: enc.encode(rootRelsXml) },
    { name: 'xl/workbook.xml', data: enc.encode(workbookXml) },
    { name: 'xl/_rels/workbook.xml.rels', data: enc.encode(workbookRelsXml) },
    { name: 'xl/styles.xml', data: enc.encode(stylesXml) },
    { name: 'xl/worksheets/sheet1.xml', data: enc.encode(sheetXml) }
  ];

  const blob = _cbtBuildZipBlob(files, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename.endsWith('.xlsx') ? filename : filename + '.xlsx';
  link.click();
}

/**
 * Membaca file .docx di browser (mendukung tabel Word maupun paragraf teks)
 */
async function parseDocxFile(file) {
  if (!file || !file.name.toLowerCase().endsWith('.docx')) {
    throw new Error('Format file harus berupa dokumen Microsoft Word (.docx).');
  }
  const buf = await file.arrayBuffer();
  const bytes = new Uint8Array(buf);
  const view = new DataView(buf);

  // Cari End of Central Directory (0x06054b50) dari belakang
  let eocdPos = -1;
  const minPos = Math.max(0, bytes.length - 65557);
  for (let i = bytes.length - 22; i >= minPos; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdPos = i;
      break;
    }
  }
  if (eocdPos < 0) {
    throw new Error('File .docx tidak valid atau rusak (struktur ZIP tidak ditemukan).');
  }

  const totalEntries = view.getUint16(eocdPos + 10, true);
  let cdPos = view.getUint32(eocdPos + 16, true);
  const dec = new TextDecoder('utf-8');
  let docXmlBytes = null;
  let compressionMethod = 0;

  for (let i = 0; i < totalEntries; i++) {
    if (cdPos + 46 > bytes.length || view.getUint32(cdPos, true) !== 0x02014b50) break;
    const method = view.getUint16(cdPos + 10, true);
    const compSize = view.getUint32(cdPos + 20, true);
    const nameLen = view.getUint16(cdPos + 28, true);
    const extraLen = view.getUint16(cdPos + 30, true);
    const commentLen = view.getUint16(cdPos + 32, true);
    const lfhOffset = view.getUint32(cdPos + 42, true);

    const entryName = dec.decode(bytes.subarray(cdPos + 46, cdPos + 46 + nameLen));
    if (entryName === 'word/document.xml') {
      const lfhNameLen = view.getUint16(lfhOffset + 26, true);
      const lfhExtraLen = view.getUint16(lfhOffset + 28, true);
      const dataStart = lfhOffset + 30 + lfhNameLen + lfhExtraLen;
      docXmlBytes = bytes.subarray(dataStart, dataStart + compSize);
      compressionMethod = method;
      break;
    }
    cdPos += 46 + nameLen + extraLen + commentLen;
  }

  if (!docXmlBytes) {
    throw new Error('Konten dokumen (word/document.xml) tidak ditemukan di dalam file .docx.');
  }

  let xmlText = '';
  if (compressionMethod === 0) {
    xmlText = dec.decode(docXmlBytes);
  } else if (compressionMethod === 8) {
    const ds = new DecompressionStream('deflate-raw');
    const writer = ds.writable.getWriter();
    writer.write(docXmlBytes);
    writer.close();
    const decompressedBuf = await new Response(ds.readable).arrayBuffer();
    xmlText = dec.decode(decompressedBuf);
  } else {
    throw new Error('Metode kompresi ZIP pada file .docx tidak didukung.');
  }

  const xmlDoc = new DOMParser().parseFromString(xmlText, 'application/xml');
  const getParaText = (pNode) => {
    const texts = [];
    const walker = xmlDoc.createTreeWalker(pNode, NodeFilter.SHOW_ELEMENT, null);
    let node = walker.nextNode();
    while (node) {
      const ln = node.localName;
      if (ln === 't') texts.push(node.textContent || '');
      else if (ln === 'tab') texts.push('\t');
      else if (ln === 'br' || ln === 'cr') texts.push('\n');
      node = walker.nextNode();
    }
    return texts.join('').trim();
  };

  // Ekstrak seluruh tabel (<w:tbl>)
  const tables = [];
  const tblNodes = Array.from(xmlDoc.getElementsByTagName('*')).filter(n => n.localName === 'tbl');
  tblNodes.forEach(tbl => {
    const rows = [];
    const trNodes = Array.from(tbl.childNodes).filter(n => n.localName === 'tr');
    trNodes.forEach(tr => {
      const cells = [];
      const tcNodes = Array.from(tr.childNodes).filter(n => n.localName === 'tc');
      tcNodes.forEach(tc => {
        const pNodes = Array.from(tc.childNodes).filter(n => n.localName === 'p');
        const cellText = pNodes.map(getParaText).filter(Boolean).join('\n').trim();
        cells.push(cellText);
      });
      if (cells.some(c => c !== '')) rows.push(cells);
    });
    if (rows.length > 0) tables.push(rows);
  });

  // Ekstrak paragraf di luar tabel (<w:body> > <w:p>)
  const bodyNode = Array.from(xmlDoc.getElementsByTagName('*')).find(n => n.localName === 'body');
  const paragraphs = [];
  if (bodyNode) {
    Array.from(bodyNode.childNodes).forEach(n => {
      if (n.localName === 'p') {
        const txt = getParaText(n);
        if (txt) paragraphs.push(txt);
      }
    });
  }

  return { tables, paragraphs };
}

/**
 * Toggle tampilkan / sembunyikan password pada kolom input
 */
function togglePasswordVisibility(inputId, btnEl) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  if (btnEl) {
    btnEl.setAttribute('aria-label', isHidden ? 'Sembunyikan password' : 'Lihat password');
    btnEl.setAttribute('title', isHidden ? 'Sembunyikan password' : 'Lihat password');
    const icon = btnEl.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-eye', !isHidden);
      icon.classList.toggle('fa-eye-slash', isHidden);
    }
  }
}


// ============================================================================
// HELPER KONTEN KAYA (EDITOR WORD, RUMUS MATEMATIKA & KOMPRESI GAMBAR)
// ============================================================================
function sanitizeCbtRichHtml(rawHtml) {
  if (rawHtml === null || rawHtml === undefined) return '';
  const str = String(rawHtml);
  // Jika teks biasa tanpa tag HTML, pertahankan baris baru
  if (!/<[a-z][\s\S]*>/i.test(str)) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br>');
  }
  const tpl = document.createElement('template');
  tpl.innerHTML = str;

  // Hapus elemen berbahaya
  tpl.content.querySelectorAll('script, style, iframe, object, embed, form, input, button, link, meta').forEach(el => el.remove());

  // Bersihkan atribut event handler (onclick, onerror, onload, dll.)
  tpl.content.querySelectorAll('*').forEach(el => {
    Array.from(el.attributes).forEach(attr => {
      const name = attr.name.toLowerCase();
      const val = (attr.value || '').trim().toLowerCase();
      if (name.startsWith('on') || val.startsWith('javascript:')) {
        el.removeAttribute(attr.name);
      }
    });
    if (el.tagName === 'IMG') {
      el.classList.add('cbt-img-zoomable');
    }
  });

  return tpl.innerHTML;
}

function stripHtmlToPlainText(htmlStr) {
  if (!htmlStr) return '';
  const div = document.createElement('div');
  div.innerHTML = String(htmlStr);
  return (div.textContent || div.innerText || '').replace(/\s+/g, ' ').trim();
}

function normalizeAnswerValue(val) {
  if (!val) return '';
  return String(val)
    .replace(/contenteditable="true"/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function compressImageFileToDataUrl(file, maxWidth = 900, quality = 0.82) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      return reject(new Error('File harus berupa gambar (JPG, PNG, WebP, GIF, atau SVG).'));
    }
    // SVG langsung baca sebagai Data URL tanpa rasterisasi
    if (file.type === 'image/svg+xml') {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Gagal membaca file SVG.'));
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxWidth) {
          h = Math.round((h * maxWidth) / w);
          w = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);

        const outType = (file.type === 'image/png' && file.size < 180000) ? 'image/png' : 'image/jpeg';
        const dataUrl = canvas.toDataURL(outType, quality);
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('File gambar tidak dapat diproses.'));
      img.src = ev.target.result;
    };
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });
}

function openCbtImageZoom(src) {
  if (!src) return;
  let lb = document.getElementById('cbtGlobalLightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'cbtGlobalLightbox';
    lb.className = 'cbt-lightbox';
    lb.innerHTML = '<img id="cbtGlobalLightboxImg" src="" alt="Perbesar Gambar">';
    lb.onclick = () => { lb.style.display = 'none'; };
    document.body.appendChild(lb);
  }
  document.getElementById('cbtGlobalLightboxImg').src = src;
  lb.style.display = 'flex';
}


function getSubjectsMetaMap(db = getDB()) {
  let localMeta = {};
  try {
    localMeta = JSON.parse(localStorage.getItem('CBT_MAPEL_META_V1_SMP8B') || '{}') || {};
  } catch (e) {
    localMeta = {};
  }
  const dbMeta = (db.settings && typeof db.settings.subjectsMeta === 'object' && db.settings.subjectsMeta)
    ? db.settings.subjectsMeta
    : {};
  return { ...(typeof DEFAULT_OFFICIAL_SUBJECTS_META !== 'undefined' ? DEFAULT_OFFICIAL_SUBJECTS_META : {}), ...localMeta, ...dbMeta };
}

function parseStudentGradeInfo(studentKelas) {
  const raw = String(studentKelas || '').trim();
  const upper = raw.toUpperCase();
  let gradeNum = null;

  // Match Roman numerals VII, VIII, IX, X, XI, XII or digits 1..12
  if (/IX/.test(upper)) gradeNum = 9;
  else if (/VIII/.test(upper)) gradeNum = 8;
  else if (/VII/.test(upper)) gradeNum = 7;
  else if (/XII/.test(upper)) gradeNum = 12;
  else if (/XI/.test(upper)) gradeNum = 11;
  else if (/X/.test(upper) && !/IX/.test(upper)) gradeNum = 10;
  else {
    const m = upper.match(/(?:KELAS\s*)?(\d{1,2})/);
    if (m) gradeNum = parseInt(m[1], 10);
  }

  let jenjang = 'UNKNOWN';
  if (upper.includes('SMK') || upper.includes('SMA') || (gradeNum !== null && gradeNum >= 10 && gradeNum <= 12)) {
    jenjang = 'SMK';
  } else if (upper.includes('SMP') || upper.includes('MTS') || (gradeNum !== null && gradeNum >= 7 && gradeNum <= 9)) {
    jenjang = 'SMP';
  } else if (upper.includes('SD') || upper.includes('MI') || (gradeNum !== null && gradeNum >= 1 && gradeNum <= 6)) {
    jenjang = 'SD';
  }

  return { raw, upper, gradeNum, jenjang };
}

function doesSubjectMatchStudentClass(subjectName, studentKelas, db = getDB()) {
  if (!studentKelas || String(studentKelas).trim() === '' || String(studentKelas).trim() === '-') {
    return true;
  }
  const metaMap = getSubjectsMetaMap(db);
  const info = metaMap[subjectName] || {};
  const targetLevel = String(info.level || 'Semua Jenjang').trim();
  const normLevel = targetLevel.toLowerCase();

  if (!targetLevel || normLevel === 'semua jenjang' || normLevel === 'all') {
    return true;
  }

  const st = parseStudentGradeInfo(studentKelas);

  // Specific SMP grades
  if (normLevel === 'smp kelas 7' || normLevel.includes('kelas 7)')) {
    return st.gradeNum === 7 || (st.gradeNum === null && st.upper.includes('7'));
  }
  if (normLevel === 'smp kelas 8' || normLevel.includes('kelas 8)')) {
    return st.gradeNum === 8 || (st.gradeNum === null && st.upper.includes('8'));
  }
  if (normLevel === 'smp kelas 9' || normLevel.includes('kelas 9)')) {
    return st.gradeNum === 9 || (st.gradeNum === null && st.upper.includes('9'));
  }

  // General SMP (Kelas 7-9)
  if (normLevel.startsWith('smp')) {
    return st.jenjang === 'SMP' || (st.gradeNum !== null && st.gradeNum >= 7 && st.gradeNum <= 9);
  }

  // SD Rendah (Kelas 1-3)
  if (normLevel.includes('sd rendah') || normLevel.includes('1-3')) {
    return (st.gradeNum !== null && st.gradeNum >= 1 && st.gradeNum <= 3);
  }

  // SD Tinggi (Kelas 4-6)
  if (normLevel.includes('sd tinggi') || normLevel.includes('4-6')) {
    return (st.gradeNum !== null && st.gradeNum >= 4 && st.gradeNum <= 6);
  }

  // General SD (Semua Kelas 1-6)
  if (normLevel.startsWith('sd')) {
    return st.jenjang === 'SD' || (st.gradeNum !== null && st.gradeNum >= 1 && st.gradeNum <= 6);
  }

  // SMK / Kejuruan
  if (normLevel.startsWith('smk') || normLevel.includes('kejuruan')) {
    return st.jenjang === 'SMK' || (st.gradeNum !== null && st.gradeNum >= 10 && st.gradeNum <= 12);
  }

  return true;
}

function getGlobalActiveSubjects(db = getDB()) {
  const savedActive = JSON.parse(localStorage.getItem('CBT_ACTIVE_MAPELS_V1_SMP8B') || 'null');
  if (Array.isArray(db.settings?.activeSubjects) && db.settings.activeSubjects.length > 0) {
    return db.settings.activeSubjects;
  }
  if (Array.isArray(savedActive) && savedActive.length > 0) {
    return savedActive;
  }
  const fallback = db.settings?.subject || 'Informatika & Literasi Digital';
  return [fallback];
}

function getIndonesianDayName(dateStr) {
  if (!dateStr) return '';
  const parts = String(dateStr).split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return '';
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  return days[d.getDay()] || '';
}

function formatIndonesianDate(dateStr) {
  if (!dateStr) return '';
  const parts = String(dateStr).split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return dateStr;
  const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  return `${String(parts[2]).padStart(2, '0')} ${months[parts[1] - 1] || ''} ${parts[0]}`;
}

function formatSessionScheduleLabel(s) {
  if (!s) return '-';
  const dayName = s.examDay || getIndonesianDayName(s.examDate);
  const dateFmt = s.examDate ? formatIndonesianDate(s.examDate) : '';
  const datePart = dayName && dateFmt ? ` - ${dayName}, ${dateFmt}` : (dateFmt ? ` - ${dateFmt}` : '');
  return `${s.name}${datePart} (${s.start} - ${s.end})`;
}

function getSessionActiveSubjects(sesiLabel, db = getDB(), studentKelas = null) {
  const savedMeta = JSON.parse(localStorage.getItem('CBT_SESI_RUANG_META_V1_SMP8B') || 'null');
  const sessionsList = (savedMeta && Array.isArray(savedMeta.sessionsList) && savedMeta.sessionsList.length > 0)
    ? savedMeta.sessionsList
    : (db.sessionsList || []);

  const norm = String(sesiLabel || '').trim().toLowerCase();
  const matchedSesi = sessionsList.find(s => {
    const labelWithDate = formatSessionScheduleLabel(s).toLowerCase();
    const legacyLabel = `${s.name} (${s.start} - ${s.end})`.toLowerCase();
    return labelWithDate === norm || legacyLabel === norm || String(s.name || '').trim().toLowerCase() === norm;
  });

  let rawSubjects = [];
  if (matchedSesi && Array.isArray(matchedSesi.activeSubjects) && matchedSesi.activeSubjects.length > 0) {
    rawSubjects = matchedSesi.activeSubjects;
  } else {
    rawSubjects = getGlobalActiveSubjects(db);
  }

  if (studentKelas && String(studentKelas).trim() !== '' && String(studentKelas).trim() !== '-') {
    return rawSubjects.filter(subj => doesSubjectMatchStudentClass(subj, studentKelas, db));
  }
  return rawSubjects;
}


function isClassAllowedInAccess(kelasAkses, studentKelas) {
  if (!kelasAkses || kelasAkses === 'ALL' || kelasAkses === 'Semua Kelas') return true;
  if (!studentKelas) return false;
  const norm = s => String(s || '').trim().toLowerCase();
  const target = norm(studentKelas);
  const allowed = Array.isArray(kelasAkses)
    ? kelasAkses.map(norm)
    : String(kelasAkses).split(',').map(norm).filter(Boolean);
  return allowed.includes('all') || allowed.includes('semua kelas') || allowed.includes(target);
}
