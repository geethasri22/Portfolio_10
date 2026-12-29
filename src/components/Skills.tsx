"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Atom,
  BarChart3,
  BookOpenCheck,
  Bot,
  Boxes,
  Braces,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Flame,
  FlaskConical,
  GitBranch,
  Github,
  HardDrive,
  HeartPulse,
  Layers,
  Leaf,
  MessageSquareText,
  Network,
  Palette,
  Send,
  Server,
  Settings2,
  Sparkles,
  Table,
  Terminal,
  Triangle,
  Wand2,
  Wind,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SkillCategory } from "@/types/portfolio";

const iconMap: Record<string, LucideIcon> = {
  Atom,
  BarChart3,
  BookOpenCheck,
  Bot,
  Boxes,
  Braces,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Flame,
  FlaskConical,
  GitBranch,
  Github,
  HardDrive,
  HeartPulse,
  Layers,
  Leaf,
  MessageSquareText,
  Network,
  Palette,
  Send,
  Server,
  Settings2,
  Sparkles,
  Table,
  Terminal,
  Triangle,
  Wand2,
  Wind,
  Workflow,
  Zap,
};

const categories: Array<"All" | SkillCategory> = [
  "All",
  "AI & Machine Learning",
  "Programming",
  "Web Development",
  "Frameworks & Libraries",
  "Databases",
  "Tools & Platforms",
];

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | SkillCategory>(
    "All"
  );

  const visibleSkills =
    selectedCategory === "All"
      ? portfolioData.skills
      : portfolioData.skills.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#A452A1]">
              02 · Technical Skills
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              My Technical Arsenal.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#D5C5DC]/75 sm:text-base">
              Languages, AI/ML disciplines, frameworks, databases, and cloud platforms
              I actively apply across academic research, internships, and full-stack builds.
            </p>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
                  active
                    ? "bg-gradient-to-r from-[#5521A0] to-[#A452A1] text-white shadow-[0_0_24px_rgba(164,82,161,0.4)]"
                    : "border border-[#D5C5DC]/15 bg-[#291153]/30 text-[#D5C5DC]/75 hover:border-[#A452A1]/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {visibleSkills.map((skill, idx) => {
            const Icon = iconMap[skill.iconName] || Sparkles;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: (idx % 8) * 0.03 }}
                className="glass-panel glass-panel-hover group relative overflow-hidden rounded-2xl p-4 sm:p-5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A452A1]/30 bg-[#291153]/60 text-[#D5C5DC] transition-colors group-hover:border-[#A452A1] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#A452A1]/80">
                    {skill.category.split(" ")[0]}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-semibold text-white sm:text-[0.95rem]">
                  {skill.name}
                </h3>
                <p className="mt-1 text-xs text-[#D5C5DC]/60">{skill.subtitle}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
