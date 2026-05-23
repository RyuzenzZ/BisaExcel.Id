import Link from "next/link";
import { Award, Briefcase, MapPin, UserRound } from "lucide-react";

export const metadata = {
  title: "Profil Pelajar | Bisa Excel",
};

export default function ProfilPage() {
  return (
    <div className="premium-grid-bg relative min-h-screen bg-[#061b15] px-4 py-12 text-white sm:px-6 lg:px-8">
      <main className="relative z-10 mx-auto max-w-4xl">
        <section className="premium-glass rounded-lg p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="grid size-24 place-items-center rounded-2xl bg-emerald-300/10 ring-1 ring-emerald-200/20">
              <UserRound className="size-10 text-emerald-300" />
            </div>
            <div>
              <p className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">
                Profil Pelajar
              </p>
              <h1 className="mt-2 font-heading text-4xl font-bold">Pengguna Bisa Excel</h1>
              <p className="mt-2 max-w-2xl text-white/62">
                Lengkapi profil untuk menampilkan kota, pekerjaan, progress XP,
                statistik kursus, dan sertifikat.
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Info icon={MapPin} label="Kota" value="Belum diisi" />
            <Info icon={Briefcase} label="Pekerjaan" value="Belum diisi" />
            <Info icon={Award} label="Level" value="Pemula Excel" />
          </div>
          <Link href="/dashboard" className="premium-button mt-6 inline-flex h-11 items-center justify-center rounded-lg px-5 font-semibold">
            Buka Dashboard
          </Link>
        </section>
      </main>
    </div>
  );
}

function Info({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
      <Icon className="size-5 text-lime-200" />
      <p className="mt-3 text-sm text-white/50">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  );
}
