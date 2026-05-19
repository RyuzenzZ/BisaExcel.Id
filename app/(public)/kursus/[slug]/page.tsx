import { notFound } from "next/navigation";

import { CourseDetailClient } from "@/components/kursus/CourseDetailClient";
import {
  getAllKursusSlugs,
  getKursusDetail,
  getSoalLatihan,
} from "@/lib/kursus";

export const revalidate = 3600;

interface KursusDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const slugs = await getAllKursusSlugs();

  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: KursusDetailPageProps) {
  const course = await getKursusDetail(params.slug);

  if (!course) {
    return {
      title: "Kursus Tidak Ditemukan | Bisa Excel",
    };
  }

  return {
    title: `${course.judul} | Bisa Excel`,
    description: course.deskripsi ?? "Detail kursus Bisa Excel.",
  };
}

export default async function KursusDetailPage({
  params,
}: KursusDetailPageProps) {
  const course = await getKursusDetail(params.slug);

  if (!course) {
    notFound();
  }

  const questions = await getSoalLatihan(course);

  return <CourseDetailClient course={course} questions={questions} />;
}
