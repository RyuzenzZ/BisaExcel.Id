"use client";

import { Check, Minus, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

const plans = [
  { name: "Sesi 1x", price: 350000, popular: false },
  { name: "Paket 3x", price: 900000, popular: true },
  { name: "Paket 9x", price: 2400000, popular: false },
];

const features = [
  { label: "Durasi per sesi", values: ["60 menit", "60 menit", "60 menit"] },
  { label: "Rekaman sesi", values: [true, true, true] },
  { label: "File hasil diskusi", values: [true, true, true] },
  { label: "WhatsApp access", values: [false, "7 hari", "30 hari"] },
  { label: "Roadmap personal", values: [false, true, true] },
  { label: "Custom kurikulum", values: [false, false, true] },
  { label: "Prioritas jadwal", values: [false, false, true] },
];

export function PricingTable() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="premium-glass rounded-lg p-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">
            Paket Mentorship
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-white">
            Pilih intensitas bimbinganmu.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-white/58">
          Semua sesi privat 1-on-1, fokus pada file kerja, tes, atau target
          karir yang sedang kamu kejar.
        </p>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr>
              <th className="px-4 py-4 text-left text-white/55">Fitur</th>
              {plans.map((plan) => (
                <th key={plan.name} className="px-4 py-4 text-left">
                  <div className="relative rounded-lg border border-white/10 bg-white/[0.04] p-4">
                    {plan.popular ? (
                      <span className="absolute -top-3 right-4 rounded-full bg-lime-300 px-3 py-1 text-xs font-bold text-[#062019]">
                        Paling Populer
                      </span>
                    ) : null}
                    <p className="font-heading text-xl font-bold text-white">
                      {plan.name}
                    </p>
                    <p className="mt-2 text-2xl font-bold text-lime-200">
                      {formatRupiah(plan.price)}
                    </p>
                    <Button
                      type="button"
                      onClick={() => setIsOpen(true)}
                      className="premium-button mt-4 w-full"
                    >
                      Booking Sekarang
                    </Button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {features.map((feature) => (
              <tr key={feature.label} className="border-t border-white/10">
                <td className="px-4 py-4 font-semibold text-white">
                  {feature.label}
                </td>
                {feature.values.map((value, index) => (
                  <td key={`${feature.label}-${index}`} className="px-4 py-4 text-white/68">
                    {renderValue(value)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isOpen ? <CalendlyModal onClose={() => setIsOpen(false)} /> : null}
    </section>
  );
}

function renderValue(value: string | boolean) {
  if (value === true) {
    return <Check className="size-5 text-emerald-300" />;
  }

  if (value === false) {
    return <Minus className="size-5 text-white/30" />;
  }

  return <span className="font-medium">{value}</span>;
}

function CalendlyModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-4xl rounded-lg border border-emerald-200/15 bg-[#082219] p-4 shadow-2xl">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-heading text-xl font-bold text-white">
            Booking Jadwal Mentorship
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-white/55 hover:bg-white/10 hover:text-white"
            aria-label="Tutup Calendly"
          >
            <X className="size-5" />
          </button>
        </div>
        <iframe
          title="Calendly Bisa Excel"
          src="https://calendly.com/"
          className="h-[640px] w-full rounded-lg bg-white"
        />
      </div>
    </div>
  );
}

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}
