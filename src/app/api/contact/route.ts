import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  sendOwnerNotificationEmail,
  sendVisitorAcknowledgementEmail,
} from "@/lib/email";
import {
  getClientIp,
  hashIp,
  sanitizeText,
  verifyTurnstileToken,
} from "@/lib/security";

const contactSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters.").max(120),
  email: z.string().email("Please enter a valid email address.").max(254),
  organization: z.string().max(150).optional().or(z.literal("")),
  subject: z.string().min(2, "Please provide a subject.").max(200),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters.")
    .max(5000),
  anonymousId: z.string().max(80).optional(),
  honeypot: z.string().max(100).optional(),
  turnstileToken: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const ipHash = hashIp(clientIp);
    const rate = checkRateLimit(`contact:${ipHash}`, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many submissions. Please wait ${rate.retryAfterSeconds} seconds before sending another message.`,
        },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || "Invalid contact form input." },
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
            "Contact service database is not configured yet. Please configure Supabase environment variables or email Geetha directly.",
        },
        { status: 503 }
      );
    }

    const fullName = sanitizeText(parsed.data.fullName, 120);
    const email = sanitizeText(parsed.data.email, 254).toLowerCase();
    const organization = parsed.data.organization
      ? sanitizeText(parsed.data.organization, 150)
      : null;
    const subject = sanitizeText(parsed.data.subject, 200);
    const message = sanitizeText(parsed.data.message, 5000);
    const nowIso = new Date().toISOString();

    // Prevent accidental duplicate submissions within 2 minutes
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000).toISOString();
    const { data: recentDup } = await supabase
      .from("contact_messages")
      .select("id")
      .eq("email", email)
      .eq("subject", subject)
      .eq("message", message)
      .gte("created_at", twoMinutesAgo)
      .maybeSingle();

    if (recentDup) {
      return NextResponse.json(
        {
          error:
            "A similar message was just submitted. Please wait a moment before sending again.",
        },
        { status: 409 }
      );
    }

    let visitorId: string | null = null;
    if (parsed.data.anonymousId) {
      const { data: visitor } = await supabase
        .from("visitors")
        .select("id")
        .eq("anonymous_id", sanitizeText(parsed.data.anonymousId, 80))
        .maybeSingle();
      visitorId = visitor?.id ?? null;
    }

    const { data: savedMessage, error: insertErr } = await supabase
      .from("contact_messages")
      .insert({
        visitor_id: visitorId,
        full_name: fullName,
        email,
        organization,
        subject,
        message,
        status: "unread",
        ip_hash: ipHash,
        created_at: nowIso,
      })
      .select("id")
      .single();

    if (insertErr || !savedMessage) {
      return NextResponse.json(
        { error: "Unable to save your message. Please try again." },
        { status: 500 }
      );
    }

    await supabase.from("admin_notifications").insert({
      type: "contact_message",
      title: `New Enquiry: ${subject}`,
      body: `${fullName} (${email})${organization ? ` · ${organization}` : ""} sent a message.`,
      metadata: {
        messageId: savedMessage.id,
        fullName,
        email,
        organization,
        subject,
      },
      is_read: false,
    });

    const { data: settings } = await supabase
      .from("portfolio_settings")
      .select("email_notifications_enabled, auto_reply_enabled")
      .eq("id", "default")
      .maybeSingle();

    let ownerNotified = false;
    let visitorAcknowledged = false;

    if (settings?.email_notifications_enabled !== false) {
      const ownerRes = await sendOwnerNotificationEmail({
        kind: "contact_message",
        visitorName: fullName,
        visitorEmail: email,
        organization,
        visitedPage: "/#contact",
        subject,
        message,
        timestampIso: nowIso,
      });
      ownerNotified = ownerRes.sent;
    }

    if (settings?.auto_reply_enabled !== false) {
      const ackRes = await sendVisitorAcknowledgementEmail({
        visitorName: fullName,
        visitorEmail: email,
        subject,
      });
      visitorAcknowledged = ackRes.sent;
    }

    return NextResponse.json({
      ok: true,
      messageId: savedMessage.id,
      ownerNotified,
      visitorAcknowledged,
    });
  } catch {
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
