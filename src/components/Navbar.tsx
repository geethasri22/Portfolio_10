"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#D5C5DC]/10 bg-[#06020B]/85 py-3 shadow-[0_10px_40px_rgba(6,2,11,0.75)] backdrop-blur-xl"
          : "bg-transparent py-5"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#home"
          onClick={() => handleNavClick("home")}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A452A1]/40 bg-gradient-to-br from-[#291153] via-[#5521A0]/60 to-[#602A3A]/50 font-serif text-lg font-bold tracking-wider text-white shadow-[0_0_24px_rgba(164,82,161,0.3)] transition-transform duration-300 group-hover:scale-105">
            {portfolioData.identity.initials}
          </span>
          <span className="hidden text-xs font-medium tracking-[0.2em] text-[#D5C5DC]/75 uppercase sm:inline-block">
            Geetha Sri
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-[#D5C5DC]/70 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[#5521A0] via-[#A452A1] to-[#A9403E]" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={portfolioData.identity.resumePath}
            download={portfolioData.identity.resumeFileName}
            className="hidden items-center gap-2 rounded-xl border border-[#A452A1]/50 bg-gradient-to-r from-[#291153]/90 to-[#5521A0]/80 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-[0_0_24px_rgba(85,33,160,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D5C5DC]/50 hover:shadow-[0_0_32px_rgba(164,82,161,0.5)] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Download Resume
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D5C5DC]/15 bg-[#291153]/40 text-white transition hover:border-[#A452A1]/60 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D5C5DC]/10 bg-[#06020B]/95 px-6 pb-8 pt-6 backdrop-blur-2xl lg:hidden">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => handleNavClick(link.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                      isActive
                        ? "border border-[#A452A1]/40 bg-[#291153]/60 text-white"
                        : "text-[#D5C5DC]/80 hover:bg-[#291153]/30 hover:text-white"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#A452A1]" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={portfolioData.identity.resumePath}
            download={portfolioData.identity.resumeFileName}
            onClick={() => setMobileOpen(false)}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5521A0] via-[#A452A1] to-[#602A3A] px-5 py-3.5 text-sm font-semibold text-white shadow-lg"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
