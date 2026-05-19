import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/lib/supabase/types";
import type {
  BadgeDefinition,
  EsportChallenge,
  HallOfFameEntry,
  LeaderboardEntry,
} from "@/types";

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: "formula_rookie",
    emoji: "🧮",
    name: "Formula Rookie",
    description: "Selesaikan kursus pertama.",
  },
  {
    id: "speed_demon",
    emoji: "⚡",
    name: "Speed Demon",
    description: "Selesaikan challenge dalam <10 menit.",
  },
  {
    id: "excel_warrior",
    emoji: "🏆",
    name: "Excel Warrior",
    description: "Masuk top 10 leaderboard.",
  },
  {
    id: "shortcut_master",
    emoji: "🔑",
    name: "Shortcut Master",
    description: "Kuasai 30+ shortcut.",
  },
  {
    id: "data_wizard",
    emoji: "📊",
    name: "Data Wizard",
    description: "Selesaikan semua modul Teknik Formula.",
  },
  {
    id: "grand_master",
    emoji: "👑",
    name: "Grand Master",
    description: "Juara tantangan esport.",
  },
];

const fallbackChallenges: EsportChallenge[] = [
  {
    id: "case-recruitment-dashboard",
    judul: "Recruitment Dashboard Sprint",
    deskripsi:
      "Bersihkan data kandidat, hitung skor prioritas, lalu buat dashboard rekrutmen siap presentasi.",
    file_soal_url: "/download/esport/recruitment-dashboard.xlsx",
    deadline: "2026-06-15T16:00:00+08:00",
    aktif: true,
    difficulty: "Pro",
    prize: "Badge Excel Warrior + publikasi solusi",
    participant_count: 186,
  },
  {
    id: "sales-anomaly-hunt",
    judul: "Sales Anomaly Hunt",
    deskripsi:
      "Temukan transaksi janggal memakai formula logika, conditional formatting, dan pivot summary.",
    file_soal_url: "/download/esport/sales-anomaly-hunt.xlsx",
    deadline: "2026-06-21T20:00:00+08:00",
    aktif: true,
    difficulty: "Master",
    prize: "Badge Grand Master untuk juara",
    participant_count: 94,
  },
  {
    id: "hr-payroll-race",
    judul: "HR Payroll Race",
    deskripsi:
      "Validasi lembur, tunjangan, dan potongan payroll dengan formula yang mudah diaudit.",
    file_soal_url: "/download/esport/hr-payroll-race.xlsx",
    deadline: "2026-06-09T23:59:00+08:00",
    aktif: true,
    difficulty: "Rookie",
    prize: "Review solusi terbaik dari mentor",
    participant_count: 243,
  },
];

const fallbackLeaderboard: LeaderboardEntry[] = [
  {
    id: "l1",
    rank: 1,
    name: "Nadia S.",
    time_seconds: 412,
    completed_challenge: "Recruitment Dashboard Sprint",
    badges: ["grand_master", "speed_demon"],
  },
  {
    id: "l2",
    rank: 2,
    name: "Raka Analyst",
    time_seconds: 536,
    completed_challenge: "Sales Anomaly Hunt",
    badges: ["excel_warrior", "data_wizard"],
  },
  {
    id: "l3",
    rank: 3,
    name: "Anonim #4821",
    time_seconds: 588,
    completed_challenge: "HR Payroll Race",
    badges: ["speed_demon"],
  },
  {
    id: "l4",
    rank: 4,
    name: "Dewi HR",
    time_seconds: 641,
    completed_challenge: "Recruitment Dashboard Sprint",
    badges: ["excel_warrior", "shortcut_master"],
  },
  {
    id: "l5",
    rank: 5,
    name: "Bima Ops",
    time_seconds: 702,
    completed_challenge: "Sales Anomaly Hunt",
    badges: ["data_wizard"],
  },
  {
    id: "l6",
    rank: 6,
    name: "Anonim #1098",
    time_seconds: 745,
    completed_challenge: "HR Payroll Race",
    badges: ["formula_rookie"],
  },
  {
    id: "l7",
    rank: 7,
    name: "Maya Finance",
    time_seconds: 812,
    completed_challenge: "Recruitment Dashboard Sprint",
    badges: ["excel_warrior"],
  },
  {
    id: "l8",
    rank: 8,
    name: "Fajar BI",
    time_seconds: 899,
    completed_challenge: "Sales Anomaly Hunt",
    badges: ["shortcut_master"],
  },
  {
    id: "l9",
    rank: 9,
    name: "Anonim #7720",
    time_seconds: 932,
    completed_challenge: "HR Payroll Race",
    badges: ["speed_demon"],
  },
  {
    id: "l10",
    rank: 10,
    name: "Sinta Admin",
    time_seconds: 978,
    completed_challenge: "Recruitment Dashboard Sprint",
    badges: ["formula_rookie", "excel_warrior"],
  },
];

const fallbackHallOfFame: HallOfFameEntry[] = [
  {
    id: "h1",
    title: "Dashboard kandidat dengan skor prioritas transparan",
    author: "Nadia S.",
    challenge: "Recruitment Dashboard Sprint",
    summary:
      "Solusi memakai helper column minimal, validasi data bersih, dan visual funnel yang mudah dipahami HR.",
    badges: ["grand_master", "speed_demon"],
  },
  {
    id: "h2",
    title: "Audit anomali penjualan tanpa VBA",
    author: "Raka Analyst",
    challenge: "Sales Anomaly Hunt",
    summary:
      "Pendekatan formula dinamis untuk flag transaksi, summary pivot, dan catatan audit per cabang.",
    badges: ["data_wizard", "excel_warrior"],
  },
  {
    id: "h3",
    title: "Payroll checker dengan struktur mudah direview",
    author: "Dewi HR",
    challenge: "HR Payroll Race",
    summary:
      "Workbook rapi dengan named ranges, validasi lembur, dan formula potongan yang konsisten.",
    badges: ["shortcut_master"],
  },
];

function getPublicClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return null;
  }

  return createClient<Database>(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

export async function getActiveChallenges() {
  const supabase = getPublicClient();

  if (!supabase) {
    return fallbackChallenges;
  }

  const { data, error } = await supabase
    .from("esport_challenge")
    .select("id,judul,deskripsi,file_soal_url,deadline,aktif")
    .eq("aktif", true)
    .order("deadline", { ascending: true });

  if (error || !data) {
    return fallbackChallenges;
  }

  return data.map((challenge, index) => ({
    id: challenge.id,
    judul: challenge.judul,
    deskripsi: challenge.deskripsi,
    file_soal_url: challenge.file_soal_url,
    deadline: challenge.deadline,
    aktif: challenge.aktif,
    difficulty: index === 0 ? "Pro" : index === 1 ? "Master" : "Rookie",
    prize: "Badge + review solusi terbaik",
    participant_count: 80 + index * 41,
  })) satisfies EsportChallenge[];
}

export async function getLeaderboard() {
  return fallbackLeaderboard;
}

export async function getHallOfFame() {
  return fallbackHallOfFame;
}

export function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}
