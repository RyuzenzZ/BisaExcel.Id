import { FileSpreadsheet, Gift, MailCheck } from "lucide-react";

import { DownloadGate } from "@/components/download/DownloadGate";
import { downloadFiles } from "@/lib/downloads";

export const metadata = {
  title: "Download Center | Bisa Excel",
  description:
    "Download file latihan Excel gratis untuk tes kerja, dashboard, shortcut, dan formula.",
};

export default function DownloadPage() {
  return (
    <div className="premium-grid-bg relative min-h-screen bg-[#061b15] text-white">
      <section className="relative z-10 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="inline-flex items-center gap-2 rounded-lg border border-lime-300/35 bg-lime-300/10 px-4 py-2 text-sm font-bold text-lime-100">
            <Gift className="size-4" />
            Download Center
          </div>
          <h1 className="mt-8 max-w-4xl font-heading text-5xl font-bold leading-[1.04] text-white sm:text-7xl">
            File latihan Excel gratis untuk langsung praktik.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/72">
            Ambil workbook latihan, template, dan cheatsheet yang dipakai di
            kursus Bisa Excel. Masukkan email agar link download dikirim aman ke
            inbox kamu.
          </p>
        </div>
      </section>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {downloadFiles.map((file) => (
            <article key={file.id} className="premium-glass overflow-hidden rounded-lg">
              <div className="border-b border-white/10 bg-[#082219] p-5">
                <div className="rounded-lg border border-emerald-300/15 bg-white/[0.04] p-4">
                  <div className="grid aspect-[4/3] place-items-center rounded-lg bg-[#061b15]">
                    <FileSpreadsheet className="size-16 text-emerald-300" />
                  </div>
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                  {file.course}
                </p>
                <h2 className="mt-2 font-heading text-xl font-bold text-white">
                  {file.name}
                </h2>
                <p className="mt-3 text-sm leading-6 text-white/60">
                  {file.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {file.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white/70"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
                <div className="mt-5">
                  <DownloadGate file={file} />
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-10 rounded-lg border border-emerald-300/15 bg-emerald-300/10 p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <MailCheck className="size-8 text-emerald-300" />
            <div>
              <h2 className="font-heading text-xl font-bold text-white">
                Kenapa lewat email?
              </h2>
              <p className="mt-1 text-sm leading-6 text-white/60">
                Kamu mendapat link file, update materi terbaru, dan rekomendasi
                kursus terkait tanpa harus mencari ulang.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
