"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";

import { KursusCatalog } from "@/components/kursus/KursusCatalog";
import { KursusFilter } from "@/components/kursus/KursusFilter";
import { filterKursus, parseKursusFilters } from "@/lib/kursusFilters";
import type { Kursus } from "@/types";

interface KursusPageClientProps {
  courses: Kursus[];
}

export function KursusPageClient({ courses }: KursusPageClientProps) {
  const searchParams = useSearchParams();
  const params = useMemo(
    () => Object.fromEntries(searchParams.entries()),
    [searchParams],
  );
  const filters = useMemo(() => parseKursusFilters(params), [params]);
  const filteredCourses = useMemo(
    () => filterKursus(courses, filters),
    [courses, filters],
  );

  return (
    <>
      <section className="relative z-10 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">
            Katalog Kursus
          </p>
          <div className="mt-3 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h1 className="max-w-4xl font-heading text-4xl font-bold text-white sm:text-6xl">
                Pilih jalur belajar Excel yang paling relevan.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
                Filter kursus berdasarkan level, topik, tipe akses, dan durasi
                agar latihan sesuai kebutuhan tes kerja atau pekerjaan harian.
              </p>
            </div>
            <div className="premium-glass rounded-lg px-4 py-3 text-sm text-white/55">
              <span className="font-heading text-2xl font-bold text-lime-200">
                {filteredCourses.length}
              </span>{" "}
              kursus ditemukan
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
        <KursusFilter filters={filters} />
        <KursusCatalog courses={filteredCourses} />
      </section>
    </>
  );
}
