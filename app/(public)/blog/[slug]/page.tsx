import Link from "next/link";
import { notFound } from "next/navigation";

const posts: Record<string, { title: string; body: string[] }> = {
  "belajar-excel-terstruktur": {
    title: "Kenapa belajar Excel harus terstruktur?",
    body: [
      "Excel sering dipakai setiap hari, tetapi banyak orang belajar secara acak hanya saat ada masalah.",
      "BisaExcel.com menyusun pembelajaran dari video, latihan, kuis, dan studi kasus agar skill berkembang bertahap.",
    ],
  },
  "vlookup-untuk-tes-kerja": {
    title: "Pola VLOOKUP yang sering muncul di tes kerja",
    body: [
      "Tes kerja biasanya menguji kemampuan membaca tabel referensi, memilih kolom hasil, dan memakai exact match.",
      "Latihan yang baik harus menyertakan file mentah, soal, pembahasan, dan variasi error.",
    ],
  },
  "excel-esport": {
    title: "Apa itu Excel Esport?",
    body: [
      "Excel Esport adalah kompetisi studi kasus: peserta mengerjakan file yang sama dan dinilai dari kecepatan serta akurasi.",
      "Format ini membuat latihan Excel terasa lebih menantang dan relevan dengan kerja nyata.",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  const post = posts[params.slug];

  if (!post) {
    notFound();
  }

  return (
    <article className="premium-grid-bg relative min-h-screen bg-[#061b15] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="relative z-10 mx-auto max-w-3xl">
        <Link href="/blog" className="text-sm font-semibold text-lime-200">
          Kembali ke Blog
        </Link>
        <h1 className="mt-5 font-heading text-5xl font-bold">{post.title}</h1>
        <div className="premium-glass mt-8 rounded-lg p-6">
          {post.body.map((paragraph) => (
            <p key={paragraph} className="mt-4 first:mt-0 text-lg leading-8 text-white/70">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}
