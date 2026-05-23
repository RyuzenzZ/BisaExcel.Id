"use client";

import Link from "next/link";
import { AlertTriangle, CheckCircle2, Download, FileUp, Timer, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { formatDuration } from "@/lib/esport";
import { cn } from "@/lib/utils";
import type { EsportChallenge } from "@/types";

interface ChallengeTimerProps {
  challenge: EsportChallenge;
  onSubmitted?: (payload: { timeSeconds: number; challengeTitle: string }) => void;
}

export function ChallengeTimer({ challenge, onSubmitted }: ChallengeTimerProps) {
  const storageKey = `bisaexcel:esport:${challenge.id}:start`;
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [deadlineSeconds, setDeadlineSeconds] = useState<number | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const storedStart = window.sessionStorage.getItem(storageKey);

    if (storedStart) {
      const parsedStart = Number(storedStart);

      if (!Number.isNaN(parsedStart)) {
        setStartTime(parsedStart);
      }
    }
  }, [storageKey]);

  useEffect(() => {
    if (!startTime || isSubmitted) {
      return;
    }

    const tick = () => {
      setElapsedSeconds(Math.max(0, Math.floor((Date.now() - startTime) / 1000)));
    };

    tick();
    const interval = window.setInterval(tick, 1000);

    return () => window.clearInterval(interval);
  }, [isSubmitted, startTime]);

  const deadlineLabel = useMemo(() => {
    if (!challenge.deadline) {
      return "Deadline belum ditentukan";
    }

    return new Intl.DateTimeFormat("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Makassar",
    }).format(new Date(challenge.deadline));
  }, [challenge.deadline]);

  useEffect(() => {
    if (!challenge.deadline) {
      setDeadlineSeconds(null);
      return;
    }

    const deadlineTime = new Date(challenge.deadline).getTime();
    const tick = () => {
      setDeadlineSeconds(Math.max(0, Math.floor((deadlineTime - Date.now()) / 1000)));
    };

    tick();
    const interval = window.setInterval(tick, 60_000);

    return () => window.clearInterval(interval);
  }, [challenge.deadline]);

  const startChallenge = () => {
    const now = Date.now();
    window.sessionStorage.setItem(storageKey, String(now));
    setStartTime(now);
    setElapsedSeconds(0);
    setIsSubmitted(false);
    setIsConfirmOpen(false);
  };

  const submitAnswer = () => {
    if (!startTime || !selectedFileName) {
      return;
    }

    const finalSeconds = Math.max(1, Math.floor((Date.now() - startTime) / 1000));
    setElapsedSeconds(finalSeconds);
    setIsSubmitted(true);
    window.sessionStorage.removeItem(storageKey);
    onSubmitted?.({
      timeSeconds: finalSeconds,
      challengeTitle: challenge.judul,
    });
  };

  return (
    <article className="premium-glass premium-hover fade-up flex min-h-[520px] flex-col rounded-lg p-5">
      <div className="grid flex-1 gap-5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-lime-300/10 px-3 py-1 text-xs font-bold text-lime-100 ring-1 ring-lime-200/20">
              {challenge.difficulty}
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/65">
              {challenge.participant_count} peserta
            </span>
          </div>
          <h3 className="mt-5 text-balance font-heading text-3xl font-bold leading-tight text-white">
            {challenge.judul}
          </h3>
          <p className="mt-4 text-sm leading-7 text-white/68">
            {challenge.deskripsi}
          </p>
          <p className="mt-3 text-sm font-medium text-yellow-200">
            Deadline: {deadlineLabel}
          </p>
          {deadlineSeconds !== null ? (
            <p className="mt-2 font-mono text-sm font-bold text-lime-200">
              Countdown: {formatCountdown(deadlineSeconds)}
            </p>
          ) : null}
        </div>

        <div className="rounded-lg border border-white/10 bg-[#061b15]/70 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-white/55">Timer</span>
            <Timer className="size-4 text-emerald-300" />
          </div>
          <div className="mt-2 font-mono text-5xl font-bold tracking-normal text-lime-200">
            {formatDuration(elapsedSeconds)}
          </div>
          <p className="mt-2 text-xs leading-5 text-white/45">
            Waktu dicatat dari klik mulai sampai file jawaban dikirim.
          </p>
        </div>
      </div>

      {isSubmitted ? (
        <div className="mt-5 rounded-lg border border-emerald-300/20 bg-emerald-300/10 p-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 size-5 text-emerald-300" />
            <div>
              <p className="font-semibold text-white">
                Jawaban dikirim, tunggu verifikasi.
              </p>
              <p className="mt-1 text-sm text-white/58">
                Waktu pengerjaan: {formatDuration(elapsedSeconds)}. File:{" "}
                {selectedFileName}.
              </p>
            </div>
          </div>
        </div>
      ) : null}

      <div className="mt-5 grid gap-3">
        {!startTime ? (
          <Button
            type="button"
            onClick={() => setIsConfirmOpen(true)}
            className="premium-button h-11 rounded-lg px-5 font-semibold hover:brightness-105"
          >
            Terima Tantangan
          </Button>
        ) : (
          <Link
            href={challenge.file_soal_url ?? "#"}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-11 rounded-lg border-emerald-300/25 bg-white/5 px-5 text-white hover:bg-white/10 hover:text-white",
            )}
          >
            <Download className="size-4" />
            Download File Soal
          </Link>
        )}

        <label
          className={cn(
            "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border px-5 text-sm font-semibold transition",
            startTime
              ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
              : "pointer-events-none border-white/10 bg-white/[0.03] text-white/35",
          )}
        >
          <FileUp className="size-4" />
          Upload Jawaban
          <input
            type="file"
            className="sr-only"
            accept=".xlsx,.xls,.xlsm,.csv"
            disabled={!startTime}
            onChange={(event) =>
              setSelectedFileName(event.target.files?.[0]?.name ?? null)
            }
          />
        </label>

        <div className="flex min-w-0 flex-col gap-2">
          {selectedFileName ? (
            <span className="truncate text-sm text-white/55">
              {selectedFileName}
            </span>
          ) : null}
          <Button
            type="button"
            disabled={!startTime || !selectedFileName}
            onClick={submitAnswer}
            className="h-11 w-full rounded-lg bg-lime-300 text-[#062019] hover:bg-lime-200 disabled:bg-white/10 disabled:text-white/30"
          >
            Submit Hasil
          </Button>
        </div>
      </div>

      {isConfirmOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-lg border border-emerald-200/15 bg-[#082219] p-6 text-white shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-yellow-200">
                  <AlertTriangle className="size-5" />
                  <h2 className="font-heading text-xl font-bold">
                    Aturan Tantangan
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  Timer akan langsung berjalan setelah kamu klik mulai. Jangan
                  refresh browser jika tidak perlu. File soal baru aktif setelah
                  timer mulai, dan waktu berhenti saat kamu submit file jawaban.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsConfirmOpen(false)}
                className="rounded-lg p-2 text-white/55 transition hover:bg-white/10 hover:text-white"
                aria-label="Tutup modal"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                type="button"
                onClick={startChallenge}
                className="premium-button h-11 rounded-lg px-5 font-semibold hover:brightness-105"
              >
                Mulai Sekarang
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsConfirmOpen(false)}
                className="h-11 rounded-lg border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
              >
                Baca Lagi
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </article>
  );
}

function formatCountdown(seconds: number) {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  return `${days}h ${hours}j ${minutes}m`;
}
