"use client";

import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { ProgressDashboard } from "@/components/lab/ProgressDashboard";
import { ShortcutCard } from "@/components/lab/ShortcutCard";
import { SpeedChallenge } from "@/components/lab/SpeedChallenge";
import { Button } from "@/components/ui/button";
import { SHORTCUT_CATEGORIES } from "@/lib/shortcuts";
import { cn } from "@/lib/utils";
import type { Shortcut, ShortcutCategory, ShortcutOs, UserShortcutProgress } from "@/types";

interface ShortcutKamusProps {
  shortcuts: Shortcut[];
}

export function ShortcutKamus({ shortcuts }: ShortcutKamusProps) {
  const [query, setQuery] = useState("");
  const [os, setOs] = useState<ShortcutOs>("windows");
  const [category, setCategory] = useState<ShortcutCategory | "Semua">("Semua");
  const [masteredIds, setMasteredIds] = useState<Set<string>>(new Set());
  const [streakDays, setStreakDays] = useState(0);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    async function loadProgress() {
      try {
        const response = await fetch("/api/progress?scope=shortcut", {
          method: "GET",
          cache: "no-store",
        });

        if (response.status === 401) {
          setIsAuthenticated(false);
          return;
        }

        if (!response.ok) {
          return;
        }

        const payload = (await response.json()) as {
          data: {
            shortcuts: UserShortcutProgress[];
            streakDays: number;
          };
        };

        setIsAuthenticated(true);
        setStreakDays(payload.data.streakDays);
        setMasteredIds(
          new Set(
            payload.data.shortcuts
              .filter((item) => item.dikuasai)
              .map((item) => item.shortcut_id),
          ),
        );
      } catch {
        setIsAuthenticated(false);
      }
    }

    loadProgress();
  }, []);

  const filteredShortcuts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return shortcuts.filter((shortcut) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        shortcut.nama.toLowerCase().includes(normalizedQuery) ||
        shortcut.deskripsi?.toLowerCase().includes(normalizedQuery) ||
        shortcut.contoh_penggunaan?.toLowerCase().includes(normalizedQuery);
      const matchesCategory =
        category === "Semua" || shortcut.kategori === category;

      return matchesQuery && matchesCategory;
    });
  }, [category, query, shortcuts]);

  const toggleMastered = async (shortcutId: string, nextValue: boolean) => {
    setMasteredIds((current) => {
      const next = new Set(current);

      if (nextValue) {
        next.add(shortcutId);
      } else {
        next.delete(shortcutId);
      }

      return next;
    });

    if (!isAuthenticated) {
      return;
    }

    try {
      const response = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "shortcut",
          shortcutId,
          dikuasai: nextValue,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal menyimpan progress shortcut.");
      }
    } catch {
      setMasteredIds((current) => {
        const next = new Set(current);

        if (nextValue) {
          next.delete(shortcutId);
        } else {
          next.add(shortcutId);
        }

        return next;
      });
    }
  };

  return (
    <div className="grid gap-8">
      <ProgressDashboard
        shortcuts={shortcuts}
        masteredIds={masteredIds}
        streakDays={streakDays}
      />

      <SpeedChallenge shortcuts={shortcuts} os={os} />

      <section className="premium-glass rounded-lg p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-heading text-2xl font-bold text-white">
              Kamus Shortcut
            </h2>
            <p className="mt-2 text-sm text-white/60">
              Cari, filter, lalu tandai shortcut yang sudah kamu kuasai.
            </p>
          </div>
          {!isAuthenticated ? (
            <p className="rounded-lg bg-yellow-300/10 px-3 py-2 text-sm font-medium text-yellow-100 ring-1 ring-yellow-200/20">
              Masuk untuk sinkronisasi progress antar perangkat.
            </p>
          ) : null}
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_auto_auto]">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/45" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari shortcut berdasarkan nama atau fungsi"
              className="h-11 w-full rounded-lg border border-white/10 bg-white/[0.04] pl-10 pr-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-emerald-300/40 focus:ring-4 focus:ring-emerald-300/10"
            />
          </label>

          <div className="flex rounded-lg border border-white/10 bg-white/[0.04] p-1">
            {(["windows", "mac"] as ShortcutOs[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setOs(item)}
                className={cn(
                  "h-9 rounded-md px-4 text-sm font-semibold capitalize transition",
                  os === item
                    ? "bg-lime-300 text-[#062019] shadow-sm"
                    : "text-white/55 hover:text-white",
                )}
              >
                {item === "windows" ? "Windows" : "Mac"}
              </button>
            ))}
          </div>

          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as ShortcutCategory | "Semua")
            }
            className="h-11 rounded-lg border border-white/10 bg-[#082219] px-3 text-sm font-medium text-white outline-none transition focus:border-emerald-300/40 focus:ring-4 focus:ring-emerald-300/10"
          >
            <option value="Semua">Semua kategori</option>
            {SHORTCUT_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredShortcuts.map((shortcut) => (
            <ShortcutCard
              key={shortcut.id}
              shortcut={shortcut}
              os={os}
              isMastered={masteredIds.has(shortcut.id)}
              onToggleMastered={toggleMastered}
            />
          ))}
        </div>

        {filteredShortcuts.length === 0 ? (
          <div className="mt-6 rounded-lg border border-dashed border-white/20 p-8 text-center">
            <p className="font-heading text-lg font-bold text-white">
              Shortcut tidak ditemukan
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setQuery("");
                setCategory("Semua");
              }}
              className="mt-4"
            >
              Reset Pencarian
            </Button>
          </div>
        ) : null}
      </section>
    </div>
  );
}
