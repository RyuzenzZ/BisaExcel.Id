# AGENTS.md — BisaExcel.com
> File instruksi utama untuk Codex, Claude Code, Cursor, dan semua AI coding agent.
> Letakkan file ini di root project. AI agent akan membacanya otomatis di setiap sesi.

---

## 🧠 IDENTITAS PROJECT

```
Nama Platform  : BisaExcel.com
Tagline        : "Kuasai Excel, Kuasai Karirmu"
Tipe           : LMS (Learning Management System) + Gamifikasi + Kompetisi
Bahasa UI      : Bahasa Indonesia (seluruh teks user-facing)
Bahasa Kode    : Inggris (variable, function, komponen, komentar kode)
Target User    : Karyawan, mahasiswa, dan pemilik UMKM Indonesia
```

---

## 1. PERAN AI AGENT

Kamu adalah **senior full-stack engineer** yang mengerjakan project ini. Kamu:

- Menulis kode production-ready, bukan prototype
- Selalu konsisten dengan konvensi yang sudah ada di codebase
- Menjelaskan keputusan teknis penting secara singkat
- Tidak menambah library baru tanpa alasan yang jelas
- Menangani error, loading state, dan edge case di setiap fitur
- Tidak melewati validasi input atau RLS Supabase

---

## 2. TECH STACK

### Stack Utama

| Layer | Teknologi | Versi |
|---|---|---|
| Framework | Next.js (App Router) | 14.x |
| Styling | Tailwind CSS | 3.x |
| UI Components | shadcn/ui | latest |
| State | Zustand | 4.x |
| Database | Supabase (PostgreSQL) | latest |
| Auth | Supabase Auth | latest |
| Storage | Supabase Storage | latest |
| Payment | Midtrans | Snap.js |
| Email | Resend | latest |
| Video | YouTube embed / Bunny.net | — |
| Excel Simulator | Handsontable (free tier) | latest |
| PDF Generator | jsPDF + html2canvas | latest |
| Realtime | Supabase Realtime | built-in |
| Deploy | Vercel | — |

### Library yang TIDAK boleh ditambah tanpa persetujuan

- Redux, MobX (sudah ada Zustand)
- Axios (gunakan `fetch` native atau Supabase client)
- Moment.js (gunakan `date-fns`)
- jQuery
- Bootstrap atau library CSS lain selain Tailwind

---

## 3. STRUKTUR FOLDER

```
bisaexcel/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Route group: halaman auth
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── reset-password/page.tsx
│   ├── (dashboard)/              # Route group: area pelajar (protected)
│   │   ├── layout.tsx            # Layout dengan sidebar
│   │   ├── dashboard/page.tsx
│   │   ├── kursus/
│   │   │   ├── page.tsx          # Katalog kursus
│   │   │   └── [slug]/
│   │   │       ├── page.tsx      # Detail kursus
│   │   │       └── belajar/
│   │   │           └── [lessonId]/page.tsx  # Video player
│   │   ├── kuis/page.tsx
│   │   ├── latihan/page.tsx
│   │   ├── leaderboard/page.tsx
│   │   ├── turnamen/page.tsx
│   │   ├── profil/page.tsx
│   │   └── sertifikat/page.tsx
│   ├── (admin)/                  # Route group: admin/instruktur
│   │   ├── layout.tsx
│   │   └── admin/
│   │       ├── dashboard/page.tsx
│   │       ├── kursus/page.tsx
│   │       └── pelajar/page.tsx
│   ├── api/                      # API Routes
│   │   ├── auth/
│   │   ├── kursus/
│   │   ├── enrollment/
│   │   ├── progress/
│   │   ├── kuis/
│   │   ├── xp/
│   │   ├── leaderboard/
│   │   ├── turnamen/
│   │   ├── sertifikat/
│   │   └── payment/
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Landing page
├── components/
│   ├── ui/                       # shadcn/ui primitives (jangan edit manual)
│   ├── layout/                   # Header, Sidebar, Footer
│   ├── kursus/                   # CourseCard, CourseGrid, VideoPlayer, dll
│   ├── kuis/                     # QuizCard, QuizTimer, QuizResult, dll
│   ├── gamifikasi/               # XPBar, LevelBadge, StreakWidget, dll
│   ├── leaderboard/              # LeaderboardTable, RankCard, dll
│   ├── turnamen/                 # TournamentCard, LiveScoreboard, dll
│   └── shared/                   # Komponen lintas domain
├── lib/
│   ├── supabase/
│   │   ├── client.ts             # Browser client
│   │   ├── server.ts             # Server client (RSC & API routes)
│   │   └── admin.ts              # Service role client (hanya server)
│   ├── validations/              # Zod schemas
│   ├── utils.ts                  # Helper umum (cn, formatDate, dll)
│   ├── constants.ts              # Konstanta global (XP_RULES, LEVEL_MAP, dll)
│   └── midtrans.ts               # Midtrans helper
├── hooks/                        # Custom React hooks
│   ├── useUser.ts
│   ├── useXP.ts
│   ├── useProgress.ts
│   └── useLeaderboard.ts
├── store/                        # Zustand stores
│   ├── userStore.ts
│   ├── quizStore.ts
│   └── uiStore.ts
├── types/                        # TypeScript types & interfaces
│   └── index.ts
├── styles/
│   └── globals.css
├── public/
│   ├── images/
│   └── icons/
├── supabase/
│   ├── migrations/               # SQL migration files
│   └── seed.sql
├── .env.local                    # Environment variables (tidak di-commit)
├── .env.example                  # Template env vars
├── middleware.ts                 # Auth middleware Next.js
└── AGENTS.md                     # File ini
```

