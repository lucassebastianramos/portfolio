"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, FileText } from "lucide-react";
import { LiquidGlassSurface } from "@/components/liquid-glass/LiquidGlassSurface";
import { OpticalSpecimen } from "@/components/sections/OpticalSpecimen";
import { useApp } from "@/components/providers/AppProviders";
import { PROFILE, UI_COPY, t } from "@/data/portfolio";

export function HeroSection() {
  const { locale } = useApp();

  return (
    <section
      id="top"
      className="mx-auto w-full max-w-[1160px] px-5 pb-16 pt-28 sm:px-8 md:pb-24 md:pt-36"
    >
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial column (7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-tertiary">
            {t(UI_COPY.hero.eyebrow, locale)}
          </p>

          <h1 className="mt-5 text-[2.45rem] font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[3.4rem] md:text-[3.9rem]">
            {t(UI_COPY.hero.headlinePrefix, locale)}{" "}
            <span className="font-serif text-[1.08em] font-normal italic tracking-[-0.015em] text-accent">
              {t(UI_COPY.hero.headlineItalic, locale)}
            </span>
          </h1>

          <p className="mt-6 max-w-[56ch] text-[15.5px] leading-[1.68] text-ink-secondary sm:text-[16.5px]">
            {t(UI_COPY.hero.lead, locale)}
          </p>

          {/* Actions: one solid precision primary + one tactile Liquid Glass secondary */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              <span>{t(UI_COPY.hero.ctaPrimary, locale)}</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                strokeWidth={1.9}
              />
            </a>

            <Link href="/cv" className="inline-block">
              <LiquidGlassSurface
                variant="regular"
                radius={999}
                bezelWidth={13}
                className="h-11 transition-transform hover:scale-[1.015] active:scale-[0.99]"
              >
                <span className="flex h-full items-center gap-2 px-5 text-sm font-medium text-ink">
                  <FileText className="h-4 w-4 text-ink-secondary" strokeWidth={1.75} />
                  <span>{t(UI_COPY.hero.ctaCv, locale)}</span>
                </span>
              </LiquidGlassSurface>
            </Link>
          </div>

          {/* Direct verified profile anchors */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-ink-secondary">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 transition-colors hover:text-ink"
            >
              <span>GitHub</span>
              <span className="font-mono text-xs text-ink-tertiary">/@{PROFILE.githubHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-tertiary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 transition-colors hover:text-ink"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-tertiary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
            </a>
          </div>
        </motion.div>

        {/* Right signature optical specimen (5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <OpticalSpecimen />
        </motion.div>
      </div>

      {/* Architectural hairline summary bar — pure typography, zero icon-tile bloat */}
      <div className="mt-16 grid grid-cols-1 gap-6 border-t border-hairline pt-7 sm:grid-cols-3 md:mt-20">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
            {locale === "es" ? "Enfoque Actual" : "Current Focus"}
          </p>
          <p className="mt-1.5 text-sm font-medium text-ink">
            {locale === "es"
              ? "Python / Node.js · Automatización, SQL & Cloud OCI"
              : "Python / Node.js · Automation, SQL & OCI Cloud"}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
            {locale === "es" ? "Formación & Base" : "Education & Base"}
          </p>
          <p className="mt-1.5 text-sm font-medium text-ink">
            {locale === "es"
              ? "Ing. Informática (UADE · 1er año completo) · Buenos Aires"
              : "Computer Engineering (UADE · 2nd Year) · Buenos Aires"}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
            {locale === "es" ? "Acreditación" : "Credentials"}
          </p>
          <p className="mt-1.5 text-sm font-medium text-ink">
            {locale === "es"
              ? "Oracle OCI Certified · Premio Santander 2025"
              : "Oracle OCI Certified · Santander National Award 2025"}
          </p>
        </div>
      </div>
    </section>
  );
}
