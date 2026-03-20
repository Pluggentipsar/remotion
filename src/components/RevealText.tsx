import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

export const RevealText: React.FC<{
  text: string;
  startFrame?: number;
  fontSize?: number;
  color?: string;
  fontWeight?: number;
  direction?: "up" | "down" | "left" | "right";
  style?: React.CSSProperties;
}> = ({
  text,
  startFrame = 0,
  fontSize = 60,
  color = "#ffffff",
  fontWeight = 700,
  direction = "up",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 15, stiffness: 120, mass: 0.8 },
  });

  const clipProgress = interpolate(progress, [0, 1], [100, 0]);

  const getTransform = () => {
    const distance = interpolate(progress, [0, 1], [40, 0]);
    switch (direction) {
      case "up": return `translateY(${distance}px)`;
      case "down": return `translateY(${-distance}px)`;
      case "left": return `translateX(${distance}px)`;
      case "right": return `translateX(${-distance}px)`;
    }
  };

  const getClipPath = () => {
    switch (direction) {
      case "up": return `inset(0 0 ${clipProgress}% 0)`;
      case "down": return `inset(${clipProgress}% 0 0 0)`;
      case "left": return `inset(0 ${clipProgress}% 0 0)`;
      case "right": return `inset(0 0 0 ${clipProgress}%)`;
    }
  };

  return (
    <div style={{ overflow: "hidden", clipPath: getClipPath() }}>
      <div
        style={{
          fontSize,
          fontWeight,
          color,
          transform: getTransform(),
          lineHeight: 1.2,
          ...style,
        }}
      >
        {text}
      </div>
    </div>
  );
};
