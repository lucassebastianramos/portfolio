"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Lock, X } from "lucide-react";
import { LiquidGlassSurface } from "@/components/liquid-glass/LiquidGlassSurface";
import { useApp } from "@/components/providers/AppProviders";
import { UI_COPY, t, type ProjectItem } from "@/data/portfolio";

interface ProjectSheetProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectSheet({ project, onClose }: ProjectSheetProps) {
  const { locale, setScrollLocked } = useApp();

  useEffect(() => {
    setScrollLocked(Boolean(project));
    if (!project) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      setScrollLocked(false);
    };
  }, [project, onClose, setScrollLocked]);

  const copy = UI_COPY.sections.work;

  return (
    <AnimatePresence>
      {project && (
        <div
          className="no-print fixed inset-0 z-50 flex items-end justify-end sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          {/* Backdrop veil */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/32 backdrop-blur-[3px] dark:bg-black/60"
          />

          {/* Liquid Glass framed architectural inspection drawer */}
          <motion.div
            initial={{ opacity: 0, x: 32, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 24, y: 8 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 h-[88vh] w-full sm:h-full sm:max-w-[600px]"
          >
            <LiquidGlassSurface
              variant="regular"
              radius={26}
              bezelWidth={18}
              className="h-full w-full"
            >
              <div className="flex h-full flex-col">
                {/* Sticky glass top bar */}
                <div className="flex items-center justify-between border-b border-hairline px-6 py-4">
                  <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-tertiary">
                    <span>CASE {project.index}</span>
                    <span>·</span>
                    <span>{project.year}</span>
                    {project.visibility === "private" && (
                      <>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1 text-ink-secondary">
                          <Lock className="h-3 w-3" strokeWidth={1.8} />
                          {t(copy.privateBadge, locale)}
                        </span>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={t(copy.drawer.close, locale)}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-hairline text-ink-secondary transition-colors hover:border-ink-tertiary hover:text-ink"
                  >
                    <X className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </div>

                {/* Scrollable engineering breakdown */}
                <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                    {t(project.organization, locale)}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.75rem]">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] text-ink-secondary">
                    {t(project.subtitle, locale)}
                  </p>

                  {/* Real interface capture frame inside case study sheet */}
                  {project.image && (
                    <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-hairline bg-subtle">
                      <Image
                        src={project.image}
                        alt={project.imageAlt ? t(project.imageAlt, locale) : project.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 560px"
                        className="scale-[1.015] object-cover object-left-top"
                      />
                    </div>
                  )}

                  {/* System Topology Flow */}
                  <div className="mt-6 rounded-2xl border border-hairline bg-surface/85 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
                      {t(copy.drawer.topology, locale)}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {project.diagramNodes.map((node, idx) => (
                        <React.Fragment key={node}>
                          <span className="rounded-lg border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] font-medium text-ink">
                            {node}
                          </span>
                          {idx < project.diagramNodes.length - 1 && (
                            <ArrowRight
                              className="h-3 w-3 shrink-0 text-ink-tertiary"
                              strokeWidth={1.8}
                            />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Problem */}
                  <div className="mt-6 border-t border-hairline pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
                      {t(copy.drawer.problem, locale)}
                    </p>
                    <p className="mt-2 text-[14.5px] leading-[1.65] text-ink-secondary">
                      {t(project.problem, locale)}
                    </p>
                  </div>

                  {/* Architecture & Decisions */}
                  <div className="mt-5 border-t border-hairline pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
                      {t(copy.drawer.architecture, locale)}
                    </p>
                    <p className="mt-2 text-[14.5px] leading-[1.65] text-ink">
                      {t(project.architecture, locale)}
                    </p>
                  </div>

                  {/* Key Contributions */}
                  <div className="mt-5 border-t border-hairline pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
                      {t(copy.drawer.highlights, locale)}
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {project.highlights[locale].map((item) => (
                        <li
                          key={item}
                          className="grid grid-cols-[12px_1fr] gap-2.5 text-[14px] leading-[1.6] text-ink-secondary"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stack */}
                  <div className="mt-5 border-t border-hairline pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-tertiary">
                      {t(copy.drawer.stack, locale)}
                    </p>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-ink">
                      {project.stack.join(" · ")}
                    </p>
                  </div>
                </div>

                {/* Footer links */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline px-6 py-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-4 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
                      >
                        <span>{t(copy.liveLink, locale)}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.9} />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-hairline bg-surface px-4 text-xs font-medium text-ink transition-colors hover:border-ink-tertiary"
                      >
                        <span>{t(copy.repoLink, locale)}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                      </a>
                    )}
                    {!project.repoUrl && !project.liveUrl && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-tertiary">
                        <Lock className="h-3.5 w-3.5" strokeWidth={1.7} />
                        {t(copy.codePrivateNote, locale)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </LiquidGlassSurface>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
