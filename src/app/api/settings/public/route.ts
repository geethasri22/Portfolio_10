import { NextResponse } from "next/server";
import { portfolioData } from "@/data/portfolio";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  const adminClient = createSupabaseAdminClient();
  if (!adminClient) {
    return NextResponse.json({
      open_to_opportunities: portfolioData.identity.openToOpportunities,
      visitor_greeting_enabled: true,
      custom_headline: portfolioData.identity.headline,
      custom_cgpa: portfolioData.education.cgpa,
      source: "static_default",
    });
  }

  const { data, error } = await adminClient
    .from("portfolio_settings")
    .select(
      "open_to_opportunities, visitor_greeting_enabled, custom_headline, custom_cgpa"
    )
    .eq("id", "default")
    .maybeSingle();

  if (error || !data) {
    return NextResponse.json({
      open_to_opportunities: portfolioData.identity.openToOpportunities,
      visitor_greeting_enabled: true,
      custom_headline: portfolioData.identity.headline,
      custom_cgpa: portfolioData.education.cgpa,
      source: "static_default",
    });
  }

  return NextResponse.json({
    open_to_opportunities: data.open_to_opportunities,
    visitor_greeting_enabled: data.visitor_greeting_enabled,
    custom_headline: data.custom_headline || portfolioData.identity.headline,
    custom_cgpa: data.custom_cgpa || portfolioData.education.cgpa,
    source: "database",
  });
}