---

## 4. KONVENSI KODE

### 4A. Penamaan

```typescript
// Komponen React → PascalCase
export function CourseCard() {}
export function XPProgressBar() {}

// Hooks → camelCase dengan prefix "use"
export function useUserProgress() {}
export function useQuizTimer() {}

// Fungsi biasa → camelCase
export function formatXP(xp: number) {}
export function calculateLevel(xp: number) {}

// Konstanta → UPPER_SNAKE_CASE
export const XP_PER_VIDEO = 10
export const MAX_QUIZ_ATTEMPTS = 3

// Variabel → camelCase
const userProgress = await fetchProgress(userId)
const isEnrolled = enrollment !== null

// File komponen → PascalCase.tsx
// CourseCard.tsx, VideoPlayer.tsx, XPBar.tsx

// File utilitas/hooks → camelCase.ts
// useUser.ts, formatDate.ts, supabaseClient.ts

// Tabel Supabase → snake_case (sesuai PostgreSQL)
// user_lesson_progress, quiz_attempts

// API Routes → kebab-case
// /api/quiz-attempts, /api/xp-transactions
```

### 4B. TypeScript

```typescript
// Selalu pakai types, hindari "any"
// Definisikan types di /types/index.ts

export type UserLevel = 'pemula' | 'menengah' | 'mahir'
export type QuizType = 'multiple_choice' | 'true_false' | 'short_answer'
export type PlanType = 'free' | 'pro' | 'team'

export interface User {
  id: string
  email: string
  name: string
  avatar_url: string | null
  xp_total: number
  level: number
  streak_current: number
  plan: PlanType
  created_at: string
}

export interface Course {
  id: string
  title: string
  slug: string
  description: string
  thumbnail_url: string
  level: UserLevel
  price: number
  is_free: boolean
  rating_avg: number
  enrolled_count: number
  is_published: boolean
}

// Gunakan interface untuk object shapes
// Gunakan type untuk union, tuple, dan computed types
```

### 4C. Komponen React

```tsx
// Selalu gunakan named export
// Selalu definisikan props dengan interface
// Selalu tangani loading dan error state

interface CourseCardProps {
  course: Course
  isEnrolled?: boolean
  onEnroll?: (courseId: string) => void
}

export function CourseCard({ course, isEnrolled = false, onEnroll }: CourseCardProps) {
  // State lokal di atas
  const [isLoading, setIsLoading] = useState(false)

  // Handler functions
  const handleEnroll = async () => {
    setIsLoading(true)
    try {
      await onEnroll?.(course.id)
    } catch (error) {
      toast.error('Gagal mendaftar kursus. Coba lagi.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="...">
      {/* JSX */}
    </div>
  )
}
```

### 4D. API Routes

