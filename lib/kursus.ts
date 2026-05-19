import { createClient } from "@supabase/supabase-js";

import type { Database, Json } from "@/lib/supabase/types";
import { filterKursus, type KursusFilters } from "@/lib/kursusFilters";
import type { Kursus, QuizOption, SoalLatihan } from "@/types";

type KursusRow = Database["public"]["Tables"]["kursus"]["Row"];
type SoalRow = Database["public"]["Tables"]["soal"]["Row"];

export interface Chapter {
  title: string;
  start_sec: number;
  end_sec: number;
}

const fallbackCourses: Kursus[] = [
  {
    id: "11111111-1111-1111-1111-111111111111",
    slug: "vlookup-untuk-tes-kerja",
    judul: "VLOOKUP untuk Tes Kerja Admin",
    deskripsi:
      "Pelajari pola soal VLOOKUP yang sering muncul dalam tes kerja admin, HR, finance, dan operasional.",
    level: "pemula",
    topik: ["VLOOKUP", "Tes Kerja", "HR Admin"],
    youtube_id: "dQw4w9WgXcQ",
    chapters: [
      { title: "Konteks soal tes kerja", start_sec: 0, end_sec: 180 },
      { title: "Membaca tabel referensi", start_sec: 181, end_sec: 420 },
      { title: "Menulis rumus VLOOKUP", start_sec: 421, end_sec: 720 },
      { title: "Mengecek error umum", start_sec: 721, end_sec: 980 },
    ],
    duration_minutes: 14,
    file_latihan_url: "/download/vlookup-tes-kerja.xlsx",
    is_premium: false,
    urutan: 1,
    created_at: "2026-05-19T00:00:00Z",
  },
  {
    id: "22222222-2222-2222-2222-222222222222",
    slug: "index-match-data-karyawan",
    judul: "INDEX-MATCH untuk Data Karyawan",
    deskripsi:
      "Bangun pencarian data yang lebih fleksibel dari VLOOKUP untuk kebutuhan HR Admin dan reporting.",
    level: "menengah",
    topik: ["INDEX-MATCH", "HR Admin", "Data Cleaning"],
    youtube_id: "M7lc1UVf-VE",
    chapters: [
      { title: "Kenapa INDEX-MATCH", start_sec: 0, end_sec: 210 },
      { title: "Membuat lookup dua arah", start_sec: 211, end_sec: 620 },
      { title: "Validasi hasil", start_sec: 621, end_sec: 1080 },
    ],
    duration_minutes: 24,
    file_latihan_url: "/download/index-match-hr.xlsx",
    is_premium: true,
    urutan: 2,
    created_at: "2026-05-19T00:00:00Z",
  },
  {
    id: "33333333-3333-3333-3333-333333333333",
    slug: "sumproduct-analisis-penjualan",
    judul: "SUMPRODUCT untuk Analisis Penjualan",
    deskripsi:
      "Gunakan SUMPRODUCT untuk menghitung target, bobot, dan performa penjualan tanpa kolom bantu.",
    level: "mahir",
    topik: ["SUMPRODUCT", "Dashboard", "Pivot Table"],
    youtube_id: "ysz5S6PUM-U",
    chapters: [
      { title: "Logika SUMPRODUCT", start_sec: 0, end_sec: 300 },
      { title: "Multi-kriteria", start_sec: 301, end_sec: 840 },
      { title: "Studi kasus dashboard", start_sec: 841, end_sec: 1920 },
    ],
    duration_minutes: 38,
    file_latihan_url: null,
    is_premium: true,
    urutan: 3,
    created_at: "2026-05-19T00:00:00Z",
  },
  {
    id: "44444444-4444-4444-4444-444444444444",
    slug: "shortcut-excel-produktif",
    judul: "Shortcut Excel untuk Kerja Lebih Cepat",
    deskripsi:
      "Latih shortcut inti untuk navigasi, seleksi data, format tabel, dan editing formula.",
    level: "pemula",
    topik: ["Shortcut", "Formula Dasar"],
    youtube_id: "jNQXAC9IVRw",
    chapters: [
      { title: "Shortcut navigasi", start_sec: 0, end_sec: 160 },
      { title: "Seleksi dan format", start_sec: 161, end_sec: 520 },
      { title: "Formula cepat", start_sec: 521, end_sec: 900 },
    ],
    duration_minutes: 18,
    file_latihan_url: "/download/shortcut-excel.pdf",
    is_premium: false,
    urutan: 4,
    created_at: "2026-05-19T00:00:00Z",
  },
];

