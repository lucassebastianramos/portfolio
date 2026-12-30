"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import {
  CREDENTIALS,
  EDUCATION,
  SPOKEN_LANGUAGES,
  TECH_SPECS,
  UI_COPY,
  t,
} from "@/data/portfolio";

export function SpecsSection() {
  const { locale } = useApp();
  const copy = UI_COPY.sections.specs;

  const rows = [
    ...TECH_SPECS.map((row) => ({ label: t(row.domain, locale), value: row.items.join(", ") })),
    { label: locale === "es" ? "Idiomas" : "Languages", value: t(SPOKEN_LANGUAGES, locale) },
  ];

  return (
    <section
      id="specs"
      className="mx-auto w-full max-w-[1160px] scroll-mt-20 px-5 py-16 sm:px-8 md:py-24"
    >
      <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.5rem]">
        {t(copy.title, locale)}
      </h2>

      <dl className="mt-9 divide-y divide-hairline border-y border-hairline">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-1 gap-x-8 gap-y-1 py-4 md:grid-cols-12">
            <dt className="text-base font-semibold text-ink md:col-span-3">{row.label}</dt>
            <dd className="text-base leading-[1.6] text-ink-secondary md:col-span-9">{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-14 grid grid-cols-1 gap-x-14 gap-y-12 lg:grid-cols-2">
        <div>
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">
            {t(copy.educationTitle, locale)}
          </h3>
          <ul className="mt-5 space-y-5">
            {EDUCATION.map((edu) => (
              <li key={edu.institution}>
                <p className="text-base font-medium text-ink">{t(edu.degree, locale)}</p>
                <p className="text-[15px] text-ink-secondary">{edu.institution}</p>
                <p className="text-[15px] tabular-nums text-ink-tertiary">
                  {t(edu.period, locale)}
                  {edu.note && <>. {t(edu.note, locale)}</>}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">
            {t(copy.credentialsTitle, locale)}
          </h3>
          <ul className="mt-5 space-y-5">
            {CREDENTIALS.map((cred) => (
              <li key={cred.title.en} className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-base font-medium leading-snug text-ink">
                    {t(cred.title, locale)}
                  </p>
                  <p className="mt-0.5 text-[15px] tabular-nums text-ink-tertiary">
                    {cred.issuer}, {cred.year}
                  </p>
                </div>
                {cred.verifyUrl && (
                  <a
                    href={cred.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-[15px] font-medium text-accent hover:underline"
                  >
                    {t(copy.verify, locale)}
                    <span className="sr-only">: {t(cred.title, locale)}</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
