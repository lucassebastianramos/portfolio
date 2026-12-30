/**
 * Lightweight polyphonic felt-piano synthesizer powered by native Web Audio API.
 * Zero external audio files — synthesized in real time using layered harmonics,
 * a warm dynamic lowpass sweep, and a master dynamics compressor so chords stay
 * crisp and distortion-free.
 */

export interface PianoKeySpec {
  note: string;
  label: string;
  freq: number;
  isSharp: boolean;
  shortcut: string;
  /** Left offset in white-key units (0..7) for sharp keys */
  sharpSlot?: number;
}

export const OCTAVE_KEYS: PianoKeySpec[] = [
  { note: "C4", label: "C", freq: 261.63, isSharp: false, shortcut: "a" },
  { note: "C#4", label: "C#", freq: 277.18, isSharp: true, shortcut: "w", sharpSlot: 0 },
  { note: "D4", label: "D", freq: 293.66, isSharp: false, shortcut: "s" },
  { note: "D#4", label: "D#", freq: 311.13, isSharp: true, shortcut: "e", sharpSlot: 1 },
  { note: "E4", label: "E", freq: 329.63, isSharp: false, shortcut: "d" },
  { note: "F4", label: "F", freq: 349.23, isSharp: false, shortcut: "f" },
  { note: "F#4", label: "F#", freq: 369.99, isSharp: true, shortcut: "t", sharpSlot: 3 },
  { note: "G4", label: "G", freq: 392.0, isSharp: false, shortcut: "g" },
  { note: "G#4", label: "G#", freq: 415.3, isSharp: true, shortcut: "y", sharpSlot: 4 },
  { note: "A4", label: "A", freq: 440.0, isSharp: false, shortcut: "h" },
  { note: "A#4", label: "A#", freq: 466.16, isSharp: true, shortcut: "u", sharpSlot: 5 },
  { note: "B4", label: "B", freq: 493.88, isSharp: false, shortcut: "j" },
  { note: "C5", label: "C5", freq: 523.25, isSharp: false, shortcut: "k" },
];

export const KEY_BY_NOTE = new Map(OCTAVE_KEYS.map((k) => [k.note, k]));
export const KEY_BY_SHORTCUT = new Map(OCTAVE_KEYS.map((k) => [k.shortcut, k]));

/** Short Bach-inspired C major arpeggio cadence */
export const CLASSICAL_ARPEGGIO: Array<{ note: string; delayMs: number; holdMs: number }> = [
  { note: "C4", delayMs: 0, holdMs: 260 },
  { note: "E4", delayMs: 170, holdMs: 260 },
  { note: "G4", delayMs: 340, holdMs: 260 },
  { note: "B4", delayMs: 510, holdMs: 280 },
  { note: "C5", delayMs: 680, holdMs: 420 },
  { note: "G4", delayMs: 900, holdMs: 260 },
  { note: "E4", delayMs: 1080, holdMs: 320 },
  { note: "C4", delayMs: 1280, holdMs: 650 },
];

class FeltPianoEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, ctx.currentTime);
      compressor.knee.setValueAtTime(18, ctx.currentTime);
      compressor.ratio.setValueAtTime(4, ctx.currentTime);
      compressor.attack.setValueAtTime(0.004, ctx.currentTime);
      compressor.release.setValueAtTime(0.18, ctx.currentTime);

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.52, ctx.currentTime);

      master.connect(compressor);
      compressor.connect(ctx.destination);

      this.ctx = ctx;
      this.masterGain = master;
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public playNote(freq: number, velocity = 0.85): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const duration = 1.55;

    // Warm resonant felt-piano filter sweep
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(Math.min(3400, freq * 7.5), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(460, freq * 2.1), now + 0.28);
    filter.Q.setValueAtTime(0.8, now);

    // Master note ADSR envelope
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.42 * velocity, now + 0.009);
    env.gain.exponentialRampToValueAtTime(0.14 * velocity, now + 0.22);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    // Layer 1: Fundamental triangle (warm body)
    const osc1 = ctx.createOscillator();
    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(freq, now);

    // Layer 2: Slightly detuned 2nd harmonic sine (acoustic chorus richness)
    const osc2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, now);
    osc2.detune.setValueAtTime(2.5, now);
    g2.gain.setValueAtTime(0.24, now);

    // Layer 3: Soft 3rd harmonic sine (subtle hammer clarity)
    const osc3 = ctx.createOscillator();
    const g3 = ctx.createGain();
    osc3.type = "sine";
    osc3.frequency.setValueAtTime(freq * 3, now);
    g3.gain.setValueAtTime(0.08, now);

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    osc3.connect(g3);
    g3.connect(filter);

    filter.connect(env);
    env.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);

    const stopAt = now + duration + 0.04;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);
  }
}

export const pianoSynth = new FeltPianoEngine();
