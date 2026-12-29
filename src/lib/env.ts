export function getSupabasePublicEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || "";
  return {
    url,
    anonKey,
    configured:
      Boolean(url) &&
      Boolean(anonKey) &&
      !url.includes("your-project-ref") &&
      !anonKey.includes("your-supabase"),
  };
}

export function getSupabaseServiceEnv() {
  const { url, configured: publicConfigured } = getSupabasePublicEnv();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || "";
  return {
    url,
    serviceRoleKey,
    configured:
      publicConfigured &&
      Boolean(serviceRoleKey) &&
      !serviceRoleKey.includes("your-supabase"),
  };
}

export function getResendEnv() {
  const apiKey = process.env.RESEND_API_KEY?.trim() || "";
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Geetha Sri Portfolio <onboarding@resend.dev>";
  const contactEmail =
    process.env.CONTACT_EMAIL?.trim() || "singireddygeethasri@gmail.com";
  return {
    apiKey,
    fromEmail,
    contactEmail,
    configured: Boolean(apiKey) && !apiKey.includes("your_resend"),
  };
}

export function getAdminEmail(): string {
  return (
    process.env.ADMIN_EMAIL?.trim() ||
    process.env.CONTACT_EMAIL?.trim() ||
    "singireddygeethasri@gmail.com"
  ).toLowerCase();
}

export function getSiteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
    "http://localhost:3000"
  );
}
