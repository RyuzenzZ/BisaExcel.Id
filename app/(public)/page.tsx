import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CirclePlay,
  FileSpreadsheet,
  GraduationCap,
  LayoutDashboard,
  Medal,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const trackerRows = [
  { kursus: "VLOOKUP Tes Kerja", progress: "82%", xp: 120 },
  { kursus: "Shortcut Produktif", progress: "64%", xp: 90 },
  { kursus: "Pivot Table Dasar", progress: "48%", xp: 100 },
];

const featureCards = [
  {
    title: "Pembelajaran Terstruktur",
    description: "Video, silabus, file latihan, kuis per bab, dan progress belajar dalam satu alur.",
    icon: GraduationCap,
  },
  {
    title: "Gamifikasi Serius",
    description: "XP, level, badge, streak, dan dashboard yang membuat belajar Excel terasa terukur.",
    icon: Sparkles,
  },
  {
    title: "Excel Esport",
    description: "Leaderboard, tantangan mingguan, dan turnamen studi kasus untuk menguji skill nyata.",
    icon: Trophy,
  },
];

const ecosystemCards = [
  {
    title: "Akun Peserta",
    description: "Profil, statistik belajar, XP, sertifikat, notifikasi, dan preferensi akun.",
    icon: LayoutDashboard,
  },
  {
    title: "LMS Excel",
    description: "Katalog kursus, enrollment, video player, materi pendukung, dan tracking progress.",
    icon: FileSpreadsheet,
  },
  {
    title: "Latihan Interaktif",
    description: "Kuis harian, challenge bank, flash quiz, dan simulator spreadsheet premium.",
    icon: Target,
  },
  {
    title: "Kompetisi",
    description: "Leaderboard global, turnamen Excel Combat, season system, dan badge achievement.",
    icon: Medal,
  },
];

export default function HomePage() {
  return (
    <div className="overflow-hidden bg-[#061b15] text-white">
      <section className="premium-grid-bg relative min-h-[calc(100vh-4rem)]">
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-5xl pt-4 sm:pt-10">
            <div className="inline-flex items-center rounded-lg border border-lime-300/35 bg-lime-300/10 px-4 py-2 text-sm font-bold text-lime-100">
              BisaExcel.com - Kuasai Excel, Kuasai Karirmu
            </div>

            <h1 className="mt-10 max-w-4xl font-heading text-5xl font-bold leading-[1.02] tracking-normal text-white sm:text-7xl lg:text-8xl">
              Belajar Excel terstruktur, interaktif, dan kompetitif.
            </h1>

            <p className="mt-8 max-w-4xl text-lg leading-8 text-white/82 sm:text-2xl sm:leading-10">
              Platform LMS Excel berbahasa Indonesia untuk karyawan, mahasiswa,
              pemilik UMKM, dan tim HR yang ingin belajar lewat video, latihan,
              XP, badge, leaderboard, dan tantangan studi kasus.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/kursus"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "premium-button h-14 rounded-lg px-7 text-base font-semibold hover:brightness-105",
                )}
              >
                Mulai belajar
                <ArrowRight className="size-5" />
              </Link>
              <Link
                href="#keunggulan"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-14 rounded-lg border-emerald-300/25 bg-white/5 px-7 text-base font-semibold text-white hover:bg-white/10 hover:text-white",
                )}
              >
                <CirclePlay className="size-5" />
                Lihat ekosistem
              </Link>
            </div>
          </div>

          <div className="mt-auto pt-16">
            <div className="premium-glass overflow-hidden rounded-lg">
              <div className="grid grid-cols-3 border-b border-emerald-200/15 px-5 py-4 text-sm font-semibold text-white/82">
                <span>BisaExcel Tracker</span>
                <span className="text-center">XP, level, dan streak</span>
                <span className="text-right text-yellow-300">Total XP: 310</span>
              </div>
              <div className="grid grid-cols-[1fr_0.8fr_0.45fr] border-b border-emerald-200/15 bg-[#082219]/70 px-5 py-4 text-sm font-bold text-white">
                <span>Kursus</span>
                <span>Progress</span>
                <span className="text-right">XP</span>
              </div>
              {trackerRows.map((row) => (
                <div
                  key={row.kursus}
                  className="grid grid-cols-[1fr_0.8fr_0.45fr] items-center border-b border-emerald-200/10 px-5 py-4 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-emerald-300/10 text-emerald-200">
                      <FileSpreadsheet className="size-4" />
                    </span>
                    <span className="text-sm font-semibold text-white/90">{row.kursus}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-300 to-lime-300"
                        style={{ width: row.progress }}
                      />
                    </div>
                    <span className="w-10 text-xs font-semibold text-white/70">{row.progress}</span>
                  </div>
                  <span className="text-right text-sm font-bold text-yellow-300">{row.xp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="keunggulan" className="bg-[#061b15] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">
              Keunggulan
            </p>
            <h2 className="mt-4 font-heading text-4xl font-bold text-white sm:text-5xl">
              Bukan sekadar nonton video, tapi sistem belajar lengkap untuk naik level.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {featureCards.map((card) => (
              <div
                key={card.title}
                className="premium-glass rounded-lg p-6 transition hover:-translate-y-1 hover:border-emerald-300/35"
              >
                <div className="flex size-12 items-center justify-center rounded-lg bg-emerald-300/10 text-emerald-300">
                  <card.icon className="size-6" />
                </div>
                <h3 className="mt-6 font-heading text-2xl font-bold text-white">
                  {card.title}
                </h3>
                <p className="mt-3 leading-7 text-white/65">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#082219] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">
              Fitur Lengkap
            </p>
            <h2 className="mt-4 font-heading text-4xl font-bold text-white sm:text-5xl">
              Satu platform untuk belajar, latihan, bersaing, dan membuktikan skill Excel.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {ecosystemCards.map((card) => (
              <div key={card.title} className="premium-glass premium-hover rounded-lg p-6">
                <div className="flex size-12 items-center justify-center rounded-lg bg-lime-300/10 text-lime-200">
                  <card.icon className="size-6" />
                </div>
                <h3 className="mt-6 font-heading text-xl font-bold text-white">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/62">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#082219] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-lg border border-emerald-300/15 bg-white/[0.04] p-8 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-yellow-300">
              <ShieldCheck className="size-4" />
              Dibuat untuk pelajar dan profesional Indonesia
            </div>
            <h2 className="mt-3 max-w-3xl font-heading text-3xl font-bold text-white">
              Mulai dari materi gratis, lanjutkan ke membership saat siap latihan lebih serius.
            </h2>
          </div>
          <Link
            href="/daftar"
            className={cn(
              buttonVariants({ size: "lg" }),
              "premium-button h-12 rounded-lg px-6 font-semibold hover:brightness-105",
            )}
          >
            Daftar gratis
            <BarChart3 className="size-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
