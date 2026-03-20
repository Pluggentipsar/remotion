import { useCurrentFrame, interpolate } from "remotion";

/**
 * SVG-based gradient text — works reliably in Remotion's renderer.
 * CSS background-clip: text is broken in Remotion, so we use SVG instead.
 */
export const GradientText: React.FC<{
  children: string;
  from: string;
  to: string;
  fontSize: number;
  fontWeight?: number;
  animate?: boolean;
  style?: React.CSSProperties;
  id?: string;
}> = ({ children, from, to, fontSize, fontWeight = 800, animate = true, style, id = "grad" }) => {
  const frame = useCurrentFrame();

  // Animate gradient angle via x/y offset
  const shift = animate ? interpolate(frame, [0, 200], [0, 40]) : 0;

  const gradientId = `${id}-${fontSize}`;

  return (
    <svg
      style={{
        display: "inline-block",
        verticalAlign: "baseline",
        overflow: "visible",
        height: fontSize * 1.2,
        ...style,
      }}
      viewBox={`0 0 ${children.length * fontSize * 0.62} ${fontSize * 1.2}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradientId} x1={`${shift}%`} y1="0%" x2={`${100 + shift}%`} y2="0%">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      <text
        x="0"
        y={fontSize * 0.88}
        fill={`url(#${gradientId})`}
        fontFamily="'Inter', system-ui, sans-serif"
        fontWeight={fontWeight}
        fontSize={fontSize}
      >
        {children}
      </text>
    </svg>
  );
};

/**
 * Simple accent text — use when you just need colored text without gradients.
 */
export const AccentText: React.FC<{
  children: React.ReactNode;
  color: string;
  fontSize: number;
  fontWeight?: number;
  glow?: number;
  style?: React.CSSProperties;
}> = ({ children, color, fontSize, fontWeight = 800, glow = 0, style }) => (
  <span
    style={{
      fontSize,
      fontWeight,
      color,
      display: "inline",
      textShadow: glow > 0 ? `0 0 ${glow}px ${color}60` : undefined,
      ...style,
    }}
  >
    {children}
  </span>
);
