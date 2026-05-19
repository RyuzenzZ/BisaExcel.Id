"use client";

import Link from "next/link";
import { CheckCircle2, LockKeyhole, RotateCcw, XCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import type { SoalLatihan, UserTier } from "@/types";

interface QuizEngineProps {
  questions: SoalLatihan[];
  nextCourseHref?: string;
}

export function QuizEngine({ questions, nextCourseHref = "/kursus" }: QuizEngineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [tier, setTier] = useState<UserTier>("free");

  useEffect(() => {
    let isMounted = true;

    async function loadTier() {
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

        const { data } = await supabase
          .from("profiles")
          .select("tier")
          .eq("id", user.id)
          .maybeSingle();

        const profile = data as { tier: UserTier } | null;

        if (isMounted && profile?.tier) {
          setTier(profile.tier);
        }
      } catch {
        setTier("free");
      }
    }

    loadTier();

    return () => {
      isMounted = false;
    };
  }, []);

  const hasFullAccess = tier === "member" || tier === "premium";
  const accessibleCount = hasFullAccess ? questions.length : Math.min(3, questions.length);
  const currentQuestion = questions[currentIndex];
  const isLocked = !hasFullAccess && currentIndex >= 3;
  const progressValue = questions.length
    ? Math.round(((Math.min(currentIndex + 1, questions.length)) / questions.length) * 100)
    : 0;

  const recommendation = useMemo(() => {
    const percentage = accessibleCount ? Math.round((score / accessibleCount) * 100) : 0;
    return percentage >= 80
      ? "Bagus. Kamu sudah siap lanjut ke latihan yang lebih sulit."
      : "Perlu belajar lagi. Ulangi video bagian yang masih terasa sulit.";
  }, [accessibleCount, score]);

  const handleAnswer = (answerId: string) => {
    if (isAnswered || isLocked) {
      return;
    }

    setSelectedAnswer(answerId);
    setIsAnswered(true);

    if (answerId === currentQuestion.jawaban_benar) {
      setScore((value) => value + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= accessibleCount) {
      setIsCompleted(true);
      return;
    }

    setCurrentIndex((value) => value + 1);
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setIsCompleted(false);
  };

  if (questions.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
        <h3 className="font-heading text-lg font-bold text-[#1c1c1e]">
          Soal latihan belum tersedia
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Materi ini akan segera dilengkapi quiz.
        </p>
      </div>
    );
  }

  if (isCompleted) {
    const percentage = accessibleCount ? Math.round((score / accessibleCount) * 100) : 0;

    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <div className="text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-brand-light text-brand">
            <CheckCircle2 className="size-7" />
          </div>
          <h3 className="mt-4 font-heading text-2xl font-bold text-[#1c1c1e]">
            Skor akhir {percentage}
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Kamu menjawab {score} dari {accessibleCount} soal dengan benar.
          </p>
          <p className="mt-3 font-medium text-brand">{recommendation}</p>
          {!hasFullAccess && questions.length > 3 ? (
            <p className="mt-3 rounded-lg bg-secondary-light px-4 py-3 text-sm font-medium text-secondary-dark">
              Daftar Member untuk membuka {questions.length - 3} soal premium lainnya.
            </p>
          ) : null}
        </div>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button type="button" variant="outline" onClick={handleReset}>
            <RotateCcw className="size-4" />
            Ulangi Quiz
          </Button>
          <Link
            href={nextCourseHref}
            className={cn(buttonVariants(), "bg-brand text-white hover:bg-brand-dark")}
          >
            Kursus Selanjutnya
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className={cn(isLocked && "blur-sm")}>
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-sm font-medium text-muted-foreground">
            <span>
              Soal {Math.min(currentIndex + 1, questions.length)}/{questions.length}
            </span>
            <span>Skor {score}</span>
          </div>
          <Progress value={progressValue} />
        </div>

        <h3 className="font-heading text-xl font-bold leading-8 text-[#1c1c1e]">
          {currentQuestion.pertanyaan}
        </h3>

        <div className="mt-5 grid gap-3">
          {currentQuestion.pilihan.map((option) => {
            const isSelected = selectedAnswer === option.id;
            const isCorrect = currentQuestion.jawaban_benar === option.id;
            const showCorrect = isAnswered && isCorrect;
            const showWrong = isAnswered && isSelected && !isCorrect;

            return (
              <button
                key={option.id}
                type="button"
                disabled={isAnswered}
                onClick={() => handleAnswer(option.id)}
                className={cn(
                  "flex items-start gap-3 rounded-lg border p-4 text-left transition",
                  "hover:border-brand/40 hover:bg-brand-light/50 disabled:cursor-default",
                  isSelected && "border-brand bg-brand-light",
                  showCorrect && "border-brand bg-brand-light text-brand",
                  showWrong && "border-red-200 bg-red-50 text-red-700",
                )}
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-slate-100 font-heading text-sm font-bold">
                  {option.id}
                </span>
                <span className="flex-1 text-sm leading-6">{option.teks}</span>
                {showCorrect ? <CheckCircle2 className="size-5 shrink-0" /> : null}
                {showWrong ? <XCircle className="size-5 shrink-0" /> : null}
              </button>
            );
          })}
        </div>

        {isAnswered ? (
          <div className="mt-5 rounded-lg bg-slate-50 p-4">
            <p className="font-heading text-sm font-bold text-[#1c1c1e]">
              {selectedAnswer === currentQuestion.jawaban_benar
                ? "Jawaban benar"
                : "Jawaban belum tepat"}
            </p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {currentQuestion.penjelasan ?? "Pembahasan akan segera ditambahkan."}
            </p>
            <Button type="button" onClick={handleNext} className="mt-4 bg-brand text-white hover:bg-brand-dark">
              {currentIndex + 1 >= accessibleCount ? "Lihat Skor" : "Soal Berikutnya"}
            </Button>
          </div>
        ) : null}
      </div>

      {isLocked ? (
        <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-white/80 p-6 backdrop-blur-sm">
          <div className="max-w-sm text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-secondary-light text-secondary-dark">
              <LockKeyhole className="size-6" />
            </div>
            <h3 className="mt-4 font-heading text-xl font-bold text-[#1c1c1e]">
              Daftar Member untuk akses penuh
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Soal ke-4 dan seterusnya tersedia untuk member Bisa Excel.
            </p>
            <Link
              href="/daftar"
              className={cn(
                buttonVariants(),
                "mt-4 bg-brand text-white hover:bg-brand-dark",
              )}
            >
              Daftar Member
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
