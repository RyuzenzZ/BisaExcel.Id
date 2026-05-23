"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function KeluarPage() {
  useEffect(() => {
    window.localStorage.removeItem("bisaexcel:user");
  }, []);

  return (
    <div className="premium-grid-bg relative grid min-h-screen place-items-center bg-[#061b15] px-4 text-center text-white">
      <div className="premium-glass relative z-10 max-w-md rounded-lg p-8">
        <h1 className="font-heading text-3xl font-bold">Kamu sudah keluar</h1>
        <p className="mt-3 text-white/62">
          Progress online akan kembali tersinkron saat kamu masuk lagi.
        </p>
        <Link
          href="/"
          className="premium-button mt-6 inline-flex h-11 items-center justify-center rounded-lg px-5 font-semibold"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
