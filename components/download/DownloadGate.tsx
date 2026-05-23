"use client";

import { CheckCircle2, FileSpreadsheet, Mail, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import type { DownloadFile } from "@/lib/downloads";

interface DownloadGateProps {
  file: DownloadFile;
}

export function DownloadGate({ file }: DownloadGateProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState<"idle" | "loading" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function checkSession() {
      try {
        if (
          !process.env.NEXT_PUBLIC_SUPABASE_URL ||
          !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
        ) {
          setIsLoggedIn(Boolean(window.localStorage.getItem("bisaexcel:user")));
          return;
        }

        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();

        setIsLoggedIn(Boolean(user));
      } catch {
        setIsLoggedIn(Boolean(window.localStorage.getItem("bisaexcel:user")));
      }
    }

    checkSession();
  }, []);

  const handleDownload = () => {
    if (isLoggedIn) {
      window.location.href = file.url;
      return;
    }

    setIsOpen(true);
  };

  const submitLead = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setError(null);

    try {
      const response = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama: name,
          email,
          consent,
          fileId: file.id,
          fileName: file.name,
          fileUrl: file.url,
          course: file.course,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal mengirim link download.");
      }

      setStatus("sent");
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Terjadi kesalahan. Coba lagi.",
      );
      setStatus("idle");
    }
  };

  return (
    <>
      <Button type="button" onClick={handleDownload} className="premium-button w-full">
        Download Gratis
      </Button>

      {isOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-lg border border-emerald-200/15 bg-[#082219] p-5 text-white shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-emerald-300">
                  <FileSpreadsheet className="size-5" />
                  <h2 className="font-heading text-xl font-bold">
                    {status === "sent"
                      ? "Cek email kamu!"
                      : "Masukkan email untuk akses file"}
                  </h2>
                </div>
                <p className="mt-2 text-sm leading-6 text-white/60">
                  {status === "sent"
                    ? "Link download sudah dikirim. Buka inbox atau folder spam jika belum terlihat."
                    : `File: ${file.name}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-2 text-white/55 hover:bg-white/10 hover:text-white"
                aria-label="Tutup modal download"
              >
                <X className="size-5" />
              </button>
            </div>

            {status === "sent" ? (
              <div className="mt-6 rounded-lg bg-emerald-300/10 p-4">
                <CheckCircle2 className="size-8 text-emerald-300" />
                <p className="mt-3 text-sm text-white/70">
                  Sambil menunggu email, kamu bisa lanjut lihat kursus terkait:
                  <span className="font-semibold text-white"> {file.course}</span>.
                </p>
              </div>
            ) : (
              <form onSubmit={submitLead} className="mt-5 grid gap-3">
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Nama"
                  className="h-11 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-emerald-300/40"
                />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Email aktif"
                  className="h-11 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-emerald-300/40"
                />
                <label className="flex items-start gap-2 text-sm text-white/60">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(event) => setConsent(event.target.checked)}
                    className="mt-1 accent-lime-300"
                  />
                  Saya setuju menerima update materi Excel terbaru
                </label>
                {error ? <p className="text-sm text-red-200">{error}</p> : null}
                <Button
                  type="submit"
                  disabled={status === "loading"}
                  className="premium-button h-11"
                >
                  <Mail className="size-4" />
                  {status === "loading" ? "Mengirim..." : "Kirim Link Download"}
                </Button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
