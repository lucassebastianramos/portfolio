"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Copy, FileText, Mail } from "lucide-react";
import { LiquidGlassSurface } from "@/components/liquid-glass/LiquidGlassSurface";
import { useApp } from "@/components/providers/AppProviders";
import { PROFILE, UI_COPY, t } from "@/data/portfolio";

export function ContactFooter() {
  const { locale, showToast } = useApp();
  const copy = UI_COPY.sections.contact;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(t(copy.emailCopied, locale));
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="mx-auto w-full max-w-[1160px] scroll-mt-24 border-t border-hairline px-5 pb-28 pt-20 sm:px-8 md:pb-16 md:pt-28"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-tertiary">
            {copy.index} / {t(copy.title, locale)}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.5rem] sm:leading-[1.1]">
            {t(copy.headline, locale)}
          </h2>
          <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-ink-secondary">
            {t(copy.subtitle, locale)}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              <Mail className="h-4 w-4" strokeWidth={1.8} />
              <span>{t(copy.sendEmail, locale)}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="cursor-pointer rounded-full"
            >
              <LiquidGlassSurface
                variant="regular"
                radius={999}
                bezelWidth={13}
                className="h-11 transition-transform hover:scale-[1.015] active:scale-[0.99]"
              >
                <span className="flex h-full items-center gap-2 px-5 text-sm font-medium text-ink">
                  <Copy className="h-3.5 w-3.5 text-ink-secondary" strokeWidth={1.8} />
                  <span className="font-mono text-xs">{PROFILE.email}</span>
                </span>
              </LiquidGlassSurface>
            </button>

            <Link
              href="/cv"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-hairline px-4 text-sm font-medium text-ink-secondary transition-colors hover:border-ink-tertiary hover:text-ink"
            >
              <FileText className="h-4 w-4" strokeWidth={1.75} />
              <span>{t(copy.openCv, locale)}</span>
            </Link>
          </div>
        </div>

        {/* Right directory links */}
        <div className="lg:col-span-5 lg:justify-self-end">
          <div className="flex flex-col gap-3 text-sm font-medium text-ink-secondary">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-between gap-8 border-b border-hairline pb-2.5 transition-colors hover:text-ink"
            >
              <span>GitHub</span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-tertiary group-hover:text-accent">
                @{PROFILE.githubHandle}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-between gap-8 border-b border-hairline pb-2.5 transition-colors hover:text-ink"
            >
              <span>LinkedIn</span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-tertiary group-hover:text-accent">
                in/lucas-sebastian-ramos
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>

            <Link
              href="/cv"
              className="group inline-flex items-center justify-between gap-8 border-b border-hairline pb-2.5 transition-colors hover:text-ink"
            >
              <span>{locale === "es" ? "Currículum (ATS 1 pág.)" : "Resume (ATS 1-page)"}</span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-tertiary group-hover:text-accent">
                /cv
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Colophon */}
      <div className="mt-16 flex flex-col justify-between gap-3 border-t border-hairline pt-6 font-mono text-[11px] text-ink-tertiary sm:flex-row sm:items-center">
        <span>© 2026 {PROFILE.name} · {t(PROFILE.location, locale)}</span>
        <span>{t(copy.footerNote, locale)}</span>
      </div>
    </footer>
  );
}
