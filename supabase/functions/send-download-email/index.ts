import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

interface DownloadEmailPayload {
  name?: string;
  email?: string;
  fileName?: string;
  fileUrl?: string;
  course?: string;
}

serve(async (req) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  const resendApiKey = Deno.env.get("RESEND_API_KEY");

  if (!resendApiKey) {
    return new Response(JSON.stringify({ error: "RESEND_API_KEY missing" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  const payload = (await req.json()) as DownloadEmailPayload;

  if (!payload.email || !payload.fileName || !payload.fileUrl) {
    return new Response(JSON.stringify({ error: "Invalid payload" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;line-height:1.6;color:#102019">
      <h1>File latihan Bisa Excel siap diunduh</h1>
      <p>Halo ${payload.name || "teman Excel"},</p>
      <p>Ini link download untuk <strong>${payload.fileName}</strong>.</p>
      <p><a href="${payload.fileUrl}" style="display:inline-block;background:#1A6B3C;color:#fff;padding:12px 18px;border-radius:8px;text-decoration:none">Download file</a></p>
      <p>Kursus terkait: <strong>${payload.course || "Bisa Excel"}</strong></p>
      <p>Selamat latihan,<br/>Tim Bisa Excel</p>
    </div>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Bisa Excel <materi@bisaexcel.com>",
      to: payload.email,
      subject: `Download: ${payload.fileName}`,
      html,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    return new Response(JSON.stringify({ error }), {
      status: 502,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(JSON.stringify({ data: { sent: true } }), {
    headers: { "Content-Type": "application/json" },
  });
});
