"use client";

import Link from "next/link";
import { Download, FileSpreadsheet, LockKeyhole, MessageSquare } from "lucide-react";
import { useMemo, useState } from "react";

import {
  ChapterButtons,
  VideoWithChapter,
} from "@/components/kursus/VideoWithChapter";
import { QuizEngine } from "@/components/quiz/QuizEngine";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { FormulaHighlight } from "@/components/shared/FormulaHighlight";
import type { Chapter } from "@/lib/kursus";
import { cn } from "@/lib/utils";
import type { Kursus, SoalLatihan } from "@/types";

interface CourseDetailClientProps {
  course: Kursus;
  questions: SoalLatihan[];
}

export function CourseDetailClient({
  course,
  questions,
}: CourseDetailClientProps) {
  const chapters = course.chapters ?? [];
  const [seekToSecond, setSeekToSecond] = useState<number | null>(null);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);

  const formulaExample = useMemo(() => {
    if (course.topik?.includes("INDEX-MATCH")) {
      return '=INDEX(C:C,MATCH(A2,B:B,0))';
    }

    if (course.topik?.includes("SUMPRODUCT")) {
      return "=SUMPRODUCT((A:A=\"Sales\")*(B:B>=80),C:C)";
    }

    return "=VLOOKUP(A2,B:D,3,0)";
  }, [course.topik]);

  const handleChapterSelect = (chapter: Chapter, index: number) => {
    setActiveChapterIndex(index);
    setSeekToSecond(chapter.start_sec);
  };

  return (
    <div className="premium-grid-bg relative bg-[#061b15] text-white">
      <section className="relative z-10 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {course.level ? (
              <Badge className="bg-white/10 text-emerald-200 ring-1 ring-emerald-200/15">
                {course.level}
              </Badge>
            ) : null}
            {course.is_premium ? (
              <Badge className="bg-yellow-300/15 text-yellow-200 ring-1 ring-yellow-200/20">
                <LockKeyhole className="size-3" />
                Premium
              </Badge>
            ) : (
              <Badge className="bg-emerald-300/15 text-emerald-200 ring-1 ring-emerald-200/20">Gratis</Badge>
            )}
          </div>
          <h1 className="mt-5 max-w-5xl font-heading text-4xl font-bold text-white sm:text-6xl">
            {course.judul}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/72">
            {course.deskripsi}
          </p>
        </div>
      </section>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,0.7fr)_minmax(280px,0.3fr)] lg:px-8">
        <div className="min-w-0">
          <VideoWithChapter
            youtubeId={course.youtube_id}
            chapters={chapters}
            seekToSecond={seekToSecond}
            activeChapterIndex={activeChapterIndex}
            onActiveChapterChange={setActiveChapterIndex}
            onChapterSelect={handleChapterSelect}
          />

          <div className="premium-glass mt-6 rounded-lg p-5">
            <Tabs defaultValue="overview">
              <TabsList className="bg-white/10 text-white/60">
                <TabsTrigger
                  value="overview"
                  className="data-active:bg-white data-active:text-[#061b15]"
                >
                  Overview
                </TabsTrigger>
                <TabsTrigger
                  value="soal"
                  className="data-active:bg-white data-active:text-[#061b15]"
                >
                  Soal Latihan
                </TabsTrigger>
                <TabsTrigger
                  value="diskusi"
                  className="data-active:bg-white data-active:text-[#061b15]"
                >
                  Diskusi
                </TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="pt-6">
                <div>
                  <p className="leading-7 text-white/70">
                    Kursus ini dirancang untuk membantu kamu memahami konsep,
                    mengikuti studi kasus, lalu menguji pemahaman lewat soal
                    latihan. Gunakan chapter untuk lompat ke bagian yang ingin
                    diulang.
                  </p>
                </div>
                <div className="mt-5">
                  <h2 className="mb-3 font-heading text-lg font-bold text-white">
                    Contoh rumus yang dibahas
                  </h2>
                  <FormulaHighlight formula={formulaExample} />
                </div>
              </TabsContent>
              <TabsContent value="soal" className="pt-6">
                <QuizEngine questions={questions} />
              </TabsContent>
              <TabsContent value="diskusi" className="pt-6">
                <div className="rounded-lg border border-dashed border-white/20 bg-white/[0.04] p-8 text-center">
                  <MessageSquare className="mx-auto size-8 text-emerald-300" />
                  <h2 className="mt-3 font-heading text-lg font-bold text-white">
                    Diskusi segera tersedia
                  </h2>
                  <p className="mt-2 text-sm text-white/60">
                    Komentar per video akan dihubungkan setelah modul auth dan
                    profil selesai.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="premium-glass hidden rounded-lg p-5 lg:block">
            <h2 className="font-heading text-lg font-bold text-white">
              Chapter
            </h2>
            <ChapterButtons
              chapters={chapters}
              activeChapterIndex={activeChapterIndex}
              onChapterSelect={handleChapterSelect}
            />
          </div>

          <div className="premium-glass mt-5 rounded-lg p-5">
            <h2 className="font-heading text-lg font-bold text-white">
              Info Kursus
            </h2>
            <div className="mt-4 grid gap-3 text-sm">
              <InfoRow label="Durasi" value={`${course.duration_minutes} menit`} />
              <InfoRow label="Chapter" value={`${chapters.length} bagian`} />
              <InfoRow
                label="Akses"
                value={course.is_premium ? "Premium" : "Gratis"}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {course.topik?.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white/75"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-lime-300/20 bg-gradient-to-br from-emerald-500/20 to-lime-400/10 p-5 text-white shadow-sm">
            <div className="flex items-center gap-2 font-heading font-bold">
              <FileSpreadsheet className="size-5 text-secondary" />
              File Latihan
            </div>
            <p className="mt-2 text-sm leading-6 text-white/80">
              Unduh file latihan untuk mengikuti studi kasus langsung di Excel.
            </p>
            {course.file_latihan_url ? (
              <Link
                href={course.file_latihan_url}
                className={cn(
                  buttonVariants({ variant: "secondary" }),
                  "premium-button mt-4 w-full hover:brightness-105",
                )}
              >
                <Download className="size-4" />
                Download File
              </Link>
            ) : (
              <div className="mt-4 rounded-lg bg-white/10 px-4 py-3 text-sm text-white/75">
                File latihan belum tersedia untuk kursus ini.
              </div>
            )}
          </div>
        </aside>
      </section>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3 last:border-0 last:pb-0">
      <span className="text-white/55">{label}</span>
      <span className="font-semibold text-white">{value}</span>
    </div>
  );
}
