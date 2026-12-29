"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  Github,
  Layers,
  ShieldAlert,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { ProjectItem } from "@/types/portfolio";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const flagship = portfolioData.projects.find((p) => p.priority === "primary");
  const featured = portfolioData.projects.filter(
    (p) => p.priority === "featured"
  );
  const secondary = portfolioData.projects.filter(
    (p) => p.priority === "standard"
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#A452A1]">
            03 · Featured Projects
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Things I&apos;ve Built.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#D5C5DC]/75 sm:text-base">
            Applied AI systems, full-stack web products, and ServiceNow enterprise
            automations—engineered with clear architecture, real problem solving, and
            inspectable case studies.
          </p>
        </motion.div>

        {/* FLAGSHIP HERO PROJECT: PHISHSENSE-X */}
        {flagship && (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="glass-panel glass-panel-hover relative mb-10 overflow-hidden rounded-3xl border-[#A452A1]/35 p-6 sm:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#5521A0]/30 blur-[90px]"
            />

            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#5521A0] to-[#A452A1] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Flagship · {flagship.number}
                  </span>
                  <span className="rounded-full border border-[#D5C5DC]/15 bg-[#06020B]/70 px-3 py-1 font-mono text-[11px] text-[#D5C5DC]/80">
                    {flagship.category}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  {flagship.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#D5C5DC]/85">
                  {flagship.description}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#D5C5DC]/10 bg-[#06020B]/60 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#A9403E]">
                      Problem
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#D5C5DC]/80">
                      {flagship.problemStatement}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#D5C5DC]/10 bg-[#06020B]/60 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#A452A1]">
                      Solution
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#D5C5DC]/80">
                      {flagship.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {flagship.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#5521A0]/50 bg-[#291153]/50 px-3 py-1 font-mono text-[11px] text-[#D5C5DC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(flagship)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#5521A0] via-[#A452A1] to-[#602A3A] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
                  >
                    <FileText className="h-4 w-4" />
                    View Case Study
                  </button>
                  {flagship.githubUrl && (
                    <a
                      href={flagship.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#D5C5DC]/20 bg-[#291153]/40 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#A452A1]"
                    >
                      <Github className="h-4 w-4" />
                      GitHub Repository
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Architecture & Visual Preview Column */}
              <div className="flex flex-col justify-between gap-5 lg:col-span-5">
                <div className="rounded-2xl border border-[#D5C5DC]/15 bg-[#06020B]/75 p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#A452A1]">
                      5-Layer Detection Architecture
                    </span>
                    <Layers className="h-4 w-4 text-[#A452A1]" />
                  </div>
                  <div className="space-y-2.5">
                    {flagship.architectureSteps.map((step) => (
                      <div
                        key={step.label}
                        className="rounded-xl border border-[#291153] bg-[#120622]/90 px-3.5 py-2.5"
                      >
                        <p className="text-xs font-semibold text-white">
                          {step.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#D5C5DC]/70">
                          {step.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                  {flagship.evaluationNote && (
                    <p className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-950/20 px-3.5 py-2.5 text-[11px] leading-relaxed text-emerald-200/90">
                      {flagship.evaluationNote}
                    </p>
                  )}
                </div>

                {/* Replaceable Screenshot Frame */}
                <div className="rounded-2xl border border-dashed border-[#A452A1]/40 bg-[#291153]/20 px-4 py-4 text-center">
                  <p className="font-mono text-[11px] text-[#D5C5DC]/80">
                    {flagship.imagePlaceholderLabel}
                  </p>
                  <p className="mt-1 text-[11px] text-[#D5C5DC]/50">
                    Screenshot slot ready for your extension/dashboard capture
                  </p>
                </div>
              </div>
            </div>
          </motion.article>
        )}

        {/* FEATURED LARGE CARDS: DEAR DIARY AI & MENTO */}
        <div className="mb-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {featured.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#A452A1]">
                    {project.number} · {project.category}
                  </span>
                  {project.roleBadge && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A9403E]/50 bg-[#602A3A]/50 px-3 py-1 font-mono text-[11px] font-medium text-white">
                      <Users className="h-3 w-3 text-[#D5C5DC]" />
                      {project.roleBadge}
                    </span>
                  )}
                </div>

                {/* Visual Screenshot Slot */}
                <div className="mt-4 flex h-36 items-center justify-center rounded-2xl border border-dashed border-[#A452A1]/35 bg-gradient-to-br from-[#291153]/50 via-[#06020B]/80 to-[#602A3A]/30 p-4 text-center">
                  <div>
                    <Sparkles className="mx-auto h-5 w-5 text-[#A452A1]" />
                    <p className="mt-2 font-mono text-xs text-[#D5C5DC]/80">
                      {project.imagePlaceholderLabel}
                    </p>
                  </div>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-semibold text-white sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#D5C5DC]/80">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {project.features.slice(0, 4).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-[#D5C5DC]/75"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A452A1]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#D5C5DC]/12 bg-[#06020B]/60 px-2.5 py-1 font-mono text-[11px] text-[#D5C5DC]/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#D5C5DC]/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#5521A0]/70 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#A452A1]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  View Case Study
                </button>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#D5C5DC]/20 px-4 py-2.5 text-xs font-semibold text-[#D5C5DC] transition hover:border-[#A452A1] hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#A452A1]/50 bg-[#291153]/60 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#5521A0]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* SECONDARY PROJECT CARDS */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {secondary.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#A452A1]">
                    {project.number}
                  </span>
                  <span className="rounded-full border border-[#D5C5DC]/10 bg-[#06020B]/70 px-2.5 py-0.5 font-mono text-[10px] text-[#D5C5DC]/70">
                    {project.category}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#D5C5DC]/75">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#D5C5DC]/10 bg-[#291153]/40 px-2.5 py-0.5 font-mono text-[10px] text-[#D5C5DC]/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#D5C5DC]/10 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#291153] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[#5521A0]"
                >
                  Case Study
                </button>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#D5C5DC]/15 px-3 py-1.5 text-xs font-medium text-[#D5C5DC] transition hover:border-[#A452A1] hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* INTERACTIVE CASE STUDY MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#06020B]/85 p-4 backdrop-blur-lg"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border-[#A452A1]/40 p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#A452A1]">
                    {selectedProject.number} · {selectedProject.category}
                  </p>
                  <h3
                    id="case-study-title"
                    className="mt-2 font-serif text-2xl font-semibold text-white sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close case study"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl border border-[#D5C5DC]/15 bg-[#291153]/50 p-2 text-[#D5C5DC] transition hover:border-[#A452A1] hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#D5C5DC]/85 sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#D5C5DC]/10 bg-[#06020B]/70 p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#A9403E]">
                    Problem Statement
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#D5C5DC]/80 sm:text-sm">
                    {selectedProject.problemStatement}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#D5C5DC]/10 bg-[#06020B]/70 p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#A452A1]">
                    Implemented Solution
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#D5C5DC]/80 sm:text-sm">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              {/* Architecture Pipeline */}
              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#A452A1]">
                  System Architecture Flow
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {selectedProject.architectureSteps.map((step) => (
                    <div
                      key={step.label}
                      className="rounded-xl border border-[#5521A0]/40 bg-[#291153]/30 p-3"
                    >
                      <p className="text-xs font-semibold text-white">
                        {step.label}
                      </p>
                      <p className="mt-1 text-xs text-[#D5C5DC]/75">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#A452A1]">
                  Key Features
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-[#D5C5DC]/85 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A452A1]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#A452A1]">
                  Technology Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#5521A0]/50 bg-[#291153]/50 px-3 py-1 font-mono text-xs text-[#D5C5DC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#D5C5DC]/10 pt-5">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#5521A0] to-[#A452A1] px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    <Github className="h-4 w-4" />
                    View Source on GitHub
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                {selectedProject.liveDemoUrl && (
                  <a
                    href={selectedProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#A452A1]/60 bg-[#291153]/70 px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Verified Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
