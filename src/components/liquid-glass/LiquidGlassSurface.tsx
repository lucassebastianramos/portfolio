"use client";

import React, { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { generateLiquidGlassMaps } from "@/lib/liquid-glass-physics";

export type LiquidGlassVariant = "regular" | "clear" | "dock" | "lens";

interface LiquidGlassSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: LiquidGlassVariant;
  radius?: number;
  bezelWidth?: number;
  refractionStrength?: number;
  chromatic?: boolean;
  interactiveSpecular?: boolean;
  as?: "div" | "nav" | "header" | "aside";
}

function subscribeNoop() {
  return () => {};
}

function detectChromiumSvgBackdrop(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  return (
    /Chrome\/|Chromium\/|Edg\/|OPR\//.test(ua) &&
    !/Firefox\//.test(ua) &&
    !(/Safari\//.test(ua) && !/Chrome\/|Chromium\/|Edg\//.test(ua))
  );
}

function subscribeOpticalPrefs(callback: () => void) {
  const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const transparencyMq = window.matchMedia("(prefers-reduced-transparency: reduce)");
  motionMq.addEventListener("change", callback);
  transparencyMq.addEventListener("change", callback);
  return () => {
    motionMq.removeEventListener("change", callback);
    transparencyMq.removeEventListener("change", callback);
  };
}

function getReducedOpticalSnapshot(): boolean {
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    window.matchMedia("(prefers-reduced-transparency: reduce)").matches
  );
}

const VARIANT_CONFIG: Record<
  LiquidGlassVariant,
  { blur: number; defaultScale: number; bezel: number; saturate: number }
> = {
  regular: { blur: 8.5, defaultScale: 14, bezel: 16, saturate: 185 },
  clear: { blur: 2.2, defaultScale: 18, bezel: 18, saturate: 175 },
  dock: { blur: 7.5, defaultScale: 16, bezel: 15, saturate: 195 },
  lens: { blur: 0.45, defaultScale: 26, bezel: 24, saturate: 165 },
};

/**
 * Apple Liquid Glass functional-layer surface.
 *
 * Strictly follows Apple HIG: designed for floating navigation, controls,
 * segmented bars, interactive optical lenses, command palettes and sheet chrome.
 */
