import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { Particles } from "../components/Particles";
import { AnimatedGrid } from "../components/AnimatedGrid";
import { GlowOrb } from "../components/GlowOrb";
import { AccentText } from "../components/GradientText";
import { FloatingShapes } from "../components/FloatingShapes";

export const SceneCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ringScale = spring({ frame, fps, config: { damping: 8, stiffness: 40, mass: 1.2 } });
  const ringRotation = interpolate(frame, [0, 180], [0, 360]);
  const badgeProgress = spring({ frame: frame - 5, fps, config: { damping: 10, stiffness: 80 } });
  const titleProgress = spring({ frame: frame - 15, fps, config: { damping: 14, stiffness: 90 } });
  const subtitleProgress = spring({ frame: frame - 30, fps, config: { damping: 16, stiffness: 80 } });
  const cardProgress = spring({ frame: frame - 45, fps, config: { damping: 18, stiffness: 70 } });
  const pulse = interpolate(frame % 40, [0, 10, 20, 30, 40], [1, 1.02, 1, 1.02, 1]);
  const flashOpacity = interpolate(frame, [0, 3, 15], [0.3, 0.3, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const barWidth = interpolate(spring({ frame: frame - 60, fps, config: { damping: 20 } }), [0, 1], [0, 100]);
  const iconsOpacity = interpolate(frame, [75, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(145deg, #06021a 0%, #150d35 35%, #1a0e3a 65%, #06021a 100%)",
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>
      <AnimatedGrid color="99, 60, 200" spacing={100} />
      <FloatingShapes count={12} seed="cta-shapes" />
      <Particles count={60} color="139, 92, 246" seed="cta" />
      <Particles count={20} color="34, 197, 94" seed="cta-green" />
      <GlowOrb x="50%" y="45%" size={800} color="rgba(139, 92, 246, 0.1)" delay={0} />
      <GlowOrb x="30%" y="30%" size={400} color="rgba(34, 197, 94, 0.06)" delay={20} />

      {/* Rings */}
      <div style={{ position: "absolute", top: "50%", left: "50%", width: 700, height: 700, transform: `translate(-50%, -50%) scale(${ringScale}) rotate(${ringRotation}deg)`, borderRadius: "50%", border: "1px solid rgba(139, 92, 246, 0.15)", background: "conic-gradient(from 0deg, transparent, rgba(139, 92, 246, 0.1), transparent, rgba(34, 197, 94, 0.08), transparent)" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", width: 550, height: 550, transform: `translate(-50%, -50%) scale(${ringScale}) rotate(${-ringRotation * 0.7}deg)`, borderRadius: "50%", border: "1px solid rgba(34, 197, 94, 0.1)" }} />

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", zIndex: 1 }}>
        <div style={{ textAlign: "center" }}>
          {/* Badge */}
          <div style={{ transform: `scale(${badgeProgress})`, marginBottom: 24 }}>
            <div style={{ display: "inline-block", background: "linear-gradient(135deg, rgba(139, 92, 246, 0.25), rgba(34, 197, 94, 0.15))", border: "1px solid rgba(139, 92, 246, 0.4)", borderRadius: 100, padding: "10px 32px" }}>
              <span style={{ fontSize: 18, fontWeight: 600, color: "#c4b5fd", letterSpacing: 5, textTransform: "uppercase" }}>SETT-m&auml;ssan 2026</span>
            </div>
          </div>

          {/* Title */}
          <div style={{ overflow: "hidden", marginBottom: 8 }}>
            <div style={{ transform: `translateY(${interpolate(titleProgress, [0, 1], [100, 0])}px)`, opacity: titleProgress }}>
              <AccentText color="#c084fc" fontSize={96} fontWeight={900} glow={20} style={{ letterSpacing: -3, display: "block", lineHeight: 1 }}>
                Vibecoding
              </AccentText>
            </div>
          </div>

          {/* Subtitle */}
          <div style={{ overflow: "hidden", marginBottom: 36 }}>
            <div style={{ transform: `translateY(${interpolate(subtitleProgress, [0, 1], [50, 0])}px)`, opacity: subtitleProgress }}>
              <span style={{ fontSize: 42, fontWeight: 300, color: "#cbd5e1", letterSpacing: 4 }}>f&ouml;r l&auml;rare</span>
            </div>
          </div>

          {/* Card */}
          <div style={{ transform: `scale(${interpolate(cardProgress, [0, 1], [0.9, 1])}) scale(${pulse})`, opacity: cardProgress }}>
            <div style={{ display: "inline-block", background: "rgba(15, 10, 40, 0.7)", borderRadius: 24, padding: "28px 52px", border: "1px solid rgba(139, 92, 246, 0.2)", boxShadow: "0 25px 60px rgba(0,0,0,0.4)" }}>
              <div style={{ fontSize: 26, color: "#e2e8f0", marginBottom: 8, fontWeight: 500 }}>
                Ditt nya spr&aring;k f&ouml;r att n&aring; eleverna
              </div>
              <AccentText color="#22c55e" fontSize={26} fontWeight={700} glow={10}>
                spel &bull; quiz &bull; webbsidor &bull; simuleringar
              </AccentText>
              <div style={{ width: `${barWidth}%`, height: 1, background: "linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.4), transparent)", margin: "18px auto" }} />
              <div style={{ fontSize: 18, color: "#94a3b8", fontWeight: 400 }}>Kom och upplev det sj&auml;lv p&aring; SETT</div>
            </div>
          </div>

          {/* Bottom icons */}
          <div style={{ marginTop: 40, opacity: iconsOpacity, display: "flex", justifyContent: "center", gap: 40 }}>
            {["🎮", "❓", "🌐", "🔬"].map((icon, i) => (
              <div key={i} style={{
                width: 50, height: 50, borderRadius: 14,
                background: "rgba(139, 92, 246, 0.1)", border: "1px solid rgba(139, 92, 246, 0.2)",
                display: "flex", justifyContent: "center", alignItems: "center", fontSize: 24,
                transform: `translateY(${interpolate(spring({ frame: frame - 80 - i * 5, fps, config: { damping: 10 } }), [0, 1], [20, 0])}px)`,
                opacity: spring({ frame: frame - 80 - i * 5, fps, config: { damping: 10 } }),
              }}>{icon}</div>
            ))}
          </div>
        </div>
      </AbsoluteFill>

      <div style={{ position: "absolute", inset: 0, background: "#ffffff", opacity: flashOpacity, pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
