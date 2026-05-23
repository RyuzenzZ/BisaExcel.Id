import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

import { Footer } from "@/components/shared/Footer";
import { BottomNav } from "@/components/shared/BottomNav";
import { Navbar } from "@/components/shared/Navbar";
import { cn } from "@/lib/utils";

import "./globals.css";

const headingFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bisa Excel | Kuasai Excel, Kuasai Karirmu",
  description:
    "Platform kursus Excel Indonesia dengan latihan tes kerja, productivity lab, esport challenge, dan mentorship personal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={cn(headingFont.variable, bodyFont.variable, monoFont.variable)}>
      <body
        className="min-h-screen bg-[#061b15] pb-16 font-sans text-white antialiased lg:pb-0"
      >
        <Navbar />
        <main className="relative min-h-screen">{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
