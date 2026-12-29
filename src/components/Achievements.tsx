"use client";

import { motion } from "framer-motion";
import { Award, Medal, PenTool, Trophy, Users } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Achievements() {
  return (
    <section id="achievements" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#A452A1]">
            07 · Achievements &amp; Leadership
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Milestones &amp; Recognition.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#D5C5DC]/75 sm:text-base">
            Hackathon leadership, technical poster presentations, and communication
            honors earned alongside academic engineering work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {portfolioData.achievements.map((item, idx) => {
            const Icon =
              item.category === "Hackathon"
                ? Users
                : item.category === "Communication"
                ? PenTool
                : idx === 1
                ? Medal
                : Trophy;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#A452A1]/40 bg-gradient-to-br from-[#291153] to-[#602A3A]/70 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A452A1]/40 bg-[#291153]/60 px-3 py-1 font-mono text-xs font-medium text-white">
                    <Award className="h-3.5 w-3.5 text-[#A452A1]" />
                    {item.roleOrPlacement}
                  </span>
                </div>

                <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-[#A452A1]">
                  {item.context}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D5C5DC]/80">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
