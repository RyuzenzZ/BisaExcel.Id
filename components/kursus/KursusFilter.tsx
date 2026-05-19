"use client";

import type { ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  DURATION_OPTIONS,
  LEVEL_OPTIONS,
  TOPIC_OPTIONS,
  type KursusFilters,
} from "@/lib/kursusFilters";

interface KursusFilterProps {
  filters: KursusFilters;
}

export function KursusFilter({ filters }: KursusFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateParam = (key: string, values: string[]) => {
    const params = new URLSearchParams(searchParams.toString());

    if (values.length === 0 || values.includes("semua")) {
      params.delete(key);
    } else {
      params.set(key, values.join(","));
    }

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const toggleListValue = (key: string, current: string[], value: string) => {
    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    updateParam(key, next);
  };

  return (
    <aside className="premium-glass rounded-lg p-5 lg:sticky lg:top-24">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-lg font-bold text-white">Filter</h2>
        <button
          type="button"
          onClick={() => router.push(pathname, { scroll: false })}
          className="text-sm font-semibold text-lime-200 hover:text-lime-100"
        >
          Reset
        </button>
      </div>

      <FilterGroup title="Level">
        {LEVEL_OPTIONS.map((level) => (
          <label key={level} className="flex cursor-pointer items-center gap-2 text-sm text-white/70">
            <input
              type="checkbox"
              checked={filters.levels.includes(level)}
              onChange={() =>
                toggleListValue("level", filters.levels, level)
              }
              className="size-4 rounded border-slate-300 text-brand accent-brand"
            />
            <span className="capitalize">{level}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Topik">
        {TOPIC_OPTIONS.map((topic) => (
          <label key={topic} className="flex cursor-pointer items-center gap-2 text-sm text-white/70">
            <input
              type="checkbox"
              checked={filters.topics.includes(topic)}
              onChange={() => toggleListValue("topik", filters.topics, topic)}
              className="size-4 rounded border-slate-300 text-brand accent-brand"
            />
            <span>{topic}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Tipe">
        {[
          { label: "Semua", value: "semua" },
          { label: "Gratis", value: "gratis" },
          { label: "Premium", value: "premium" },
        ].map((item) => (
          <label key={item.value} className="flex cursor-pointer items-center gap-2 text-sm text-white/70">
            <input
              type="radio"
              name="tipe"
              checked={filters.type === item.value}
              onChange={() => updateParam("tipe", [item.value])}
              className="size-4 border-slate-300 text-brand accent-brand"
            />
            <span>{item.label}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Durasi">
        {[{ label: "Semua", value: "semua" }, ...DURATION_OPTIONS].map((item) => (
          <label key={item.value} className="flex cursor-pointer items-center gap-2 text-sm text-white/70">
            <input
              type="radio"
              name="durasi"
              checked={filters.duration === item.value}
              onChange={() => updateParam("durasi", [item.value])}
              className="size-4 border-slate-300 text-brand accent-brand"
            />
            <span>{item.label}</span>
          </label>
        ))}
      </FilterGroup>
    </aside>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-6 border-t border-white/10 pt-5">
      <h3 className="mb-3 font-heading text-sm font-bold text-white">
        {title}
      </h3>
      <div className="grid gap-2.5">{children}</div>
    </section>
  );
}
