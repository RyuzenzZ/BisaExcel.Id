import Link from "next/link";
import { BookOpen, FileSpreadsheet, Trophy } from "lucide-react";

export const metadata = {
  title: "Blog | Bisa Excel",
};

const posts = [
  {
    slug: "belajar-excel-terstruktur",
    title: "Kenapa belajar Excel harus terstruktur?",
    excerpt: "Dari formula dasar sampai dashboard, urutan belajar menentukan seberapa cepat skill dipakai di kerja nyata.",
    icon: BookOpen,
  },
  {
    slug: "vlookup-untuk-tes-kerja",
    title: "Pola VLOOKUP yang sering muncul di tes kerja",
    excerpt: "Cara membaca tabel referensi, exact match, dan error yang sering menjatuhkan kandidat.",
    icon: FileSpreadsheet,
  },
  {
    slug: "excel-esport",
    title: "Apa itu Excel Esport?",
    excerpt: "Kompetisi studi kasus Excel yang menilai kecepatan, akurasi, dan kualitas workbook.",
    icon: Trophy,
  },
];

export default function BlogPage() {
  return (
    <div className="premium-grid-bg relative min-h-screen bg-[#061b15] px-4 py-12 text-white sm:px-6 lg:px-8">
      <main className="relative z-10 mx-auto max-w-7xl">
        <p className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-emerald-300">
          Blog Bisa Excel
        </p>
        <h1 className="mt-3 max-w-4xl font-heading text-5xl font-bold">
          Panduan Excel Indonesia untuk belajar, kerja, dan kompetisi.
        </h1>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="premium-glass premium-hover rounded-lg p-6">
              <post.icon className="size-8 text-lime-200" />
              <h2 className="mt-5 font-heading text-2xl font-bold">{post.title}</h2>
              <p className="mt-3 text-sm leading-7 text-white/62">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
