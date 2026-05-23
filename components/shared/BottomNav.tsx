"use client";

import Link from "next/link";
import { BookOpen, Home, LayoutDashboard, UserRound } from "lucide-react";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/kursus", label: "Kursus", icon: BookOpen },
  { href: "/lab", label: "Lab", icon: LayoutDashboard },
  { href: "/profil", label: "Profil", icon: UserRound },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#061b15] px-3 py-2 lg:hidden">
      <div className="grid grid-cols-4 gap-1">
        {items.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold text-white/50 transition active:scale-95",
                isActive && "bg-white/10 text-lime-200 soft-pulse",
              )}
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
