import { createClient } from "@supabase/supabase-js";
import { getSupabaseServiceEnv } from "@/lib/env";

export function createSupabaseAdminClient() {
  if (typeof window !== "undefined") {
    throw new Error("createSupabaseAdminClient must never be called on the client.");
  }

  const { url, serviceRoleKey, configured } = getSupabaseServiceEnv();
  if (!configured) {
    return null;
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
