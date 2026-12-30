"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { Move } from "lucide-react";
import { LiquidGlassSurface } from "@/components/liquid-glass/LiquidGlassSurface";
import { useApp } from "@/components/providers/AppProviders";
import { UI_COPY, t } from "@/data/portfolio";

const SYSTEM_PILLARS = [
  {
    code: "01",
    label: { es: "BACKEND & AUTOMATIZACIÓN", en: "BACKEND & AUTOMATION" },
    value: "Python · Node.js · TypeScript · Java Spring",
  },
  {
    code: "02",
    label: { es: "TIEMPO REAL & WEB", en: "REAL-TIME & WEB" },
    value: "React · Next.js · WebRTC P2P · Socket.io",
  },
  {
    code: "03",
    label: { es: "CLOUD & LINUX", en: "CLOUD & LINUX" },
    value: "Oracle OCI · Ubuntu/Fedora · Docker · Cloudflare",
  },
  {
    code: "04",
    label: { es: "DATOS & IA", en: "DATA & APPLIED AI" },
    value: "PostgreSQL · Prisma ORM · Gemini API · Spring AI",
  },
];

/**
 * Interactive Architectural Specimen with a live Snell's Law Liquid Glass Loupe.
 * Moving the cursor across the engineering matrix or dragging the lens physically
 * refracts the underlying architectural grid and monospace coordinates in real time.
 */
export function OpticalSpecimen() {
  const { locale } = useApp();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [buenosAiresTime, setBuenosAiresTime] = useState<string>("--:--");
  const [isDragging, setIsDragging] = useState(false);

  const lensX = useMotionValue(126);
  const lensY = useMotionValue(124);
  const smoothX = useSpring(lensX, { stiffness: 260, damping: 28, mass: 0.55 });
  const smoothY = useSpring(lensY, { stiffness: 260, damping: 28, mass: 0.55 });

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "America/Argentina/Buenos_Aires",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setBuenosAiresTime(formatted);
      } catch {
        setBuenosAiresTime("ART");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  // Position optical lens gracefully once mounted
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    lensX.set(Math.max(16, rect.width - 178));
    lensY.set(Math.max(58, rect.height * 0.42));
  }, [lensX, lensY]);

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const lensW = 168;
    const lensH = 86;
    const nextX = Math.min(
      Math.max(12, e.clientX - rect.left - lensW / 2),
      Math.max(12, rect.width - lensW - 12)
    );
    const nextY = Math.min(
      Math.max(48, e.clientY - rect.top - lensH / 2),
      Math.max(48, rect.height - lensH - 44)
    );
    lensX.set(nextX);
    lensY.set(nextY);
  };

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={stageRef}
        onPointerMove={handleStagePointerMove}
        className="specimen-grid relative overflow-hidden rounded-[26px] border border-hairline bg-surface p-5 sm:p-6"
      >
        {/* Top architectural status bar */}
        <div className="flex items-center justify-between border-b border-hairline pb-3.5 font-mono text-[11px] text-ink-tertiary">
          <span className="flex items-center gap-2 text-ink-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>BUENOS AIRES · UTC-3</span>
          </span>
          <span>{buenosAiresTime} ART</span>
        </div>

        {/* High-contrast typographic systems canvas (sits UNDER the refractive lens) */}
        <div className="relative mt-5 space-y-4">
          {SYSTEM_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="grid grid-cols-[26px_1fr] gap-2.5 border-b border-hairline pb-3.5 last:border-b-0 last:pb-0"
            >
              <span className="font-mono text-[11px] text-ink-tertiary">{pillar.code}</span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.14em] text-ink-tertiary">
                  {t(pillar.label, locale)}
                </p>
                <p className="mt-1 text-[13px] font-medium leading-snug text-ink">
                  {pillar.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Subtle geometric harmonic footer (quiet nod to classical piano discipline) */}
        <div className="mt-5 flex items-end justify-between border-t border-hairline pt-3.5">
          <div className="flex items-end gap-[5px]" aria-hidden="true">
            {[16, 10, 20, 12, 18, 10, 22, 14, 17, 11].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}px` }}
                className={`w-[2px] rounded-full ${
                  i === 2 || i === 6 ? "bg-accent" : "bg-ink-tertiary/35"
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-[10px] tracking-[0.12em] text-ink-tertiary">
            UADE · OCI · JA ARGENTINA
          </span>
        </div>

        {/* Draggable / Pointer-Guided Apple Liquid Glass Optical Loupe */}
        <motion.div
          drag
          dragConstraints={stageRef}
          dragElastic={0.08}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={() => setIsDragging(false)}
          style={{ x: smoothX, y: smoothY }}
          className="absolute left-0 top-0 z-20 cursor-grab active:cursor-grabbing"
        >
          <LiquidGlassSurface
            variant="lens"
            radius={22}
            bezelWidth={22}
            refractionStrength={1.45}
            chromatic
            className="h-[86px] w-[168px]"
          >
            <div className="flex h-full w-full flex-col justify-between p-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="whitespace-nowrap rounded-full bg-surface/80 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.1em] text-ink shadow-xs backdrop-blur-sm">
                  {t(UI_COPY.hero.specimenTag, locale)}
                </span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-surface/75 text-ink/80">
                  <Move className="h-2.5 w-2.5" strokeWidth={1.9} />
                </span>
              </div>
              <div className="flex items-center justify-between px-0.5" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full border border-ink/40" />
                <span className="h-px flex-1 mx-2 bg-ink/15" />
                <span className="h-1.5 w-1.5 rounded-full border border-ink/40" />
              </div>
            </div>
          </LiquidGlassSurface>
        </motion.div>
      </div>

      <p className="px-1 font-mono text-[11px] text-ink-tertiary">
        {t(UI_COPY.hero.specimenCaption, locale)}
      </p>
    </div>
  );
}