export function LiquidGlassSurface({
  children,
  className = "",
  style,
  variant = "regular",
  radius = 24,
  bezelWidth,
  refractionStrength = 1,
  chromatic = true,
  interactiveSpecular = true,
  as = "div",
  onPointerMove,
  onPointerLeave,
  ...rest
}: LiquidGlassSurfaceProps) {
  const reactId = useId();
  const filterId = `lg-opt-${reactId.replace(/:/g, "")}`;
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  const canUseSvgBackdrop = useSyncExternalStore(
    subscribeNoop,
    detectChromiumSvgBackdrop,
    () => false
  );
  const reducedOptical = useSyncExternalStore(
    subscribeOpticalPrefs,
    getReducedOpticalSnapshot,
    () => false
  );

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const updateSize = () => {
      const rect = node.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      setSize((prev) =>
        Math.abs(prev.w - w) >= 2 || Math.abs(prev.h - h) >= 2 ? { w, h } : prev
      );
    };

    const observer = new ResizeObserver(updateSize);
    observer.observe(node);
    const rafId = window.requestAnimationFrame(updateSize);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const cfg = VARIANT_CONFIG[variant];
  const resolvedBezel = bezelWidth ?? cfg.bezel;

  const maps = useMemo(() => {
    if (typeof document === "undefined" || reducedOptical || size.w < 20 || size.h < 20) {
      return null;
    }
    return generateLiquidGlassMaps({
      width: size.w,
      height: size.h,
      radius,
      bezelWidth: resolvedBezel,
      ior: variant === "lens" ? 1.58 : 1.52,
      thickness: variant === "lens" ? resolvedBezel * 1.45 : resolvedBezel * 1.1,
    });
  }, [size.w, size.h, radius, resolvedBezel, variant, reducedOptical]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (interactiveSpecular && !reducedOptical && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
      const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
      containerRef.current.style.setProperty("--lg-mx", `${x.toFixed(1)}%`);
      containerRef.current.style.setProperty("--lg-my", `${y.toFixed(1)}%`);
      containerRef.current.style.setProperty("--lg-hover", "1");
    }
    onPointerMove?.(e);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (containerRef.current) {
      containerRef.current.style.setProperty("--lg-hover", "0");
    }
    onPointerLeave?.(e);
  };

  const activeScale =
    maps && !reducedOptical
      ? Math.min(maps.maxScale, cfg.defaultScale) * refractionStrength
      : 0;
  const useSvgRefraction =
    canUseSvgBackdrop && !reducedOptical && !!maps?.displacementUrl && size.w > 0 && size.h > 0;

  const backdropFilterStyle = reducedOptical
    ? undefined
    : useSvgRefraction
      ? `url(#${filterId}) saturate(${cfg.saturate}%)`
      : `blur(${Math.max(12, cfg.blur * 3.4)}px) saturate(${cfg.saturate}%)`;

  const Component = as as React.ElementType;

  return (
    <Component
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-lg-variant={variant}
      className={`liquid-glass-surface relative isolate overflow-hidden ${className}`}
      style={{
        borderRadius: `${radius}px`,
        ...style,
      }}
      {...rest}
    >
      {/* Hidden SVG refraction filter graph (Chromium live DOM refraction) */}
      {useSvgRefraction && maps && (
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 h-0 w-0 overflow-hidden"
        >
          <defs>
            <filter
              id={filterId}
              x="0"
              y="0"
              width={size.w}
              height={size.h}
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              {cfg.blur > 0.1 ? (
                <feGaussianBlur in="SourceGraphic" stdDeviation={cfg.blur} result="softened" />
              ) : (
                <feOffset in="SourceGraphic" dx="0" dy="0" result="softened" />
              )}

              <feImage
                href={maps.displacementUrl}
                x="0"
                y="0"
                width={size.w}
                height={size.h}
                preserveAspectRatio="none"
                result="dispMap"
              />

              {chromatic ? (
                <>
                  <feDisplacementMap
                    in="softened"
                    in2="dispMap"
                    scale={activeScale * 1.07}
                    xChannelSelector="R"
                    yChannelSelector="G"
                    result="dispR"
                  />
                  <feColorMatrix
                    in="dispR"
                    type="matrix"
                    values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
                    result="chanR"
                  />

                  <feDisplacementMap
                    in="softened"
                    in2="dispMap"
                    scale={activeScale}
                    xChannelSelector="R"
                    yChannelSelector="G"
                    result="dispG"
                  />
                  <feColorMatrix
                    in="dispG"
                    type="matrix"
                    values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
                    result="chanG"
                  />

                  <feDisplacementMap
                    in="softened"
                    in2="dispMap"
                    scale={activeScale * 0.93}
                    xChannelSelector="R"
                    yChannelSelector="G"
                    result="dispB"
                  />
                  <feColorMatrix
                    in="dispB"
                    type="matrix"
                    values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
                    result="chanB"
                  />

                  <feBlend in="chanR" in2="chanG" mode="screen" result="rg" />
                  <feBlend in="rg" in2="chanB" mode="screen" result="refracted" />
                </>
              ) : (
                <feDisplacementMap
                  in="softened"
                  in2="dispMap"
                  scale={activeScale}
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result="refracted"
                />
              )}
            </filter>
          </defs>
        </svg>
      )}

      {/* Optical backdrop refraction & vibrancy layer */}
      <span
        aria-hidden="true"
        className="liquid-glass-backdrop pointer-events-none absolute inset-0 -z-20"
        style={{
          borderRadius: "inherit",
          backdropFilter: backdropFilterStyle,
          WebkitBackdropFilter: backdropFilterStyle,
        }}
      />

      {/* Specular curved bezel caustic overlay */}
      {maps?.specularUrl && !reducedOptical && (
        <span
          aria-hidden="true"
          className="liquid-glass-specular pointer-events-none absolute inset-0 -z-10 bg-no-repeat"
          style={{
            borderRadius: "inherit",
            backgroundImage: `url(${maps.specularUrl})`,
            backgroundSize: "100% 100%",
          }}
        />
      )}

      {/* Pointer-reactive Fresnel highlight */}
      {interactiveSpecular && !reducedOptical && (
        <span
          aria-hidden="true"
          className="liquid-glass-fresnel pointer-events-none absolute inset-0 -z-10"
          style={{ borderRadius: "inherit" }}
        />
      )}

      {/* Crisp meniscus inner edge ring */}
      <span
        aria-hidden="true"
        className="liquid-glass-meniscus pointer-events-none absolute inset-0 z-20"
        style={{ borderRadius: "inherit" }}
      />

      {/* Foreground interactive content */}
      <div className="relative z-10 h-full w-full">{children}</div>
    </Component>
  );
}
