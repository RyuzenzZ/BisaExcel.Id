import Link from "next/link";
import { FileSpreadsheet } from "lucide-react";

const footerLinks = [
  { href: "/kursus", label: "Kursus" },
  { href: "/lab", label: "Productivity Lab" },
  { href: "/esport", label: "Esport Challenge" },
  { href: "/mentorship", label: "Mentorship" },
  { href: "/download", label: "Download Center" },
  { href: "/blog", label: "Blog" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#061b15] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1fr_1.4fr] lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-2" aria-label="Beranda Bisa Excel">
            <span className="flex size-9 items-center justify-center rounded-lg bg-white/10 text-emerald-300 ring-1 ring-white/10">
              <FileSpreadsheet className="size-5" />
            </span>
            <span className="font-heading text-lg font-bold text-white">Bisa Excel</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/60">
            Platform belajar Excel Indonesia untuk tes kerja, produktivitas kantor,
            dan tantangan spreadsheet kompetitif.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="font-heading text-sm font-bold text-white">Navigasi</h2>
            <div className="mt-3 grid gap-2">
              {footerLinks.map((link) => (
                <Link key={link.href} href={link.href} className="text-sm text-white/60 hover:text-emerald-300">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-heading text-sm font-bold text-white">Tagline</h2>
            <p className="mt-3 text-sm leading-6 text-white/60">Kuasai Excel, Kuasai Karirmu.</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/45">
        (c) 2026 Bisa Excel. Semua hak dilindungi.
      </div>
    </footer>
  );
}
