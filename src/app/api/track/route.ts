import { NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  getClientIp,
  hashIp,
  normalizeReferrer,
  parseBrowserCategory,
  parseDeviceCategory,
  sanitizeText,
} from "@/lib/security";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const trackSchema = z.object({
  anonymousId: z.string().min(8).max(80),
  sessionToken: z.string().min(8).max(80),
  pagePath: z.string().min(1).max(200).default("/"),
  section: z.string().max(80).optional(),
  referrer: z.string().max(400).optional(),
  durationSeconds: z.number().int().min(0).max(86400).optional(),
  recordPageView: z.boolean().optional().default(true),
});

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const ipHash = hashIp(clientIp);

  const rate = checkRateLimit(`track:${ipHash}`, 90, 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded." },
      { status: 429 }
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = trackSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid tracking payload." },
      { status: 400 }
    );
  }

  const adminClient = createSupabaseAdminClient();
  if (!adminClient) {
    return NextResponse.json(
      { tracked: false, reason: "Supabase is not configured." },
      { status: 202 }
    );
  }

  const ua = request.headers.get("user-agent");
  const deviceCategory = parseDeviceCategory(ua);
  const browserCategory = parseBrowserCategory(ua);
  const anonymousId = sanitizeText(parsed.data.anonymousId, 80);
  const sessionToken = sanitizeText(parsed.data.sessionToken, 80);
  const pagePath = sanitizeText(parsed.data.pagePath, 200) || "/";
  const section = parsed.data.section
    ? sanitizeText(parsed.data.section, 80)
    : null;
  const referrer = normalizeReferrer(parsed.data.referrer);
  const nowIso = new Date().toISOString();

  try {
    // 1. Find or create visitor by anonymous_id (race-safe)
    const { data: existingVisitor } = await adminClient
      .from("visitors")
      .select("id, total_visits")
      .eq("anonymous_id", anonymousId)
      .maybeSingle();

    let visitorId = existingVisitor?.id as string | undefined;

    if (!visitorId) {
      const { data: createdVisitor, error: insertVisitorErr } = await adminClient
        .from("visitors")
        .upsert(
          {
            anonymous_id: anonymousId,
            first_visit_at: nowIso,
            last_visit_at: nowIso,
            total_visits: 1,
            is_identified: false,
            device_category: deviceCategory,
            browser_category: browserCategory,
            latest_page: section ? `${pagePath}#${section}` : pagePath,
          },
          { onConflict: "anonymous_id", ignoreDuplicates: false }
        )
        .select("id")
        .single();

      if (insertVisitorErr || !createdVisitor) {
        return NextResponse.json(
          { error: "Failed to record visitor." },
          { status: 500 }
        );
      }
      visitorId = createdVisitor.id;
    } else {
      await adminClient
        .from("visitors")
        .update({
          last_visit_at: nowIso,
          device_category: deviceCategory,
          browser_category: browserCategory,
          latest_page: section ? `${pagePath}#${section}` : pagePath,
        })
        .eq("id", visitorId);
    }

    // 2. Find or create session (race-safe)
    const { data: existingSession } = await adminClient
      .from("visitor_sessions")
      .select("id, duration_seconds")
      .eq("session_token", sessionToken)
      .maybeSingle();

    let sessionId = existingSession?.id as string | undefined;

    if (!sessionId) {
      const { data: createdSession, error: sessionErr } = await adminClient
        .from("visitor_sessions")
        .upsert(
          {
            visitor_id: visitorId,
            session_token: sessionToken,
            started_at: nowIso,
            last_active_at: nowIso,
            duration_seconds: parsed.data.durationSeconds ?? 0,
            referrer,
            landing_page: pagePath,
            device_category: deviceCategory,
            browser_category: browserCategory,
          },
          { onConflict: "session_token", ignoreDuplicates: false }
        )
        .select("id")
        .single();

      if (!sessionErr && createdSession) {
        sessionId = createdSession.id;
      }

      // Increment total_visits on a fresh session for returning visitors
      if (existingVisitor) {
        await adminClient
          .from("visitors")
          .update({
            total_visits: (existingVisitor.total_visits || 1) + 1,
            last_visit_at: nowIso,
          })
          .eq("id", visitorId);
      }
    } else {
      const nextDuration = Math.max(
        existingSession?.duration_seconds || 0,
        parsed.data.durationSeconds ?? 0
      );
      await adminClient
        .from("visitor_sessions")
        .update({
          last_active_at: nowIso,
          duration_seconds: nextDuration,
        })
        .eq("id", sessionId);
    }

    // 3. Record page/section view if requested
    if (parsed.data.recordPageView) {
      await adminClient.from("page_views").insert({
        visitor_id: visitorId,
        session_id: sessionId || null,
        page_path: pagePath,
        section,
        referrer,
        viewed_at: nowIso,
      });
    }

    return NextResponse.json({
      tracked: true,
      visitorId,
      sessionId,
    });
  } catch {
    return NextResponse.json(
      { error: "Analytics tracking failed." },
      { status: 500 }
    );
  }
}
