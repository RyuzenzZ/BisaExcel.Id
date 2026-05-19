"use client";

import { useEffect, useState } from "react";

import { BadgeDisplay } from "@/components/esport/BadgeDisplay";
import { formatDuration } from "@/lib/esport";
import { cn } from "@/lib/utils";
import type { LeaderboardEntry } from "@/types";

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  highlightEntryId?: string;
}

const rankMedals = ["🥇", "🥈", "🥉"];

export function Leaderboard({ entries, highlightEntryId }: LeaderboardProps) {
  const [animatedId, setAnimatedId] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!highlightEntryId) {
      return;
    }

    setAnimatedId(highlightEntryId);
    const timeout = window.setTimeout(() => setAnimatedId(undefined), 2400);

    return () => window.clearTimeout(timeout);
  }, [highlightEntryId]);

  return (
    <section className="premium-glass overflow-hidden rounded-lg">
      <div className="border-b border-emerald-200/15 px-5 py-4">
        <h2 className="font-heading text-xl font-bold text-white">
          Leaderboard Global
        </h2>
        <p className="mt-1 text-sm text-white/55">
          Top 10 peserta sepanjang waktu berdasarkan waktu dan skor verifikasi.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-[#082219]/80 text-left text-xs uppercase tracking-[0.16em] text-white/45">
            <tr>
              <th className="px-5 py-3">Peringkat</th>
              <th className="px-5 py-3">Nama</th>
              <th className="px-5 py-3">Waktu</th>
              <th className="px-5 py-3">Tantangan</th>
              <th className="px-5 py-3">Badge</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, index) => (
              <tr
                key={entry.id}
                className={cn(
                  "border-t border-emerald-200/10 text-white/78 transition",
                  animatedId === entry.id && "animate-pulse bg-lime-300/15",
                  entry.isCurrentUser && "bg-emerald-300/10",
                )}
              >
                <td className="px-5 py-4">
                  <span className="inline-flex min-w-12 items-center gap-2 font-heading text-lg font-bold text-white">
                    {rankMedals[index] ?? `#${entry.rank}`}
                  </span>
                </td>
                <td className="px-5 py-4 font-semibold text-white">
                  {entry.name}
                </td>
                <td className="px-5 py-4 font-mono font-semibold text-lime-200">
                  {formatDuration(entry.time_seconds)}
                </td>
                <td className="px-5 py-4">{entry.completed_challenge}</td>
                <td className="px-5 py-4">
                  <BadgeDisplay badges={entry.badges} compact />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
