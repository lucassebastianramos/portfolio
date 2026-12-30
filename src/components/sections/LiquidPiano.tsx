"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Play, Square, Volume2, VolumeX } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import {
  CLASSICAL_ARPEGGIO,
  KEY_BY_NOTE,
  KEY_BY_SHORTCUT,
  OCTAVE_KEYS,
  pianoSynth,
  type PianoKeySpec,
} from "@/lib/piano-synth";

const WHITE_KEYS = OCTAVE_KEYS.filter((k) => !k.isSharp);
const SHARP_KEYS = OCTAVE_KEYS.filter((k) => k.isSharp);

/**
 * One-octave piano (C4–C5). Supports pointer click, glissando drag, touch, keyboard shortcuts (A-K / W-U),
 * and a one-click classical arpeggio preview.
 */
export function LiquidPiano() {
  const { locale, commandOpen } = useApp();
  const [activeNotes, setActiveNotes] = useState<Set<string>>(() => new Set());
  const [lastPlayed, setLastPlayed] = useState<PianoKeySpec | null>(null);
  const [muted, setMuted] = useState(false);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [isPointerDown, setIsPointerDown] = useState(false);

  const demoTimersRef = useRef<number[]>([]);
  const releaseTimersRef = useRef<Map<string, number>>(new Map());
  const [keyboardArmed, setKeyboardArmed] = useState(false);

  const triggerNote = useCallback(
    (key: PianoKeySpec, holdMs = 260) => {
      if (!muted) {
        pianoSynth.playNote(key.freq);
      }
      setLastPlayed(key);
      setActiveNotes((prev) => {
        const next = new Set(prev);
        next.add(key.note);
        return next;
      });

      const existingTimer = releaseTimersRef.current.get(key.note);
      if (existingTimer) {
        window.clearTimeout(existingTimer);
      }
      const timerId = window.setTimeout(() => {
        setActiveNotes((prev) => {
          const next = new Set(prev);
          next.delete(key.note);
          return next;
        });
        releaseTimersRef.current.delete(key.note);
      }, holdMs);
      releaseTimersRef.current.set(key.note, timerId);
    },
    [muted]
  );

  const stopDemo = useCallback(() => {
    demoTimersRef.current.forEach((id) => window.clearTimeout(id));
    demoTimersRef.current = [];
    setIsPlayingDemo(false);
  }, []);

  const handleToggleDemo = useCallback(() => {
    if (isPlayingDemo) {
      stopDemo();
      return;
    }

    setIsPlayingDemo(true);
    const timers: number[] = [];

    CLASSICAL_ARPEGGIO.forEach((step) => {
      const spec = KEY_BY_NOTE.get(step.note);
      if (!spec) return;
      const t = window.setTimeout(() => {
        triggerNote(spec, step.holdMs);
      }, step.delayMs);
      timers.push(t);
    });

    const endTimer = window.setTimeout(() => {
      setIsPlayingDemo(false);
      demoTimersRef.current = [];
    }, 1780);
    timers.push(endTimer);
    demoTimersRef.current = timers;
  }, [isPlayingDemo, stopDemo, triggerNote]);

  // Release pointer glissando cleanly on window pointerup
  useEffect(() => {
    const onPointerUp = () => setIsPointerDown(false);
    window.addEventListener("pointerup", onPointerUp);
    return () => window.removeEventListener("pointerup", onPointerUp);
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    const timersMap = releaseTimersRef.current;
    return () => {
      stopDemo();
      timersMap.forEach((id) => window.clearTimeout(id));
      timersMap.clear();
    };
  }, [stopDemo]);

  // Keyboard playability (A-K white keys, W/E/T/Y/U sharps) when hovered or focused
  useEffect(() => {
    if (!keyboardArmed || commandOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      const spec = KEY_BY_SHORTCUT.get(e.key.toLowerCase());
      if (spec) {
        e.preventDefault();
        triggerNote(spec, 300);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [keyboardArmed, commandOpen, triggerNote]);

  return (
    <div
      onMouseEnter={() => setKeyboardArmed(true)}
      onMouseLeave={() => setKeyboardArmed(false)}
      onFocus={() => setKeyboardArmed(true)}
      onBlur={() => setKeyboardArmed(false)}
      className="rounded-3xl border border-hairline bg-surface p-4 sm:p-5"
    >
          <div className="flex items-center justify-between gap-3">
            <p className="text-[15px] text-ink-secondary">
              {lastPlayed ? (
                <span className="font-semibold text-ink">{lastPlayed.note}</span>
              ) : locale === "es" ? (
                "Tocá una tecla"
              ) : (
                "Play a key"
              )}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleDemo}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-surface/85 px-3 text-sm font-medium text-ink transition-colors hover:border-ink-tertiary"
              >
                {isPlayingDemo ? (
                  <>
                    <Square className="h-2.5 w-2.5 fill-accent text-accent" />
                    <span>{locale === "es" ? "Detener" : "Stop"}</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 fill-accent text-accent" />
                    <span>{locale === "es" ? "Arpegio" : "Arpeggio"}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMuted((prev) => !prev)}
                aria-label={locale === "es" ? "Silenciar" : "Mute"}
                aria-pressed={muted}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline bg-surface/85 text-ink-secondary transition-colors hover:border-ink-tertiary hover:text-ink"
              >
                {muted ? (
                  <VolumeX className="h-3.5 w-3.5" strokeWidth={1.75} />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                )}
              </button>
            </div>
          </div>

          {/* 1-Octave Tactile Keyboard (C4 to C5) */}
          <div
            className="relative mt-4 select-none touch-none"
            role="group"
            aria-label={
              locale === "es"
                ? "Teclado de piano interactivo de una octava"
                : "Interactive one-octave piano keyboard"
            }
          >
            {/* White ivory/porcelain keys */}
            <div className="grid grid-cols-8 gap-1.5">
              {WHITE_KEYS.map((key) => {
                const isPressed = activeNotes.has(key.note);
                return (
                  <button
                    key={key.note}
                    type="button"
                    aria-label={key.note}
                    onClick={(e) => {
                      // detail 0 = keyboard or assistive tech; pointer input already played
                      if (e.detail === 0) triggerNote(key, 320);
                    }}
                    onPointerDown={(e) => {
                      e.currentTarget.releasePointerCapture(e.pointerId);
                      setIsPointerDown(true);
                      triggerNote(key, 320);
                    }}
                    onPointerEnter={() => {
                      if (isPointerDown) triggerNote(key, 240);
                    }}
                    className={`group relative flex h-32 cursor-pointer flex-col items-center justify-end rounded-b-[14px] rounded-t-[6px] border pb-2.5 transition-all duration-100 sm:h-36 ${
                      isPressed
                        ? "translate-y-[2px] border-accent/60 bg-[var(--accent-soft)] shadow-inner"
                        : "border-hairline-strong bg-surface shadow-[0_4px_10px_-4px_rgba(17,18,20,0.14),inset_0_-3px_0_rgba(17,18,20,0.06)] hover:bg-elevated dark:bg-[#1b1f26] dark:shadow-[0_6px_14px_-4px_rgba(0,0,0,0.55),inset_0_-3px_0_rgba(0,0,0,0.45)]"
                    }`}
                  >
                    {/* Subtle optical indicator dot */}
                    <span
                      className={`mb-2 h-1.5 w-1.5 rounded-full transition-all duration-100 ${
                        isPressed ? "scale-125 bg-accent" : "bg-transparent group-hover:bg-ink-tertiary/35"
                      }`}
                    />
                    <span
                      className={`text-xs font-medium ${
                        isPressed ? "text-accent" : "text-ink-secondary"
                      }`}
                    >
                      {key.label}
                    </span>
                    <span className="mt-0.5 hidden text-[11px] uppercase text-ink-tertiary sm:inline">
                      {key.shortcut}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Black obsidian accidental keys (positioned over exact white-key boundaries) */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[62%]">
              {SHARP_KEYS.map((key) => {
                const isPressed = activeNotes.has(key.note);
                // Slot centers sharp directly over the gap between whiteKey[slot] and whiteKey[slot + 1]
                const leftPercent = ((key.sharpSlot! + 1) / 8) * 100;
                return (
                  <button
                    key={key.note}
                    type="button"
                    aria-label={key.note}
                    onClick={(e) => {
                      // detail 0 = keyboard or assistive tech; pointer input already played
                      if (e.detail === 0) triggerNote(key, 320);
                    }}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      e.currentTarget.releasePointerCapture(e.pointerId);
                      setIsPointerDown(true);
                      triggerNote(key, 320);
                    }}
                    onPointerEnter={() => {
                      if (isPointerDown) triggerNote(key, 240);
                    }}
                    style={{ left: `calc(${leftPercent}% - 4.4%)` }}
                    className={`pointer-events-auto absolute top-0 z-10 flex h-full w-[8.8%] cursor-pointer flex-col items-center justify-end rounded-b-[10px] rounded-t-[4px] border pb-2 transition-all duration-100 ${
                      isPressed
                        ? "translate-y-[2px] border-accent bg-accent text-white shadow-inner"
                        : "border-black/70 bg-[#17191d] text-white/60 shadow-[0_6px_12px_-3px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] hover:bg-[#23262d] dark:border-white/15 dark:bg-[#090a0c] dark:hover:bg-[#13161b]"
                    }`}
                  >
                    <span className="hidden text-[11px] uppercase sm:inline">
                      {key.shortcut}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
    </div>
  );
}
