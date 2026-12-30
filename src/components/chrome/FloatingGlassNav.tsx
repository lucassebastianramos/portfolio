"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Briefcase,
  Command,
  FileText,
  FolderGit2,
  Layers,
  Mail,
  Moon,
  Sun,
} from "lucide-react";
import { LiquidGlassSurface } from "@/components/liquid-glass/LiquidGlassSurface";
import { useApp } from "@/components/providers/AppProviders";
import { PROFILE, UI_COPY, t } from "@/data/portfolio";

const NAV_SECTIONS = [
  { id: "work", key: "work" as const, icon: FolderGit2 },
  { id: "experience", key: "experience" as const, icon: Briefcase },
  { id: "specs", key: "specs" as const, icon: Layers },
  { id: "perspective", key: "perspective" as const, icon: null },
  { id: "contact", key: "contact" as const, icon: Mail },
];

export function FloatingGlassNav() {
  const { theme, toggleTheme, locale, setLocale, setCommandOpen } = useApp();
  const [activeSection, setActiveSection] = useState<string>("work");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionEls = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sectionEls.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Desktop & Top Mobile Floating Apple Liquid Glass Navigation Capsule */}
      <div className="no-print pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
        <LiquidGlassSurface
          as="nav"
          aria-label="Primary navigation"
          variant="dock"
          radius={999}
          bezelWidth={15}
          refractionStrength={scrolled ? 1.05 : 0.85}
          className="pointer-events-auto w-full max-w-[920px]"
        >
          <div className="flex h-13 items-center justify-between gap-2 px-2.5 sm:px-3.5">
            {/* Brand monogram */}
            <a
              href="#top"
              className="group flex items-center gap-2.5 rounded-full px-2.5 py-1.5 transition-colors hover:bg-black/5 dark:hover:bg-white/8"
            >
              <span className="font-mono text-xs font-semibold tracking-[0.14em] text-ink">
                {PROFILE.shortName}
              </span>
              <span className="hidden h-3.5 w-px bg-hairline sm:inline-block" />
              <span className="hidden text-xs font-medium text-ink-secondary lg:inline-block">
                Lucas S. Ramos
              </span>
            </a>

            {/* Center section links with spring-sliding active pill */}
            <div className="hidden items-center gap-0.5 md:flex">
              {NAV_SECTIONS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setActiveSection(item.id)}
                    className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
                      isActive ? "text-ink" : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 460, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-full"
                        style={{
                          backgroundColor: "var(--glass-pill-active)",
                          boxShadow: "var(--glass-pill-shadow)",
                        }}
                      />
                    )}
                    {t(UI_COPY.nav[item.key], locale)}
                  </a>
                );
              })}
            </div>

            {/* Right tactile controls */}
            <div className="flex items-center gap-1.5">
              {/* Bilingual ES / EN Segmented Switcher */}
              <div
                role="group"
                aria-label="Language switcher"
                className="relative flex items-center rounded-full border border-hairline bg-black/[0.03] p-0.5 dark:bg-white/[0.05]"
              >
                {(["es", "en"] as const).map((code) => {
                  const active = locale === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLocale(code)}
                      className={`relative cursor-pointer rounded-full px-2 py-1 font-mono text-[11px] font-medium uppercase transition-colors ${
                        active ? "text-ink" : "text-ink-tertiary hover:text-ink"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="lang-pill"
                          transition={{ type: "spring", stiffness: 500, damping: 36 }}
                          className="absolute inset-0 -z-10 rounded-full"
                          style={{
                            backgroundColor: "var(--glass-pill-active)",
                            boxShadow: "var(--glass-pill-shadow)",
                          }}
                        />
                      )}
                      {code}
                    </button>
                  );
                })}
              </div>

              {/* Light / Dark Appearance Switch */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={t(UI_COPY.command.toggleTheme, locale)}
                title={t(UI_COPY.command.toggleTheme, locale)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink/85 transition-colors hover:bg-black/6 hover:text-ink dark:hover:bg-white/12"
              >
                {theme === "light" ? (
                  <Moon className="h-3.5 w-3.5" strokeWidth={1.75} />
                ) : (
                  <Sun className="h-3.5 w-3.5" strokeWidth={1.75} />
                )}
              </button>

              {/* Spotlight Command Palette trigger */}
              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                aria-label="Open command palette"
                className="hidden h-8 cursor-pointer items-center gap-1 rounded-full border border-hairline px-2.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-ink-tertiary hover:text-ink sm:flex"
              >
                <Command className="h-3 w-3" strokeWidth={1.8} />
                <span>K</span>
              </button>

              {/* Direct link to 1-Page ATS CV */}
              <Link
                href="/cv"
                className="flex h-8 items-center gap-1.5 rounded-full bg-ink px-3 text-xs font-medium text-canvas transition-opacity hover:opacity-88"
              >
                <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>{t(UI_COPY.nav.cv, locale)}</span>
              </Link>
            </div>
          </div>
        </LiquidGlassSurface>
      </div>

      {/* Mobile Floating Bottom iOS-26 Liquid Glass Tab Dock */}
      <div className="no-print pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 md:hidden">
        <LiquidGlassSurface
          as="nav"
          aria-label="Mobile quick navigation"
          variant="dock"
          radius={999}
          bezelWidth={14}
          className="pointer-events-auto"
        >
          <div className="flex items-center gap-1 px-2 py-1.5">
            {NAV_SECTIONS.filter((s) => s.icon !== null).map((item) => {
              const Icon = item.icon!;
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors ${
                    isActive ? "text-ink" : "text-ink-secondary"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-nav-pill"
                      transition={{ type: "spring", stiffness: 460, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{
                        backgroundColor: "var(--glass-pill-active)",
                        boxShadow: "var(--glass-pill-shadow)",
                      }}
                    />
                  )}
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {isActive && <span>{t(UI_COPY.nav[item.key], locale)}</span>}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Spotlight"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink-secondary hover:text-ink"
            >
              <Command className="h-3.5 w-3.5" strokeWidth={1.8} />
            </button>
          </div>
        </LiquidGlassSurface>
      </div>
    </>
  );
}
