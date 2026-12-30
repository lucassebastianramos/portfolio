"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/components/providers/AppProviders";
import { EXPERIENCE, UI_COPY, t } from "@/data/portfolio";

export function ExperienceSection() {
  const { locale } = useApp();

  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-[1160px] scroll-mt-20 px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.5rem]">
          {t(UI_COPY.sections.experience.title, locale)}
        </h2>
        <Link href="/cv" className="text-[15px] font-medium text-accent hover:underline">
          {t(UI_COPY.hero.ctaCv, locale)}
        </Link>
      </div>

      <div className="mt-9 divide-y divide-hairline border-t border-hairline">
        {EXPERIENCE.map((item) => (
          <article key={item.id} className="grid grid-cols-1 gap-x-8 gap-y-3 py-7 md:grid-cols-12">
            <div className="text-[15px] text-ink-tertiary md:col-span-3">
              <p className="tabular-nums text-ink-secondary">{t(item.period, locale)}</p>
              <p>{t(item.location, locale)}</p>
            </div>
            <div className="md:col-span-9">
              <h3 className="text-lg font-semibold tracking-[-0.015em] text-ink">
                {t(item.role, locale)}
              </h3>
              <p className="text-base text-ink-secondary">{item.organization}</p>
              <ul className="mt-3 max-w-[68ch] list-disc space-y-1.5 pl-5 text-base leading-[1.6] text-ink-secondary marker:text-ink-tertiary">
                {item.bullets[locale].map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
