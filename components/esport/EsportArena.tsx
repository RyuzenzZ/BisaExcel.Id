"use client";

import { useMemo, useState } from "react";
import { Crown, FileSpreadsheet, ShieldCheck, Trophy, Users } from "lucide-react";

import { BadgeDisplay } from "@/components/esport/BadgeDisplay";
import { ChallengeTimer } from "@/components/esport/ChallengeTimer";
import { Leaderboard } from "@/components/esport/Leaderboard";
import { BADGE_DEFINITIONS, formatDuration } from "@/lib/esport";
import type {
  EsportChallenge,
  HallOfFameEntry,
  LeaderboardEntry,
} from "@/types";

interface EsportArenaProps {
  challenges: EsportChallenge[];
  leaderboard: LeaderboardEntry[];
  hallOfFame: HallOfFameEntry[];
}

export function EsportArena({
  challenges,
  leaderboard,
  hallOfFame,
}: EsportArenaProps) {
  const [submittedEntry, setSubmittedEntry] = useState<LeaderboardEntry | null>(
    null,
  );

  const visibleLeaderboard = useMemo(() => {
    if (!submittedEntry) {
      return leaderboard;
    }

    const nextLeaderboard = [
      submittedEntry,
      ...leaderboard.filter((entry) => entry.id !== submittedEntry.id),
    ]
      .sort((left, right) => left.time_seconds - right.time_seconds)
      .slice(0, 10)
      .map((entry, index) => ({ ...entry, rank: index + 1 }));

    return nextLeaderboard;
  }, [leaderboard, submittedEntry]);

  return (
    <div className="grid gap-10">
      <section className="grid gap-5 lg:grid-cols-3">
        {challenges.map((challenge) => (
          <ChallengeTimer
            key={challenge.id}
            challenge={challenge}
            onSubmitted={({ timeSeconds, challengeTitle }) => {
              setSubmittedEntry({
                id: "current-user-submission",
                rank: 1,
                name: "Kamu",
                time_seconds: timeSeconds,
                completed_challenge: challengeTitle,
                badges: timeSeconds < 600 ? ["speed_demon", "excel_warrior"] : ["excel_warrior"],
                isCurrentUser: true,
              });
            }}
          />
        ))}
      </section>

      {submittedEntry ? (
        <section className="rounded-lg border border-lime-300/25 bg-lime-300/10 p-5 text-white">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-heading text-xl font-bold">
                Submission masuk leaderboard sementara
              </p>
              <p className="mt-1 text-sm text-white/65">
                Waktu kamu {formatDuration(submittedEntry.time_seconds)}.
                Ranking final menunggu verifikasi akurasi.
              </p>
            </div>
            <BadgeDisplay badges={submittedEntry.badges} />
          </div>
        </section>
      ) : null}

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <Leaderboard
          entries={visibleLeaderboard}
          highlightEntryId={submittedEntry?.id}
        />

        <aside className="grid gap-5">
          <section className="premium-glass rounded-lg p-5">
            <div className="flex items-center gap-2 text-yellow-200">
              <Trophy className="size-5" />
              <h2 className="font-heading text-xl font-bold text-white">
                Sistem Badge
              </h2>
            </div>
            <div className="mt-5 grid gap-3">
              {BADGE_DEFINITIONS.map((badge) => (
                <div
                  key={badge.id}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-3"
                >
                  <div className="flex items-center gap-2 font-semibold text-white">
                    <span aria-hidden>{badge.emoji}</span>
                    {badge.name}
                  </div>
                  <p className="mt-1 text-xs leading-5 text-white/55">
                    {badge.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="premium-glass rounded-lg p-5">
            <div className="flex items-center gap-2 text-emerald-300">
              <ShieldCheck className="size-5" />
              <h2 className="font-heading text-xl font-bold text-white">
                Cara Skor
              </h2>
            </div>
            <div className="mt-4 grid gap-3 text-sm text-white/62">
              <ScoreRule icon={FileSpreadsheet} label="Akurasi file" value="70%" />
              <ScoreRule icon={Trophy} label="Kecepatan" value="25%" />
              <ScoreRule icon={Users} label="Kerapian workbook" value="5%" />
            </div>
          </section>
        </aside>
      </div>

      <section>
        <div className="mb-5 flex items-center gap-2 text-yellow-200">
          <Crown className="size-5" />
          <h2 className="font-heading text-2xl font-bold text-white">
            Hall of Fame
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {hallOfFame.map((entry) => (
            <article key={entry.id} className="premium-glass rounded-lg p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                {entry.challenge}
              </p>
              <h3 className="mt-3 font-heading text-xl font-bold text-white">
                {entry.title}
              </h3>
              <p className="mt-2 text-sm font-semibold text-yellow-200">
                oleh {entry.author}
              </p>
              <p className="mt-3 text-sm leading-7 text-white/60">
                {entry.summary}
              </p>
              <div className="mt-4">
                <BadgeDisplay badges={entry.badges} compact />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function ScoreRule({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof FileSpreadsheet;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg bg-white/[0.04] px-3 py-3">
      <span className="flex items-center gap-2">
        <Icon className="size-4 text-emerald-300" />
        {label}
      </span>
      <span className="font-heading font-bold text-white">{value}</span>
    </div>
  );
}
