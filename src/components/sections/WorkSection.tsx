"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { LiquidGlassSurface } from "@/components/liquid-glass/LiquidGlassSurface";
import { useApp } from "@/components/providers/AppProviders";
import {
  PROJECTS,
  UI_COPY,
  t,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";

type FilterValue = "all" | ProjectCategory;

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: FilterValue[] = ["all", "production", "architecture", "private"];

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const { locale } = useApp();
  const [filter, setFilter] = useState<FilterValue>("all");

  const copy = UI_COPY.sections.work;

  const { flagshipProjects, ledgerProjects } = useMemo(() => {
    const filtered =
      filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    const flagships =
      filter === "all" || filter === "production"
        ? filtered.filter((p) => p.featured)
        : [];
    const ledger =
      flagships.length > 0 ? filtered.filter((p) => !p.featured) : filtered;
    return { flagshipProjects: flagships, ledgerProjects: ledger };
  }, [filter]);

  return (
    <section
      id="work"
      className="mx-auto w-full max-w-[1160px] scroll-mt-24 border-t border-hairline px-5 py-20 sm:px-8 md:py-28"
    >
      {/* Header + Apple Liquid Glass Segmented Control */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-tertiary">
            {copy.index} / {t(UI_COPY.nav.work, locale)}
          </p>
          <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.35rem]">
            {t(copy.title, locale)}
          </h2>
          <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-ink-secondary">
            {t(copy.subtitle, locale)}
          </p>
        </div>

        {/* Liquid Glass Segmented Filter Bar */}
        <LiquidGlassSurface
          variant="regular"
          radius={999}
          bezelWidth={13}
          className="max-w-full shrink-0 self-start md:self-auto"
        >
          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex items-center overflow-x-auto p-1"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt;
              return (
                <button
                  key={opt}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(opt)}
                  className={`relative cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active ? "text-ink" : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: "spring", stiffness: 460, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{
                        backgroundColor: "var(--glass-pill-active)",
                        boxShadow: "var(--glass-pill-shadow)",
                      }}
                    />
                  )}
                  {t(copy.filters[opt], locale)}
                </button>
              );
            })}
          </div>
        </LiquidGlassSurface>
      </div>

      {/* Asymmetric Flagship Systems (Top 2 Production Systems) */}
      {flagshipProjects.length > 0 && (
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {flagshipProjects.map((project, idx) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              className={`group flex cursor-pointer flex-col justify-between rounded-[24px] border border-hairline bg-surface p-6 transition-all duration-200 hover:border-hairline-strong sm:p-7 ${
                idx === 0 ? "lg:col-span-7" : "lg:col-span-5"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-tertiary">
                  <span className="flex items-center gap-2">
                    <span className="text-accent">{project.index}</span>
                    <span>·</span>
                    <span>{t(copy.flagship, locale)}</span>
                  </span>
                  <span>{project.year}</span>
                </div>

                {/* Authentic live application preview frame */}
                {project.image && (
                  <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-hairline bg-subtle">
                    <Image
                      src={project.image}
                      alt={project.imageAlt ? t(project.imageAlt, locale) : project.title}
                      fill
                      sizes={idx === 0 ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 42vw"}
                      className="scale-[1.015] object-cover object-left-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                    />
                  </div>
                )}

                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-ink transition-colors group-hover:text-accent">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink-secondary">
                  {t(project.subtitle, locale)}
                </p>

                <p className="mt-4 text-[14.5px] leading-[1.65] text-ink-secondary">
                  {t(project.summary, locale)}
                </p>

                {/* Crisp architectural flow line */}
                <div className="mt-5 flex flex-wrap items-center gap-1.5 border-y border-hairline py-3">
                  {project.diagramNodes.map((node, nodeIdx) => (
                    <React.Fragment key={node}>
                      <span className="font-mono text-[11px] text-ink">{node}</span>
                      {nodeIdx < project.diagramNodes.length - 1 && (
                        <ArrowRight
                          className="h-3 w-3 text-ink-tertiary"
                          strokeWidth={1.6}
                        />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink group-hover:text-accent">
                  <span>{t(copy.inspect, locale)}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>

                <div
                  className="flex items-center gap-3 font-mono text-[11px]"
                  onClick={(e) => e.stopPropagation()}
                >
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-accent hover:underline"
                    >
                      <span>{t(copy.liveBadge, locale)}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink hover:underline"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Editorial Engineering Ledger (Hairline rows — zero card-in-card soup) */}
      <div className="mt-10 border-t border-hairline">
        {ledgerProjects.map((project) => (
          <div
            key={project.id}
            role="button"
            tabIndex={0}
            onClick={() => onSelectProject(project)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectProject(project);
              }
            }}
            className="group grid cursor-pointer grid-cols-1 items-baseline gap-3 border-b border-hairline px-2 py-5 transition-colors hover:bg-surface sm:px-4 md:grid-cols-12 md:gap-4"
          >
            <div className="flex items-center justify-between md:col-span-4 md:block">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] text-ink-tertiary">
                  {project.index}
                </span>
                {project.image && (
                  <div className="relative hidden h-11 w-[74px] shrink-0 overflow-hidden rounded-lg border border-hairline bg-subtle sm:block">
                    <Image
                      src={project.image}
                      alt={project.imageAlt ? t(project.imageAlt, locale) : project.title}
                      fill
                      sizes="74px"
                      className="scale-[1.02] object-cover object-left-top transition-transform duration-300 group-hover:scale-[1.08]"
                    />
                  </div>
                )}
                <div>
                  <h3 className="text-[15.5px] font-semibold tracking-[-0.015em] text-ink transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-ink-tertiary">
                    {t(project.organization, locale)}
                  </p>
                </div>
              </div>
              <span className="font-mono text-[11px] text-ink-tertiary md:hidden">
                {project.year}
              </span>
            </div>

            <div className="md:col-span-5">
              <p className="text-[14px] leading-relaxed text-ink-secondary">
                {t(project.subtitle, locale)}
              </p>
              <p className="mt-1 font-mono text-[11px] text-ink-tertiary">
                {project.stack.slice(0, 4).join(" · ")}
              </p>
            </div>

            <div className="flex items-center justify-between md:col-span-3 md:justify-end md:gap-4">
              {project.visibility === "private" ? (
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-tertiary">
                  <Lock className="h-3 w-3" strokeWidth={1.7} />
                  {t(copy.privateBadge, locale)}
                </span>
              ) : (
                <span className="hidden font-mono text-[11px] text-ink-tertiary md:inline">
                  {project.year}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary transition-colors group-hover:text-accent">
                <span className="md:hidden">{t(copy.inspect, locale)}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
