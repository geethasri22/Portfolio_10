"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { getAnonymousVisitorId } from "@/components/VisitorTracker";
import { TurnstileWidget } from "@/components/TurnstileWidget";

export function Contact() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);
  const formStartedAtRef = useRef<number>(Date.now());

  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setStatusMessage(null);

    if (fullName.trim().length < 2) {
      setStatusMessage({
        type: "error",
        text: "Please enter your full name (at least 2 characters).",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatusMessage({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    if (subject.trim().length < 2) {
      setStatusMessage({
        type: "error",
        text: "Please provide a brief subject for your enquiry.",
      });
      return;
    }

    if (message.trim().length < 10) {
      setStatusMessage({
        type: "error",
        text: "Please write a message of at least 10 characters.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          organization: organization.trim(),
          subject: subject.trim(),
          message: message.trim(),
          anonymousId: getAnonymousVisitorId() || undefined,
          honeypot: honeypot,
          turnstileToken: turnstileToken || undefined,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        ownerNotified?: boolean;
        visitorAcknowledged?: boolean;
      };

      if (!response.ok || !data.ok) {
        setStatusMessage({
          type: "error",
          text:
            data.error ||
            "Unable to deliver your message right now. Please try emailing directly.",
        });
        return;
      }

      setStatusMessage({
        type: "success",
        text: `Thank you, ${fullName.trim()}! Your message has been saved${
          data.ownerNotified ? " and emailed to Geetha Sri" : ""
        }.${data.visitorAcknowledged ? " A confirmation email was sent to your inbox." : ""} I'll get back to you soon.`,
      });
      setFullName("");
      setEmail("");
      setOrganization("");
      setSubject("");
      setMessage("");
      setTurnstileToken("");
      setTurnstileReset((n) => n + 1);
      formStartedAtRef.current = Date.now();
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while sending your message. Please try again or use the direct Email button.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#A452A1]">
            08 · Contact
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {portfolioData.contact.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#D5C5DC]/80 sm:text-base">
            {portfolioData.contact.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* A. EMAIL */}
            <a
              href={`mailto:${portfolioData.contact.email}?subject=Portfolio%20Enquiry`}
              className="glass-panel glass-panel-hover flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#A452A1]/40 bg-[#291153]/60 text-[#A452A1]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#A452A1]">
                    Direct Email
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white break-all">
                    {portfolioData.contact.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D5C5DC]/60" />
            </a>

            {/* PHONE */}
            <a
              href={`tel:${portfolioData.contact.phone.replace(/\s+/g, "")}`}
              className="glass-panel glass-panel-hover flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#A452A1]/40 bg-[#291153]/60 text-[#A452A1]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#A452A1]">
                    Phone
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    {portfolioData.contact.phone}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D5C5DC]/60" />
            </a>

            {/* B. LINKEDIN */}
            <a
              href={portfolioData.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel glass-panel-hover flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#A452A1]/40 bg-[#291153]/60 text-[#A452A1]">
                  <Linkedin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#A452A1]">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    Geetha Sri Singireddy
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D5C5DC]/60" />
            </a>

            {/* GITHUB & LEETCODE */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href={portfolioData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover flex items-center gap-3 rounded-2xl p-4"
              >
                <Github className="h-5 w-5 text-[#A452A1]" />
                <div>
                  <p className="font-mono text-[10px] uppercase text-[#D5C5DC]/60">
                    GitHub
                  </p>
                  <p className="text-xs font-semibold text-white">geethasri22</p>
                </div>
              </a>

              <a
                href={portfolioData.contact.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel glass-panel-hover flex items-center gap-3 rounded-2xl p-4"
              >
                <Code2 className="h-5 w-5 text-[#A452A1]" />
                <div>
                  <p className="font-mono text-[10px] uppercase text-[#D5C5DC]/60">
                    LeetCode
                  </p>
                  <p className="text-xs font-semibold text-white">
                    singireddyGeethasri
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right: C. Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              {/* Honeypot field hidden from screen readers and human users */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="website_url">Website</label>
                <input
                  id="website_url"
                  name="website_url"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#D5C5DC]/80"
                  >
                    Full Name <span className="text-[#A9403E]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ananya Rao"
                    className="w-full rounded-xl border border-[#D5C5DC]/15 bg-[#06020B]/75 px-4 py-3 text-sm text-white placeholder-[#D5C5DC]/40 outline-none transition focus:border-[#A452A1] focus:ring-2 focus:ring-[#A452A1]/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#D5C5DC]/80"
                  >
                    Email Address <span className="text-[#A9403E]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-[#D5C5DC]/15 bg-[#06020B]/75 px-4 py-3 text-sm text-white placeholder-[#D5C5DC]/40 outline-none transition focus:border-[#A452A1] focus:ring-2 focus:ring-[#A452A1]/25"
                  />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-org"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#D5C5DC]/80"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="contact-org"
                    name="organization"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Optional"
                    className="w-full rounded-xl border border-[#D5C5DC]/15 bg-[#06020B]/75 px-4 py-3 text-sm text-white placeholder-[#D5C5DC]/40 outline-none transition focus:border-[#A452A1] focus:ring-2 focus:ring-[#A452A1]/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#D5C5DC]/80"
                  >
                    Subject <span className="text-[#A9403E]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Role, Internship, or Collaboration"
                    className="w-full rounded-xl border border-[#D5C5DC]/15 bg-[#06020B]/75 px-4 py-3 text-sm text-white placeholder-[#D5C5DC]/40 outline-none transition focus:border-[#A452A1] focus:ring-2 focus:ring-[#A452A1]/25"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#D5C5DC]/80"
                >
                  Message <span className="text-[#A9403E]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the opportunity, project, or conversation..."
                  className="w-full resize-none rounded-xl border border-[#D5C5DC]/15 bg-[#06020B]/75 px-4 py-3 text-sm text-white placeholder-[#D5C5DC]/40 outline-none transition focus:border-[#A452A1] focus:ring-2 focus:ring-[#A452A1]/25"
                />
              </div>

              <TurnstileWidget
                onVerify={(token) => setTurnstileToken(token)}
                onExpire={() => setTurnstileToken("")}
                resetTrigger={turnstileReset}
              />

              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                    statusMessage.type === "success"
                      ? "border-emerald-500/35 bg-emerald-950/35 text-emerald-200"
                      : "border-[#A9403E]/50 bg-[#602A3A]/35 text-rose-100"
                  }`}
                >
                  {statusMessage.type === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#A9403E]" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5521A0] via-[#A452A1] to-[#A9403E] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(164,82,161,0.35)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending Enquiry...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
