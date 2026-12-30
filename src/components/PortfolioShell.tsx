"use client";

import React, { useState } from "react";
import { FloatingGlassNav } from "@/components/chrome/FloatingGlassNav";
import { CommandPalette } from "@/components/chrome/CommandPalette";
import { GlassToast } from "@/components/chrome/GlassToast";
import { HeroSection } from "@/components/sections/HeroSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SpecsSection } from "@/components/sections/SpecsSection";
import { PerspectiveSection } from "@/components/sections/PerspectiveSection";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { ProjectSheet } from "@/components/sections/ProjectSheet";
import type { ProjectItem } from "@/data/portfolio";

export function PortfolioShell() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <FloatingGlassNav />

      <main>
        <HeroSection />
        <WorkSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <SpecsSection />
        <PerspectiveSection />
      </main>

      <ContactFooter />

      <ProjectSheet
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CommandPalette onSelectProject={setSelectedProject} />
      <GlassToast />
    </div>
  );
}
