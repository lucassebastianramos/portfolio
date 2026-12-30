# DESIGN.md — Anti-AI-Slop Engineering Contract & Apple Liquid Glass Spec

This document is the persistent design source of truth for **Lucas Sebastián Ramos's Portfolio** (`next@16` · `react@19` · `tailwindcss@4` · `motion`). Every component, page, and revision MUST obey these rules.

---

## 1. Aesthetic Direction: Cupertino Optical Precision × Swiss Editorial Engineering

- **Default Mode:** **Optical Porcelain** (Light) — warm architectural porcelain (`#F7F7F5`) with crisp paper surfaces (`#FFFFFF`), carbon ink (`#111214`), hairline grid dividers, and physically refracted Apple Liquid Glass chrome floating above the content plane.
- **Secondary Mode:** **Obsidian Titanium** (Dark) — machined dark titanium (`#0A0B0D`), brushed slate (`#121417`), luminous alabaster ink (`#F3F4F6`), and specular dark optical glass.
- **Single Precision Accent:** Cupertino Optical Blue (`#0066CC` light / `#3B9EFF` dark) used strictly for primary actions, active focus indicators, and live status anchors.

---

## 2. Token System

| Token | Optical Porcelain (Light) | Obsidian Titanium (Dark) | Role |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F7F7F5` | `#0A0B0D` | Page canvas |
| `--bg-surface` | `#FFFFFF` | `#121417` | Primary content blocks & sheets |
| `--bg-subtle` | `#EFEFEC` | `#191C21` | Recessed specimen surfaces |
| `--ink-primary` | `#111214` | `#F3F4F6` | Headings & primary copy |
| `--ink-secondary` | `#4E525A` | `#9CA3AF` | Body copy & descriptions |
| `--ink-tertiary` | `#747984` | `#6B7280` | Technical metadata, dates, indices |
| `--hairline` | `rgba(17, 18, 20, 0.09)` | `rgba(255, 255, 255, 0.09)` | Architectural 1px rules |
| `--accent` | `#0066CC` | `#3B9EFF` | Singular interactive accent |

### Typography
- **Display & UI:** `Plus Jakarta Sans` (`-0.03em` tracking on headlines, high optical clarity).
- **Editorial Contrast:** `Instrument Serif` (used deliberately for restrained italic accents and section signatures).
- **Technical & Ledger:** `JetBrains Mono` (indices `01–05`, live GMT-3 clock, architecture tags, `⌘K` keycaps, dates).
- **Banned Defaults:** No `Inter`, `Space Grotesk`, `Roboto`, or `Outfit`.

---

## 3. Apple Liquid Glass Optical Rules (HIG-Compliant)

1. **Functional Layer Only (HIG Core Rule):**
   - Apply `<LiquidGlassSurface>` strictly to **floating navigation, segmented controls, interactive optical lenses, command palette (`⌘K`), project inspection drawers, and floating toasts**.
   - **Never** wrap standard body paragraphs, long tables, or resume text in translucent blurred glass cards. Content stays razor-sharp on the editorial canvas so it visibly refracts as it scrolls *underneath* floating glass controls.
2. **Real Optical Physics (Not Flat Blur):**
   - **Snell's Law Displacement Map (`src/lib/liquid-glass-physics.ts`):** Computes a 2D convex squircle bezel height field and encodes pixel-accurate refraction vectors into a cached Canvas DataURL fed to SVG `<feDisplacementMap>` in Chromium (`backdrop-filter: url(#lg-...)`).
   - **Chromatic Edge Dispersion:** Subtle optical dispersion at curved rim boundaries without harming legibility over the central optical plateau.
   - **Pointer-Reactive Specular Fresnel Rim:** Tracks pointer angle via CSS custom properties (`--lg-mx`, `--lg-my`) with zero React re-render overhead, casting crisp physical edge reflections.
   - **Cross-Browser & Accessibility Resilience:** Automatically uses calibrated high-vibrancy `backdrop-filter: blur() saturate()` fallback on non-Chromium engines, and degrades cleanly under `prefers-reduced-motion` and `prefers-reduced-transparency`.

---

## 4. Strict Anti-AI-Slop Guardrails

- ❌ **The Lila Rule:** Zero purple/indigo/fuchsia gradients, zero ambient neon blobs, zero `bg-clip-text` gradient headlines.
- ❌ **Zero 3-Column Identical Icon-Tile Grids:** Projects use an asymmetric flagship showcase + interactive hairline engineering ledger; skills use a clean tabular tech-spec matrix.
- ❌ **Zero Card-in-Card Soup:** Avoid nesting rounded bordered boxes inside rounded bordered boxes with heavy drop shadows. Use typography, whitespace, and hairline dividers.
- ❌ **Zero Badge Spam or Fake Metrics:** No `"99.9% uptime"`, no `"AI-Powered / Fast / Modern"` pill clusters, no invented numbers or placeholder testimonials. Every project, credential, and date is verified from real experience.
- ❌ **Purposeful Motion Only:** Calibrated springs (`cubic-bezier(0.16, 1, 0.3, 1)` or responsive Framer Motion springs `stiffness: 420, damping: 34`) strictly for spatial state transitions (dock indicator, segmented pill, case study sheet, interactive optical lens).
