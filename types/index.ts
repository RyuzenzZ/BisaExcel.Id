export type UserTier = "free" | "member" | "premium";
export type KursusLevel = "pemula" | "menengah" | "mahir";

export interface Profile {
  id: string;
  name: string | null;
  email: string | null;
  tier: UserTier;
  badges?: BadgeId[];
  created_at: string;
}

export interface Kursus {
  id: string;
  slug: string;
  judul: string;
  deskripsi: string | null;
  level: KursusLevel | null;
  topik: string[] | null;
  youtube_id: string | null;
  chapters: Array<{
    title: string;
    start_sec: number;
    end_sec: number;
  }> | null;
  duration_minutes: number;
  file_latihan_url: string | null;
  is_premium: boolean;
  urutan: number | null;
  created_at: string;
}

export interface KursusProgress {
  kursus_id: string;
  selesai: boolean;
  progress_percent: number;
  skor_quiz: number | null;
}

export interface QuizOption {
  id: string;
  teks: string;
}

export interface SoalLatihan {
  id: string;
  kursus_id: string | null;
  pertanyaan: string;
  pilihan: QuizOption[];
  jawaban_benar: string;
  penjelasan: string | null;
  tingkat_kesulitan: number | null;
  is_premium: boolean;
}

export type ShortcutCategory =
  | "Navigasi"
  | "Edit"
  | "Format"
  | "Formula"
  | "Data"
  | "Tampilan";

export type ShortcutOs = "windows" | "mac";

export interface Shortcut {
  id: string;
  nama: string;
  kombinasi_windows: string | null;
  kombinasi_mac: string | null;
  kategori: ShortcutCategory | null;
  deskripsi: string | null;
  contoh_penggunaan: string | null;
}

export interface UserShortcutProgress {
  shortcut_id: string;
  dikuasai: boolean;
  mastered_at: string | null;
  updated_at: string;
}

export type BadgeId =
  | "formula_rookie"
  | "speed_demon"
  | "excel_warrior"
  | "shortcut_master"
  | "data_wizard"
  | "grand_master";

export interface BadgeDefinition {
  id: BadgeId;
  emoji: string;
  name: string;
  description: string;
}

export interface EsportChallenge {
  id: string;
  judul: string;
  deskripsi: string | null;
  file_soal_url: string | null;
  deadline: string | null;
  aktif: boolean;
  difficulty: "Rookie" | "Pro" | "Master";
  prize: string;
  participant_count: number;
}

export interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  time_seconds: number;
  completed_challenge: string;
  badges: BadgeId[];
  isCurrentUser?: boolean;
}

export interface HallOfFameEntry {
  id: string;
  title: string;
  author: string;
  challenge: string;
  summary: string;
  badges: BadgeId[];
}
