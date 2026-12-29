import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[#D5C5DC]/10 bg-[#06020B]/90 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <div>
          <div className="flex items-center justify-center gap-2.5 sm:justify-start">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#A452A1]/40 bg-[#291153] font-serif text-sm font-bold text-white">
              {portfolioData.identity.initials}
            </span>
            <span className="font-serif text-lg font-medium text-white">
              {portfolioData.identity.professionalName}
            </span>
          </div>
          <p className="mt-2 text-xs text-[#D5C5DC]/60">
            &copy; {year} {portfolioData.identity.fullName}. Crafted with Next.js,
            TypeScript &amp; Supabase.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-[#D5C5DC]/75">
          <a
            href={portfolioData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            GitHub
          </a>
          <a
            href={portfolioData.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href={portfolioData.contact.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            LeetCode
          </a>
          <a
            href={`mailto:${portfolioData.contact.email}`}
            className="transition hover:text-white"
          >
            Email
          </a>
          <Link href="/privacy" className="text-[#A452A1] transition hover:underline">
            Privacy &amp; Data Control
          </Link>
        </div>
      </div>
    </footer>
  );
}
