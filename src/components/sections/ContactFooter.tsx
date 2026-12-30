"use client";

import React from "react";
import Link from "next/link";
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

  const linkClass = "py-1 transition-colors hover:text-ink";

  return (
    <footer
      id="contact"
      className="mx-auto w-full max-w-[1160px] scroll-mt-20 px-5 pb-28 pt-16 sm:px-8 md:pb-12 md:pt-24"
    >
      <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.5rem]">
        {t(copy.title, locale)}
      </h2>
      <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.6] text-ink-secondary">
        {t(copy.subtitle, locale)}
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex h-11 items-center rounded-full bg-accent px-5 text-[15px] font-medium text-accent-ink transition-colors hover:bg-[var(--accent-hover)]"
        >
          {t(copy.sendEmail, locale)}
        </a>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex h-11 cursor-pointer items-center rounded-full border border-hairline-strong px-5 text-[15px] font-medium text-ink transition-colors hover:border-ink-tertiary"
        >
          {t(copy.copyEmail, locale)}
        </button>
      </div>

      <div className="mt-20 flex flex-col justify-between gap-4 border-t border-hairline pt-6 text-[15px] text-ink-tertiary sm:flex-row sm:items-center">
        <p>{PROFILE.name}, Buenos Aires</p>
        <div className="flex flex-wrap gap-x-6">
          <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            GitHub
          </a>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            LinkedIn
          </a>
          <Link href="/cv" className={linkClass}>
            {t(UI_COPY.nav.cv, locale)}
          </Link>
        </div>
      </div>
    </footer>
  );
}
