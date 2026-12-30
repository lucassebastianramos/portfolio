"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { LiquidGlassSurface } from "@/components/liquid-glass/LiquidGlassSurface";
import { useApp } from "@/components/providers/AppProviders";
import { PROJECTS, t, type ProjectItem } from "@/data/portfolio";

const LENS_SIZE = 148;
// Not the featured projects: those are shown large right below the hero.
const STAGE_IDS = ["estetica-javo", "bulonarg-shop", "san-lucas-pwa"];
const STAGE_PROJECTS = STAGE_IDS.flatMap((id) => PROJECTS.filter((p) => p.id === id));

interface GlassLensStageProps {
  onSelectProject: (project: ProjectItem) => void;
}

/** Project screenshots under a glass lens that follows the pointer. */
export function GlassLensStage({ onSelectProject }: GlassLensStageProps) {
  const { locale } = useApp();
  const lensRef = useRef<HTMLDivElement | null>(null);

  const moveLens = (e: React.PointerEvent<HTMLDivElement>) => {
    const lens = lensRef.current;
    if (!lens) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clamp = (v: number, max: number) => Math.min(Math.max(v, 0), max);
    lens.style.left = `${clamp(e.clientX - rect.left - LENS_SIZE / 2, rect.width - LENS_SIZE)}px`;
    lens.style.top = `${clamp(e.clientY - rect.top - LENS_SIZE / 2, rect.height - LENS_SIZE)}px`;
  };

  return (
    <div
      onPointerDown={moveLens}
      onPointerMove={moveLens}
      className="relative grid touch-pan-y grid-cols-2 gap-3"
    >
      {STAGE_PROJECTS.map((project, idx) => (
        <button
          key={project.id}
          type="button"
          onClick={() => onSelectProject(project)}
          aria-label={project.title}
          className={`relative aspect-[16/10] cursor-pointer overflow-hidden rounded-2xl border border-hairline bg-subtle ${
            idx === 0 ? "col-span-2" : ""
          }`}
        >
          {project.image && (
            <Image
              src={project.image}
              alt={project.imageAlt ? t(project.imageAlt, locale) : ""}
              fill
              preload={idx === 0}
              draggable={false}
              sizes={idx === 0 ? "(max-width: 1024px) 100vw, 530px" : "(max-width: 1024px) 50vw, 260px"}
              className="object-cover object-left-top"
            />
          )}
        </button>
      ))}

      <div
        ref={lensRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-[calc(70%-74px)] top-[calc(43%-74px)] z-10 lg:top-[calc(53%-74px)]"
      >
        <LiquidGlassSurface
          variant="lens"
          radius={LENS_SIZE / 2}
          bezelWidth={62}
          refractionStrength={0.9}
          interactiveSpecular={false}
          style={{ width: LENS_SIZE, height: LENS_SIZE }}
        >
          {null}
        </LiquidGlassSurface>
      </div>
    </div>
  );
}
