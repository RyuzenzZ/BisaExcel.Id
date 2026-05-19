import { Keyboard, Sparkles, Zap } from "lucide-react";

import { ShortcutKamus } from "@/components/lab/ShortcutKamus";
import { getShortcuts } from "@/lib/shortcuts";

export const revalidate = 3600;

export const metadata = {
  title: "Productivity Lab | Bisa Excel",
  description:
    "Kamus shortcut Excel, speed challenge, dan tracker progress produktivitas.",
};

export default async function LabPage() {
  const shortcuts = await getShortcuts();

  return (
    <div className="premium-grid-bg relative min-h-screen bg-[#061b15] text-white">
      <section className="relative z-10 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-lg border border-lime-300/35 bg-lime-300/10 px-4 py-2 text-sm font-bold text-lime-100">
            <Sparkles className="size-4 text-yellow-200" />
            Productivity Lab
          </div>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end">
            <div>
              <h1 className="max-w-3xl font-heading text-4xl font-bold text-white sm:text-6xl">
                Latih shortcut Excel sampai jadi refleks kerja.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
                Cari shortcut, tandai yang sudah dikuasai, lalu uji kecepatan
                lewat challenge 60 detik. Dibuat untuk pengguna Excel yang ingin
                kerja lebih cepat tanpa kehilangan akurasi.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="premium-glass rounded-lg p-4">
                <div className="flex items-center gap-2 text-emerald-300">
                  <Keyboard className="size-5" />
                  <span className="font-heading text-2xl font-bold">
                    {shortcuts.length}
                  </span>
                </div>
                <p className="mt-1 text-sm text-white/55">
                  shortcut lintas kategori
                </p>
              </div>
              <div className="premium-glass rounded-lg p-4">
                <div className="flex items-center gap-2 text-emerald-300">
                  <Zap className="size-5 text-secondary" />
                  <span className="font-heading text-2xl font-bold">60s</span>
                </div>
                <p className="mt-1 text-sm text-white/55">
                  speed challenge harian
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <ShortcutKamus shortcuts={shortcuts} />
      </main>
    </div>
  );
}