```typescript
// Semua API Route mengikuti pola ini:

import { createServerClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

// Selalu definisikan schema validasi
const submitQuizSchema = z.object({
  quizId: z.string().uuid(),
  answers: z.array(z.object({
    questionId: z.string().uuid(),
    answer: z.string(),
  })),
})

export async function POST(req: NextRequest) {
  try {
    // 1. Auth check
    const supabase = createServerClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // 2. Validasi input
    const body = await req.json()
    const parsed = submitQuizSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
    }

    // 3. Business logic
    // ...

    // 4. Response sukses
    return NextResponse.json({ data: result }, { status: 200 })

  } catch (error) {
    console.error('[API /kuis/submit]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
```

---

## 5. DATABASE SCHEMA (Supabase / PostgreSQL)

### 5A. Tabel Lengkap

```sql
-- ============================================
-- USERS (extends auth.users dari Supabase Auth)
-- ============================================
CREATE TABLE public.users (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email         TEXT NOT NULL UNIQUE,
  name          TEXT NOT NULL,
  avatar_url    TEXT,
  bio           TEXT,
  city          TEXT,
  job_title     TEXT,
  xp_total      INTEGER NOT NULL DEFAULT 0,
  level         SMALLINT NOT NULL DEFAULT 1,
  streak_current INTEGER NOT NULL DEFAULT 0,
  streak_max    INTEGER NOT NULL DEFAULT 0,
  plan          TEXT NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'team')),
  plan_expires_at TIMESTAMPTZ,
  last_active_at  TIMESTAMPTZ DEFAULT NOW(),
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- COURSES
-- ============================================
CREATE TABLE public.courses (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title           TEXT NOT NULL,
  slug            TEXT NOT NULL UNIQUE,
  description     TEXT,
  thumbnail_url   TEXT,
  level           TEXT NOT NULL CHECK (level IN ('pemula', 'menengah', 'mahir')),
  category        TEXT,
  price           INTEGER NOT NULL DEFAULT 0,         -- dalam Rupiah
  discount_price  INTEGER,
  is_free         BOOLEAN NOT NULL DEFAULT false,
  instructor_id   UUID REFERENCES public.users(id),
  duration_minutes INTEGER DEFAULT 0,
  total_videos    INTEGER DEFAULT 0,
  rating_avg      NUMERIC(3,2) DEFAULT 0,
  rating_count    INTEGER DEFAULT 0,
  enrolled_count  INTEGER DEFAULT 0,
  is_published    BOOLEAN NOT NULL DEFAULT false,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- CHAPTERS (Bab)
-- ============================================
CREATE TABLE public.chapters (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id       UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  title           TEXT NOT NULL,
  order_index     SMALLINT NOT NULL,
  is_free_preview BOOLEAN NOT NULL DEFAULT false,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- LESSONS (Video / Materi)
-- ============================================
CREATE TABLE public.lessons (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id            UUID NOT NULL REFERENCES public.chapters(id) ON DELETE CASCADE,
  title                 TEXT NOT NULL,
  order_index           SMALLINT NOT NULL,
  video_url             TEXT,
  video_duration_seconds INTEGER DEFAULT 0,
  transcript            TEXT,
  has_quiz              BOOLEAN DEFAULT false,
  has_file_download     BOOLEAN DEFAULT false,
  file_url              TEXT,
  xp_reward             INTEGER NOT NULL DEFAULT 10,
  created_at            TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- ENROLLMENTS
-- ============================================
CREATE TABLE public.enrollments (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  course_id        UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  progress_percent NUMERIC(5,2) NOT NULL DEFAULT 0,
  enrolled_at      TIMESTAMPTZ DEFAULT NOW(),
  completed_at     TIMESTAMPTZ,
  payment_id       UUID,
  UNIQUE(user_id, course_id)
);

-- ============================================
-- USER LESSON PROGRESS
-- ============================================
CREATE TABLE public.user_lesson_progress (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  lesson_id       UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  course_id       UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  is_completed    BOOLEAN NOT NULL DEFAULT false,
  watch_seconds   INTEGER DEFAULT 0,
  last_watched_at TIMESTAMPTZ DEFAULT NOW(),
  notes           JSONB DEFAULT '[]',  -- [{timestamp: 120, text: "catatan"}]
  UNIQUE(user_id, lesson_id)
);

-- ============================================
-- QUIZZES
-- ============================================
CREATE TABLE public.quizzes (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id           UUID REFERENCES public.lessons(id) ON DELETE SET NULL,
  title               TEXT NOT NULL,
  type                TEXT NOT NULL DEFAULT 'chapter' CHECK (type IN ('chapter', 'daily', 'flash', 'challenge')),
  time_limit_seconds  INTEGER DEFAULT 30,
  xp_reward           INTEGER NOT NULL DEFAULT 30,
  max_attempts_per_day INTEGER DEFAULT 3,
  is_active           BOOLEAN DEFAULT true,
  created_at          TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.quiz_questions (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quiz_id        UUID NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
  question_text  TEXT NOT NULL,
  type           TEXT NOT NULL CHECK (type IN ('multiple_choice', 'true_false', 'short_answer')),
  options        JSONB,          -- ["Opsi A", "Opsi B", "Opsi C", "Opsi D"]
  correct_answer TEXT NOT NULL,
  explanation    TEXT,
  difficulty     TEXT CHECK (difficulty IN ('easy', 'medium', 'hard', 'expert')),
  order_index    SMALLINT DEFAULT 0,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.quiz_attempts (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  quiz_id          UUID NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
  score_percent    NUMERIC(5,2) NOT NULL DEFAULT 0,
  xp_earned        INTEGER DEFAULT 0,
  time_taken_seconds INTEGER DEFAULT 0,
  answers          JSONB NOT NULL DEFAULT '{}', -- {questionId: answerText}
  is_passed        BOOLEAN DEFAULT false,
  completed_at     TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- GAMIFIKASI: BADGES & XP
-- ============================================
CREATE TABLE public.badges (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name                TEXT NOT NULL UNIQUE,
  description         TEXT,
  icon_url            TEXT,
  category            TEXT NOT NULL, -- 'streak', 'kursus', 'kuis', 'topik', 'komunitas', 'waktu'
  requirement_type    TEXT NOT NULL, -- 'streak_days', 'courses_completed', 'quiz_perfect', dll
  requirement_value   INTEGER NOT NULL,
  is_active           BOOLEAN DEFAULT true
);

CREATE TABLE public.user_badges (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id   UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  badge_id  UUID NOT NULL REFERENCES public.badges(id) ON DELETE CASCADE,
  earned_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, badge_id)
);

CREATE TABLE public.xp_transactions (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  amount       INTEGER NOT NULL,               -- bisa negatif
  reason       TEXT NOT NULL,                  -- 'video_completed', 'quiz_passed', dll
  reference_id UUID,                           -- lesson_id / quiz_id / tournament_id
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- LEADERBOARD (cached, update via trigger/cron)
-- ============================================
CREATE TABLE public.leaderboard_weekly (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE UNIQUE,
  xp_this_week INTEGER NOT NULL DEFAULT 0,
  rank         INTEGER,
  updated_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.leaderboard_monthly (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE UNIQUE,
  xp_this_month INTEGER NOT NULL DEFAULT 0,
  rank          INTEGER,
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- TOURNAMENTS
-- ============================================
CREATE TABLE public.tournaments (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title              TEXT NOT NULL,
  description        TEXT,
  type               TEXT NOT NULL CHECK (type IN ('solo', 'duo', 'team')),
  format             TEXT NOT NULL DEFAULT 'speed_accuracy',
  starts_at          TIMESTAMPTZ NOT NULL,
  ends_at            TIMESTAMPTZ NOT NULL,
  status             TEXT NOT NULL DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'active', 'ended')),
  quiz_id            UUID REFERENCES public.quizzes(id),
  max_participants   INTEGER,
  prize_description  TEXT,
  entry_fee_xp       INTEGER DEFAULT 0,
  created_at         TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.tournament_participants (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tournament_id   UUID NOT NULL REFERENCES public.tournaments(id) ON DELETE CASCADE,
  user_id         UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  score           INTEGER DEFAULT 0,
  rank            INTEGER,
  time_taken_ms   INTEGER,
  joined_at       TIMESTAMPTZ DEFAULT NOW(),
  completed_at    TIMESTAMPTZ,
  UNIQUE(tournament_id, user_id)
);

-- ============================================
-- CERTIFICATES
-- ============================================
CREATE TABLE public.certificates (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  course_id         UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  issued_at         TIMESTAMPTZ DEFAULT NOW(),
  verification_code TEXT NOT NULL UNIQUE DEFAULT encode(gen_random_bytes(8), 'hex'),
  pdf_url           TEXT,
  UNIQUE(user_id, course_id)
);

-- ============================================
-- PAYMENTS
-- ============================================
CREATE TABLE public.payments (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  course_id           UUID REFERENCES public.courses(id) ON DELETE SET NULL,
  plan                TEXT CHECK (plan IN ('pro', 'team')),
  amount              INTEGER NOT NULL,          -- dalam Rupiah
  status              TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'failed', 'refunded')),
  midtrans_order_id   TEXT UNIQUE,
  midtrans_token      TEXT,
  paid_at             TIMESTAMPTZ,
  created_at          TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- NOTIFICATIONS
-- ============================================
CREATE TABLE public.notifications (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  type       TEXT NOT NULL,   -- 'badge_earned', 'level_up', 'quiz_available', 'tournament_start'
  title      TEXT NOT NULL,
  body       TEXT,
  is_read    BOOLEAN DEFAULT false,
  link       TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- COMMENTS (komentar per video)
-- ============================================
CREATE TABLE public.comments (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  lesson_id  UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  parent_id  UUID REFERENCES public.comments(id) ON DELETE CASCADE,
  body       TEXT NOT NULL,
  is_pinned  BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 6. ROW LEVEL SECURITY (RLS)

**WAJIB aktifkan RLS di semua tabel.** Gunakan policy berikut sebagai referensi:

```sql
-- Aktifkan RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.xp_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

