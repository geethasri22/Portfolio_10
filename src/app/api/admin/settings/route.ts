import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { sanitizeText } from "@/lib/security";

const settingsSchema = z.object({
  open_to_opportunities: z.boolean(),
  email_notifications_enabled: z.boolean(),
  visitor_greeting_enabled: z.boolean(),
  auto_reply_enabled: z.boolean(),
  admin_display_name: z.string().min(2).max(120),
  custom_headline: z.string().max(220).nullable().optional(),
  custom_cgpa: z.string().max(40).nullable().optional(),
});

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { data } = await supabase
    .from("portfolio_settings")
    .select("*")
    .eq("id", "default")
    .maybeSingle();

  return NextResponse.json({ settings: data ?? null });
}

export async function PATCH(request: Request) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = settingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid settings payload." }, { status: 400 });
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { data, error } = await supabase
    .from("portfolio_settings")
    .upsert({
      id: "default",
      open_to_opportunities: parsed.data.open_to_opportunities,
      email_notifications_enabled: parsed.data.email_notifications_enabled,
      visitor_greeting_enabled: parsed.data.visitor_greeting_enabled,
      auto_reply_enabled: parsed.data.auto_reply_enabled,
      admin_display_name: sanitizeText(parsed.data.admin_display_name, 120),
      custom_headline: parsed.data.custom_headline
        ? sanitizeText(parsed.data.custom_headline, 220)
        : null,
      custom_cgpa: parsed.data.custom_cgpa
        ? sanitizeText(parsed.data.custom_cgpa, 40)
        : null,
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: "Failed to save settings." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, settings: data });
}
