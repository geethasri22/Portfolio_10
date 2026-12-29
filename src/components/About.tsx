"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, Cpu, GraduationCap, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface AboutProps {
  customCgpa?: string | null;
}

export function About({ customCgpa }: AboutProps) {
  const stats = portfolioData.about.stats.map((stat, idx) =>
    idx === 0 && customCgpa ? { ...stat, value: customCgpa } : stat
  );

  return (
    <section id="about" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#A452A1]">
            01 · About Me
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {portfolioData.about.heading}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative & Career Interests */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="space-y-5 lg:col-span-7"
          >
            {portfolioData.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-[#D5C5DC]/85 sm:text-[1.04rem]"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-4">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#A452A1]">
                Target Roles &amp; Career Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {portfolioData.about.careerInterests.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-[#5521A0]/50 bg-[#291153]/40 px-3.5 py-1.5 text-xs font-medium text-[#D5C5DC] transition hover:border-[#A452A1]/70 hover:text-white"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Profile Card & Accurate Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A452A1]/40 bg-[#5521A0]/25 px-3 py-1 font-mono text-[11px] text-[#D5C5DC]">
                    <GraduationCap className="h-3.5 w-3.5 text-[#A452A1]" />
                    Final-Year Undergraduate
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                    {portfolioData.identity.professionalName}
                  </h3>
                  <p className="mt-1 text-sm text-[#D5C5DC]/75">
                    {portfolioData.education.institution}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-4 border-t border-[#D5C5DC]/10 pt-4 text-xs text-[#D5C5DC]/75">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#A452A1]" />
                  {portfolioData.identity.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-[#A452A1]" />
                  AI &amp; ML Specialization
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {stats.map((stat, idx) => {
                const icons = [Award, GraduationCap, Cpu, Award];
                const Icon = icons[idx % icons.length] || Award;
                return (
                  <div
                    key={stat.label}
                    className="glass-panel glass-panel-hover rounded-2xl p-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-2xl font-semibold text-white sm:text-[1.7rem]">
                        {stat.value}
                      </span>
                      <Icon className="h-4 w-4 text-[#A452A1]" />
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-[#D5C5DC]">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#D5C5DC]/60">
                      {stat.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