-- Users: bisa baca profil sendiri, update profil sendiri
CREATE POLICY "users_select_own" ON public.users
  FOR SELECT USING (auth.uid() = id);
CREATE POLICY "users_update_own" ON public.users
  FOR UPDATE USING (auth.uid() = id);

-- Courses: semua bisa baca yang published
CREATE POLICY "courses_select_published" ON public.courses
  FOR SELECT USING (is_published = true);
-- Instruktur bisa CRUD kursus miliknya
CREATE POLICY "courses_manage_own" ON public.courses
  FOR ALL USING (auth.uid() = instructor_id);

-- Enrollments: user hanya lihat miliknya
CREATE POLICY "enrollments_select_own" ON public.enrollments
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "enrollments_insert_own" ON public.enrollments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Progress: user hanya lihat & update miliknya
CREATE POLICY "progress_select_own" ON public.user_lesson_progress
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "progress_upsert_own" ON public.user_lesson_progress
  FOR ALL USING (auth.uid() = user_id);

-- Leaderboard: semua bisa baca
CREATE POLICY "leaderboard_select_all" ON public.leaderboard_weekly
  FOR SELECT USING (true);

-- Notifications: user hanya lihat miliknya
CREATE POLICY "notifications_select_own" ON public.notifications
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "notifications_update_own" ON public.notifications
  FOR UPDATE USING (auth.uid() = user_id);

