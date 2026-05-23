"use client";

import { Copy, RotateCcw, Timer } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import type { Shortcut, ShortcutOs } from "@/types";

interface SpeedChallengeProps {
  shortcuts: Shortcut[];
  os: ShortcutOs;
}

const CHALLENGE_SECONDS = 60;
const AVERAGE_SCORE = 120;

export function SpeedChallenge({ shortcuts, os }: SpeedChallengeProps) {
  const [timeLeft, setTimeLeft] = useState(CHALLENGE_SECONDS);
  const [score, setScore] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [copied, setCopied] = useState(false);
  const [startedAt, setStartedAt] = useState<number | null>(null);

  const challengeItems = useMemo(
    () =>
      shortcuts
        .filter((shortcut) =>
          os === "windows"
            ? Boolean(shortcut.kombinasi_windows)
            : Boolean(shortcut.kombinasi_mac),
        )
        .slice(0, 24),
    [os, shortcuts],
  );

  const currentQuestion =
    challengeItems[questionIndex % Math.max(challengeItems.length, 1)];
  const options = useMemo(() => {
    if (!currentQuestion) {
      return [];
    }

    const answer =
      os === "windows"
        ? currentQuestion.kombinasi_windows
        : currentQuestion.kombinasi_mac;
    const distractors = challengeItems
      .filter((shortcut) => shortcut.id !== currentQuestion.id)
      .map((shortcut) =>
        os === "windows" ? shortcut.kombinasi_windows : shortcut.kombinasi_mac,
      )
      .filter((value): value is string => Boolean(value))
      .slice(questionIndex % 5, questionIndex % 5 + 3);

    return shuffleOptions([answer, ...distractors].filter(Boolean) as string[]);
  }, [challengeItems, currentQuestion, os, questionIndex]);

  const startChallenge = () => {
    setTimeLeft(CHALLENGE_SECONDS);
    setScore(0);
    setQuestionIndex(0);
    setIsRunning(true);
    setIsFinished(false);
    setCopied(false);
    setStartedAt(Date.now());
  };

  useEffect(() => {
    if (!isRunning || !startedAt) {
      return;
    }

    const updateTimeLeft = () => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      const nextTimeLeft = Math.max(CHALLENGE_SECONDS - elapsed, 0);
      setTimeLeft(nextTimeLeft);

      if (nextTimeLeft === 0) {
        setIsRunning(false);
        setIsFinished(true);
      }
    };

    updateTimeLeft();
    const interval = window.setInterval(() => {
      updateTimeLeft();
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning, startedAt]);

  const answerQuestion = (option: string) => {
    if (!isRunning || !currentQuestion) {
      return;
    }

    const answer =
      os === "windows"
        ? currentQuestion.kombinasi_windows
        : currentQuestion.kombinasi_mac;

    if (option === answer) {
      setScore((value) => value + 10);
    }

    setQuestionIndex((value) => value + 1);
  };

  const shareScore = async () => {
    const text = `Skor Speed Challenge Bisa Excel saya: ${score}. Rata-rata user lain: ${AVERAGE_SCORE}.`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="premium-glass rounded-lg p-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-emerald-300">
            <Timer className="size-5" />
            <h2 className="font-heading text-xl font-bold">Speed Challenge</h2>
          </div>
          <p className="mt-2 text-sm leading-6 text-white/60">
            Jawab shortcut sebanyak mungkin dalam 60 detik.
          </p>
        </div>
        <div className="rounded-lg bg-lime-300/10 px-4 py-3 text-center ring-1 ring-lime-200/20">
          <p className="font-heading text-2xl font-bold text-lime-200">{timeLeft}s</p>
          <p className="text-xs text-white/50">Sisa waktu</p>
        </div>
      </div>

      {isFinished ? (
        <div className="mt-6 rounded-lg bg-white/[0.04] p-5 text-center">
          <p className="text-sm text-white/55">Skor akhir</p>
          <p className="mt-1 font-heading text-4xl font-bold text-lime-200">{score}</p>
          <p className="mt-3 text-sm leading-6 text-white/60">
            Rata-rata user lain: {AVERAGE_SCORE}. Kamu{" "}
            {score >= AVERAGE_SCORE ? "di atas" : "masih di bawah"} rata-rata.
          </p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <Button type="button" variant="outline" onClick={startChallenge}>
              <RotateCcw className="size-4" />
              Coba Lagi
            </Button>
            <Button type="button" onClick={shareScore} className="premium-button">
              <Copy className="size-4" />
              {copied ? "Skor Disalin" : "Bagikan Skor"}
            </Button>
          </div>
        </div>
      ) : isRunning && currentQuestion ? (
        <div className="mt-6">
          <div className="rounded-lg bg-white/[0.04] p-5">
            <p className="text-sm font-medium text-white/55">
              Shortcut untuk
            </p>
            <h3 className="mt-1 font-heading text-2xl font-bold text-white">
              {currentQuestion.nama} adalah...?
            </h3>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => answerQuestion(option)}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-4 text-left font-mono text-sm font-semibold text-white transition hover:border-emerald-300/40 hover:bg-white/10"
              >
                {option}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm font-semibold text-lime-200">Skor: {score}</p>
        </div>
      ) : (
        <div className="mt-6 rounded-lg bg-white/[0.04] p-5">
          <p className="text-sm leading-6 text-white/60">
            Mode ini melatih refleks mengenali kombinasi key. Cocok untuk
            pemanasan sebelum mengerjakan file latihan.
          </p>
          <Button type="button" onClick={startChallenge} className="premium-button mt-4">
            Mulai Challenge
          </Button>
        </div>
      )}
    </section>
  );
}

function shuffleOptions(options: string[]) {
  return Array.from(new Set(options)).sort((left, right) =>
    `${left}-${right}`.localeCompare(`${right}-${left}`),
  );
}
