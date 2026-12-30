"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Lock, X } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { useDialogFocus } from "@/lib/use-dialog-focus";
import { UI_COPY, t, type ProjectItem } from "@/data/portfolio";

interface ProjectSheetProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectSheet({ project, onClose }: ProjectSheetProps) {
  const { locale, setScrollLocked } = useApp();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const copy = UI_COPY.sections.work;

  useDialogFocus(dialogRef, Boolean(project), onClose);

  useEffect(() => {
    setScrollLocked(Boolean(project));
    return () => setScrollLocked(false);
  }, [project, setScrollLocked]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-end justify-end sm:p-3">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 dark:bg-black/60"
          />

          {/* Long-form reading surface: opaque on purpose, glass is reserved for controls */}
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-sheet-title"
            tabIndex={-1}
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-[90dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-surface shadow-2xl outline-none sm:h-full sm:max-w-[600px] sm:rounded-3xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t(copy.sheet.close, locale)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-subtle text-ink transition-colors hover:bg-hairline-strong"
            >
              <X aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.9} />
            </button>

            <div
              role="region"
              aria-labelledby="project-sheet-title"
              tabIndex={0}
              className="flex-1 overflow-y-auto overscroll-contain px-6 pb-8 pt-7 outline-offset-[-2px] sm:px-8"
            >
              <p className="pr-12 text-sm text-ink-tertiary">
                {t(project.organization, locale)}, {project.year}
              </p>
              <h2
                id="project-sheet-title"
                className="mt-1 pr-12 text-[1.75rem] font-semibold leading-tight tracking-[-0.025em] text-ink"
              >
                {project.title}
              </h2>
              <p className="mt-3 text-base leading-[1.6] text-ink-secondary">
                {t(project.summary, locale)}
              </p>

              {project.image && (
                <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-hairline bg-subtle">
                  <Image
                    src={project.image}
                    alt={project.imageAlt ? t(project.imageAlt, locale) : ""}
                    fill
                    sizes="(max-width: 640px) 100vw, 536px"
                    className="object-cover object-left-top"
                  />
                </div>
              )}

              {[
                { heading: copy.sheet.problem, body: t(project.problem, locale) },
                { heading: copy.sheet.build, body: t(project.build, locale) },
                { heading: copy.sheet.stack, body: project.stack.join(", ") },
              ].map((block) => (
                <section key={block.heading.en} className="mt-7">
                  <h3 className="text-base font-semibold text-ink">{t(block.heading, locale)}</h3>
                  <p className="mt-1.5 text-base leading-[1.65] text-ink-secondary">{block.body}</p>
                </section>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-hairline px-6 py-4 sm:px-8">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-accent px-4 text-sm font-medium text-accent-ink transition-colors hover:bg-[var(--accent-hover)]"
                >
                  {t(copy.liveLink, locale)}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.9} />
                </a>
              )}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-hairline-strong px-4 text-sm font-medium text-ink transition-colors hover:border-ink-tertiary"
                >
                  {t(copy.repoLink, locale)}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 text-sm text-ink-tertiary">
                  <Lock aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.8} />
                  {t(copy.codePrivateNote, locale)}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
