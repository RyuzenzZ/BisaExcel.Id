"use client";

import { CheckCircle2, RotateCw } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Shortcut, ShortcutOs } from "@/types";

interface ShortcutCardProps {
  shortcut: Shortcut;
  os: ShortcutOs;
  isMastered: boolean;
  onToggleMastered: (shortcutId: string, nextValue: boolean) => void;
}

export function ShortcutCard({
  shortcut,
  os,
  isMastered,
  onToggleMastered,
}: ShortcutCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const combination =
    os === "windows" ? shortcut.kombinasi_windows : shortcut.kombinasi_mac;

  return (
    <article className="premium-hover group h-[260px] rounded-lg [perspective:1000px]">
      <div
        className={cn(
          "relative h-full rounded-lg transition-transform duration-500 [transform-style:preserve-3d]",
          isFlipped && "[transform:rotateY(180deg)]",
        )}
      >
        <div className="premium-glass absolute inset-0 flex h-full flex-col rounded-lg p-5 [backface-visibility:hidden]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="rounded-full bg-emerald-300/10 px-2.5 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-200/20">
                {shortcut.kategori ?? "Umum"}
              </span>
              <h3 className="mt-3 font-heading text-lg font-bold text-white">
                {shortcut.nama}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsFlipped(true)}
              className="rounded-lg p-2 text-white/45 transition hover:bg-white/10 hover:text-white"
              aria-label="Lihat contoh penggunaan"
            >
              <RotateCw className="size-4" />
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {renderKeyCombination(combination ?? "-")}
          </div>

          <p className="mt-5 line-clamp-2 text-sm leading-6 text-white/58">
            {shortcut.deskripsi}
          </p>

          <Button
            type="button"
            variant={isMastered ? "secondary" : "outline"}
            onClick={() => onToggleMastered(shortcut.id, !isMastered)}
            className={cn(
              "mt-auto w-full",
              isMastered
                ? "bg-lime-300/15 text-lime-100 hover:bg-lime-300/20"
                : "border-white/15 text-white hover:bg-white/10",
            )}
          >
            <CheckCircle2 className="size-4" />
            {isMastered ? "Sudah Dikuasai" : "Tandai Dikuasai"}
          </Button>
        </div>

        <div className="absolute inset-0 flex h-full flex-col rounded-lg border border-lime-300/20 bg-[#0b2d22] p-5 text-white shadow-sm [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold">
                Contoh penggunaan
              </span>
              <h3 className="mt-3 font-heading text-lg font-bold">
                {shortcut.nama}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsFlipped(false)}
              className="rounded-lg p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
              aria-label="Kembali ke shortcut"
            >
              <RotateCw className="size-4" />
            </button>
          </div>
          <p className="mt-5 text-sm leading-7 text-white/85">
            {shortcut.contoh_penggunaan ?? shortcut.deskripsi}
          </p>
          <div className="mt-auto flex flex-wrap items-center gap-2">
            {renderKeyCombination(combination ?? "-")}
          </div>
        </div>
      </div>
    </article>
  );
}

function renderKeyCombination(combination: string) {
  return combination.split("+").map((key, index, keys) => (
    <span key={`${combination}-${key}-${index}`} className="inline-flex items-center gap-2">
      <kbd className="rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-mono text-sm font-semibold text-[#1c1c1e] shadow-[inset_0_-2px_0_rgba(15,23,42,0.12)]">
        {key}
      </kbd>
      {index < keys.length - 1 ? (
        <span className="text-sm font-semibold text-muted-foreground">+</span>
      ) : null}
    </span>
  ));
}
