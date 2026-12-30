"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { CREDENTIALS, EDUCATION, TECH_SPECS, UI_COPY, t } from "@/data/portfolio";

export function SpecsSection() {
  const { locale } = useApp();
  const copy = UI_COPY.sections.specs;

  return (
    <section
      id="specs"
      className="mx-auto w-full max-w-[1160px] scroll-mt-24 border-t border-hairline px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="max-w-[60ch]">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-tertiary">
          {copy.index} / {t(UI_COPY.nav.specs, locale)}
        </p>
        <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.35rem]">
          {t(copy.title, locale)}
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
          {t(copy.subtitle, locale)}
        </p>
      </div>

      {/* Apple Tech-Specs Style Engineering Matrix */}
      <div className="mt-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-tertiary">
          {t(copy.matrixTitle, locale)}
        </p>
        <div className="mt-4 divide-y divide-hairline border-y border-hairline">
          {TECH_SPECS.map((row) => (
            <div
              key={row.domain.en}
              className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:gap-6"
            >
              <div className="md:col-span-4">
                <h3 className="text-[15px] font-semibold text-ink">
                  {t(row.domain, locale)}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
                  {row.items.join("  ·  ")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education + Verified Credentials Split */}
      <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Education */}
        <div className="lg:col-span-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-tertiary">
            {t(copy.educationTitle, locale)}
          </p>
          <div className="mt-4 divide-y divide-hairline border-t border-hairline">
            {EDUCATION.map((edu) => (
              <div key={edu.institution} className="py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[15.5px] font-semibold text-ink">
                    {t(edu.degree, locale)}
                  </h3>
                  <span className="font-mono text-[11px] text-ink-tertiary">
                    {t(edu.period, locale)}
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-medium text-ink-secondary">
                  {edu.institution}
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-tertiary">
                  {t(edu.note, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* High-signal Honors & Verified Credentials (no 83-cert noise) */}
        <div className="lg:col-span-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-tertiary">
            {t(copy.credentialsTitle, locale)}
          </p>
          <div className="mt-4 divide-y divide-hairline border-t border-hairline">
            {CREDENTIALS.map((cred) => (
              <div
                key={cred.title.en}
                className="flex items-start justify-between gap-4 py-4"
              >
                <div>
                  <h3 className="text-[14.5px] font-medium leading-snug text-ink">
                    {cred.highlight && (
                      <span
                        aria-hidden="true"
                        className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle"
                      />
                    )}
                    {t(cred.title, locale)}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-ink-tertiary">
                    {cred.issuer} · {cred.year}
                  </p>
                </div>

                {cred.verifyUrl && (
                  <a
                    href={cred.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-accent hover:underline"
                  >
                    <span>{t(copy.verify, locale)}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