const fallbackQuestions: Record<string, SoalLatihan[]> = {
  "vlookup-untuk-tes-kerja": [
    {
      id: "q1",
      kursus_id: fallbackCourses[0].id,
      pertanyaan: "Rumus mana yang tepat untuk mengambil divisi dari tabel referensi B:D berdasarkan NIK di A2?",
      pilihan: [
        { id: "A", teks: "=VLOOKUP(A2,B:D,3,0)" },
        { id: "B", teks: "=SUM(A2,B:D,3,0)" },
        { id: "C", teks: "=MATCH(B:D,A2,3)" },
        { id: "D", teks: "=LEFT(A2,3)" },
      ],
      jawaban_benar: "A",
      penjelasan: "=VLOOKUP(A2,B:D,3,0) mencari NIK di kolom pertama range B:D dan mengambil nilai dari kolom ke-3.",
      tingkat_kesulitan: 2,
      is_premium: false,
    },
    {
      id: "q2",
      kursus_id: fallbackCourses[0].id,
      pertanyaan: "Argumen terakhir 0 pada VLOOKUP berarti apa?",
      pilihan: [
        { id: "A", teks: "Pencarian mendekati" },
        { id: "B", teks: "Pencarian tepat" },
        { id: "C", teks: "Mengambil kolom pertama" },
        { id: "D", teks: "Mengabaikan error" },
      ],
      jawaban_benar: "B",
      penjelasan: "Nilai 0 atau FALSE dipakai untuk exact match, pola yang paling aman untuk data tes kerja.",
      tingkat_kesulitan: 1,
      is_premium: false,
    },
    {
      id: "q3",
      kursus_id: fallbackCourses[0].id,
      pertanyaan: "Jika lookup value tidak ditemukan, error apa yang paling sering muncul?",
      pilihan: [
        { id: "A", teks: "#VALUE!" },
        { id: "B", teks: "#DIV/0!" },
        { id: "C", teks: "#N/A" },
        { id: "D", teks: "#REF!" },
      ],
      jawaban_benar: "C",
      penjelasan: "#N/A muncul saat nilai pencarian tidak ada di kolom pertama lookup range.",
      tingkat_kesulitan: 1,
      is_premium: false,
    },
    {
      id: "q4",
      kursus_id: fallbackCourses[0].id,
      pertanyaan: "Kenapa range lookup sering dibuat absolut seperti $B:$D?",
      pilihan: [
        { id: "A", teks: "Agar range tidak bergeser saat rumus disalin" },
        { id: "B", teks: "Agar file lebih kecil" },
        { id: "C", teks: "Agar warna tabel berubah" },
        { id: "D", teks: "Agar rumus menjadi SUMPRODUCT" },
      ],
      jawaban_benar: "A",
      penjelasan: "Referensi absolut menjaga lookup range tetap sama ketika formula ditarik ke baris lain.",
      tingkat_kesulitan: 2,
      is_premium: true,
    },
  ],
};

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

function parseChapters(value: Json | null): Chapter[] | null {
  if (!Array.isArray(value)) {
    return null;
  }

  return value
    .map((chapter) => {
      if (!chapter || typeof chapter !== "object" || Array.isArray(chapter)) {
        return null;
      }

      const title = chapter.title;
      const startSec = chapter.start_sec;
      const endSec = chapter.end_sec;

      if (
        typeof title !== "string" ||
        typeof startSec !== "number" ||
        typeof endSec !== "number"
      ) {
        return null;
      }

      return {
        title,
        start_sec: startSec,
        end_sec: endSec,
      };
    })
    .filter((chapter): chapter is Chapter => Boolean(chapter));
}

function parseOptions(value: Json): QuizOption[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((option) => {
      if (!option || typeof option !== "object" || Array.isArray(option)) {
        return null;
      }

      if (typeof option.id !== "string" || typeof option.teks !== "string") {
        return null;
      }

      return { id: option.id, teks: option.teks };
    })
    .filter((option): option is QuizOption => Boolean(option));
}

function mapKursusRow(course: KursusRow): Kursus {
  return {
    id: course.id,
    slug: course.slug,
    judul: course.judul,
    deskripsi: course.deskripsi,
    level: course.level,
    topik: course.topik,
    youtube_id: course.youtube_id,
    chapters: parseChapters(course.chapters),
    duration_minutes: course.duration_minutes,
    file_latihan_url: course.file_latihan_url,
    is_premium: course.is_premium,
    urutan: course.urutan,
    created_at: course.created_at,
  };
}

export async function getKursusList(filters: KursusFilters) {
  const supabase = getPublicClient();

  if (!supabase) {
    return filterKursus(fallbackCourses, filters);
  }

  const { data, error } = await supabase
    .from("kursus")
    .select(
      "id,slug,judul,deskripsi,level,topik,youtube_id,chapters,duration_minutes,file_latihan_url,is_premium,urutan,created_at",
    )
    .order("urutan", { ascending: true })
    .order("created_at", { ascending: false });

  if (error || !data) {
    return filterKursus(fallbackCourses, filters);
  }

  const rows = data as KursusRow[];

  return filterKursus(rows.map(mapKursusRow), filters);
}

export async function getKursusDetail(slug: string) {
  const supabase = getPublicClient();

  if (!supabase) {
    return fallbackCourses.find((course) => course.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("kursus")
    .select(
      "id,slug,judul,deskripsi,level,topik,youtube_id,chapters,duration_minutes,file_latihan_url,is_premium,urutan,created_at",
    )
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) {
    return fallbackCourses.find((course) => course.slug === slug) ?? null;
  }

  return mapKursusRow(data as KursusRow);
}

export async function getSoalLatihan(course: Kursus) {
  const fallback = fallbackQuestions[course.slug] ?? [];
  const supabase = getPublicClient();

  if (!supabase) {
    return fallback;
  }

  const { data, error } = await supabase
    .from("soal")
    .select(
      "id,kursus_id,pertanyaan,pilihan,jawaban_benar,penjelasan,tingkat_kesulitan,is_premium",
    )
    .eq("kursus_id", course.id);

  if (error || !data) {
    return fallback;
  }

  const rows = data as SoalRow[];

  return rows.map((question) => ({
    id: question.id,
    kursus_id: question.kursus_id,
    pertanyaan: question.pertanyaan,
    pilihan: parseOptions(question.pilihan),
    jawaban_benar: question.jawaban_benar,
    penjelasan: question.penjelasan,
    tingkat_kesulitan: question.tingkat_kesulitan,
    is_premium: question.is_premium,
  }));
}

export async function getAllKursusSlugs() {
  const supabase = getPublicClient();

  if (!supabase) {
    return fallbackCourses.map((course) => course.slug);
  }

  const { data, error } = await supabase.from("kursus").select("slug");

  if (error || !data) {
    return fallbackCourses.map((course) => course.slug);
  }

  return (data as Array<{ slug: string }>).map((course) => course.slug);
}
