"use client";

import { motion } from "framer-motion";
import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface EducationProps {
  customCgpa?: string | null;
}

export function Education({ customCgpa }: EducationProps) {
  const edu = portfolioData.education;
  const displayCgpa = customCgpa || edu.cgpa;

  return (
    <section id="education" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#A452A1]">
            05 · Education
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Academic Background.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-6 sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#A452A1]/20 blur-[90px]"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A452A1]/40 bg-[#291153]/60 px-3.5 py-1 font-mono text-xs text-white">
                  <Calendar className="h-3.5 w-3.5 text-[#A452A1]" />
                  {edu.duration}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#D5C5DC]/75">
                  <MapPin className="h-3.5 w-3.5 text-[#A452A1]" />
                  {edu.location}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-semibold text-white sm:text-3xl">
                {edu.institution}
              </h3>
              <p className="mt-2 text-base font-medium text-[#D5C5DC] sm:text-lg">
                {edu.degree}
              </p>
              <p className="mt-1 inline-flex items-center gap-2 text-sm text-[#A452A1]">
                <GraduationCap className="h-4 w-4" />
                Specialization: {edu.specialization}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-4">
              <div className="rounded-2xl border border-[#A452A1]/35 bg-[#06020B]/70 p-5 text-center">
                <Award className="mx-auto h-5 w-5 text-[#A452A1]" />
                <p className="mt-2 font-serif text-3xl font-semibold text-white">
                  {displayCgpa}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#D5C5DC]/70">
                  CGPA
                </p>
              </div>
              <div className="rounded-2xl border border-[#D5C5DC]/15 bg-[#06020B]/70 p-5 text-center">
                <p className="mt-7 font-serif text-3xl font-semibold text-white">
                  {edu.percentage}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#D5C5DC]/70">
                  {edu.semesterNote}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
