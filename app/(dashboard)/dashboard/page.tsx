import Link from "next/link";
import { Award, CalendarDays, Flame, Trophy } from "lucide-react";

export const metadata = {
  title: "Dashboard Peserta | Bisa Excel",
};

const stats = [
  { label: "Level", value: "6", icon: Trophy },
  { label: "Total XP", value: "1.320", icon: Award },
  { label: "Streak", value: "7 hari", icon: Flame },
  { label: "Jam belajar", value: "18,5", icon: CalendarDays },
];

export default function DashboardPage() {
  return (
    <div className="premium-grid-bg relative min-h-screen bg-[#061b15] px-4 py-12 text-white sm:px-6 lg:px-8">
      <main className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">
              Dashboard Peserta
            </p>
            <h1 className="mt-3 font-heading text-5xl font-bold">
              Pantau progress, XP, badge, dan rekomendasi kursus.
            </h1>
          </div>
          <Link href="/kursus" className="premium-button inline-flex h-11 items-center justify-center rounded-lg px-5 font-semibold">
            Lanjut Belajar
          </Link>
        </div>

        <section className="mt-8 grid gap-5 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="premium-glass rounded-lg p-5">
              <stat.icon className="size-6 text-lime-200" />
              <p className="mt-4 font-heading text-3xl font-bold">{stat.value}</p>
              <p className="text-sm text-white/55">{stat.label}</p>
            </div>
          ))}
        </section>

        <section className="mt-8 grid gap-5 lg:grid-cols-[1fr_360px]">
          <div className="premium-glass rounded-lg p-5">
            <h2 className="font-heading text-2xl font-bold">Kursus Berjalan</h2>
            {["VLOOKUP Tes Kerja", "Shortcut Produktif", "Pivot Table Dasar"].map((course, index) => (
              <div key={course} className="mt-5 border-t border-white/10 pt-5">
                <div className="flex justify-between text-sm font-semibold">
                  <span>{course}</span>
                  <span className="text-lime-200">{82 - index * 17}%</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-emerald-300 to-lime-300" style={{ width: `${82 - index * 17}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="premium-glass rounded-lg p-5">
            <h2 className="font-heading text-2xl font-bold">Notifikasi</h2>
            <div className="mt-5 grid gap-3 text-sm text-white/65">
              <p>Badge baru: Shortcut Master hampir terbuka.</p>
              <p>Kuis harian tersedia: 5 soal formula logika.</p>
              <p>Peringkat mingguan naik ke #18.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
