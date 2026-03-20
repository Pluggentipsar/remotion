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

export const SceneIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hookOpacity = interpolate(frame, [5, 20], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const hookY = interpolate(frame, [5, 20], [30, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const vibeSpring = spring({ frame: frame - 35, fps, config: { damping: 10, stiffness: 60, mass: 0.8 } });
  const vibeScale = interpolate(vibeSpring, [0, 1], [0.6, 1]);
  const vibeGlow = interpolate(frame, [35, 55, 75], [0, 40, 18], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const subProgress = spring({ frame: frame - 55, fps, config: { damping: 14, stiffness: 100 } });

  const underlineWidth = interpolate(
    spring({ frame: frame - 65, fps, config: { damping: 20, stiffness: 80 } }),
    [0, 1], [0, 100]
  );

  const taglineOpacity = interpolate(frame, [80, 95], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const sceneScale = interpolate(frame, [0, 120], [1.04, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(145deg, #06021a 0%, #150d35 40%, #1a0e3a 60%, #0d0620 100%)",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      <div style={{ position: "absolute", inset: 0, transform: `scale(${sceneScale})` }}>
        <AnimatedGrid color="99, 60, 200" spacing={100} />
        <FloatingShapes count={10} seed="intro-shapes" />
        <Particles count={50} color="139, 92, 246" seed="intro" />
        <GlowOrb x="20%" y="30%" size={500} color="rgba(139, 92, 246, 0.12)" delay={0} />
        <GlowOrb x="75%" y="60%" size={400} color="rgba(34, 197, 94, 0.08)" delay={30} />
        <GlowOrb x="50%" y="50%" size={700} color="rgba(99, 60, 200, 0.06)" pulseSpeed={0.01} delay={15} />

        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", zIndex: 1 }}>
          <div style={{ textAlign: "center", maxWidth: 1400, padding: "0 40px" }}>
            {/* Hook */}
            <div style={{ opacity: hookOpacity, transform: `translateY(${hookY}px)`, marginBottom: 28 }}>
              <span style={{ fontSize: 36, fontWeight: 400, color: "#94a3b8", letterSpacing: 2 }}>
                T&auml;nk om du hade ett helt nytt spr&aring;k
              </span>
            </div>

            {/* Title */}
            <div style={{ transform: `scale(${vibeScale})`, opacity: vibeSpring, marginBottom: 16 }}>
              <AccentText color="#c084fc" fontSize={120} fontWeight={900} glow={vibeGlow} style={{ letterSpacing: -3 }}>
                Vibecoding
              </AccentText>
            </div>

            {/* Subtitle */}
            <div style={{ overflow: "hidden" }}>
              <div style={{ transform: `translateY(${interpolate(subProgress, [0, 1], [50, 0])}px)`, opacity: subProgress }}>
                <span style={{ fontSize: 52, color: "#e2e8f0", fontWeight: 300, letterSpacing: 6 }}>
                  f&ouml;r l&auml;rare
                </span>
              </div>
            </div>

            {/* Underline */}
            <div style={{
              width: `${underlineWidth}%`, maxWidth: 400, height: 2,
              background: "linear-gradient(90deg, transparent, #a78bfa, #22c55e, transparent)",
              margin: "24px auto 0", borderRadius: 2,
            }} />
          </div>

          {/* Bottom tagline */}
          <div style={{ position: "absolute", bottom: 70, left: 0, right: 0, textAlign: "center", opacity: taglineOpacity }}>
            <span style={{ fontSize: 18, color: "#64748b", letterSpacing: 3, textTransform: "uppercase", fontWeight: 500 }}>
              Skapa spel &bull; quiz &bull; webbsidor &bull; simuleringar
            </span>
          </div>
        </AbsoluteFill>

        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 100%)", pointerEvents: "none" }} />
      </div>
    </AbsoluteFill>
  );
};
