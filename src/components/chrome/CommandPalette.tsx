"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Copy,
  FileText,
  FolderGit2,
  Globe,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { LiquidGlassSurface } from "@/components/liquid-glass/LiquidGlassSurface";
import { useApp } from "@/components/providers/AppProviders";
import { PROFILE, PROJECTS, UI_COPY, t, type ProjectItem } from "@/data/portfolio";

interface CommandPaletteProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function CommandPalette({ onSelectProject }: CommandPaletteProps) {
  const router = useRouter();
  const {
    commandOpen,
    setCommandOpen,
    theme,
    toggleTheme,
    locale,
    setLocale,
    showToast,
  } = useApp();

  const jumpTo = (sectionId: string) => {
    setCommandOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const copyEmail = async () => {
    setCommandOpen(false);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(t(UI_COPY.sections.contact.emailCopied, locale));
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <AnimatePresence>
      {commandOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Spotlight command palette"
        >
          {/* Dimming optical veil */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setCommandOpen(false)}
            className="fixed inset-0 bg-black/30 backdrop-blur-[3px] dark:bg-black/55"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[560px]"
          >
            <LiquidGlassSurface variant="regular" radius={22} bezelWidth={18}>
              <Command
                className="flex flex-col overflow-hidden"
                onKeyDown={(e) => {
                  if (e.key === "Escape") setCommandOpen(false);
                }}
              >
                <div className="flex items-center gap-3 border-b border-hairline px-4 py-3.5">
                  <Search className="h-4 w-4 shrink-0 text-ink-tertiary" strokeWidth={1.75} />
                  <Command.Input
                    autoFocus
                    placeholder={t(UI_COPY.command.placeholder, locale)}
                    className="w-full bg-transparent text-sm text-ink placeholder:text-ink-tertiary focus:outline-none"
                  />
                  <kbd className="rounded-md border border-hairline px-1.5 py-0.5 font-mono text-[10px] text-ink-tertiary">
                    ESC
                  </kbd>
                </div>

                <Command.List className="max-h-[360px] overflow-y-auto p-2">
                  <Command.Empty className="py-10 text-center text-sm text-ink-tertiary">
                    {t(UI_COPY.command.empty, locale)}
                  </Command.Empty>

                  <Command.Group
                    heading={t(UI_COPY.command.groups.actions, locale)}
                    className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.12em] [&_[cmdk-group-heading]]:text-ink-tertiary"
                  >
                    <Command.Item
                      onSelect={() => {
                        setCommandOpen(false);
                        router.push("/cv");
                      }}
                      className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-ink transition-colors aria-selected:bg-black/6 dark:aria-selected:bg-white/10"
                    >
                      <span className="flex items-center gap-2.5">
                        <FileText className="h-4 w-4 text-accent" strokeWidth={1.7} />
                        {t(UI_COPY.command.openCv, locale)}
                      </span>
                      <span className="font-mono text-[11px] text-ink-tertiary">/cv</span>
                    </Command.Item>

                    <Command.Item
                      onSelect={copyEmail}
                      className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-ink transition-colors aria-selected:bg-black/6 dark:aria-selected:bg-white/10"
                    >
                      <span className="flex items-center gap-2.5">
                        <Copy className="h-4 w-4 text-ink-secondary" strokeWidth={1.7} />
                        {t(UI_COPY.command.copyEmail, locale)}
                      </span>
                    </Command.Item>

                    <Command.Item
                      onSelect={() => {
                        toggleTheme();
                        setCommandOpen(false);
                      }}
                      className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-ink transition-colors aria-selected:bg-black/6 dark:aria-selected:bg-white/10"
                    >
                      <span className="flex items-center gap-2.5">
                        {theme === "light" ? (
                          <Moon className="h-4 w-4 text-ink-secondary" strokeWidth={1.7} />
                        ) : (
                          <Sun className="h-4 w-4 text-ink-secondary" strokeWidth={1.7} />
                        )}
                        {t(UI_COPY.command.toggleTheme, locale)}
                      </span>
                    </Command.Item>

                    <Command.Item
                      onSelect={() => {
                        setLocale(locale === "es" ? "en" : "es");
                        setCommandOpen(false);
                      }}
                      className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-ink transition-colors aria-selected:bg-black/6 dark:aria-selected:bg-white/10"
                    >
                      <span className="flex items-center gap-2.5">
                        <Globe className="h-4 w-4 text-ink-secondary" strokeWidth={1.7} />
                        {t(UI_COPY.command.toggleLang, locale)}
                      </span>
                      <span className="font-mono text-[11px] uppercase text-ink-tertiary">
                        {locale === "es" ? "ES → EN" : "EN → ES"}
                      </span>
                    </Command.Item>

                    <Command.Item
                      onSelect={() => {
                        setCommandOpen(false);
                        window.open(PROFILE.githubUrl, "_blank", "noopener,noreferrer");
                      }}
                      className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-ink transition-colors aria-selected:bg-black/6 dark:aria-selected:bg-white/10"
                    >
                      <span className="flex items-center gap-2.5">
                        <ArrowUpRight className="h-4 w-4 text-ink-secondary" strokeWidth={1.7} />
                        {t(UI_COPY.command.openGithub, locale)}
                      </span>
                    </Command.Item>

                    <Command.Item
                      onSelect={() => {
                        setCommandOpen(false);
                        window.open(PROFILE.linkedinUrl, "_blank", "noopener,noreferrer");
                      }}
                      className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-ink transition-colors aria-selected:bg-black/6 dark:aria-selected:bg-white/10"
                    >
                      <span className="flex items-center gap-2.5">
                        <ArrowUpRight className="h-4 w-4 text-ink-secondary" strokeWidth={1.7} />
                        {t(UI_COPY.command.openLinkedin, locale)}
                      </span>
                    </Command.Item>
                  </Command.Group>

                  <Command.Group
                    heading={t(UI_COPY.command.groups.navigate, locale)}
                    className="mt-1 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.12em] [&_[cmdk-group-heading]]:text-ink-tertiary"
                  >
                    {(["work", "experience", "specs", "perspective", "contact"] as const).map(
                      (id) => (
                        <Command.Item
                          key={id}
                          onSelect={() => jumpTo(id)}
                          className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm text-ink transition-colors aria-selected:bg-black/6 dark:aria-selected:bg-white/10"
                        >
                          <span>{t(UI_COPY.nav[id], locale)}</span>
                          <span className="font-mono text-[11px] text-ink-tertiary">#{id}</span>
                        </Command.Item>
                      )
                    )}
                  </Command.Group>

                  <Command.Group
                    heading={t(UI_COPY.command.groups.projects, locale)}
                    className="mt-1 [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.12em] [&_[cmdk-group-heading]]:text-ink-tertiary"
                  >
                    {PROJECTS.map((project) => (
                      <Command.Item
                        key={project.id}
                        value={`${project.title} ${project.stack.join(" ")}`}
                        onSelect={() => {
                          setCommandOpen(false);
                          onSelectProject(project);
                        }}
                        className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm text-ink transition-colors aria-selected:bg-black/6 dark:aria-selected:bg-white/10"
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          <FolderGit2 className="h-3.5 w-3.5 shrink-0 text-ink-tertiary" strokeWidth={1.7} />
                          <span className="truncate">{project.title}</span>
                        </span>
                        <span className="ml-3 shrink-0 font-mono text-[11px] text-ink-tertiary">
                          {project.year}
                        </span>
                      </Command.Item>
                    ))}
                  </Command.Group>
                </Command.List>
              </Command>
            </LiquidGlassSurface>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
