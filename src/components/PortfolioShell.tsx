"use client";

import React, { useCallback, useState } from "react";
import { FloatingGlassNav } from "@/components/chrome/FloatingGlassNav";
import { CommandPalette } from "@/components/chrome/CommandPalette";
import { GlassToast } from "@/components/chrome/GlassToast";
import { HeroSection } from "@/components/sections/HeroSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SpecsSection } from "@/components/sections/SpecsSection";
import { MusicSection } from "@/components/sections/MusicSection";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { ProjectSheet } from "@/components/sections/ProjectSheet";
import type { ProjectItem } from "@/data/portfolio";

export function PortfolioShell() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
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
      <CommandPalette onSelectProject={setSelectedProject} />
      <GlassToast />
    </div>
  );
}
