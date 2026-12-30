"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GlassLensStage } from "@/components/sections/GlassLensStage";
import { useApp } from "@/components/providers/AppProviders";
import { PROFILE, UI_COPY, t, type ProjectItem } from "@/data/portfolio";

interface HeroSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function HeroSection({ onSelectProject }: HeroSectionProps) {
  const { locale } = useApp();

  return (
    <section
      id="top"
      className="mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-12 px-5 pb-20 pt-28 sm:px-8 md:pb-28 md:pt-36 lg:grid-cols-12 lg:gap-14"
    >
      <div className="lg:col-span-6">
        <h1 className="text-pretty text-[2.5rem] font-semibold leading-[1.07] tracking-[-0.035em] text-ink sm:text-[3.25rem] lg:text-[3.5rem]">
          {t(UI_COPY.hero.headline, locale)}
        </h1>

        <p className="mt-6 max-w-[54ch] text-[17px] leading-[1.6] text-ink-secondary">
          {t(UI_COPY.hero.lead, locale)}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex h-11 items-center rounded-full bg-accent px-5 text-[15px] font-medium text-accent-ink transition-colors hover:bg-[var(--accent-hover)]"
          >
            {t(UI_COPY.hero.ctaPrimary, locale)}
          </a>
          <Link
            href="/cv"
            className="inline-flex h-11 items-center rounded-full border border-hairline-strong px-5 text-[15px] font-medium text-ink transition-colors hover:border-ink-tertiary"
          >
            {t(UI_COPY.hero.ctaCv, locale)}
          </Link>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-ink-secondary">
          {[
            { label: "GitHub", href: PROFILE.githubUrl },
            { label: "LinkedIn", href: PROFILE.linkedinUrl },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 py-1 transition-colors hover:text-ink"
            >
              {link.label}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-ink-tertiary" strokeWidth={1.8} />
            </a>
          ))}
        </div>
      </div>

      <div className="lg:col-span-6">
        <GlassLensStage onSelectProject={onSelectProject} />
      </div>
    </section>
  );
}
