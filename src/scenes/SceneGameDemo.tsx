import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  random,
} from "remotion";
import { Particles } from "../components/Particles";
import { GlowOrb } from "../components/GlowOrb";
import { AccentText } from "../components/GradientText";

/**
 * Scene 3: Game Demo
 * Left: code being typed. Right: a simple game preview appearing.
 */

const CodeLine: React.FC<{ num: number; text: string; color: string; delay: number; speed?: number }> = ({
  num, text, color, delay, speed = 2,
}) => {
  const frame = useCurrentFrame();
  const chars = Math.min(Math.floor(Math.max(0, frame - delay) * speed), text.length);
  const visible = frame > delay ? text.slice(0, chars) : "";
  const typing = frame > delay && chars < text.length;

  return (
    <div style={{ display: "flex", gap: 16, marginBottom: 4, minHeight: 28 }}>
      <span style={{ fontSize: 16, color: "#3e4a5c", fontFamily: "'JetBrains Mono', monospace", width: 24, textAlign: "right" }}>{num}</span>
      <span style={{ fontSize: 17, color, fontFamily: "'JetBrains Mono', monospace", whiteSpace: "pre" }}>
        {visible}{typing && <span style={{ color: "#22c55e", opacity: Math.floor(frame / 8) % 2 === 0 ? 1 : 0 }}>|</span>}
      </span>
    </div>
  );
};

