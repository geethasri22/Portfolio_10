import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendOwnerNotificationEmail } from "@/lib/email";
import {
  getClientIp,
  hashIp,
  parseBrowserCategory,
  parseDeviceCategory,
  sanitizeText,
  verifyTurnstileToken,
} from "@/lib/security";

const identifySchema = z.object({
  anonymousId: z.string().min(8).max(80),
  name: z.string().min(1, "Please enter your name.").max(120),
  email: z
    .string()
    .email("Please enter a valid email address.")
    .max(254)
    .optional()
    .or(z.literal("")),
  organization: z.string().max(150).optional().or(z.literal("")),
  reason: z.string().max(300).optional().or(z.literal("")),
  visitedPage: z.string().max(200).optional(),
  consentGiven: z.literal(true, {
    errorMap: () => ({ message: "Explicit consent is required to save your details." }),
  }),
  honeypot: z.string().max(100).optional(),
  turnstileToken: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const ipHash = hashIp(clientIp);
    const rate = checkRateLimit(`identify:${ipHash}`, 8, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many requests. Please wait ${rate.retryAfterSeconds} seconds and try again.`,
        },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = identifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || "Invalid submission." },
        { status: 400 }
      );
    }

    if (parsed.data.honeypot && parsed.data.honeypot.trim() !== "") {
      return NextResponse.json({ ok: true });
    }

    const turnstileOk = await verifyTurnstileToken(parsed.data.turnstileToken, clientIp);
    if (!turnstileOk) {
      return NextResponse.json(
        { error: "Spam verification failed. Please retry." },
        { status: 400 }
      );
    }

    const supabase = createSupabaseAdminClient();
    if (!supabase) {
      return NextResponse.json(
        {
          error:
            "Backend database is not configured yet. Please configure Supabase environment variables.",
        },
        { status: 503 }
      );
    }

    const nowIso = new Date().toISOString();
    const anonymousId = sanitizeText(parsed.data.anonymousId, 80);
    const name = sanitizeText(parsed.data.name, 120);
    const email = parsed.data.email ? sanitizeText(parsed.data.email, 254) : null;
    const organization = parsed.data.organization
      ? sanitizeText(parsed.data.organization, 150)
      : null;
    const reason = parsed.data.reason ? sanitizeText(parsed.data.reason, 300) : null;
    const visitedPage = sanitizeText(parsed.data.visitedPage || "/", 200);
    const userAgent = request.headers.get("user-agent");
    const deviceCategory = parseDeviceCategory(userAgent);
    const browserCategory = parseBrowserCategory(userAgent);

    const { data: existingVisitor } = await supabase
      .from("visitors")
      .select("id")
      .eq("anonymous_id", anonymousId)
      .maybeSingle();

    let visitorId: string;
    if (existingVisitor) {
      visitorId = existingVisitor.id;
      const { error: updateErr } = await supabase
        .from("visitors")
        .update({
          is_identified: true,
          name,
          email: email || null,
          organization: organization || null,
          reason: reason || null,
          consent_given: true,
          consent_at: nowIso,
          last_visit_at: nowIso,
          latest_page: visitedPage,
        })
        .eq("id", visitorId);

      if (updateErr) {
        return NextResponse.json({ error: "Failed to save visitor details." }, { status: 500 });
      }
    } else {
      const { data: created, error: insertErr } = await supabase
        .from("visitors")
        .insert({
          anonymous_id: anonymousId,
          first_visit_at: nowIso,
          last_visit_at: nowIso,
          total_visits: 1,
          is_identified: true,
          name,
          email: email || null,
          organization: organization || null,
          reason: reason || null,
          consent_given: true,
          consent_at: nowIso,
          device_category: deviceCategory,
          browser_category: browserCategory,
          latest_page: visitedPage,
        })
        .select("id")
        .single();

      if (insertErr || !created) {
        return NextResponse.json({ error: "Failed to create visitor record." }, { status: 500 });
      }
      visitorId = created.id;
    }

    await supabase.from("admin_notifications").insert({
      type: "identified_visitor",
      title: `New Identified Visitor: ${name}`,
      body: `${name}${organization ? ` (${organization})` : ""} introduced themselves${reason ? `: "${reason}"` : "."}`,
      metadata: {
        visitorId,
        name,
        email,
        organization,
        reason,
        visitedPage,
      },
      is_read: false,
    });

    const { data: settings } = await supabase
      .from("portfolio_settings")
      .select("email_notifications_enabled")
      .eq("id", "default")
      .maybeSingle();

    let emailResult = { sent: false as boolean };
    if (settings?.email_notifications_enabled !== false) {
      emailResult = await sendOwnerNotificationEmail({
        kind: "identified_visitor",
        visitorName: name,
        visitorEmail: email,
        organization,
        visitedPage,
        reason,
        timestampIso: nowIso,
      });
    }

    return NextResponse.json({
      ok: true,
      visitorId,
      emailNotified: emailResult.sent,
    });
  } catch {
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
