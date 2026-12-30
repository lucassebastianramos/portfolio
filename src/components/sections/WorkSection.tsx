"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, ChevronRight, Lock } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { PROJECTS, UI_COPY, t, type ProjectCategory, type ProjectItem } from "@/data/portfolio";

type FilterValue = "all" | ProjectCategory;

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: FilterValue[] = ["all", "production", "other", "private"];

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const { locale } = useApp();
  const [filter, setFilter] = useState<FilterValue>("all");
  const copy = UI_COPY.sections.work;

  const visible = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const featured = visible.filter((p) => p.featured);
  const rest = visible.filter((p) => !p.featured);

  return (
    <section
      id="work"
      className="mx-auto w-full max-w-[1160px] scroll-mt-20 px-5 py-16 sm:px-8 md:py-24"
    >
      <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.5rem]">
        {t(copy.title, locale)}
      </h2>
      <p className="mt-3 max-w-[56ch] text-base leading-relaxed text-ink-secondary">
        {t(copy.subtitle, locale)}
      </p>

      <div
        role="group"
        aria-label={t(copy.filterLabel, locale)}
        className="-mx-5 mt-7 flex gap-1 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0"
      >
        {FILTER_OPTIONS.map((opt) => {
          const active = filter === opt;
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(opt)}
              className={`relative isolate h-9 shrink-0 cursor-pointer rounded-full px-3.5 text-sm font-medium outline-offset-[-2px]! transition-colors ${
                active ? "text-ink" : "text-ink-secondary hover:text-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="work-filter-pill"
                  transition={{ type: "spring", stiffness: 460, damping: 38 }}
                  className="absolute inset-0 -z-10 rounded-full bg-ink/8"
                />
              )}
              {t(copy.filters[opt], locale)}
            </button>
          );
        })}
      </div>

      {featured.length > 0 && (
        <div className="mt-9 grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-2">
          {featured.map((project) => (
            <article key={project.id} className="group relative">
              {project.image && (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-hairline bg-subtle">
                  <Image
                    src={project.image}
                    alt={project.imageAlt ? t(project.imageAlt, locale) : ""}
                    fill
                    sizes="(max-width: 1024px) 100vw, 550px"
                    className="object-cover object-left-top"
                  />
                </div>
              )}
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="cursor-pointer text-left after:absolute after:inset-0"
                  >
                    {project.title}
                  </button>
                </h3>
                <span className="shrink-0 text-sm tabular-nums text-ink-tertiary">{project.year}</span>
              </div>
              <p className="mt-2 text-base leading-[1.6] text-ink-secondary">
                {t(project.summary, locale)}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium">
                <span aria-hidden="true" className="text-accent">
                  {t(copy.open, locale)}
                </span>
                {[
                  { label: t(copy.liveLink, locale), href: project.liveUrl },
                  { label: t(copy.repoLink, locale), href: project.repoUrl },
                ].map(
                  (link) =>
                    link.href && (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 inline-flex items-center gap-1 py-1 text-ink-secondary hover:text-ink"
                      >
                        {link.label}
                        <span className="sr-only">: {project.title}</span>
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </a>
                    )
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      <ul className={`${featured.length > 0 ? "mt-14" : "mt-9"} border-t border-hairline`}>
        {rest.map((project) => (
          <li
            key={project.id}
            className="group relative grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-1 border-b border-hairline py-4 md:grid-cols-12"
          >
            <div className="md:col-span-5">
                <h3 className="text-base font-semibold tracking-[-0.01em] text-ink transition-colors group-hover:text-accent">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="cursor-pointer text-left after:absolute after:inset-0"
                  >
                    {project.title}
                  </button>
                </h3>
                <p className="text-sm text-ink-tertiary">{t(project.organization, locale)}</p>
            </div>
            <p className="col-start-1 text-[15px] text-ink-secondary md:col-span-5 md:col-start-auto">
              {t(project.subtitle, locale)}
            </p>
            <div className="col-start-2 row-span-2 row-start-1 flex items-center justify-end gap-3 text-sm tabular-nums text-ink-tertiary md:col-span-2 md:col-start-auto md:row-span-1 md:row-start-auto">
              {project.category === "private" && (
                <Lock aria-label={t(copy.codePrivateNote, locale)} className="h-3.5 w-3.5" strokeWidth={1.8} />
              )}
              <span className="hidden sm:inline">{project.year}</span>
              <ChevronRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
