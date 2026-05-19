import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Clock3, LockKeyhole, PlayCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { Kursus, KursusProgress } from "@/types";

interface KursusCardProps {
  course: Kursus;
  progress?: KursusProgress;
}

const levelClassName = {
  pemula: "bg-emerald-300/15 text-emerald-200 ring-1 ring-emerald-200/20",
  menengah: "bg-yellow-300/15 text-yellow-200 ring-1 ring-yellow-200/20",
  mahir: "bg-red-400/15 text-red-100 ring-1 ring-red-200/20",
} as const;

export function KursusCard({ course, progress }: KursusCardProps) {
  const thumbnailUrl = course.youtube_id
    ? `https://img.youtube.com/vi/${course.youtube_id}/maxresdefault.jpg`
    : null;
  const progressValue = progress?.selesai
    ? 100
    : progress?.progress_percent ?? null;

  return (
    <Link
      href={`/kursus/${course.slug}`}
      className="premium-glass group flex h-full flex-col overflow-hidden rounded-lg transition hover:-translate-y-0.5 hover:border-emerald-300/35"
    >
      <div className="relative aspect-video overflow-hidden bg-[#082219]">
        {thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            alt={`Thumbnail kursus ${course.judul}`}
            fill
            sizes="(min-width: 1024px) 360px, 100vw"
            className="object-cover opacity-90 transition duration-300 group-hover:scale-105 group-hover:opacity-100"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-emerald-300">
            <PlayCircle className="size-12" />
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#061b15] to-transparent" />
        {course.is_premium ? (
          <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-yellow-300/15 px-2.5 py-1 text-xs font-semibold text-yellow-100 ring-1 ring-yellow-200/20">
            <LockKeyhole className="size-3" />
            Premium
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          {course.level ? (
            <Badge className={cn("border-transparent", levelClassName[course.level])}>
              {course.level}
            </Badge>
          ) : null}
          <span className="inline-flex items-center gap-1 text-xs font-medium text-white/50">
            <Clock3 className="size-3.5" />
            {course.duration_minutes} menit
          </span>
        </div>

        <h2 className="mt-3 font-heading text-lg font-bold leading-snug text-white">
          {course.judul}
        </h2>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/58">
          {course.deskripsi}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {course.topik?.slice(0, 4).map((topic) => (
            <span
              key={topic}
              className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white/70"
            >
              {topic}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-5">
          {course.file_latihan_url ? (
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-200">
              <CheckCircle2 className="size-4 text-yellow-200" />
              File Latihan Tersedia
            </div>
          ) : null}

          {progressValue !== null ? (
            <div>
              <div className="mb-1 flex items-center justify-between text-xs font-medium text-white/50">
                <span>Progress belajar</span>
                <span>{progressValue}%</span>
              </div>
              <Progress value={progressValue} />
            </div>
          ) : (
            <span className="text-sm font-semibold text-lime-200">Lihat detail kursus</span>
          )}
        </div>
      </div>
    </Link>
  );
}
