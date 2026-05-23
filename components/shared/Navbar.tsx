import Link from "next/link";
import { ChevronDown, FileSpreadsheet, LogOut, UserRound } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DarkModeToggle } from "@/components/shared/DarkModeToggle";
import { createServerClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { cn } from "@/lib/utils";

import { MobileNav } from "./MobileNav";

const navItems = [
  { href: "/lab", label: "Lab" },
  { href: "/esport", label: "Esport" },
  { href: "/mentorship", label: "Mentorship" },
  { href: "/download", label: "Download" },
  { href: "/blog", label: "Blog" },
];

const popularCourseLinks = [
  { href: "/kursus?topik=Tes%20Kerja", label: "Tes Kerja" },
  { href: "/kursus?topik=VLOOKUP", label: "VLOOKUP" },
  { href: "/kursus?topik=Pivot%20Table", label: "Pivot Table" },
  { href: "/kursus?topik=Shortcut", label: "Shortcut" },
];

interface CurrentUser {
  name: string | null;
  email: string | null;
}

async function getCurrentUser(): Promise<CurrentUser | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  try {
    const supabase = createServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return null;
    }

    const { data } = await supabase
      .from("profiles")
      .select("name,email")
      .eq("id", user.id)
      .maybeSingle();
    const profile = data as CurrentUser | null;

    return {
      name: profile?.name ?? user.user_metadata?.name ?? null,
      email: profile?.email ?? user.email ?? null,
    };
  } catch {
    return null;
  }
}

export async function Navbar() {
  const user = await getCurrentUser();
  const fallback = (user?.name ?? user?.email ?? "BE").slice(0, 2).toUpperCase();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#061b15]/95">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label="Beranda Bisa Excel">
          <span className="flex size-9 items-center justify-center rounded-lg bg-white/10 text-emerald-300 ring-1 ring-white/10">
            <FileSpreadsheet className="size-5" />
          </span>
          <span className="font-heading text-lg font-bold text-white">Bisa Excel</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white">
              Kursus
              <ChevronDown className="size-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-52 border-white/10 bg-[#082219] text-white">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Kategori Populer</DropdownMenuLabel>
                {popularCourseLinks.map((item) => (
                  <DropdownMenuItem key={item.href} className="focus:bg-white/10 focus:text-white">
                    <Link href={item.href} className="w-full">
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem className="focus:bg-white/10 focus:text-white">
                  <Link href="/kursus" className="w-full">
                    Semua Kursus
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <DarkModeToggle />
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="relative rounded-full outline-none ring-brand/20 focus-visible:ring-4">
                <span className="absolute -right-0.5 -top-0.5 z-10 size-2.5 rounded-full bg-red-500 ring-2 ring-[#061b15]" />
                <Avatar className="size-9 border border-brand/15">
                  <AvatarFallback className="bg-brand-light text-sm font-bold text-brand">
                    {fallback}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    <span className="block text-sm text-[#1c1c1e]">{user.name ?? "Pengguna Bisa Excel"}</span>
                    {user.email ? <span className="block truncate text-xs">{user.email}</span> : null}
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <Link href="/dashboard" className="flex w-full items-center gap-2">
                      <UserRound className="size-4" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/keluar" className="flex w-full items-center gap-2">
                      <LogOut className="size-4" />
                      Keluar
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link
                href="/masuk"
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "text-white/80 hover:bg-white/10 hover:text-white",
                )}
              >
                Masuk
              </Link>
              <Link
                href="/daftar"
                className={cn(
                  buttonVariants(),
                  "premium-button hover:brightness-105",
                )}
              >
                Daftar
              </Link>
            </>
          )}
        </div>

        <MobileNav items={navItems} isAuthenticated={Boolean(user)} />
      </div>
    </header>
  );
}
