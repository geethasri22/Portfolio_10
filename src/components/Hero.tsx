"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface HeroProps {
  openToOpportunities?: boolean;
  customHeadline?: string | null;
}

export function Hero({
  openToOpportunities = portfolioData.identity.openToOpportunities,
  customHeadline,
}: HeroProps) {
  const roles = portfolioData.identity.rotatingRoles;
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [roles.length]);

  const activeHeadline = customHeadline || portfolioData.identity.headline;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-28 sm:pt-32"
    >
      {/* Subtle geometric orbital rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[780px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#5521A0]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#A452A1]/15"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          {/* Open to opportunities status */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            {openToOpportunities && (
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#A452A1]/40 bg-[#291153]/60 px-4 py-1.5 text-xs font-medium tracking-wide text-white shadow-[0_0_24px_rgba(164,82,161,0.25)] backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                {portfolioData.identity.opportunityStatusText}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D5C5DC]/15 bg-[#06020B]/70 px-3.5 py-1.5 font-mono text-[11px] text-[#D5C5DC]/80">
              <Sparkles className="h-3 w-3 text-[#A452A1]" />
              B.Tech CSE (AI &amp; ML) · 2023–2027
            </span>
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#A452A1]">
            {activeHeadline}
          </p>

          <h1 className="font-serif text-5xl font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[4.5rem]">
            <span className="text-gradient-aurora">
              {portfolioData.identity.heroGreeting}
            </span>
          </h1>

          <h2 className="mt-4 font-serif text-2xl font-medium italic text-[#D5C5DC]/95 sm:text-3xl lg:text-[2.15rem]">
            {portfolioData.identity.heroTagline}
          </h2>

          {/* Rotating Focus Area */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-sm sm:text-base">
            <span className="text-[#D5C5DC]/65">Focusing on</span>
            <div className="relative inline-flex h-8 min-w-[230px] items-center overflow-hidden rounded-lg border border-[#A452A1]/35 bg-[#291153]/45 px-3.5">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[roleIndex]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="font-mono text-xs font-medium tracking-wide text-white sm:text-sm"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D5C5DC]/80 sm:text-lg">
            {portfolioData.identity.heroDescription}
          </p>

          {/* Primary Actions */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#5521A0] via-[#A452A1] to-[#A9403E] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_35px_rgba(164,82,161,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_45px_rgba(164,82,161,0.55)]"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href={portfolioData.identity.resumePath}
              download={portfolioData.identity.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D5C5DC]/25 bg-[#291153]/45 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A452A1]/70 hover:bg-[#5521A0]/40"
            >
              <Download className="h-4 w-4 text-[#A452A1]" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D5C5DC]/15 bg-transparent px-5 py-3.5 text-sm font-semibold text-[#D5C5DC] transition-all duration-300 hover:border-[#D5C5DC]/40 hover:bg-[#291153]/30 hover:text-white"
            >
              Let&apos;s Connect
            </a>
          </div>

          {/* Direct Links & Contact Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-3 pt-2 text-xs text-[#D5C5DC]/75 sm:gap-4">
            <a
              href={portfolioData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5C5DC]/10 bg-[#291153]/25 px-3 py-2 transition hover:border-[#A452A1]/50 hover:text-white"
            >
              <Github className="h-3.5 w-3.5 text-[#A452A1]" />
              GitHub
            </a>
            <a
              href={portfolioData.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5C5DC]/10 bg-[#291153]/25 px-3 py-2 transition hover:border-[#A452A1]/50 hover:text-white"
            >
              <Linkedin className="h-3.5 w-3.5 text-[#A452A1]" />
              LinkedIn
            </a>
            <a
              href={`mailto:${portfolioData.contact.email}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5C5DC]/10 bg-[#291153]/25 px-3 py-2 transition hover:border-[#A452A1]/50 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#A452A1]" />
              {portfolioData.contact.email}
            </a>
            <a
              href={`tel:${portfolioData.contact.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5C5DC]/10 bg-[#291153]/25 px-3 py-2 transition hover:border-[#A452A1]/50 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#A452A1]" />
              {portfolioData.contact.phone}
            </a>
          </div>
        </motion.div>

        {/* Right Editorial Portrait Placeholder Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md">
            {/* Soft aura behind frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#5521A0]/40 via-[#A452A1]/25 to-[#A9403E]/30 blur-2xl"
            />

            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-5 shadow-2xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.4rem] border border-[#D5C5DC]/15 bg-gradient-to-b from-[#291153]/70 via-[#120622] to-[#06020B]">
                {portfolioData.identity.portraitImagePath ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={portfolioData.identity.portraitImagePath}
                    alt={`${portfolioData.identity.professionalName} portrait`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-between p-6 text-center">
                    <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#D5C5DC]/50">
                      <span>Portrait Slot</span>
                      <span>GSS · 2027</span>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-[#A452A1]/50 bg-gradient-to-br from-[#291153] via-[#5521A0]/50 to-[#602A3A]/50 shadow-[0_0_50px_rgba(164,82,161,0.35)]">
                        <span className="font-serif text-4xl font-semibold tracking-widest text-white">
                          {portfolioData.identity.initials}
                        </span>
                      </div>
                      <p className="mt-5 font-serif text-xl font-medium text-white">
                        {portfolioData.identity.professionalName}
                      </p>
                      <p className="mt-1 text-xs text-[#D5C5DC]/70">
                        {portfolioData.education.specialization}
                      </p>
                    </div>

                    <div className="w-full rounded-xl border border-dashed border-[#A452A1]/40 bg-[#06020B]/60 px-3.5 py-2.5 text-[11px] leading-relaxed text-[#D5C5DC]/65">
                      <span className="font-medium text-[#D5C5DC]">
                        Photo Placeholder:
                      </span>{" "}
                      Add your portrait at{" "}
                      <code className="font-mono text-[#A452A1]">
                        public/images/portrait.jpg
                      </code>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom editorial caption */}
              <div className="mt-4 flex items-center justify-between px-1">
                <div>
                  <p className="text-sm font-semibold text-white">
                    {portfolioData.identity.fullName}
                  </p>
                  <p className="text-xs text-[#D5C5DC]/65">
                    SRGEC · CGPA {portfolioData.education.cgpa}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-lg border border-[#A452A1]/30 bg-[#5521A0]/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#D5C5DC]">
                  <UserCheck className="h-3 w-3 text-[#A452A1]" />
                  Verified Profile
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
