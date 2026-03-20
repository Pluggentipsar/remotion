# SETT Promo Video - Remotion Project

## Project Overview

Promotional video for SETT 2026 (Swedish educational technology fair). The video promotes an event about **Vibecoding for Teachers** — the concept that writing code with AI is easier than designing a PowerPoint presentation.

**Target audience:** Swedish teachers and educators at SETT-mässan.

## Tech Stack

- **Remotion v4** — React-based programmatic video creation
- **TypeScript** — All source files
- **React 19** — UI framework

## Project Structure

```
src/
  index.ts          — Entry point (registerRoot)
  Root.tsx           — Composition registry
  SETTPromo.tsx      — Main composition with TransitionSeries
  scenes/            — Individual scene components
  components/        — Reusable animation components
public/              — Static assets (images, fonts, audio)
out/                 — Rendered output (gitignored)
```

## Commands

- `npm run dev` — Open Remotion Studio (preview + edit)
- `npm run build` — Render final MP4 to `out/sett-promo.mp4`

## Remotion Rules — MUST FOLLOW

### Animation Fundamentals

- **ALL animations MUST be driven by `useCurrentFrame()`** — never use CSS transitions, `setTimeout`, `requestAnimationFrame`, or any non-frame-based animation.
- Components must be **pure functions of the frame number** — same frame = same output, always.
- Use `interpolate()` for mapping frame ranges to values. **Always set `extrapolateRight: "clamp"` and `extrapolateLeft: "clamp"`** to prevent values going out of bounds.
- Use `spring()` for physics-based organic motion. Combine with `interpolate()` for non-0-to-1 ranges.
- Use Remotion's `random()` (seeded) instead of `Math.random()`.

### Sequences & Timing

- Use `<Sequence>` to time-shift children. `useCurrentFrame()` inside a Sequence resets to 0.
- Use `<Series>` for sequential scenes without manual `from` calculation.
- Use `<TransitionSeries>` with presentations (`fade()`, `slide()`, etc.) for scene transitions.
- Duration math with transitions: `SceneA + SceneB - TransitionDuration = Total`.

### Text & Typography

- Load fonts via `@remotion/google-fonts` or `@remotion/fonts` before measuring.
- Use `fitText()` from `@remotion/layout-utils` to auto-size text. Match all font properties.
- Use `outline` instead of `border` on text (borders skew measurements).
- For typewriter effects, use string slicing — never per-character opacity.

### Assets & Loading

- Place assets in `public/` folder, reference with `staticFile()`.
- Use `<Img>` instead of `<img>` — it waits for load before rendering.
- Use `<OffthreadVideo>` for embedding videos (not `<Html5Video>`).
- Use `delayRender()` / `continueRender()` for custom async loading.

### Performance

- Use `useMemo()` for expensive calculations.
- Use `<Freeze>` for static content to prevent re-renders.
- Avoid GPU-heavy CSS: `box-shadow`, `text-shadow`, `filter: blur()` — replace with precomputed images on GPU-less servers.
- JPEG is faster than PNG for rendering (use PNG only for transparency).

### Preventing Flickering

- Never use `Math.random()` — use Remotion's seeded `random()`.
- Never use CSS `background-image` or `mask-image`.
- Use Remotion's `<Img>`, `<Video>`, `<Audio>`, `<Gif>` components (they auto-wait for loading).
- Ensure fonts are loaded before measuring/rendering text.

## Video Specifications

- **Resolution:** 1920x1080 (16:9 landscape)
- **FPS:** 30
- **Duration:** ~15 seconds (450 frames)
- **Codec:** H.264 for output
- **Language:** Swedish (for on-screen text)

## Design Direction

- **Color palette:** Deep purples (#0f0c29, #302b63), violet accents (#8b5cf6, #a78bfa), green highlights (#22c55e)
- **Style:** Dark, modern, developer/tech aesthetic with glowing elements
- **Animations:** Spring-based entrances, staggered reveals, typewriter code effects
- **Mood:** Empowering — "this is easier than you think"

## Scene Structure

1. **Intro** — Title reveal with glowing effect: "Vibecoding for Teachers"
2. **Problem** — Pain points of PowerPoint design (frustration items)
3. **Solution** — Code editor mockup with typing prompt
4. **Demo** — Result cards showing what you get (slides, animations, interactivity)
5. **CTA** — Call to action for SETT 2026 event

## Content Guidelines

- Keep text concise — large font sizes (28px+ minimum)
- Allow text to settle (hold) for 1-2 seconds before transitioning
- Use Swedish for audience-facing text
- Keep scenes 2-4 seconds each
