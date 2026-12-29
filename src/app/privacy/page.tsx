"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { StarfieldBackground } from "@/components/StarfieldBackground";
import { getAnonymousVisitorId } from "@/components/VisitorTracker";

export default function PrivacyPage() {
  const [email, setEmail] = useState("");
  const [includeBrowserId, setIncludeBrowserId] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleDeleteRequest = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;

    const anonymousId = includeBrowserId ? getAnonymousVisitorId() : undefined;
    const cleanEmail = email.trim();

    if (!anonymousId && !cleanEmail) {
      setResult({
        type: "error",
        text: "Please either keep current browser deletion checked or enter your email address.",
      });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/privacy/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          anonymousId: anonymousId || undefined,
          email: cleanEmail || undefined,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setResult({
          type: "error",
          text: data.error || "Unable to process deletion request right now.",
        });
        return;
      }

      if (includeBrowserId && typeof window !== "undefined") {
        window.localStorage.removeItem("gss_portfolio_visitor_id");
        window.localStorage.removeItem("gss_visitor_id");
        window.localStorage.removeItem("gss_say_hello_completed");
        window.localStorage.removeItem("gss_visitor_identified");
        window.sessionStorage.removeItem("gss_portfolio_session_id");
        window.sessionStorage.removeItem("gss_say_hello_dismissed");
      }

      setResult({
        type: "success",
        text:
          data.message ||
          "Your associated visitor records have been permanently deleted.",
      });
      setEmail("");
    } catch {
      setResult({
        type: "error",
        text: "Network error while processing your request.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#06020B] px-5 py-16 text-[#D5C5DC] sm:px-8">
      <StarfieldBackground />

      <div className="relative z-10 mx-auto max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-[#D5C5DC]/15 bg-[#291153]/40 px-4 py-2 text-xs font-medium text-[#D5C5DC] transition hover:border-[#A452A1] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>

        <div className="glass-panel mt-8 rounded-3xl p-6 sm:p-10">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#A452A1]/40 bg-[#291153]/70 text-[#A452A1]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A452A1]">
                Transparency &amp; Consent
              </p>
              <h1 className="font-serif text-3xl font-semibold text-white sm:text-4xl">
                Privacy &amp; Visitor Data Control
              </h1>
            </div>
          </div>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#D5C5DC]/85">
            <section>
              <h2 className="font-serif text-xl font-semibold text-white">
                1. Privacy-Conscious Portfolio Analytics
              </h2>
              <p className="mt-2">
                When you browse this portfolio without submitting any forms, your
                visit is recorded strictly as an{" "}
                <strong className="text-white">anonymous session</strong> using a
                random browser-generated identifier. We record page/section views,
                high-level device and browser categories, referral hostnames, and
                approximate visit duration. We do{" "}
                <strong className="text-white">not</strong> use invasive browser
                fingerprinting, cross-site trackers, or third-party ad pixels, and
                we cannot know your name unless you voluntarily share it.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl font-semibold text-white">
                2. Voluntary Identification (&ldquo;Say Hello&rdquo;) &amp; Contact Form
              </h2>
              <p className="mt-2">
                If you choose to introduce yourself via the optional &ldquo;Say
                Hello&rdquo; greeting or submit the Contact Form, only the details
                you explicitly provide (such as Name, Email, Organization, Reason, or
                Message) are stored in a protected PostgreSQL database with Row Level
                Security (RLS) enabled. Access to visitor and enquiry records is
                restricted exclusively to Geetha Sri Singireddy.
              </p>
            </section>

            <section className="rounded-2xl border border-[#5521A0]/40 bg-[#120622]/80 p-5">
              <div className="flex items-center gap-2 text-white">
                <Lock className="h-4 w-4 text-[#A452A1]" />
                <h2 className="font-serif text-xl font-semibold">
                  3. Request Deletion of Your Visitor Data
                </h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#D5C5DC]/75">
                You may permanently remove your anonymous visit log and any
                voluntary introduction tied to this browser or your email address at
                any time.
              </p>

              <form onSubmit={handleDeleteRequest} className="mt-4 space-y-4">
                <label className="flex items-center gap-2.5 text-xs text-[#D5C5DC]">
                  <input
                    type="checkbox"
                    checked={includeBrowserId}
                    onChange={(e) => setIncludeBrowserId(e.target.checked)}
                    className="accent-[#A452A1]"
                  />
                  <span>
                    Delete visit &amp; greeting records associated with this browser
                  </span>
                </label>

                <div>
                  <label
                    htmlFor="privacy-email"
                    className="mb-1.5 block text-xs font-medium text-[#D5C5DC]"
                  >
                    Also delete records matching email (optional)
                  </label>
                  <input
                    id="privacy-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#D5C5DC]/15 bg-[#06020B]/80 px-4 py-2.5 text-sm text-white placeholder-[#D5C5DC]/40 outline-none focus:border-[#A452A1]"
                  />
                </div>

                {result && (
                  <div
                    role="status"
                    className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
                      result.type === "success"
                        ? "border-emerald-500/35 bg-emerald-950/35 text-emerald-200"
                        : "border-[#A9403E]/50 bg-[#602A3A]/35 text-rose-100"
                    }`}
                  >
                    {result.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#A9403E]" />
                    )}
                    <span>{result.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#A9403E]/60 bg-[#602A3A]/50 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#A9403E]/70 disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Trash2 className="h-4 w-4" />
                  )}
                  Delete My Visitor Data
                </button>
              </form>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
