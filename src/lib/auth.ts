import { getAdminEmail } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export interface AuthenticatedAdmin {
  id: string;
  email: string;
}

export async function getAuthenticatedAdmin(): Promise<AuthenticatedAdmin | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || !user.email) {
    return null;
  }

  const userEmail = user.email.toLowerCase();
  const configuredAdminEmail = getAdminEmail();

  if (userEmail === configuredAdminEmail) {
    return { id: user.id, email: user.email };
  }

  // Also check admin_users table if service role is configured
  const adminClient = createSupabaseAdminClient();
  if (adminClient) {
    const { data } = await adminClient
      .from("admin_users")
      .select("email")
      .ilike("email", userEmail)
      .maybeSingle();

    if (data?.email) {
      return { id: user.id, email: user.email };
    }
  }

  return null;
}
