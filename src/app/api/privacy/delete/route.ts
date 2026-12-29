import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { checkRateLimit } from "@/lib/rate-limit";
import { getClientIp, hashIp, sanitizeText } from "@/lib/security";

const deleteSchema = z.object({
  anonymousId: z.string().min(8).max(80).optional(),
  email: z.string().email().max(254).optional(),
});

export async function POST(request: Request) {
  try {
    const ipHash = hashIp(getClientIp(request));
    const rate = checkRateLimit(`privacy-delete:${ipHash}`, 5, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json({ error: "Rate limit exceeded." }, { status: 429 });
    }

    const body = await request.json().catch(() => null);
    const parsed = deleteSchema.safeParse(body);
    if (!parsed.success || (!parsed.data.anonymousId && !parsed.data.email)) {
      return NextResponse.json(
        { error: "Provide an anonymousId or email to delete associated records." },
        { status: 400 }
      );
    }

    const supabase = createSupabaseAdminClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Database is not configured." },
        { status: 503 }
      );
    }

    let deletedCount = 0;

    if (parsed.data.anonymousId) {
      const cleanId = sanitizeText(parsed.data.anonymousId, 80);
      const { data } = await supabase
        .from("visitors")
        .delete()
        .eq("anonymous_id", cleanId)
        .select("id");
      deletedCount += data?.length || 0;
    }

    if (parsed.data.email) {
      const cleanEmail = sanitizeText(parsed.data.email, 254).toLowerCase();
      const { data } = await supabase
        .from("visitors")
        .delete()
        .ilike("email", cleanEmail)
        .select("id");
      deletedCount += data?.length || 0;
    }

    return NextResponse.json({
      ok: true,
      deletedCount,
      message:
        deletedCount > 0
          ? "Your visitor data has been permanently removed."
          : "No stored visitor records matched your request.",
    });
  } catch {
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
