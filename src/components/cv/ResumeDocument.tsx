"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { LiquidGlassSurface } from "@/components/liquid-glass/LiquidGlassSurface";
import { useApp } from "@/components/providers/AppProviders";
import { PROFILE } from "@/data/portfolio";
import { RESUME } from "@/data/resume";

const PDF_HREF = {
  es: "/CV-Lucas-Sebastian-Ramos-ES.pdf",
  en: "/CV-Lucas-Sebastian-Ramos-EN.pdf",
} as const;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-[1.15em]">
      <h2 className="mb-[0.45em] border-b border-[#111214]/20 pb-[0.15em] text-[1.17em] font-bold text-[#111214]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Entry({ title, detail, period }: { title: string; detail?: string; period: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <p>
        <span className="font-semibold text-[#111214]">{title}</span>
        {detail && <>, {detail}</>}
      </p>
      <span className="shrink-0 tabular-nums">{period}</span>
    </div>
  );
}

export function ResumeDocument() {
  const { locale, setLocale } = useApp();

  React.useEffect(() => {
    const lang = new URLSearchParams(window.location.search).get("lang");
    if (lang === "en" || lang === "es") setLocale(lang);
  }, [setLocale]);

  const data = RESUME[locale];
  const contact = [
    { label: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { label: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/[^+\d]/g, "")}` },
    { label: PROFILE.portfolioLabel, href: PROFILE.portfolioUrl },
    { label: PROFILE.linkedinLabel, href: PROFILE.linkedinUrl },
    { label: PROFILE.githubLabel, href: PROFILE.githubUrl },
  ];

  return (
    <div className="min-h-screen bg-canvas pb-16 pt-24 print:min-h-0 print:bg-white print:p-0">
      <div className="no-print pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
        <LiquidGlassSurface
          as="nav"
          aria-label={locale === "es" ? "Opciones del CV" : "Resume options"}
          variant="dock"
          radius={999}
          bezelWidth={14}
          className="pointer-events-auto w-full max-w-[794px]"
        >
          <div className="flex h-13 items-center justify-between gap-2 px-2.5">
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-ink transition-colors hover:bg-black/5 dark:hover:bg-white/10"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
              Portfolio
            </Link>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setLocale(locale === "es" ? "en" : "es")}
                className="h-9 cursor-pointer rounded-full px-3 text-sm font-medium text-ink transition-colors hover:bg-black/5 dark:hover:bg-white/10"
              >
                {locale === "es" ? "English" : "Español"}
              </button>
              <a
                href={PDF_HREF[locale]}
                download
                className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-accent px-3.5 text-sm font-medium text-accent-ink transition-colors hover:bg-[var(--accent-hover)]"
              >
                <Download aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                {locale === "es" ? "Descargar PDF" : "Download PDF"}
              </a>
            </div>
          </div>
        </LiquidGlassSurface>
      </div>

      {/* Always white paper, in both themes. Single column so ATS parsers read it in order. */}
      <main className="cv-sheet mx-auto w-full max-w-[794px] border-y border-hairline bg-white px-5 py-9 text-[#33373e] sm:rounded-2xl sm:border sm:px-14 sm:py-12">
        <header>
          <h1 className="text-[2.3em] font-bold leading-[1.15] tracking-[-0.02em] text-[#111214]">
            {PROFILE.name}
          </h1>
          <p className="text-[1.2em] font-medium text-[#111214]">{data.headline}</p>
          <p className="mt-[0.5em]">{PROFILE.cvLocation}</p>
          <ul className="flex flex-wrap gap-x-[1.3em]">
            {contact.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="whitespace-nowrap text-[#0058b0] hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </header>

        <p className="mt-[0.9em]">{data.summary}</p>

        <Section title={data.sections.experience}>
          <div className="space-y-[0.7em]">
            {data.experience.map((job) => (
              <div key={job.role}>
                <Entry title={job.role} detail={job.org} period={job.period} />
                <ul className="mt-[0.15em] list-disc space-y-[0.1em] pl-[1.3em]">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section title={data.sections.projects}>
          <div className="space-y-[0.45em]">
            {data.projects.map((project) => (
              <p key={project.name}>
                <span className="font-semibold text-[#111214]">{project.name}</span>
                {project.url && (
                  <>
                    {" ("}
                    <a href={project.url} className="text-[#0058b0] hover:underline">
                      {project.urlLabel}
                    </a>
                    )
                  </>
                )}
                . {project.description}
              </p>
            ))}
          </div>
        </Section>

        <Section title={data.sections.education}>
          <div className="space-y-[0.2em]">
            {data.education.map((edu) => (
              <Entry key={edu.degree} title={edu.degree} detail={edu.school} period={edu.period} />
            ))}
          </div>
        </Section>

        <Section title={data.sections.credentials}>
          <div className="space-y-[0.2em]">
            {data.credentials.map((cred) => (
              <div key={cred.name} className="flex items-baseline justify-between gap-4">
                <p>{cred.name}</p>
                <span className="shrink-0 tabular-nums">{cred.period}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section title={data.sections.skills}>
          <div className="space-y-[0.2em]">
            {data.skills.map((row) => (
              <p key={row.label}>
                <span className="font-semibold text-[#111214]">{row.label}: </span>
                {row.value}
              </p>
            ))}
          </div>
        </Section>
      </main>
    </div>
  );
}
