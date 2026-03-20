import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from "remotion";
import { Particles } from "../components/Particles";
import { GlowOrb } from "../components/GlowOrb";
import { AccentText } from "../components/GradientText";
import { FloatingShapes } from "../components/FloatingShapes";

/** Scene 5: "Vad kan du skapa?" — overview of all possibilities */

const CreateCard: React.FC<{
  icon: string; title: string; description: string; color: string; delay: number;
}> = ({ icon, title, description, color, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 80 } });
  const scale = interpolate(progress, [0, 1], [0.7, 1]);
  const y = interpolate(progress, [0, 1], [50, 0]);
  const rotation = interpolate(progress, [0, 1], [5, 0]);
  const shimmerX = interpolate(frame, [delay + 25, delay + 55], [-120, 300], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const float = Math.sin((frame + delay) * 0.04) * 3;

  return (
    <div style={{
      width: 380, borderRadius: 24,
      background: "rgba(12, 15, 35, 0.85)",
      border: `1px solid ${color}25`, padding: "32px 28px",
      transform: `scale(${scale}) translateY(${y + float}px) rotate(${rotation}deg)`,
      opacity: progress, position: "relative", overflow: "hidden",
      boxShadow: "0 20px 50px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
    }}>
      <div style={{ position: "absolute", top: 0, left: shimmerX, width: 80, height: "100%", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent)", transform: "skewX(-20deg)", pointerEvents: "none" }} />
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 12 }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: `${color}15`, border: `1px solid ${color}30`, display: "flex", justifyContent: "center", alignItems: "center", fontSize: 30, flexShrink: 0 }}>{icon}</div>
        <div style={{ fontSize: 28, fontWeight: 700, color: "#f1f5f9" }}>{title}</div>
      </div>
      <div style={{ fontSize: 17, color: "#94a3b8", lineHeight: 1.5, paddingLeft: 4 }}>{description}</div>
      <div style={{ position: "absolute", bottom: 0, left: "15%", right: "15%", height: 2, background: `linear-gradient(90deg, transparent, ${color}, transparent)`, opacity: 0.5 }} />
    </div>
  );
};

export const SceneSolution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleProgress = spring({ frame, fps, config: { damping: 14, stiffness: 80 } });

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(145deg, #020a18 0%, #0a1530 40%, #0d1a38 60%, #020a18 100%)",
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>
      <FloatingShapes count={8} seed="create" />
      <Particles count={35} color="99, 102, 241" seed="create-p" />
      <GlowOrb x="50%" y="30%" size={500} color="rgba(99, 102, 241, 0.07)" delay={0} />
      <GlowOrb x="25%" y="70%" size={400} color="rgba(34, 197, 94, 0.06)" delay={15} />

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", zIndex: 1 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ overflow: "hidden", marginBottom: 50 }}>
            <div style={{ transform: `translateY(${interpolate(titleProgress, [0, 1], [60, 0])}px)`, opacity: titleProgress }}>
              <span style={{ fontSize: 52, fontWeight: 300, color: "#e2e8f0" }}>Och s&aring; mycket </span>
              <AccentText color="#22c55e" fontSize={52} fontWeight={800} glow={12}>mer</AccentText>
              <span style={{ fontSize: 52, fontWeight: 300, color: "#e2e8f0" }}>...</span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, maxWidth: 820 }}>
            <CreateCard icon="🌐" title="Webbsidor" description="Presentationer och portfolios som imponerar" color="#22c55e" delay={15} />
            <CreateCard icon="🔬" title="Simuleringar" description="Visualisera abstrakt kunskap interaktivt" color="#f59e0b" delay={25} />
            <CreateCard icon="📊" title="Datavisualisering" description="G&ouml;r statistik och data levande" color="#06b6d4" delay={35} />
            <CreateCard icon="🎨" title="Kreativa verktyg" description="Ritappar, musikskapare, ber&auml;ttelser" color="#ec4899" delay={45} />
          </div>
        </div>
      </AbsoluteFill>

      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
