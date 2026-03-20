import { useCurrentFrame, random, interpolate } from "remotion";

export const FloatingShapes: React.FC<{
  count?: number;
  seed?: string;
}> = ({ count = 8, seed = "shapes" }) => {
  const frame = useCurrentFrame();

  const shapes = Array.from({ length: count }, (_, i) => {
    const x = random(`${seed}-x-${i}`) * 1920;
    const y = random(`${seed}-y-${i}`) * 1080;
    const size = random(`${seed}-s-${i}`) * 120 + 40;
    const rotation = random(`${seed}-r-${i}`) * 360;
    const speed = random(`${seed}-sp-${i}`) * 0.3 + 0.1;
    const isCircle = random(`${seed}-shape-${i}`) > 0.5;
    const hue = random(`${seed}-h-${i}`) > 0.5 ? "139, 92, 246" : "34, 197, 94";

    const currentRotation = rotation + frame * speed;
    const floatX = Math.sin((frame + i * 20) * 0.015) * 30;
    const floatY = Math.cos((frame + i * 30) * 0.012) * 20;
    const fadeIn = interpolate(frame, [i * 3, i * 3 + 20], [0, 0.06], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x + floatX,
          top: y + floatY,
          width: size,
          height: size,
          borderRadius: isCircle ? "50%" : "16%",
          border: `1.5px solid rgba(${hue}, ${fadeIn * 5})`,
          background: `rgba(${hue}, ${fadeIn})`,
          transform: `rotate(${currentRotation}deg)`,
        }}
      />
    );
  });

  return <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>{shapes}</div>;
};
