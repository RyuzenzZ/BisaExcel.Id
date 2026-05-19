"use client";

import { Flame, Target, Trophy } from "lucide-react";

import { SHORTCUT_CATEGORIES } from "@/lib/shortcuts";
import type { Shortcut } from "@/types";

interface ProgressDashboardProps {
  shortcuts: Shortcut[];
  masteredIds: Set<string>;
  streakDays: number;
}

export function ProgressDashboard({
  shortcuts,
  masteredIds,
  streakDays,
}: ProgressDashboardProps) {
  const masteredCount = masteredIds.size;
  const total = shortcuts.length;
  const percentage = total > 0 ? Math.round((masteredCount / total) * 100) : 0;
  const recommendations = shortcuts
    .filter((shortcut) => !masteredIds.has(shortcut.id))
    .slice(0, 3);

  return (
    <section className="grid gap-5 lg:grid-cols-[320px_1fr_300px]">
      <div className="premium-glass rounded-lg p-5">
        <div className="flex items-center gap-2 text-emerald-300">
          <Trophy className="size-5" />
          <h2 className="font-heading text-lg font-bold">Progress Shortcut</h2>
        </div>
        <div className="mt-5 flex items-center gap-5">
          <div
            className="grid size-28 place-items-center rounded-full"
            style={{
              background: `conic-gradient(#1A6B3C ${percentage}%, #E8F5E9 0)`,
            }}
          >
            <div className="grid size-20 place-items-center rounded-full bg-white">
                <span className="font-heading text-2xl font-bold text-brand">
                {percentage}%
              </span>
            </div>
          </div>
          <div>
            <p className="font-heading text-3xl font-bold text-white">
              {masteredCount}/{total}
            </p>
            <p className="mt-1 text-sm leading-6 text-white/55">
              shortcut sudah dikuasai
            </p>
          </div>
        </div>
      </div>

      <div className="premium-glass rounded-lg p-5">
        <div className="flex items-center gap-2 text-emerald-300">
          <Target className="size-5" />
          <h2 className="font-heading text-lg font-bold">Per Kategori</h2>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {SHORTCUT_CATEGORIES.map((category) => {
            const categoryShortcuts = shortcuts.filter(
              (shortcut) => shortcut.kategori === category,
            );
            const categoryMastered = categoryShortcuts.filter((shortcut) =>
              masteredIds.has(shortcut.id),
            ).length;
            const value = categoryShortcuts.length
              ? Math.round((categoryMastered / categoryShortcuts.length) * 100)
              : 0;

            return (
              <div key={category} className="flex items-center gap-3">
                <div
                  className="grid size-12 shrink-0 place-items-center rounded-full"
                  style={{
                    background: `conic-gradient(#F5A623 ${value}%, #F1F5F9 0)`,
                  }}
                >
                  <div className="size-8 rounded-full bg-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {category}
                  </p>
                  <p className="text-xs text-white/50">
                    {categoryMastered}/{categoryShortcuts.length} dikuasai
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="premium-glass rounded-lg p-5">
        <div className="flex items-center gap-2 text-emerald-300">
          <Flame className="size-5 text-secondary" />
          <h2 className="font-heading text-lg font-bold">Shortcut Bulan Ini</h2>
        </div>
        <p className="mt-2 text-sm text-white/55">
          Streak buka Lab: <span className="font-bold text-lime-200">{streakDays}</span> hari
        </p>
        <div className="mt-4 grid gap-2">
          {recommendations.map((shortcut) => (
            <div key={shortcut.id} className="rounded-lg bg-white/10 px-3 py-2">
              <p className="text-sm font-semibold text-white">{shortcut.nama}</p>
              <p className="text-xs text-white/50">{shortcut.kategori}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
