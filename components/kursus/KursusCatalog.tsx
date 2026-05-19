"use client";

import { useEffect, useMemo, useState } from "react";

import { KursusCard } from "@/components/kursus/KursusCard";
import { createClient } from "@/lib/supabase/client";
import type { Kursus, KursusProgress } from "@/types";

interface KursusCatalogProps {
  courses: Kursus[];
}

export function KursusCatalog({ courses }: KursusCatalogProps) {
  const [progress, setProgress] = useState<Record<string, KursusProgress>>({});

  useEffect(() => {
    let isMounted = true;

    async function loadProgress() {
      try {
        if (
          !process.env.NEXT_PUBLIC_SUPABASE_URL ||
          !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
        ) {
          return;
        }

        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
          return;
        }

        const { data, error } = await supabase
          .from("user_progress")
          .select("kursus_id,selesai,progress_percent,skor_quiz")
          .eq("user_id", user.id);

        if (error || !data || !isMounted) {
          return;
        }

        const rows = data as KursusProgress[];
        const byCourse = rows.reduce<Record<string, KursusProgress>>((acc, item) => {
          if (item.kursus_id) {
            acc[item.kursus_id] = {
              kursus_id: item.kursus_id,
              selesai: item.selesai,
              progress_percent: item.progress_percent,
              skor_quiz: item.skor_quiz,
            };
          }

          return acc;
        }, {});

        setProgress(byCourse);
      } catch {
        setProgress({});
      }
    }

    loadProgress();

    return () => {
      isMounted = false;
    };
  }, []);

  const progressByCourse = useMemo(() => progress, [progress]);

  if (courses.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-white/20 bg-white/[0.04] p-8 text-center">
        <h2 className="font-heading text-xl font-bold text-white">
          Kursus belum ditemukan
        </h2>
        <p className="mt-2 text-sm text-white/55">
          Coba kurangi filter atau pilih topik lain.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {courses.map((course) => (
        <KursusCard
          key={course.id}
          course={course}
          progress={progressByCourse[course.id]}
        />
      ))}
    </div>
  );
}