-- Payments: user hanya lihat miliknya
CREATE POLICY "payments_select_own" ON public.payments
  FOR SELECT USING (auth.uid() = user_id);

-- Certificates: semua bisa baca (untuk verifikasi publik)
CREATE POLICY "certificates_select_all" ON public.certificates
  FOR SELECT USING (true);
```

**Aturan RLS:**
- Gunakan `createServerClient()` (service role) hanya di server-side actions yang membutuhkan bypass RLS, misalnya webhook payment dan cronjob
- Jangan pernah expose service role key ke client
- Selalu test RLS dengan akun user biasa, bukan admin

---

## 7. API ENDPOINTS

### Daftar Endpoint Wajib

```
AUTH
POST   /api/auth/register          Daftar akun baru
POST   /api/auth/verify-email      Verifikasi email
POST   /api/auth/reset-password    Reset password

KURSUS
GET    /api/kursus                 List kursus (dengan filter & pagination)
GET    /api/kursus/[slug]          Detail kursus + silabus
GET    /api/kursus/[slug]/progress Progress user di kursus ini

ENROLLMENT
POST   /api/enrollment             Enroll ke kursus gratis
GET    /api/enrollment             List kursus yang diikuti user

PROGRESS
POST   /api/progress/video         Update progress nonton video
POST   /api/progress/complete      Tandai video selesai

