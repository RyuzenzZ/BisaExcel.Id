"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
}

interface MobileNavProps {
  items: NavItem[];
  isAuthenticated: boolean;
}

export function MobileNav({ items, isAuthenticated }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="lg:hidden">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={isOpen ? "Tutup menu" : "Buka menu"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((value) => !value)}
        className="text-white hover:bg-white/10"
      >
        {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
      </Button>

      {isOpen ? (
        <div className="absolute inset-x-0 top-16 border-b border-white/10 bg-[#061b15] px-4 py-4 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Navigasi mobile">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-3 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white",
                  pathname === item.href && "bg-white/10 text-white",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
            {isAuthenticated ? (
              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="premium-button col-span-2 rounded-lg px-4 py-3 text-center text-sm font-semibold"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/masuk"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg border border-white/15 px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Masuk
                </Link>
                <Link
                  href="/daftar"
                  onClick={() => setIsOpen(false)}
                  className="premium-button rounded-lg px-4 py-3 text-center text-sm font-semibold"
                >
                  Daftar
                </Link>
              </>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
