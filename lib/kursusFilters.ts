import type { Kursus, KursusLevel } from "@/types";

export const LEVEL_OPTIONS: KursusLevel[] = ["pemula", "menengah", "mahir"];

export const TOPIC_OPTIONS = [
  "VLOOKUP",
  "INDEX-MATCH",
  "SUMPRODUCT",
  "HR Admin",
  "Tes Kerja",
  "Shortcut",
  "Pivot Table",
  "Dashboard",
  "Formula Dasar",
  "Data Cleaning",
] as const;

export const DURATION_OPTIONS = [
  { label: "<15 menit", value: "lt15" },
  { label: "15-30 menit", value: "15-30" },
  { label: ">30 menit", value: "gt30" },
] as const;

export interface KursusFilters {
  levels: KursusLevel[];
  topics: string[];
  type: "gratis" | "premium" | "semua";
  duration: "lt15" | "15-30" | "gt30" | "semua";
}

export const EMPTY_KURSUS_FILTERS: KursusFilters = {
  levels: [],
  topics: [],
  type: "semua",
  duration: "semua",
};

export function parseKursusFilters(
  searchParams: Record<string, string | string[] | undefined>,
): KursusFilters {
  const parseList = (key: string) => {
    const raw = searchParams[key];
    const value = Array.isArray(raw) ? raw.join(",") : raw;
    return value?.split(",").filter(Boolean) ?? [];
  };

  const levels = parseList("level").filter((level): level is KursusLevel =>
    LEVEL_OPTIONS.includes(level as KursusLevel),
  );
  const type = searchParams.tipe;
  const duration = searchParams.durasi;

  return {
    levels,
    topics: parseList("topik"),
    type: type === "gratis" || type === "premium" ? type : "semua",
    duration:
      duration === "lt15" || duration === "15-30" || duration === "gt30"
        ? duration
        : "semua",
  };
}

export function filterKursus(courses: Kursus[], filters: KursusFilters) {
  return courses.filter((course) => {
    const matchLevel =
      filters.levels.length === 0 ||
      (course.level !== null && filters.levels.includes(course.level));
    const matchTopic =
      filters.topics.length === 0 ||
      course.topik?.some((topic) => filters.topics.includes(topic));
    const matchType =
      filters.type === "semua" ||
      (filters.type === "gratis" && !course.is_premium) ||
      (filters.type === "premium" && course.is_premium);
    const matchDuration =
      filters.duration === "semua" ||
      (filters.duration === "lt15" && course.duration_minutes < 15) ||
      (filters.duration === "15-30" &&
        course.duration_minutes >= 15 &&
        course.duration_minutes <= 30) ||
      (filters.duration === "gt30" && course.duration_minutes > 30);

    return matchLevel && matchTopic && matchType && matchDuration;
  });
}
