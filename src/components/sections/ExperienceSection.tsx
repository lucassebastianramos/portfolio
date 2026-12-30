"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { EXPERIENCE, UI_COPY, t } from "@/data/portfolio";

export function ExperienceSection() {
  const { locale } = useApp();
  const copy = UI_COPY.sections.experience;

  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-[1160px] scroll-mt-24 border-t border-hairline px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Sticky left editorial header */}
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-tertiary">
            {copy.index} / {t(UI_COPY.nav.experience, locale)}
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.25rem]">
            {t(copy.title, locale)}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
            {t(copy.subtitle, locale)}
          </p>

          <Link
            href="/cv"
            className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent hover:underline"
          >
            <span>{t(UI_COPY.hero.ctaCv, locale)}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Right chronology ledger */}
        <div className="divide-y divide-hairline border-t border-hairline lg:col-span-8 lg:border-t-0">
          {EXPERIENCE.map((item) => (
            <article key={item.id} className="py-7 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">
                    {t(item.role, locale)}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-ink-secondary">
                    {item.organization}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="font-mono text-xs text-ink">{t(item.period, locale)}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-ink-tertiary">
                    {t(item.location, locale)}
                  </p>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5">
                {item.bullets[locale].map((bullet) => (
                  <li
                    key={bullet}
                    className="grid grid-cols-[12px_1fr] gap-2.5 text-[14.5px] leading-[1.65] text-ink-secondary"
                  >
                    <span className="mt-2.5 h-1 w-1 rounded-full bg-ink-tertiary" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 font-mono text-[11px] text-ink-tertiary">
                {item.stack.join(" · ")}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
