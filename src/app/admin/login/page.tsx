"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Loader2,
  Lock,
  Mail,
} from "lucide-react";
import { StarfieldBackground } from "@/components/StarfieldBackground";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorParam = searchParams.get("error");
  const setupParam = searchParams.get("setup");

  const [email, setEmail] = useState("singireddygeethasri@gmail.com");
  const [password, setPassword] = useState("");
  const [authMode, setAuthMode] = useState<"password" | "magic">("password");
  const [loading, setLoading] = useState(false);
  const [supabaseReady, setSupabaseReady] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(
    errorParam === "unauthorized"
      ? {
          type: "error",
          text: "Your signed-in account is not authorized as the portfolio administrator.",
        }
      : setupParam === "required"
      ? {
          type: "error",
          text: "Supabase environment variables are not configured yet. Add them in .env.local to unlock the admin dashboard.",
        }
      : null
  );

  useEffect(() => {
    fetch("/api/health")
      .then((r) => r.json())
      .then(
        (d: {
          integrations?: { supabasePublicConfigured?: boolean };
        }) => {
          setSupabaseReady(Boolean(d.integrations?.supabasePublicConfigured));
        }
      )
      .catch(() => setSupabaseReady(false));
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setFeedback(null);

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setFeedback({
        type: "error",
        text: "Supabase is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
      });
      return;
    }

    setLoading(true);
    try {
      if (authMode === "password") {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) {
          setFeedback({ type: "error", text: error.message });
          return;
        }
        router.push("/admin");
        router.refresh();
      } else {
        const redirectTo = `${window.location.origin}/admin`;
        const { error } = await supabase.auth.signInWithOtp({
          email: email.trim(),
          options: { emailRedirectTo: redirectTo },
        });
        if (error) {
          setFeedback({ type: "error", text: error.message });
          return;
        }
        setFeedback({
          type: "success",
          text: "Magic sign-in link sent! Check your inbox and open the link to access /admin.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Authentication request failed. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel w-full max-w-md rounded-3xl border-[#A452A1]/40 p-7 sm:p-9">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#A452A1]/45 bg-gradient-to-br from-[#291153] to-[#5521A0] text-white">
          <Lock className="h-5 w-5" />
        </span>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A452A1]">
            Private Access
          </p>
          <h1 className="font-serif text-2xl font-semibold text-white">
            Portfolio Admin Console
          </h1>
        </div>
      </div>

      {supabaseReady === false && (
        <div className="mt-5 rounded-2xl border border-amber-500/35 bg-amber-950/30 p-4 text-xs leading-relaxed text-amber-100">
          <p className="font-semibold text-white">Setup Required</p>
          <p className="mt-1">
            Configure <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
            <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{" "}
            <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code> in{" "}
            <code className="font-mono">.env.local</code>, run{" "}
            <code className="font-mono">supabase/schema.sql</code>, and create your
            admin user in Supabase Auth.
          </p>
        </div>
      )}

      <div className="mt-6 flex rounded-xl border border-[#D5C5DC]/10 bg-[#06020B]/70 p-1">
        <button
          type="button"
          onClick={() => setAuthMode("password")}
          className={`flex-1 rounded-lg py-2 text-xs font-medium transition ${
            authMode === "password"
              ? "bg-[#5521A0] text-white"
              : "text-[#D5C5DC]/70 hover:text-white"
          }`}
        >
          Password Login
        </button>
        <button
          type="button"
          onClick={() => setAuthMode("magic")}
          className={`flex-1 rounded-lg py-2 text-xs font-medium transition ${
            authMode === "magic"
              ? "bg-[#5521A0] text-white"
              : "text-[#D5C5DC]/70 hover:text-white"
          }`}
        >
          Magic Link
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="admin-email"
            className="mb-1.5 block text-xs font-medium text-[#D5C5DC]"
          >
            Admin Email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#A452A1]" />
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#D5C5DC]/15 bg-[#06020B]/85 py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-[#A452A1]"
            />
          </div>
        </div>

        {authMode === "password" && (
          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-medium text-[#D5C5DC]"
            >
              Password
            </label>
            <div className="relative">
              <KeyRound className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#A452A1]" />
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your Supabase Auth password"
                className="w-full rounded-xl border border-[#D5C5DC]/15 bg-[#06020B]/85 py-3 pl-10 pr-4 text-sm text-white placeholder-[#D5C5DC]/35 outline-none focus:border-[#A452A1]"
              />
            </div>
          </div>
        )}

        {feedback && (
          <div
            role="alert"
            className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
              feedback.type === "success"
                ? "border-emerald-500/35 bg-emerald-950/35 text-emerald-200"
                : "border-[#A9403E]/50 bg-[#602A3A]/40 text-rose-100"
            }`}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#A9403E]" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5521A0] via-[#A452A1] to-[#A9403E] py-3.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-95 disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing In...
            </>
          ) : authMode === "password" ? (
            "Sign In to Admin Dashboard"
          ) : (
            "Send Magic Login Link"
          )}
        </button>
      </form>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#06020B] px-5 py-12 text-[#D5C5DC]">
      <StarfieldBackground />
      <div className="relative z-10 mb-6 w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#D5C5DC]/75 transition hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Public Portfolio
        </Link>
      </div>
      <div className="relative z-10 flex w-full justify-center">
        <Suspense
          fallback={
            <div className="glass-panel flex h-64 w-full max-w-md items-center justify-center rounded-3xl">
              <Loader2 className="h-6 w-6 animate-spin text-[#A452A1]" />
            </div>
          }
        >
          <AdminLoginForm />
        </Suspense>
      </div>
    </div>
  );
}