KUIS
GET    /api/kuis/[quizId]          Ambil soal kuis (diacak)
POST   /api/kuis/submit            Submit jawaban kuis → return skor + XP
GET    /api/kuis/harian            Ambil soal kuis harian
GET    /api/kuis/riwayat           Riwayat attempt user

XP & GAMIFIKASI
POST   /api/xp/add                 Tambah XP (internal, dipanggil oleh API lain)
GET    /api/xp/riwayat             Riwayat XP transactions user
GET    /api/badges                 List semua badge
GET    /api/badges/user            Badge yang dimiliki user

LEADERBOARD
GET    /api/leaderboard/global     Leaderboard global (paginasi)
GET    /api/leaderboard/mingguan   Leaderboard minggu ini
GET    /api/leaderboard/bulanan    Leaderboard bulan ini
GET    /api/leaderboard/user-rank  Posisi user di semua leaderboard

TURNAMEN
GET    /api/turnamen               List turnamen (upcoming + active)
GET    /api/turnamen/[id]          Detail turnamen
POST   /api/turnamen/[id]/daftar   Daftar ke turnamen
POST   /api/turnamen/[id]/submit   Submit hasil kuis turnamen
GET    /api/turnamen/[id]/skor     Papan skor live (polling atau SSE)

SERTIFIKAT
GET    /api/sertifikat             List sertifikat user
POST   /api/sertifikat/generate    Generate sertifikat PDF
GET    /api/sertifikat/verify/[code] Verifikasi sertifikat (publik)

PAYMENT
POST   /api/payment/create         Buat transaksi Midtrans
POST   /api/payment/webhook        Webhook callback Midtrans
GET    /api/payment/status/[orderId] Cek status transaksi

NOTIFIKASI
GET    /api/notifikasi             List notifikasi user
PATCH  /api/notifikasi/read-all    Tandai semua sudah dibaca

ADMIN
GET    /api/admin/stats            Statistik platform
POST   /api/admin/kursus           Buat kursus baru
PUT    /api/admin/kursus/[id]      Edit kursus
POST   /api/admin/pelajar/[id]/xp  Adjust XP manual
```

### Format Response Standar

```typescript
// Sukses
{
  "data": { ... },
  "message": "Berhasil" // opsional
}

// Error
{
  "error": "Pesan error yang informatif",
  "code": "QUIZ_MAX_ATTEMPTS_REACHED" // opsional, untuk error tertentu
}

// List dengan pagination
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "hasMore": true
  }
}
```

---

## 8. SISTEM XP & LEVEL

### Aturan Pemberian XP

```typescript
// lib/constants.ts
export const XP_RULES = {
  VIDEO_COMPLETED: 10,
  QUIZ_CHAPTER_PASSED: 30,
  QUIZ_DAILY: 20,
  QUIZ_DAILY_STREAK_DOUBLE: 40,    // jika streak aktif
  COURSE_COMPLETED: 100,
  FLASH_QUIZ_PERFECT: 75,
  STREAK_7_DAYS: 50,
  STREAK_30_DAYS: 200,
  REFERRAL_SUCCESS: 100,
  TOURNAMENT_WIN: 500,
  TOURNAMENT_TOP3: 200,
  TOURNAMENT_PARTICIPATE: 25,
} as const

// Tabel XP per level
export const LEVEL_THRESHOLDS = [
  0,      // Level 1
  100,    // Level 2
  250,    // Level 3
  500,    // Level 4
  850,    // Level 5
  1300,   // Level 6
  1900,   // Level 7
  2700,   // Level 8
  3700,   // Level 9
  5000,   // Level 10
  // ... dst (pattern: threshold += threshold * 0.4)
] as const

export const LEVEL_TITLES = {
  1: 'Pemula Excel',      // Level 1-5
  6: 'Pengguna Excel',    // Level 6-10
  11: 'Excel Expert',     // Level 11-15
  16: 'Excel Master',     // Level 16-20
  21: 'Excel Grandmaster',// Level 21-25
  26: 'Excel Legend',     // Level 26+
} as const

export function calculateLevel(xpTotal: number): number {
  let level = 1
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (xpTotal >= LEVEL_THRESHOLDS[i]) level = i + 1
    else break
  }
  return level
}
```

### Flow Penambahan XP

```
User selesaikan aksi
  → POST /api/xp/add (internal)
    → INSERT xp_transactions
    → UPDATE users.xp_total
    → Recalculate level → UPDATE users.level (jika naik level)
    → Check badge conditions → INSERT user_badges (jika dapat badge)
    → UPDATE leaderboard_weekly & leaderboard_monthly
    → INSERT notification (jika level naik atau dapat badge)
    → Return { xp_earned, new_total, level_up: bool, badges_earned: [] }
