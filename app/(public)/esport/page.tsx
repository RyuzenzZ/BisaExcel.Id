import { ArrowRight, Crosshair, Medal, Timer, Trophy } from "lucide-react";

import { EsportArena } from "@/components/esport/EsportArena";
import {
  getActiveChallenges,
  getHallOfFame,
  getLeaderboard,
} from "@/lib/esport";

export const revalidate = 3600;

export const metadata = {
  title: "Esport Challenge | Bisa Excel",
  description:
    "Arena kompetisi Excel untuk menguji logika, kecepatan, dan akurasi lewat studi kasus nyata.",
};

export default async function EsportPage() {
  const [challenges, leaderboard, hallOfFame] = await Promise.all([
    getActiveChallenges(),
    getLeaderboard(),
    getHallOfFame(),
  ]);

  return (
    <div className="premium-grid-bg relative min-h-screen bg-[#061b15] text-white">
      <section className="relative z-10 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="inline-flex items-center gap-2 rounded-lg border border-lime-300/35 bg-lime-300/10 px-4 py-2 text-sm font-bold text-lime-100">
            <Crosshair className="size-4" />
            Bisa Excel Arena
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <h1 className="max-w-5xl font-heading text-5xl font-bold leading-[1.04] text-white sm:text-7xl">
                Uji Logika Excelmu di Level Kompetisi Dunia
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/72">
                Download file soal, selesaikan studi kasus, lalu submit hasil
                terbaikmu. Ranking dihitung dari kombinasi kecepatan, akurasi,
                dan kualitas workbook.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#tantangan"
                  className="premium-button inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 font-semibold hover:brightness-105"
                >
                  Masuk Arena
                  <ArrowRight className="size-5" />
                </a>
                <a
                  href="#leaderboard"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-emerald-300/25 bg-white/5 px-6 font-semibold text-white hover:bg-white/10"
                >
                  <Trophy className="size-5" />
                  Lihat Ranking
                </a>
              </div>
            </div>

            <div className="premium-glass rounded-lg p-5">
              <div className="grid gap-4">
                <HeroStat
                  icon={Timer}
                  label="Mode kompetisi"
                  value="Timer real-time"
                />
                <HeroStat
                  icon={Medal}
                  label="Leaderboard"
                  value="Top 10 global"
                />
                <HeroStat
                  icon={Crosshair}
                  label="Challenge aktif"
                  value={`${challenges.length} studi kasus`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section id="tantangan" className="mb-10">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">
                Tantangan Aktif
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-white">
                Pilih kasus, mulai timer, submit jawaban.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/55">
              Pastikan file final rapi. Skor akurasi diverifikasi sebelum ranking
              final dikunci.
            </p>
          </div>
        </section>

        <div id="leaderboard">
          <EsportArena
            challenges={challenges}
            leaderboard={leaderboard}
            hallOfFame={hallOfFame}
          />
        </div>
      </main>
    </div>
  );
}

function HeroStat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Timer;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-4">
      <span className="flex size-11 items-center justify-center rounded-lg bg-emerald-300/10 text-emerald-300">
        <Icon className="size-5" />
      </span>
      <div>
        <p className="text-sm text-white/50">{label}</p>
        <p className="font-heading text-lg font-bold text-white">{value}</p>
      </div>
    </div>
  );
}
