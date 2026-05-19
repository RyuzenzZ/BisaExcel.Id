import { BADGE_DEFINITIONS } from "@/lib/esport";
import { cn } from "@/lib/utils";
import type { BadgeId } from "@/types";

interface BadgeDisplayProps {
  badges: BadgeId[];
  compact?: boolean;
}

export function BadgeDisplay({ badges, compact = false }: BadgeDisplayProps) {
  const activeBadges = BADGE_DEFINITIONS.filter((badge) =>
    badges.includes(badge.id),
  );

  if (activeBadges.length === 0) {
    return <span className="text-xs text-white/40">Belum ada badge</span>;
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {activeBadges.map((badge) => (
        <span
          key={badge.id}
          title={`${badge.name}: ${badge.description}`}
          className={cn(
            "inline-flex items-center gap-1 rounded-full border border-yellow-200/20 bg-yellow-300/10 font-semibold text-yellow-100",
            compact ? "px-2 py-1 text-xs" : "px-3 py-1.5 text-sm",
          )}
        >
          <span aria-hidden>{badge.emoji}</span>
          {!compact ? badge.name : null}
        </span>
      ))}
    </div>
  );
}
