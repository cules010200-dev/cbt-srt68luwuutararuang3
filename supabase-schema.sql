-- ============================================================================
-- SKEMA DATABASE POSTGRESQL SUPABASE — ASAS CBT SRT 68 — SMP Kelas 8B
-- Jalankan di: Supabase -> SQL Editor -> New Query -> Run
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.cbt_settings (
  id INTEGER PRIMARY KEY DEFAULT 1,
  exam_title TEXT NOT NULL DEFAULT 'ASAS CBT SRT 68 — SMP Kelas 8B',
  subject TEXT NOT NULL DEFAULT 'IPA SMP 8',
  duration_minutes INTEGER NOT NULL DEFAULT 90,
  active_token TEXT NOT NULL DEFAULT 'SMP8B26',
  shuffle_questions BOOLEAN NOT NULL DEFAULT TRUE,
  shuffle_options BOOLEAN NOT NULL DEFAULT TRUE,
  show_review_after_submit BOOLEAN NOT NULL DEFAULT TRUE,
  max_violations INTEGER NOT NULL DEFAULT 3,
  subjects_list JSONB NOT NULL DEFAULT '[]'::jsonb,
  active_subjects JSONB NOT NULL DEFAULT '[]'::jsonb,
  subjects_meta JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.cbt_settings ADD COLUMN IF NOT EXISTS subjects_list JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.cbt_settings ADD COLUMN IF NOT EXISTS active_subjects JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE public.cbt_settings ADD COLUMN IF NOT EXISTS subjects_meta JSONB NOT NULL DEFAULT '{}'::jsonb;

CREATE TABLE IF NOT EXISTS public.cbt_users (
  id TEXT PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('Admin', 'Guru', 'Wali Kelas', 'Siswa', 'Proktor')),
  kelas TEXT DEFAULT '-',
  id_kelas TEXT DEFAULT '-',
  sesi TEXT DEFAULT '-',
  ruang TEXT DEFAULT '-',
  photo_url TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.cbt_users ADD COLUMN IF NOT EXISTS id_kelas TEXT DEFAULT '-';
ALTER TABLE public.cbt_users ADD COLUMN IF NOT EXISTS photo_url TEXT DEFAULT '';

CREATE TABLE IF NOT EXISTS public.cbt_questions (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  subject TEXT NOT NULL,
  text TEXT NOT NULL,
  media_type TEXT DEFAULT 'none',
  media_url TEXT DEFAULT '',
  options JSONB DEFAULT '[]'::jsonb,
  pairs JSONB DEFAULT '[]'::jsonb,
  answer TEXT NOT NULL,
  weight INTEGER NOT NULL DEFAULT 10,
  explanation TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.cbt_sessions (
  student_id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  kelas TEXT DEFAULT '-',
  id_kelas TEXT DEFAULT '-',
  ruang TEXT DEFAULT '-',
  status TEXT DEFAULT 'Siap Ujian',
  progress INTEGER DEFAULT 0,
  violations INTEGER DEFAULT 0,
  violation_logs JSONB DEFAULT '[]'::jsonb,
  extra_minutes INTEGER DEFAULT 0,
  broadcast_msg TEXT DEFAULT '',
  unblock_token TEXT DEFAULT '',
  answers JSONB DEFAULT '{}'::jsonb,
  essay_scores JSONB DEFAULT '{}'::jsonb,
  auto_score NUMERIC(6,2) DEFAULT 0,
  essay_score NUMERIC(6,2) DEFAULT 0,
  final_score NUMERIC(6,2) DEFAULT 0,
  submitted_at TEXT DEFAULT NULL,
  subject_results JSONB DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.cbt_sessions ADD COLUMN IF NOT EXISTS id_kelas TEXT DEFAULT '-';
ALTER TABLE public.cbt_sessions ADD COLUMN IF NOT EXISTS unblock_token TEXT DEFAULT '';
ALTER TABLE public.cbt_sessions ADD COLUMN IF NOT EXISTS subject_results JSONB DEFAULT '{}'::jsonb;

CREATE TABLE IF NOT EXISTS public.cbt_exam_spaces (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL CHECK (category IN ('SESSION', 'ROOM')),
  name TEXT NOT NULL,
  exam_date TEXT DEFAULT NULL,
  exam_day TEXT DEFAULT NULL,
  start_time TEXT DEFAULT NULL,
  end_time TEXT DEFAULT NULL,
  capacity INTEGER DEFAULT 36,
  note TEXT DEFAULT '-',
  kelas_akses TEXT NOT NULL DEFAULT 'ALL',
  active_subjects JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE public.cbt_exam_spaces ADD COLUMN IF NOT EXISTS exam_date TEXT DEFAULT NULL;
ALTER TABLE public.cbt_exam_spaces ADD COLUMN IF NOT EXISTS exam_day TEXT DEFAULT NULL;
ALTER TABLE public.cbt_exam_spaces ADD COLUMN IF NOT EXISTS active_subjects JSONB DEFAULT '[]'::jsonb;

CREATE TABLE IF NOT EXISTS public.cbt_classes (
  id_kelas TEXT PRIMARY KEY,
  nama_kelas TEXT NOT NULL,
  wali_kelas_username TEXT DEFAULT '-',
  wali_kelas_name TEXT DEFAULT '-',
  keterangan TEXT DEFAULT '-',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cbt_users_role ON public.cbt_users(role);
CREATE INDEX IF NOT EXISTS idx_cbt_users_id_kelas ON public.cbt_users(id_kelas);
CREATE INDEX IF NOT EXISTS idx_cbt_questions_subject ON public.cbt_questions(subject);
CREATE INDEX IF NOT EXISTS idx_cbt_sessions_status ON public.cbt_sessions(status);
CREATE INDEX IF NOT EXISTS idx_cbt_sessions_id_kelas ON public.cbt_sessions(id_kelas);

ALTER TABLE public.cbt_settings DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.cbt_users DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.cbt_questions DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.cbt_sessions DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.cbt_exam_spaces DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.cbt_classes DISABLE ROW LEVEL SECURITY;
