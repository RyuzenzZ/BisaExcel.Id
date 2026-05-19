export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          name: string | null;
          email: string | null;
          tier: "free" | "member" | "premium";
          badges: Json;
          created_at: string;
        };
        Insert: {
          id: string;
          name?: string | null;
          email?: string | null;
          tier?: "free" | "member" | "premium";
          badges?: Json;
          created_at?: string;
        };
        Update: {
          name?: string | null;
          email?: string | null;
          tier?: "free" | "member" | "premium";
          badges?: Json;
          created_at?: string;
        };
        Relationships: [];
      };
      kursus: {
        Row: {
          id: string;
          slug: string;
          judul: string;
          deskripsi: string | null;
          level: "pemula" | "menengah" | "mahir" | null;
          topik: string[] | null;
          youtube_id: string | null;
          chapters: Json | null;
          duration_minutes: number;
          file_latihan_url: string | null;
          is_premium: boolean;
          urutan: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          judul: string;
          deskripsi?: string | null;
          level?: "pemula" | "menengah" | "mahir" | null;
          topik?: string[] | null;
          youtube_id?: string | null;
          chapters?: Json | null;
          duration_minutes?: number;
          file_latihan_url?: string | null;
          is_premium?: boolean;
          urutan?: number | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["kursus"]["Insert"]>;
        Relationships: [];
      };
      soal: {
        Row: {
          id: string;
          kursus_id: string | null;
          pertanyaan: string;
          pilihan: Json;
          jawaban_benar: string;
          penjelasan: string | null;
          tingkat_kesulitan: number | null;
          is_premium: boolean;
        };
        Insert: {
          id?: string;
          kursus_id?: string | null;
          pertanyaan: string;
          pilihan: Json;
          jawaban_benar: string;
          penjelasan?: string | null;
          tingkat_kesulitan?: number | null;
          is_premium?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["soal"]["Insert"]>;
        Relationships: [];
      };
      user_progress: {
        Row: {
          id: string;
          user_id: string | null;
          kursus_id: string | null;
          selesai: boolean;
          progress_percent: number;
          skor_quiz: number | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          kursus_id?: string | null;
          selesai?: boolean;
          progress_percent?: number;
          skor_quiz?: number | null;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["user_progress"]["Insert"]>;
        Relationships: [];
      };
      shortcut: {
        Row: {
          id: string;
          nama: string;
          kombinasi_windows: string | null;
          kombinasi_mac: string | null;
          kategori: string | null;
          deskripsi: string | null;
          contoh_penggunaan: string | null;
        };
        Insert: {
          id?: string;
          nama: string;
          kombinasi_windows?: string | null;
          kombinasi_mac?: string | null;
          kategori?: string | null;
          deskripsi?: string | null;
          contoh_penggunaan?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["shortcut"]["Insert"]>;
        Relationships: [];
      };
      user_shortcut: {
        Row: {
          user_id: string;
          shortcut_id: string;
          dikuasai: boolean;
          mastered_at: string | null;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          shortcut_id: string;
          dikuasai?: boolean;
          mastered_at?: string | null;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["user_shortcut"]["Insert"]>;
        Relationships: [];
      };
      user_lab_activity: {
        Row: {
          user_id: string;
          activity_date: string;
          opened_at: string;
        };
        Insert: {
          user_id: string;
          activity_date?: string;
          opened_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["user_lab_activity"]["Insert"]>;
        Relationships: [];
      };
      esport_challenge: {
        Row: {
          id: string;
          judul: string;
          deskripsi: string | null;
          file_soal_url: string | null;
          deadline: string | null;
          aktif: boolean;
        };
        Insert: {
          id?: string;
          judul: string;
          deskripsi?: string | null;
          file_soal_url?: string | null;
          deadline?: string | null;
          aktif?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["esport_challenge"]["Insert"]>;
        Relationships: [];
      };
      esport_submission: {
        Row: {
          id: string;
          challenge_id: string | null;
          user_id: string | null;
          waktu_selesai_detik: number | null;
          file_jawaban_url: string | null;
          skor: number | null;
          submitted_at: string;
        };
        Insert: {
          id?: string;
          challenge_id?: string | null;
          user_id?: string | null;
          waktu_selesai_detik?: number | null;
          file_jawaban_url?: string | null;
          skor?: number | null;
          submitted_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["esport_submission"]["Insert"]>;
        Relationships: [];
      };
      download_leads: {
        Row: {
          id: string;
          email: string;
          nama: string | null;
          file_diminta: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          nama?: string | null;
          file_diminta?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["download_leads"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
