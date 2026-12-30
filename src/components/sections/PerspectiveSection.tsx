"use client";

import React from "react";
import { LiquidPiano } from "@/components/sections/LiquidPiano";
import { useApp } from "@/components/providers/AppProviders";
import { UI_COPY, t } from "@/data/portfolio";

export function PerspectiveSection() {
  const { locale } = useApp();
  const copy = UI_COPY.sections.perspective;

  return (
    <section
      id="perspective"
      className="mx-auto w-full max-w-[1160px] scroll-mt-24 border-t border-hairline px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-tertiary">
            {copy.index} / {t(copy.title, locale)}
          </p>
          <h2 className="mt-3 font-serif text-[2.15rem] font-normal italic leading-[1.15] tracking-[-0.015em] text-ink sm:text-[2.6rem]">
            {t(copy.headline, locale)}
          </h2>

          <div className="mt-8 divide-y divide-hairline border-y border-hairline">
            {copy.pillars[locale].map((pillar) => (
              <div key={pillar.label} className="py-3.5">
                <p className="text-sm font-semibold text-ink">{pillar.label}</p>
                <p className="mt-0.5 font-mono text-[11px] text-ink-tertiary">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-8 lg:col-span-7">
          <div>
            <p className="text-[15.5px] leading-[1.72] text-ink-secondary">
              {t(copy.bodyPrimary, locale)}
            </p>
            <p className="mt-4 text-[15.5px] leading-[1.72] text-ink-secondary">
              {t(copy.bodySecondary, locale)}
            </p>
          </div>

          {/* Interactive Apple Liquid Glass 1-Octave Felt Piano */}
          <LiquidPiano />
        </div>
      </div>
    </section>
  );
}
