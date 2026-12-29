"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, FolderGit2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#A452A1]">
            04 · Experience &amp; Internships
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            My Professional Journey.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#D5C5DC]/75 sm:text-base">
            Hands-on internship experience building RAG pipelines, Generative AI assistants,
            and Responsible AI solutions.
          </p>
        </motion.div>

        <div className="relative ml-3 border-l border-[#5521A0]/60 pl-7 sm:ml-5 sm:pl-10">
          {portfolioData.experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative mb-10 last:mb-0"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[35px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#A452A1] bg-[#06020B] shadow-[0_0_16px_rgba(164,82,161,0.7)] sm:-left-[49px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              </span>

              <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#A452A1]">
                      <Briefcase className="h-3.5 w-3.5" />
                      {exp.type}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-white sm:text-3xl">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[#D5C5DC]">
                      {exp.organization}
                    </p>
                  </div>

                  {exp.duration && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A452A1]/40 bg-[#291153]/60 px-3.5 py-1.5 font-mono text-xs text-white">
                      <Calendar className="h-3.5 w-3.5 text-[#A452A1]" />
                      {exp.duration}
                    </span>
                  )}
                </div>

                {exp.projectTitle && (
                  <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#5521A0]/40 bg-[#06020B]/65 px-3.5 py-2 text-xs text-[#D5C5DC]">
                    <FolderGit2 className="h-4 w-4 shrink-0 text-[#A452A1]" />
                    <span>
                      <strong className="text-white">Project:</strong>{" "}
                      {exp.projectTitle}
                    </span>
                  </div>
                )}

                <p className="mt-4 text-sm leading-relaxed text-[#D5C5DC]/80 sm:text-base">
                  {exp.summary}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#D5C5DC]/80 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A452A1]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#D5C5DC]/12 bg-[#291153]/35 px-3 py-1 font-mono text-[11px] text-[#D5C5DC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
