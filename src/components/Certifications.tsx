"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, BadgeCheck, Cloud, Shield, Terminal } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const categories = ["All", "ServiceNow", "AI & Cloud", "Security & Systems", "Development"] as const;

export function Certifications() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");

  const items =
    filter === "All"
      ? portfolioData.certifications
      : portfolioData.certifications.filter((c) => c.category === filter);

  return (
    <section id="certifications" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#A452A1]">
            06 · Certifications
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Credentials &amp; Continuous Learning.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#D5C5DC]/75 sm:text-base">
            Enterprise platform certifications, cloud programs, and intensive technical
            credentials across ServiceNow, AI, databases, and cybersecurity.
          </p>
        </motion.div>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                filter === cat
                  ? "bg-gradient-to-r from-[#5521A0] to-[#A452A1] text-white"
                  : "border border-[#D5C5DC]/15 bg-[#291153]/30 text-[#D5C5DC]/75 hover:border-[#A452A1]/50 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((cert, idx) => {
            const Icon =
              cert.category === "ServiceNow"
                ? BadgeCheck
                : cert.category === "AI & Cloud"
                ? Cloud
                : cert.category === "Security & Systems"
                ? Shield
                : Terminal;

            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: (idx % 6) * 0.04 }}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#A452A1]/35 bg-[#291153]/60 text-[#A452A1]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex flex-wrap justify-end gap-1.5">
                      {cert.year && (
                        <span className="rounded-full border border-[#D5C5DC]/15 bg-[#06020B]/70 px-2.5 py-0.5 font-mono text-[10px] text-[#D5C5DC]">
                          {cert.year}
                        </span>
                      )}
                      {cert.badgeNote && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#A452A1]/40 bg-[#5521A0]/35 px-2.5 py-0.5 font-mono text-[10px] text-white">
                          <Award className="h-3 w-3 text-[#A452A1]" />
                          {cert.badgeNote}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 text-base font-semibold leading-snug text-white">
                    {cert.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#D5C5DC]/75">
                    {cert.issuer}
                  </p>
                </div>

                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block font-mono text-xs text-[#A452A1] hover:underline"
                  >
                    Verify Credential →
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
