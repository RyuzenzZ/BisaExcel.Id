import { NextRequest, NextResponse } from "next/server";

import { createServerClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      nama?: unknown;
      email?: unknown;
      fileName?: unknown;
      fileUrl?: unknown;
      course?: unknown;
      consent?: unknown;
    };

    if (typeof body.email !== "string" || !body.email.includes("@")) {
      return NextResponse.json(
        { error: "Email tidak valid" },
        { status: 400 },
      );
    }

    if (typeof body.fileName !== "string" || typeof body.fileUrl !== "string") {
      return NextResponse.json(
        { error: "File download tidak valid" },
        { status: 400 },
      );
    }

    if (isSupabaseConfigured()) {
      const supabase = createServerClient();
      await supabase.from("download_leads").insert({
        email: body.email,
        nama: typeof body.nama === "string" ? body.nama : null,
        file_diminta: body.fileName,
      });
    }

    const functionUrl = process.env.SUPABASE_SEND_DOWNLOAD_EMAIL_URL;
    const functionToken = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (functionUrl && functionToken) {
      await fetch(functionUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${functionToken}`,
        },
        body: JSON.stringify({
          name: typeof body.nama === "string" ? body.nama : "",
          email: body.email,
          fileName: body.fileName,
          fileUrl: body.fileUrl,
          course: typeof body.course === "string" ? body.course : "",
        }),
      });
    }

    return NextResponse.json({
      data: { sent: true },
      message: "Link download dikirim",
    });
  } catch (error) {
    console.error("[API /download POST]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
