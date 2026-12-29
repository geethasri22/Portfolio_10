import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) {
    redirect("/admin/login?setup=required");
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

  return (
    <AdminDashboardClient
      adminEmail={admin.email}
      initialData={{
        visitors: visitorsRes.data ?? [],
        sessions: sessionsRes.data ?? [],
        pageViews: pageViewsRes.data ?? [],
        contactMessages: messagesRes.data ?? [],
        notifications: notificationsRes.data ?? [],
        settings: settingsRes.data ?? null,
      }}
    />
  );
}
