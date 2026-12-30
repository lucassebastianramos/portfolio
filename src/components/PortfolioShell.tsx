"use client";

import React, { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import { FloatingGlassNav } from "@/components/chrome/FloatingGlassNav";
import { GlassToast } from "@/components/chrome/GlassToast";
import { HeroSection } from "@/components/sections/HeroSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SpecsSection } from "@/components/sections/SpecsSection";
import { MusicSection } from "@/components/sections/MusicSection";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { ProjectSheet } from "@/components/sections/ProjectSheet";
import { useApp } from "@/components/providers/AppProviders";
import type { ProjectItem } from "@/data/portfolio";

const CommandPalette = dynamic(() =>
  import("@/components/chrome/CommandPalette").then((m) => m.CommandPalette)
);

export function PortfolioShell() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { commandOpen } = useApp();
  // Loaded on first use, then kept mounted so its closing animation can run.
  const [paletteLoaded, setPaletteLoaded] = useState(false);
  if (commandOpen && !paletteLoaded) setPaletteLoaded(true);

  const closeProject = useCallback(() => setSelectedProject(null), []);

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <FloatingGlassNav />

      <main>
        <HeroSection onSelectProject={setSelectedProject} />
        <WorkSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <SpecsSection />
        <MusicSection />
      </main>

      <ContactFooter />

      <ProjectSheet project={selectedProject} onClose={closeProject} />
      {paletteLoaded && <CommandPalette onSelectProject={setSelectedProject} />}
      <GlassToast />
    </div>
  );
}
