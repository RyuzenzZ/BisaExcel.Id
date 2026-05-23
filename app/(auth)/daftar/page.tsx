import Link from "next/link";
import { BadgeCheck, Mail } from "lucide-react";

export const metadata = {
  title: "Daftar | Bisa Excel",
};

export default function DaftarPage() {
  return (
    <div className="premium-grid-bg relative min-h-screen bg-[#061b15] px-4 py-14 text-white sm:px-6 lg:px-8">
      <section className="relative z-10 mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_420px] lg:items-center">
        <div>
          <p className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">
            Mulai Gratis
          </p>
          <h1 className="mt-4 font-heading text-5xl font-bold leading-tight">
            Buat akun untuk mengumpulkan XP, badge, dan sertifikat.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
            Daftar untuk membuka dashboard belajar, riwayat kursus, kuis harian,
            dan rekomendasi materi sesuai level.
          </p>
        </div>

        <form className="premium-glass rounded-lg p-6">
          <h2 className="font-heading text-2xl font-bold">Daftar Akun</h2>
          <div className="mt-5 grid gap-3">
            <input
              placeholder="Nama lengkap"
              className="h-11 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-emerald-300/40"
            />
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
              Daftar Gratis
            </button>
            <button
              type="button"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 font-semibold text-white hover:bg-white/10"
            >
              <Mail className="size-4" />
              Daftar dengan Google
            </button>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-white/58">
            <BadgeCheck className="size-4 text-emerald-300" />
            Verifikasi email dikirim otomatis setelah registrasi.
          </p>
          <Link href="/masuk" className="mt-3 block text-sm text-lime-200">
            Sudah punya akun? Masuk
          </Link>
        </form>
      </section>
    </div>
  );
}
