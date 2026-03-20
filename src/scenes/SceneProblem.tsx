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

/** Scene 2: "Vad är Vibecoding?" — 3 step flow */

export const SceneProblem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({ frame, fps, config: { damping: 14, stiffness: 80 } });
  const step1 = spring({ frame: frame - 20, fps, config: { damping: 12, stiffness: 100 } });
  const arrowOpacity = interpolate(frame, [40, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const arrowPulse = interpolate(frame % 30, [0, 15, 30], [1, 1.2, 1]);
  const step2 = spring({ frame: frame - 50, fps, config: { damping: 12, stiffness: 100 } });
  const arrow2Opacity = interpolate(frame, [70, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const step3 = spring({ frame: frame - 80, fps, config: { damping: 12, stiffness: 100 } });
  const bottomOpacity = interpolate(frame, [100, 115], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const StepBox: React.FC<{ icon: string; title: string; subtitle: string; progress: number; color: string }> = ({ icon, title, subtitle, progress, color }) => (
    <div style={{
      opacity: progress,
      transform: `scale(${interpolate(progress, [0, 1], [0.8, 1])}) translateY(${interpolate(progress, [0, 1], [30, 0])}px)`,
      textAlign: "center", width: 300,
    }}>
      <div style={{
        width: 90, height: 90, borderRadius: 24,
        background: `rgba(${color}, 0.1)`, border: `1.5px solid rgba(${color}, 0.3)`,
        display: "flex", justifyContent: "center", alignItems: "center",
        margin: "0 auto 16px", fontSize: 40,
      }}>{icon}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: "#f1f5f9", marginBottom: 8 }}>{title}</div>
      <div style={{ fontSize: 18, color: "#94a3b8", lineHeight: 1.5 }}>{subtitle}</div>
    </div>
  );

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(145deg, #06021a 0%, #0d0a25 40%, #12082e 60%, #06021a 100%)",
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>
      <AnimatedGrid color="80, 60, 180" spacing={120} />
      <Particles count={30} color="139, 92, 246" seed="whatis" />
      <GlowOrb x="50%" y="40%" size={600} color="rgba(139, 92, 246, 0.08)" delay={0} />

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", zIndex: 1 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ overflow: "hidden", marginBottom: 60 }}>
            <div style={{ transform: `translateY(${interpolate(titleProgress, [0, 1], [60, 0])}px)`, opacity: titleProgress }}>
              <span style={{ fontSize: 52, fontWeight: 300, color: "#e2e8f0" }}>Vad &auml;r </span>
              <AccentText color="#c084fc" fontSize={52} fontWeight={800} glow={15}>Vibecoding</AccentText>
              <span style={{ fontSize: 52, fontWeight: 300, color: "#e2e8f0" }}>?</span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <StepBox icon="💡" title="Beskriv din id&eacute;" subtitle="P&aring; vanlig svenska" progress={step1} color="139, 92, 246" />
            <div style={{ opacity: arrowOpacity, transform: `scale(${arrowPulse})`, fontSize: 32, color: "#6366f1" }}>→</div>
            <StepBox icon="🤖" title="AI skriver koden" subtitle="P&aring; n&aring;gra sekunder" progress={step2} color="99, 102, 241" />
            <div style={{ opacity: arrow2Opacity, transform: `scale(${arrowPulse})`, fontSize: 32, color: "#22c55e" }}>→</div>
            <StepBox icon="🚀" title="Du f&aring;r resultatet" subtitle="Redo att anv&auml;nda" progress={step3} color="34, 197, 94" />
          </div>

          <div style={{ marginTop: 60, opacity: bottomOpacity }}>
            <span style={{ fontSize: 24, color: "#94a3b8", fontWeight: 400 }}>
              Inga f&ouml;rkunskaper kr&auml;vs &mdash; bara en id&eacute;
            </span>
          </div>
        </div>
      </AbsoluteFill>

      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.5) 100%)", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