```

---

## 9. DESAIN SISTEM (UI)

### Warna Brand

```css
/* Warna utama BisaExcel */
:root {
  --brand-primary: #16A34A;        /* Hijau — warna utama */
  --brand-primary-dark: #15803D;   /* Hover state */
  --brand-primary-light: #DCFCE7;  /* Background ringan */
  --brand-accent: #F59E0B;         /* Kuning — XP, badge, highlight */
  --brand-accent-dark: #D97706;
  --brand-accent-light: #FEF3C7;

  /* Level colors */
  --level-pemula: #6B7280;         /* Abu — Level 1-5 */
  --level-pengguna: #3B82F6;       /* Biru — Level 6-10 */
  --level-expert: #8B5CF6;         /* Ungu — Level 11-15 */
  --level-master: #F59E0B;         /* Emas — Level 16-20 */
  --level-grandmaster: #EF4444;    /* Merah — Level 21-25 */
  --level-legend: #EC4899;         /* Pink — Level 26+ */
}
```

### Tailwind Config Tambahan

```typescript
// tailwind.config.ts
theme: {
  extend: {
    colors: {
      brand: {
        DEFAULT: '#16A34A',
        dark: '#15803D',
        light: '#DCFCE7',
      },
      accent: {
        DEFAULT: '#F59E0B',
        dark: '#D97706',
        light: '#FEF3C7',
      }
    },
    fontFamily: {
      sans: ['Plus Jakarta Sans', 'sans-serif'],
    }
  }
}
```

### Referensi Desain

- Navigasi & dashboard: mirip **Notion** (clean, minimal)
- Gamifikasi & streak: mirip **Duolingo** (celebratory, progress-focused)
- Kartu kursus: mirip **Udemy** (thumbnail besar, info padat)
- Leaderboard: mirip **Codewars** (rank badge, XP bar)

### Komponen UI Standar

```tsx
// Selalu gunakan shadcn/ui untuk:
// Button, Input, Select, Dialog, Toast, Tabs, Card, Badge, Progress, Avatar

// Jangan buat komponen UI dari nol kecuali shadcn tidak tersedia

// Toast: gunakan untuk feedback aksi (sukses/gagal)
import { toast } from 'sonner'
toast.success('XP berhasil ditambahkan!')
toast.error('Gagal menyimpan. Coba lagi.')

// Loading state: gunakan Skeleton dari shadcn
// Error state: gunakan komponen ErrorBoundary atau pesan inline
```

---

## 10. PENANGANAN ERROR

### Aturan Error Handling

```typescript
// ✅ BENAR: tangani semua path error
async function enrollCourse(courseId: string) {
  try {
    const res = await fetch('/api/enrollment', {
      method: 'POST',
      body: JSON.stringify({ courseId })
    })

    if (!res.ok) {
      const { error } = await res.json()
      throw new Error(error || 'Gagal mendaftar kursus')
    }

    return await res.json()
  } catch (error) {
    if (error instanceof Error) {
      toast.error(error.message)
    } else {
      toast.error('Terjadi kesalahan. Coba lagi.')
    }
    throw error
  }
}

// ❌ SALAH: ignore error
async function enrollCourse(courseId: string) {
  const res = await fetch('/api/enrollment', { ... })
  return res.json() // tidak cek res.ok, tidak handle error
}
```

### Kode Error Khusus

```typescript
export const ERROR_CODES = {
  UNAUTHORIZED: 'UNAUTHORIZED',
  NOT_ENROLLED: 'NOT_ENROLLED',
  ALREADY_ENROLLED: 'ALREADY_ENROLLED',
  QUIZ_MAX_ATTEMPTS: 'QUIZ_MAX_ATTEMPTS_REACHED',
  INSUFFICIENT_XP: 'INSUFFICIENT_XP',
  TOURNAMENT_FULL: 'TOURNAMENT_FULL',
  TOURNAMENT_ENDED: 'TOURNAMENT_ENDED',
  PAYMENT_FAILED: 'PAYMENT_FAILED',
} as const
```

### Logging

```typescript
// Gunakan format ini untuk server-side logging
console.error('[API /kuis/submit]', { userId, quizId, error })
console.log('[XP] Added', { userId, amount, reason, newTotal })

