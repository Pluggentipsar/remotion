import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { Particles } from "../components/Particles";
import { GlowOrb } from "../components/GlowOrb";
import { AnimatedGrid } from "../components/AnimatedGrid";
import { AccentText } from "../components/GradientText";

/** Scene 6: "Ytterligare ett språk" — the deeper meaning */

export const SceneDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const quoteProgress = spring({ frame: frame - 5, fps, config: { damping: 14, stiffness: 70, mass: 0.9 } });
  const line1 = spring({ frame: frame - 10, fps, config: { damping: 14 } });
  const line2 = spring({ frame: frame - 25, fps, config: { damping: 14 } });
  const line3 = spring({ frame: frame - 40, fps, config: { damping: 14 } });
  const emphasisGlow = interpolate(frame, [55, 70, 85], [0, 25, 12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const item1 = spring({ frame: frame - 70, fps, config: { damping: 12, stiffness: 100 } });
  const item2 = spring({ frame: frame - 80, fps, config: { damping: 12, stiffness: 100 } });
  const item3 = spring({ frame: frame - 90, fps, config: { damping: 12, stiffness: 100 } });

  const ValueItem: React.FC<{ text: string; progress: number; color: string }> = ({ text, progress, color }) => (
    <div style={{ opacity: progress, transform: `translateY(${interpolate(progress, [0, 1], [20, 0])}px)`, display: "flex", alignItems: "center", gap: 14 }}>
      <div style={{ width: 8, height: 8, borderRadius: "50%", background: color, boxShadow: `0 0 12px ${color}` }} />
      <span style={{ fontSize: 24, color: "#cbd5e1", fontWeight: 500 }}>{text}</span>
    </div>
  );

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(145deg, #06021a 0%, #120830 40%, #150a35 60%, #06021a 100%)",
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>
      <AnimatedGrid color="80, 50, 160" spacing={110} />
      <Particles count={40} color="139, 92, 246" seed="language" />
      <GlowOrb x="50%" y="40%" size={700} color="rgba(139, 92, 246, 0.08)" delay={0} />
      <GlowOrb x="30%" y="60%" size={400} color="rgba(34, 197, 94, 0.06)" delay={15} />

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", zIndex: 1 }}>
        <div style={{ textAlign: "center", maxWidth: 1200, padding: "0 60px" }}>
          {/* Quotation mark */}
          <div style={{ opacity: interpolate(quoteProgress, [0, 1], [0, 0.15]), fontSize: 200, color: "#a78bfa", position: "absolute", top: 80, left: 120, fontFamily: "Georgia, serif", lineHeight: 1 }}>
            &ldquo;
          </div>

          {/* Line-by-line reveal */}
          <div style={{ marginBottom: 60 }}>
            <div style={{ overflow: "hidden", marginBottom: 12 }}>
              <div style={{ transform: `translateY(${interpolate(line1, [0, 1], [50, 0])}px)`, opacity: line1 }}>
                <span style={{ fontSize: 46, fontWeight: 400, color: "#cbd5e1", lineHeight: 1.4 }}>
                  Kod &auml;r inte bara f&ouml;r programmerare.
                </span>
              </div>
            </div>
            <div style={{ overflow: "hidden", marginBottom: 12 }}>
              <div style={{ transform: `translateY(${interpolate(line2, [0, 1], [50, 0])}px)`, opacity: line2 }}>
                <span style={{ fontSize: 46, fontWeight: 400, color: "#cbd5e1", lineHeight: 1.4 }}>
                  Det &auml;r{" "}
                </span>
                <AccentText color="#c084fc" fontSize={46} fontWeight={800} glow={emphasisGlow}>
                  ytterligare ett spr&aring;k
                </AccentText>
              </div>
            </div>
            <div style={{ overflow: "hidden" }}>
              <div style={{ transform: `translateY(${interpolate(line3, [0, 1], [50, 0])}px)`, opacity: line3 }}>
                <span style={{ fontSize: 46, fontWeight: 400, color: "#cbd5e1", lineHeight: 1.4 }}>
                  att n&aring; dina elever med.
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 50 }}>
            <ValueItem text="F&aring; dem att utforska" progress={item1} color="#8b5cf6" />
            <ValueItem text="F&aring; dem att skapa" progress={item2} color="#06b6d4" />
            <ValueItem text="F&aring; dem att l&auml;ra" progress={item3} color="#22c55e" />
          </div>
        </div>
      </AbsoluteFill>

      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.5) 100%)", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
