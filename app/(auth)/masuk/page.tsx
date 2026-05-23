import Link from "next/link";
import { Mail, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Masuk | Bisa Excel",
};

export default function MasukPage() {
  return (
    <div className="premium-grid-bg relative min-h-screen bg-[#061b15] px-4 py-14 text-white sm:px-6 lg:px-8">
      <section className="relative z-10 mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_420px] lg:items-center">
        <div>
          <p className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">
            Akun Peserta
          </p>
          <h1 className="mt-4 font-heading text-5xl font-bold leading-tight">
            Masuk dan lanjutkan progress Excelmu.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
            Dashboard peserta menyimpan kursus berjalan, XP, badge, streak,
            sertifikat, dan posisi leaderboard.
          </p>
        </div>

        <form className="premium-glass rounded-lg p-6">
          <h2 className="font-heading text-2xl font-bold">Masuk</h2>
          <div className="mt-5 grid gap-3">
            <input
              type="email"
              placeholder="Email"
              className="h-11 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-emerald-300/40"
            />
            <input
              type="password"
              placeholder="Password"
              className="h-11 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-emerald-300/40"
            />
            <button type="button" className="premium-button h-11 rounded-lg font-semibold">
              Masuk
            </button>
            <button
              type="button"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 font-semibold text-white hover:bg-white/10"
            >
              <Mail className="size-4" />
              Masuk dengan Google
            </button>
          </div>
          <div className="mt-5 flex items-center justify-between gap-3 text-sm text-white/58">
            <Link href="/daftar" className="hover:text-lime-200">
              Belum punya akun?
            </Link>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="size-4 text-emerald-300" />
              Reset via email
            </span>
          </div>
        </form>
      </section>
    </div>
  );
}
