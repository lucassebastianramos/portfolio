"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { LiquidGlassSurface } from "@/components/liquid-glass/LiquidGlassSurface";
import { useApp } from "@/components/providers/AppProviders";

export function GlassToast() {
  const { toast } = useApp();

  return (
    <div className="no-print pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4 md:bottom-7">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 460, damping: 32 }}
            className="pointer-events-auto"
          >
            <LiquidGlassSurface variant="dock" radius={999} bezelWidth={12}>
              <div className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-ink">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-accent text-white">
                  <Check className="h-2.5 w-2.5" strokeWidth={2.6} />
                </span>
                <span>{toast.text}</span>
              </div>
            </LiquidGlassSurface>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