export const SceneGameDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title
  const titleProgress = spring({ frame, fps, config: { damping: 14, stiffness: 80 } });

  // Editor entrance
  const editorProgress = spring({ frame: frame - 15, fps, config: { damping: 15, stiffness: 60 } });
  const editorOpacity = interpolate(frame, [13, 25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Game preview entrance
  const gameProgress = spring({ frame: frame - 100, fps, config: { damping: 12, stiffness: 70 } });
  const sparkle = interpolate(frame, [100, 110, 120], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Animated game elements
  const paddleX = interpolate(frame, [110, 130, 150, 170, 190], [140, 200, 120, 220, 160], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const ballY = Math.abs(interpolate((frame - 110) % 40, [0, 20, 40], [-60, 60, -60]));
  const ballX = interpolate(frame, [110, 210], [50, 280], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Score animation
  const score = Math.floor(Math.max(0, frame - 120) / 25);

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(145deg, #020a18 0%, #0a1530 40%, #0d1f3c 60%, #020a18 100%)",
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>
      <Particles count={25} color="139, 92, 246" seed="game-demo" />
      <GlowOrb x="35%" y="45%" size={500} color="rgba(139, 92, 246, 0.07)" delay={0} />
      <GlowOrb x="70%" y="50%" size={400} color="rgba(34, 197, 94, 0.06)" delay={15} />

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", zIndex: 1 }}>
        <div>
          {/* Title */}
          <div style={{ textAlign: "center", overflow: "hidden", marginBottom: 40 }}>
            <div style={{ transform: `translateY(${interpolate(titleProgress, [0, 1], [50, 0])}px)`, opacity: titleProgress }}>
              <span style={{ fontSize: 22, color: "#64748b", letterSpacing: 4, textTransform: "uppercase", fontWeight: 600 }}>
                Exempel 1
              </span>
              <div style={{ marginTop: 8 }}>
                <span style={{ fontSize: 46, fontWeight: 300, color: "#e2e8f0" }}>Skapa ett </span>
                <AccentText color="#8b5cf6" fontSize={46} fontWeight={800} glow={12}>l&auml;rospel</AccentText>
              </div>
            </div>
          </div>

          {/* Two panels */}
          <div style={{ display: "flex", gap: 30, alignItems: "flex-start" }}>
            {/* Code editor */}
            <div style={{
              opacity: editorOpacity,
              transform: `scale(${interpolate(editorProgress, [0, 1], [0.92, 1])})`,
              background: "rgba(8, 12, 28, 0.9)",
              borderRadius: 18, padding: "20px 26px 26px",
              border: "1px solid rgba(139, 92, 246, 0.2)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
              width: 580,
            }}>
              {/* Chrome */}
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#eab308" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e" }} />
                <span style={{ marginLeft: 12, fontSize: 12, color: "#475569", fontFamily: "'JetBrains Mono', monospace" }}>game.py</span>
              </div>

              <CodeLine num={1} text='prompt = """' color="#6ee7b7" delay={20} />
              <CodeLine num={2} text="  Skapa ett mattespel d&auml;r" color="#86efac" delay={28} />
              <CodeLine num={3} text="  eleven ska f&aring;nga r&auml;tt" color="#86efac" delay={38} />
              <CodeLine num={4} text="  svar med en paddle." color="#86efac" delay={48} />
              <CodeLine num={5} text="  Tal 1-20, addition." color="#86efac" delay={56} />
              <CodeLine num={6} text='"""' color="#6ee7b7" delay={64} speed={4} />
              <CodeLine num={7} text="" color="#475569" delay={999} />
              <CodeLine num={8} text="game = vibecode(prompt)" color="#93c5fd" delay={70} speed={2.5} />
              <CodeLine num={9} text="game.deploy()" color="#93c5fd" delay={82} speed={2.5} />

              {/* Status line */}
              <div style={{
                marginTop: 14, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.05)",
                fontSize: 13, fontFamily: "'JetBrains Mono', monospace",
                opacity: interpolate(frame, [88, 98], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              }}>
                <span style={{ color: "#22c55e" }}>✓</span>
                <span style={{ color: "#64748b" }}> Spel genererat &mdash; 2.3 sekunder</span>
              </div>
            </div>

            {/* Game preview */}
            <div style={{
              opacity: gameProgress,
              transform: `translateX(${interpolate(gameProgress, [0, 1], [50, 0])}px)`,
              width: 380,
            }}>
              <div style={{
                background: "rgba(8, 12, 28, 0.9)",
                borderRadius: 18, padding: "20px 22px 22px",
                border: "1px solid rgba(34, 197, 94, 0.2)",
                boxShadow: `0 20px 50px rgba(0,0,0,0.5), 0 0 ${sparkle * 30}px rgba(34, 197, 94, ${sparkle * 0.3})`,
              }}>
                {/* Preview header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, paddingBottom: 10, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <span style={{ fontSize: 12, color: "#22c55e", fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>LIVE PREVIEW</span>
                  <span style={{ fontSize: 12, color: "#64748b", fontFamily: "'JetBrains Mono', monospace" }}>Po&auml;ng: {score}</span>
                </div>

                {/* Game area */}
                <div style={{
                  background: "#0a0f20",
                  borderRadius: 12, height: 220,
                  position: "relative", overflow: "hidden",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}>
                  {/* Question */}
                  <div style={{ textAlign: "center", paddingTop: 12 }}>
                    <span style={{ fontSize: 20, color: "#e2e8f0", fontWeight: 700 }}>7 + 8 = ?</span>
                  </div>

                  {/* Falling answers */}
                  {[
                    { val: "15", x: 60, correct: true },
                    { val: "13", x: 160, correct: false },
                    { val: "16", x: 260, correct: false },
                  ].map((ans, i) => {
                    const fallY = interpolate((frame - 115 + i * 10) % 60, [0, 60], [-20, 200], {
                      extrapolateLeft: "clamp", extrapolateRight: "clamp",
                    });
                    return (
                      <div key={i} style={{
                        position: "absolute", left: ans.x, top: 50 + fallY,
                        width: 44, height: 44, borderRadius: 10,
                        background: ans.correct ? "rgba(34, 197, 94, 0.2)" : "rgba(239, 68, 68, 0.15)",
                        border: `1px solid ${ans.correct ? "rgba(34, 197, 94, 0.4)" : "rgba(239, 68, 68, 0.3)"}`,
                        display: "flex", justifyContent: "center", alignItems: "center",
                        fontSize: 18, fontWeight: 700, color: ans.correct ? "#22c55e" : "#f87171",
                        opacity: gameProgress,
                      }}>{ans.val}</div>
                    );
                  })}

                  {/* Paddle */}
                  <div style={{
                    position: "absolute", bottom: 12, left: paddleX,
                    width: 70, height: 14, borderRadius: 7,
                    background: "linear-gradient(90deg, #8b5cf6, #6366f1)",
                    opacity: gameProgress,
                  }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
