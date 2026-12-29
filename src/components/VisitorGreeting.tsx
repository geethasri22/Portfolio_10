"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  MessageSquareHeart,
  Sparkles,
  X,
} from "lucide-react";
import { getAnonymousVisitorId } from "@/components/VisitorTracker";
import { TurnstileWidget } from "@/components/TurnstileWidget";

const DISMISSED_KEY = "gss_say_hello_dismissed";
const IDENTIFIED_KEY = "gss_say_hello_completed";

interface VisitorGreetingProps {
  enabled?: boolean;
}

export function VisitorGreeting({ enabled = true }: VisitorGreetingProps) {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [completed, setCompleted] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [reason, setReason] = useState("");
  const [consentGiven, setConsentGiven] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const isDismissed = window.sessionStorage.getItem(DISMISSED_KEY) === "1";
    const isAlreadyIdentified =
      window.localStorage.getItem(IDENTIFIED_KEY) === "1";

    if (isDismissed || isAlreadyIdentified) return;

    const timer = window.setTimeout(() => {
      setVisible(true);
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [enabled]);

  const handleSkip = () => {
    window.sessionStorage.setItem(DISMISSED_KEY, "1");
    setVisible(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim()) {
      setErrorMsg("Please enter your name or choose Skip.");
      return;
    }
    if (!consentGiven) {
      setErrorMsg("Please confirm consent to share your introduction.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/identify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          anonymousId: getAnonymousVisitorId(),
          name: name.trim(),
          email: email.trim(),
          organization: organization.trim(),
          reason: reason.trim(),
          visitedPage: window.location.pathname || "/",
          consentGiven: true,
          honeypot: honeypot,
          turnstileToken: turnstileToken || undefined,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Unable to save your greeting right now.");
        return;
      }

      window.localStorage.setItem(IDENTIFIED_KEY, "1");
      setCompleted(true);
      setTimeout(() => {
        setVisible(false);
      }, 2800);
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!enabled) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.35 }}
          aria-label="Optional visitor introduction"
          className="fixed bottom-4 right-4 z-40 w-[calc(100vw-2rem)] max-w-sm"
        >
          <div className="glass-panel rounded-2xl border-[#A452A1]/45 p-5 shadow-[0_20px_60px_rgba(6,2,11,0.9)]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#5521A0] to-[#A452A1] text-white">
                  <MessageSquareHeart className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#A452A1]">
                    Say Hello (Optional)
                  </p>
                  <p className="text-xs font-semibold text-white">
                    Welcome!
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Dismiss visitor greeting"
                onClick={handleSkip}
                className="rounded-lg p-1 text-[#D5C5DC]/60 transition hover:bg-[#291153]/60 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {completed ? (
              <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-950/35 p-3 text-xs text-emerald-200">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  Lovely to meet you, {name}! Thank you for exploring my portfolio.
                </span>
              </div>
            ) : !expanded ? (
              <div className="mt-3">
                <p className="text-xs leading-relaxed text-[#D5C5DC]/85">
                  Welcome! I&apos;d love to know who&apos;s exploring my work. Feel free
                  to say hello or skip anytime.
                </p>
                <div className="mt-4 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setExpanded(true)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5521A0] to-[#A452A1] px-3.5 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Say Hello
                  </button>
                  <button
                    type="button"
                    onClick={handleSkip}
                    className="rounded-xl border border-[#D5C5DC]/15 px-3.5 py-2 text-xs font-medium text-[#D5C5DC]/80 transition hover:border-[#A452A1]/50 hover:text-white"
                  >
                    Skip
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
                <input
                  type="text"
                  name="website_url"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="sr-only"
                  aria-hidden="true"
                />

                <div>
                  <label htmlFor="hello-name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="hello-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name *"
                    className="w-full rounded-xl border border-[#D5C5DC]/15 bg-[#06020B]/80 px-3 py-2 text-xs text-white placeholder-[#D5C5DC]/45 outline-none focus:border-[#A452A1]"
                  />
                </div>

                <div>
                  <label htmlFor="hello-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="hello-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email (optional)"
                    className="w-full rounded-xl border border-[#D5C5DC]/15 bg-[#06020B]/80 px-3 py-2 text-xs text-white placeholder-[#D5C5DC]/45 outline-none focus:border-[#A452A1]"
                  />
                </div>

                <div>
                  <label htmlFor="hello-org" className="sr-only">
                    Company or Organization
                  </label>
                  <input
                    id="hello-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Company / Organization (optional)"
                    className="w-full rounded-xl border border-[#D5C5DC]/15 bg-[#06020B]/80 px-3 py-2 text-xs text-white placeholder-[#D5C5DC]/45 outline-none focus:border-[#A452A1]"
                  />
                </div>

                <div>
                  <label htmlFor="hello-reason" className="sr-only">
                    Reason for visiting
                  </label>
                  <input
                    id="hello-reason"
                    type="text"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Reason for visiting (e.g. Hiring, Collaboration)"
                    className="w-full rounded-xl border border-[#D5C5DC]/15 bg-[#06020B]/80 px-3 py-2 text-xs text-white placeholder-[#D5C5DC]/45 outline-none focus:border-[#A452A1]"
                  />
                </div>

                <label className="flex items-start gap-2 pt-1 text-[11px] leading-snug text-[#D5C5DC]/75">
                  <input
                    type="checkbox"
                    checked={consentGiven}
                    onChange={(e) => setConsentGiven(e.target.checked)}
                    className="mt-0.5 rounded border-[#A452A1] accent-[#A452A1]"
                  />
                  <span>
                    I consent to share these details with Geetha Sri.{" "}
                    <Link href="/privacy" className="text-[#A452A1] underline">
                      Privacy Notice
                    </Link>
                  </span>
                </label>

                <TurnstileWidget
                  onVerify={(token) => setTurnstileToken(token)}
                  onExpire={() => setTurnstileToken("")}
                />

                {errorMsg && (
                  <p className="text-[11px] text-rose-300">{errorMsg}</p>
                )}

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#5521A0] to-[#A452A1] px-3.5 py-2 text-xs font-semibold text-white disabled:opacity-60"
                  >
                    {submitting ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      "Introduce Myself"
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleSkip}
                    className="rounded-xl border border-[#D5C5DC]/15 px-3 py-2 text-xs text-[#D5C5DC]/75 hover:text-white"
                  >
                    Skip
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
