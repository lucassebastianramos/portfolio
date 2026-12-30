"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/components/providers/AppProviders";
import { UI_COPY, t } from "@/data/portfolio";

export function NotFoundMessage() {
  const { locale } = useApp();
  const copy = UI_COPY.notFound;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[1160px] flex-col items-start justify-center px-5 sm:px-8">
      <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-[2.5rem]">
        {t(copy.title, locale)}
      </h1>
      <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.6] text-ink-secondary">
        {t(copy.body, locale)}
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex h-11 items-center rounded-full bg-accent px-5 text-[15px] font-medium text-accent-ink transition-colors hover:bg-[var(--accent-hover)]"
      >
        {t(copy.home, locale)}
      </Link>
    </main>
  );
}