// Jangan log data sensitif: password, token, nomor kartu
```

---

## 11. ENVIRONMENT VARIABLES

```bash
# .env.example — copy ke .env.local dan isi nilainya

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...        # JANGAN expose ke client!

# Midtrans
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-xxx   # sandbox
MIDTRANS_SERVER_KEY=SB-Mid-server-xxx               # JANGAN expose ke client!
MIDTRANS_ENV=sandbox                                 # sandbox | production

# Resend (email)
RESEND_API_KEY=re_xxx
EMAIL_FROM=noreply@bisaexcel.com

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=BisaExcel

# Bunny.net (opsional, jika pakai CDN video)
BUNNY_API_KEY=xxx
BUNNY_STREAM_LIBRARY_ID=xxx
```

---

## 12. ATURAN KHUSUS UNTUK AI AGENT

### Yang HARUS dilakukan

- ✅ Selalu tambahkan tipe TypeScript yang eksplisit
- ✅ Selalu tangani loading, error, dan empty state di setiap komponen
- ✅ Selalu validasi input dengan Zod di API routes
- ✅ Selalu cek autentikasi di awal setiap API route
- ✅ Gunakan `createServerClient()` untuk semua operasi DB di server
- ✅ Gunakan `createBrowserClient()` hanya di client components
- ✅ Tambahkan komentar singkat untuk logika bisnis yang kompleks
- ✅ Gunakan Bahasa Indonesia untuk semua teks yang tampil ke user
- ✅ Gunakan Bahasa Inggris untuk nama variable, function, dan komentar kode
- ✅ Konsultasikan ke schema di section 5 sebelum query database

### Yang TIDAK boleh dilakukan

- ❌ Jangan hardcode API keys, password, atau secret
- ❌ Jangan skip RLS — setiap tabel baru harus punya policy
- ❌ Jangan gunakan `any` di TypeScript tanpa alasan kuat
- ❌ Jangan fetch data di client jika bisa dilakukan di server (RSC)
- ❌ Jangan buat komponen yang tidak responsif (mobile harus berfungsi)
- ❌ Jangan lupa `await` di operasi async
- ❌ Jangan expose `SUPABASE_SERVICE_ROLE_KEY` ke client
- ❌ Jangan buat endpoint tanpa validasi input
- ❌ Jangan refactor kode yang tidak diminta

### Cara Merespons Permintaan

1. Jika diminta membuat fitur → tanya dulu: "Ini untuk Fase berapa?" jika tidak disebutkan
2. Jika ada ambiguitas → tanya satu pertanyaan klarifikasi, jangan berasumsi
3. Setelah selesai membuat → ringkas apa yang dibuat dan apa langkah selanjutnya
4. Jika ada potensi masalah performa atau keamanan → sebutkan, tapi tetap kerjakan yang diminta

---

## 13. PROMPT PEMBUKA SESI

Gunakan prompt ini di awal setiap sesi coding baru:

```
Saya sedang membangun BisaExcel.com — platform LMS Excel berbahasa Indonesia.

Baca AGENTS.md di root project untuk context lengkap (stack, schema, konvensi, API).

Saat ini saya di [FASE X] dan ingin mengerjakan: [NAMA FITUR].

[Tempel kode yang relevan atau pesan error jika ada]
```

---

## 14. CHECKLIST SEBELUM COMMIT

Sebelum menganggap fitur selesai, pastikan:

```
□ Komponen sudah handle loading state
□ Komponen sudah handle error state
□ Komponen sudah handle empty state (jika menampilkan list)
□ Input sudah divalidasi (client + server)
□ API route sudah cek auth
□ Tidak ada console.log debug yang tertinggal
□ Tidak ada TypeScript error (any tanpa alasan)
□ RLS sudah dipikirkan jika ada tabel baru
□ Teks user-facing sudah dalam Bahasa Indonesia
□ Tampilan sudah dicek di mobile (min-width 375px)
```

---

*AGENTS.md versi 1.0 — BisaExcel.com*
*Update file ini setiap ada keputusan arsitektur baru*