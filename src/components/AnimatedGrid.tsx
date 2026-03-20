import { useCurrentFrame, interpolate } from "remotion";

export const AnimatedGrid: React.FC<{
  color?: string;
  spacing?: number;
}> = ({ color = "139, 92, 246", spacing = 80 }) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 30], [0, 0.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const offset = (frame * 0.3) % spacing;

  // Scanning line effect
  const scanY = interpolate(frame % 120, [0, 120], [-200, 1280]);
  const scanOpacity = interpolate(frame, [0, 20], [0, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {/* Grid */}
      <div
        style={{
          position: "absolute",
          inset: -spacing,
          backgroundImage: `
            linear-gradient(rgba(${color}, ${opacity}) 1px, transparent 1px),
            linear-gradient(90deg, rgba(${color}, ${opacity}) 1px, transparent 1px)
          `,
          backgroundSize: `${spacing}px ${spacing}px`,
          transform: `translateY(${offset}px)`,
        }}
      />

      {/* Horizontal scan line */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: scanY,
          height: 200,
          background: `linear-gradient(180deg, transparent, rgba(${color}, ${scanOpacity}), transparent)`,
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
