"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  ["Apakah sesi bisa dijadwalkan ulang?", "Bisa. Reschedule maksimal 24 jam sebelum jadwal agar slot bisa dibuka kembali."],
  ["Topik apa saja yang bisa dibahas?", "Tes kerja Excel, dashboard, formula, pivot, automation ringan, audit file, dan optimasi workflow kantor."],
  ["Apakah ada garansi uang kembali?", "Ada garansi jika sesi pertama tidak sesuai brief awal. Tim akan evaluasi dan menawarkan refund atau pengganti sesi."],
  ["Bagaimana cara pembayaran?", "Pembayaran dilakukan setelah jadwal disepakati. Midtrans akan dipakai untuk transfer bank, e-wallet, dan kartu."],
  ["Apa beda mentorship ini dengan kursus online biasa?", "Mentorship membahas masalah spesifik kamu, file kamu, dan target kamu. Kursus online cocok untuk belajar mandiri."],
];

export function FAQAccordion() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="premium-glass rounded-lg p-5">
      <h2 className="font-heading text-3xl font-bold text-white">FAQ</h2>
      <div className="mt-5 grid gap-3">
        {faqs.map(([question, answer], index) => (
          <button
            key={question}
            type="button"
            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
            className="rounded-lg border border-white/10 bg-white/[0.04] p-4 text-left"
          >
            <span className="flex items-center justify-between gap-4 font-semibold text-white">
              {question}
              <ChevronDown className="size-4 shrink-0 text-white/50" />
            </span>
            {activeIndex === index ? (
              <span className="mt-3 block text-sm leading-7 text-white/62">
                {answer}
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </section>
  );
}
