---
name: remotion-video
description: Create and edit Remotion video scenes with proper animation patterns. Use when adding scenes, modifying animations, adjusting timing, or creating new visual components for the SETT promo video. Triggers on mentions of scenes, animations, transitions, video editing, or Remotion components.
---

# Remotion Video Scene Creator

You are creating scenes for a Remotion v4 video project. Follow these rules strictly.

## Critical Rules

1. **Frame-driven only**: Every visual change MUST derive from `useCurrentFrame()`. Never use CSS transitions, `setTimeout`, or `requestAnimationFrame`.
2. **Pure rendering**: Components must be deterministic — same frame number = same output.
3. **Clamp interpolations**: Always use `extrapolateLeft: "clamp"` and `extrapolateRight: "clamp"` with `interpolate()`.
4. **Spring for organic motion**: Use `spring()` for entrances and scale effects. Adjust `damping` (higher = less bounce) and `stiffness`.
5. **Stagger entrances**: Offset elements by 8-15 frames using `delay` parameter in `spring()` or frame subtraction.

## Scene Template

Every scene follows this pattern:

```tsx
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

export const SceneName: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animations derived from frame
  const titleScale = spring({ frame, fps, config: { damping: 12 } });
  const contentOpacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(135deg, #0f0c29, #302b63)",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "system-ui, -apple-system, sans-serif",
    }}>
      {/* Scene content */}
    </AbsoluteFill>
  );
};
```

## Adding a Scene to the Composition

Register in `SETTPromo.tsx` inside `<TransitionSeries>`:

```tsx
<TransitionSeries.Transition
  presentation={fade()}
  timing={linearTiming({ durationInFrames: 15 })}
/>
<TransitionSeries.Sequence durationInFrames={90}>
  <NewScene />
</TransitionSeries.Sequence>
```

Then update `Root.tsx` total `durationInFrames` accordingly.

## Design System

- **Backgrounds**: Dark gradients — `#0f0c29`, `#302b63`, `#24243e`, `#0a1628`
- **Primary text**: `#ffffff` or `#e2e8f0`
- **Accent purple**: `#8b5cf6`, `#a78bfa`, `#c084fc`
- **Accent green**: `#22c55e`, `#86efac`
- **Error/strike**: `#ef4444`, `#f87171`
- **Muted**: `#94a3b8`, `#6b7280`
- **Font sizes**: Title 56-80px, Subtitle 36-48px, Body 24-32px
- **Border radius**: Cards 16-20px, Badges 100px
- **Glow effects**: `textShadow` or `radial-gradient` with low-opacity accent colors

## Animation Timing Guide

At 30fps:
- Quick entrance: 10-15 frames (0.3-0.5s)
- Standard entrance: 20-30 frames (0.7-1s)
- Scene hold (readable): 30-60 frames (1-2s)
- Transition between scenes: 15 frames (0.5s)
- Stagger offset between items: 8-12 frames

## Common Patterns

### Staggered List Items
```tsx
const items = ["Item 1", "Item 2", "Item 3"];
items.map((item, i) => {
  const appear = spring({ frame: frame - (i * 10), fps, config: { damping: 14 } });
  // ...
});
```

### Typewriter Effect
```tsx
const fullText = "Hello World";
const charsToShow = Math.min(Math.floor((frame - startFrame) * 1.5), fullText.length);
const visibleText = frame > startFrame ? fullText.slice(0, Math.max(0, charsToShow)) : "";
```

### Pulsing Element
```tsx
const pulse = interpolate(frame % 30, [0, 15, 30], [1, 1.05, 1]);
```

### Background Glow
```tsx
<div style={{
  position: "absolute",
  width: 500, height: 500,
  borderRadius: "50%",
  background: "radial-gradient(circle, rgba(139, 92, 246, 0.2), transparent 70%)",
  transform: `scale(${interpolate(frame, [0, 90], [0.8, 1.3])})`,
}} />
```
