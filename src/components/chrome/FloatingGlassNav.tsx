"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Briefcase,
  FolderGit2,
  Layers,
  Mail,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { LiquidGlassSurface } from "@/components/liquid-glass/LiquidGlassSurface";
import { useApp } from "@/components/providers/AppProviders";
import { UI_COPY, t } from "@/data/portfolio";

const NAV_SECTIONS = [
  { id: "work", key: "work" as const, icon: FolderGit2 },
  { id: "experience", key: "experience" as const, icon: Briefcase },
  { id: "specs", key: "specs" as const, icon: Layers },
  { id: "music", key: "music" as const, icon: null },
  { id: "contact", key: "contact" as const, icon: Mail },
];

export function FloatingGlassNav() {
  const { theme, toggleTheme, locale, setLocale, setCommandOpen } = useApp();
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current: string | null = null;
      for (const { id } of NAV_SECTIONS) {
        const el = document.getElementById(id);
        if (el && (atBottom || el.getBoundingClientRect().top <= window.innerHeight * 0.4)) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <>
      {/* Top navigation */}
      <div className="no-print pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
        <LiquidGlassSurface
          as="nav"
          aria-label={locale === "es" ? "Principal" : "Primary"}
          variant="dock"
          radius={999}
          bezelWidth={15}
          className="pointer-events-auto w-full max-w-[920px]"
        >
          <div className="flex h-13 items-center justify-between gap-1 px-2 sm:gap-2 sm:px-3.5">
            {/* Name */}
            <a
              href="#top"
              className="flex items-center rounded-full px-2 py-2 sm:px-2.5 transition-colors hover:bg-black/5 dark:hover:bg-white/8"
            >
              <span className="whitespace-nowrap text-sm font-semibold tracking-[-0.01em] text-ink">
                Lucas Ramos
              </span>
            </a>

            {/* Section links */}
            <div className="hidden items-center gap-0.5 md:flex">
              {NAV_SECTIONS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                      isActive ? "text-ink" : "text-ink/85 hover:text-ink"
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

            {/* Controls */}
            <div className="flex items-center gap-1 sm:gap-1.5">
              {/* Language */}
              <div
                role="group"
                aria-label={locale === "es" ? "Idioma" : "Language"}
                className="relative flex items-center rounded-full border border-hairline bg-black/[0.03] p-0.5 dark:bg-white/[0.05]"
              >
                {(["es", "en"] as const).map((code) => {
                  const active = locale === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setLocale(code)}
                      className={`relative cursor-pointer rounded-full px-2 py-1.5 text-xs font-medium uppercase transition-colors ${
                        active ? "text-ink" : "text-ink/75 hover:text-ink"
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

              {/* Appearance */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={t(UI_COPY.command.toggleTheme, locale)}
                title={t(UI_COPY.command.toggleTheme, locale)}
                className="flex h-9 w-8 cursor-pointer max-[359px]:hidden items-center justify-center rounded-full text-ink/85 transition-colors sm:w-9 hover:bg-black/6 hover:text-ink dark:hover:bg-white/12"
              >
                {theme === "light" ? (
                  <Moon className="h-3.5 w-3.5" strokeWidth={1.75} />
                ) : (
                  <Sun className="h-3.5 w-3.5" strokeWidth={1.75} />
                )}
              </button>

              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                aria-label={t(UI_COPY.command.label, locale)}
                className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full text-ink/85 transition-colors hover:bg-black/6 hover:text-ink sm:flex dark:hover:bg-white/12"
              >
                <Search className="h-4 w-4" strokeWidth={1.75} />
              </button>

              {/* Direct link to CV */}
              <Link
                href="/cv"
                className="flex h-9 items-center rounded-full bg-ink px-3 sm:px-3.5 text-sm font-medium text-canvas transition-opacity hover:opacity-88"
              >
                <span>{t(UI_COPY.nav.cv, locale)}</span>
              </Link>
            </div>
          </div>
        </LiquidGlassSurface>
      </div>

      {/* Mobile tab bar */}
      <div className="no-print pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 md:hidden">
        <LiquidGlassSurface
          as="nav"
          aria-label={locale === "es" ? "Secciones" : "Sections"}
          variant="dock"
          radius={999}
          bezelWidth={14}
          className="pointer-events-auto"
        >
          <div className="flex items-center px-1 py-1">
            {NAV_SECTIONS.filter((s) => s.icon !== null).map((item) => {
              const Icon = item.icon!;
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-label={t(UI_COPY.nav[item.key], locale)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors ${
                    isActive ? "text-ink" : "text-ink/85"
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
                  <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                  {isActive && <span>{t(UI_COPY.nav[item.key], locale)}</span>}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label={t(UI_COPY.command.label, locale)}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-ink/85 hover:text-ink"
            >
              <Search className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>
        </LiquidGlassSurface>
      </div>
    </>
  );
}
