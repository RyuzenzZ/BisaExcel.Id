import Link from "next/link";
import { CalendarCheck, MessageCircle, Quote } from "lucide-react";

import { FAQAccordion } from "@/components/mentorship/FAQAccordion";
import { PricingTable } from "@/components/mentorship/PricingTable";
import { TestimoniCard } from "@/components/mentorship/TestimoniCard";

export const metadata = {
  title: "Mentorship Excel | Bisa Excel",
  description:
    "Sesi privat 1-on-1 untuk membahas masalah Excel spesifik, tes kerja, dashboard, dan file kantor.",
};

const testimonials = [
  ["Rani Putri", "HR Admin, Retail Nasional", "Sebelumnya takut tes Excel karena VLOOKUP sering error. Setelah 2 sesi, saya bisa menyelesaikan studi kasus rekrutmen dengan rapi dan akhirnya lolos tahap user."],
  ["Bima Pratama", "Operations Analyst", "Sebelum mentorship laporan mingguan saya makan 4 jam. Sesudahnya workflow pivot dan formula bantu membuat laporan selesai kurang dari 90 menit."],
  ["Dewi Lestari", "Finance Staff", "Awalnya file payroll saya penuh rumus manual. Setelah dibedah, struktur workbook lebih aman dan mudah dicek atasan."],
  ["Fajar Nugroho", "Fresh Graduate", "Sebelum sesi saya hanya hafal rumus. Sesudahnya saya paham cara membaca kasus, memilih formula, dan menjelaskan jawaban saat interview."],
  ["Maya Sari", "Owner UMKM", "Sebelumnya stok dan omzet dicatat terpisah. Setelah sesi, saya punya template sederhana yang langsung bisa dipakai tim toko."],
  ["Andi W.", "Data Enthusiast", "Sebelum mentoring dashboard saya terlalu ramai. Sesudahnya saya punya layout yang lebih jelas dan metrik yang benar-benar dipakai manajer."],
] as const;

export default function MentorshipPage() {
  return (
    <div className="premium-grid-bg relative min-h-screen bg-[#061b15] text-white">
      <section className="relative z-10 border-b border-white/10">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_420px] lg:px-8 lg:py-20">
          <div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-lime-300/35 bg-lime-300/10 px-4 py-2 text-sm font-bold text-lime-100">
              <CalendarCheck className="size-4" />
              Private Mentorship
            </div>
            <h1 className="mt-8 max-w-4xl font-heading text-5xl font-bold leading-[1.04] text-white sm:text-7xl">
              Percepat Karir dengan Bimbingan Langsung
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/72">
              Bukan kelas massal — sesi privat fokus pada masalah spesifik kamu:
              tes kerja, dashboard kantor, formula error, atau workflow Excel
              yang ingin dibuat lebih cepat.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#paket"
                className="premium-button inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 font-semibold"
              >
                Lihat Paket
              </Link>
              <Link
                href="#faq"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-emerald-300/25 bg-white/5 px-6 font-semibold text-white hover:bg-white/10"
              >
                <MessageCircle className="size-5" />
                Tanya Dulu
              </Link>
            </div>
          </div>

          <div className="premium-glass self-end rounded-lg p-6">
            <div className="grid size-24 place-items-center rounded-2xl bg-emerald-300/10 font-heading text-3xl font-bold text-emerald-200 ring-1 ring-emerald-200/20">
              BE
            </div>
            <Quote className="mt-6 size-8 text-yellow-200" />
            <p className="mt-3 text-xl font-semibold leading-8 text-white">
              “Mentorship yang bagus bukan memberi rumus tercepat, tapi membantu
              kamu berpikir seperti problem solver Excel.”
            </p>
            <p className="mt-4 text-sm text-white/55">
              Instruktur Bisa Excel
            </p>
          </div>
        </div>
      </section>

      <main className="relative z-10 mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 lg:px-8">
        <div id="paket">
          <PricingTable />
        </div>

        <section>
          <div className="mb-6">
            <p className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">
              Testimoni
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-white">
              Cerita sebelum dan sesudah mentorship.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {testimonials.map(([name, role, quote]) => (
              <TestimoniCard
                key={name}
                name={name}
                role={role}
                quote={quote}
              />
            ))}
          </div>
        </section>

        <div id="faq">
          <FAQAccordion />
        </div>

        <section className="rounded-lg border border-lime-300/20 bg-[#082219] p-8 text-center">
          <h2 className="font-heading text-4xl font-bold text-white">
            Siap mulai? Jadwal masih terbatas.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/60">
            Booking slot sekarang, lalu siapkan file atau kasus yang ingin
            dibahas agar sesi langsung efektif.
          </p>
          <Link
            href="#paket"
            className="premium-button mt-6 inline-flex h-12 items-center justify-center rounded-lg px-6 font-semibold"
          >
            Booking Sekarang
          </Link>
        </section>
      </main>
    </div>
  );
}
