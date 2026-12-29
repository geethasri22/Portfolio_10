import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase service role is not configured." },
      { status: 503 }
    );
  }

  const [
    visitorsRes,
    sessionsRes,
    pageViewsRes,
    messagesRes,
    notificationsRes,
    settingsRes,
  ] = await Promise.all([
    supabase
      .from("visitors")
      .select("*")
      .order("last_visit_at", { ascending: false })
      .limit(200),
    supabase
      .from("visitor_sessions")
      .select("*")
      .order("started_at", { ascending: false })
      .limit(300),
    supabase
      .from("page_views")
      .select("*")
      .order("viewed_at", { ascending: false })
      .limit(500),
    supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200),
    supabase
      .from("admin_notifications")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100),
    supabase.from("portfolio_settings").select("*").eq("id", "default").maybeSingle(),
  ]);

  return NextResponse.json({
    adminEmail: admin.email,
    visitors: visitorsRes.data ?? [],
    sessions: sessionsRes.data ?? [],
    pageViews: pageViewsRes.data ?? [],
    contactMessages: messagesRes.data ?? [],
    notifications: notificationsRes.data ?? [],
    settings: settingsRes.data ?? null,
  });
}
