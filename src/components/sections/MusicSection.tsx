"use client";

import React from "react";
import { LiquidPiano } from "@/components/sections/LiquidPiano";
import { useApp } from "@/components/providers/AppProviders";
import { UI_COPY, t } from "@/data/portfolio";

export function MusicSection() {
  const { locale } = useApp();
  const copy = UI_COPY.sections.music;

  return (
    <section
      id="music"
      className="mx-auto grid w-full max-w-[1160px] scroll-mt-20 grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-12 lg:gap-14"
    >
      <div className="lg:col-span-5">
        <h2 className="text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[2.5rem]">
          {t(copy.title, locale)}
        </h2>
        <p className="mt-5 text-base leading-[1.65] text-ink-secondary">{t(copy.body, locale)}</p>
        <p className="mt-4 text-base leading-[1.65] text-ink-secondary">
          {t(copy.community, locale)}
        </p>
      </div>
      <div className="lg:col-span-7">
        <LiquidPiano />
      </div>
    </section>
  );
}
