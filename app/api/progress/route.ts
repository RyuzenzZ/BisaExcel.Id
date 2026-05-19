import { NextRequest, NextResponse } from "next/server";

import { createServerClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function GET(req: NextRequest) {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { error: "Supabase belum dikonfigurasi" },
        { status: 503 },
      );
    }

    const scope = req.nextUrl.searchParams.get("scope");

    if (scope !== "shortcut") {
      return NextResponse.json(
        { error: "Scope progress tidak valid" },
        { status: 400 },
      );
    }

    const supabase = createServerClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await supabase.from("user_lab_activity").insert({
      user_id: user.id,
      activity_date: new Date().toISOString().slice(0, 10),
    });

    const [{ data: shortcuts, error: shortcutError }, { data: activities }] =
      await Promise.all([
        supabase
          .from("user_shortcut")
          .select("shortcut_id,dikuasai,mastered_at,updated_at")
          .eq("user_id", user.id),
        supabase
          .from("user_lab_activity")
          .select("activity_date")
          .eq("user_id", user.id)
          .order("activity_date", { ascending: false })
          .limit(60),
      ]);

    if (shortcutError) {
      return NextResponse.json(
        { error: "Gagal mengambil progress shortcut" },
        { status: 500 },
      );
    }

    return NextResponse.json({
      data: {
        shortcuts: shortcuts ?? [],
        streakDays: calculateStreak(
          (activities ?? []).map((item) => item.activity_date),
        ),
      },
    });
  } catch (error) {
    console.error("[API /progress GET]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { error: "Supabase belum dikonfigurasi" },
        { status: 503 },
      );
    }

    const supabase = createServerClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await req.json()) as {
      type?: unknown;
      shortcutId?: unknown;
      dikuasai?: unknown;
    };

    if (
      body.type !== "shortcut" ||
      typeof body.shortcutId !== "string" ||
      typeof body.dikuasai !== "boolean"
    ) {
      return NextResponse.json(
        { error: "Payload progress tidak valid" },
        { status: 400 },
      );
    }

    const now = new Date().toISOString();
    const { data, error } = await supabase
      .from("user_shortcut")
      .upsert(
        {
          user_id: user.id,
          shortcut_id: body.shortcutId,
          dikuasai: body.dikuasai,
          mastered_at: body.dikuasai ? now : null,
          updated_at: now,
        },
        { onConflict: "user_id,shortcut_id" },
      )
      .select("shortcut_id,dikuasai,mastered_at,updated_at")
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Gagal menyimpan progress shortcut" },
        { status: 500 },
      );
    }

    return NextResponse.json({ data, message: "Progress shortcut tersimpan" });
  } catch (error) {
    console.error("[API /progress POST]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

function calculateStreak(dates: string[]) {
  const uniqueDates = new Set(dates);
  let streak = 0;
  const cursor = new Date();

  while (true) {
    const dateKey = cursor.toISOString().slice(0, 10);

    if (!uniqueDates.has(dateKey)) {
      break;
    }

    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}
