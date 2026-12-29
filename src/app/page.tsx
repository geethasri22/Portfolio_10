import { About } from "@/components/About";
import { Achievements } from "@/components/Achievements";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { StarfieldBackground } from "@/components/StarfieldBackground";
import { VisitorGreeting } from "@/components/VisitorGreeting";
import { VisitorTracker } from "@/components/VisitorTracker";
import { portfolioData } from "@/data/portfolio";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

async function getPublicPortfolioSettings() {
  const fallback = {
    openToOpportunities: portfolioData.identity.openToOpportunities,
    visitorGreetingEnabled: true,
    customHeadline: null as string | null,
    customCgpa: null as string | null,
  };

  try {
    const supabase = createSupabaseAdminClient();
    if (!supabase) return fallback;

    const { data, error } = await supabase
      .from("portfolio_settings")
      .select(
        "open_to_opportunities, visitor_greeting_enabled, custom_headline, custom_cgpa"
      )
      .eq("id", "default")
      .maybeSingle();

    if (error || !data) return fallback;

    return {
      openToOpportunities: data.open_to_opportunities ?? fallback.openToOpportunities,
      visitorGreetingEnabled:
        data.visitor_greeting_enabled ?? fallback.visitorGreetingEnabled,
      customHeadline: data.custom_headline || null,
      customCgpa: data.custom_cgpa || null,
    };
  } catch {
    return fallback;
  }
}

export default async function HomePage() {
  const settings = await getPublicPortfolioSettings();

  return (
    <div className="relative min-h-screen bg-[#06020B] text-[#D5C5DC]">
      <StarfieldBackground />
      <VisitorTracker />
      <Navbar />

      <main className="relative z-10">
        <Hero
          openToOpportunities={settings.openToOpportunities}
          customHeadline={settings.customHeadline}
        />
        <About customCgpa={settings.customCgpa} />
        <Skills />
        <Projects />
        <Experience />
        <Education customCgpa={settings.customCgpa} />
        <Certifications />
        <Achievements />
        <Contact />
      </main>

      <Footer />
      <VisitorGreeting enabled={settings.visitorGreetingEnabled} />
    </div>
  );
}
