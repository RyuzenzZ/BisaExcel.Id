import { Suspense } from "react";

import { KursusPageClient } from "@/components/kursus/KursusPageClient";
import { getKursusList } from "@/lib/kursus";
import { EMPTY_KURSUS_FILTERS } from "@/lib/kursusFilters";

export const revalidate = 3600;

export default async function KursusPage() {
  const courses = await getKursusList(EMPTY_KURSUS_FILTERS);

  return (
    <div className="premium-grid-bg relative min-h-screen bg-[#061b15] text-white">
      <Suspense fallback={<KursusPageFallback />}>
        <KursusPageClient courses={courses} />
      </Suspense>
    </div>
  );
}

function KursusPageFallback() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="h-8 w-44 rounded bg-white/10" />
      <div className="mt-5 grid gap-5 lg:grid-cols-[280px_1fr]">
        <div className="h-96 rounded-lg bg-white/10" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-80 rounded-lg bg-white/10" />
          ))}
        </div>
      </div>
    </section>
  );
}
