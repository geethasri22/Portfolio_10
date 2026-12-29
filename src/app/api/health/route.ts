import { NextResponse } from "next/server";
import {
  getResendEnv,
  getSupabasePublicEnv,
  getSupabaseServiceEnv,
} from "@/lib/env";

export async function GET() {
  const supabasePublic = getSupabasePublicEnv();
  const supabaseService = getSupabaseServiceEnv();
  const resend = getResendEnv();

  return NextResponse.json({
    ok: true,
    services: {
      supabasePublicConfigured: supabasePublic.configured,
      supabaseAdminConfigured: supabaseService.configured,
      resendConfigured: resend.configured,
    },
  });
}
