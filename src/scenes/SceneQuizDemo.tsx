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

/**
 * Scene 4: Quiz Demo
 * Left: code being typed. Right: interactive quiz preview.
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
        {visible}{typing && <span style={{ color: "#06b6d4", opacity: Math.floor(frame / 8) % 2 === 0 ? 1 : 0 }}>|</span>}
      </span>
    </div>
  );
};

export const SceneQuizDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({ frame, fps, config: { damping: 14, stiffness: 80 } });
  const editorProgress = spring({ frame: frame - 15, fps, config: { damping: 15, stiffness: 60 } });
  const editorOpacity = interpolate(frame, [13, 25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const quizProgress = spring({ frame: frame - 95, fps, config: { damping: 12, stiffness: 70 } });
  const sparkle = interpolate(frame, [95, 105, 115], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Quiz interaction animation
  const answerHighlight = interpolate(frame, [130, 140], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const checkmark = spring({ frame: frame - 142, fps, config: { damping: 10, stiffness: 100 } });
  const progressBar = interpolate(frame, [130, 190], [25, 75], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const QuizOption: React.FC<{ text: string; isCorrect: boolean; index: number }> = ({ text, isCorrect, index }) => {
    const optionProgress = spring({ frame: frame - 100 - index * 6, fps, config: { damping: 12 } });
    const selected = isCorrect && answerHighlight > 0;

    return (
      <div style={{
        opacity: optionProgress,
        transform: `translateY(${interpolate(optionProgress, [0, 1], [15, 0])}px)`,
        background: selected ? "rgba(34, 197, 94, 0.15)" : "rgba(255, 255, 255, 0.04)",
        border: `1.5px solid ${selected ? "rgba(34, 197, 94, 0.5)" : "rgba(255, 255, 255, 0.08)"}`,
        borderRadius: 12, padding: "12px 16px",
        marginBottom: 8, display: "flex", alignItems: "center", gap: 12,
        transition: "none",
      }}>
        <div style={{
          width: 24, height: 24, borderRadius: "50%",
          border: `2px solid ${selected ? "#22c55e" : "rgba(255,255,255,0.2)"}`,
          display: "flex", justifyContent: "center", alignItems: "center",
          background: selected ? "rgba(34, 197, 94, 0.3)" : "transparent",
        }}>
          {selected && <span style={{ fontSize: 14, color: "#22c55e", transform: `scale(${checkmark})` }}>✓</span>}
        </div>
        <span style={{ fontSize: 15, color: selected ? "#22c55e" : "#cbd5e1", fontWeight: selected ? 600 : 400 }}>{text}</span>
      </div>
    );
  };

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(145deg, #020a18 0%, #081428 40%, #0a1830 60%, #020a18 100%)",
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>
      <Particles count={25} color="6, 182, 212" seed="quiz-demo" />
      <GlowOrb x="35%" y="45%" size={500} color="rgba(6, 182, 212, 0.07)" delay={0} />
      <GlowOrb x="70%" y="50%" size={400} color="rgba(139, 92, 246, 0.05)" delay={15} />

      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", zIndex: 1 }}>
        <div>
          {/* Title */}
          <div style={{ textAlign: "center", overflow: "hidden", marginBottom: 40 }}>
            <div style={{ transform: `translateY(${interpolate(titleProgress, [0, 1], [50, 0])}px)`, opacity: titleProgress }}>
              <span style={{ fontSize: 22, color: "#64748b", letterSpacing: 4, textTransform: "uppercase", fontWeight: 600 }}>
                Exempel 2
              </span>
              <div style={{ marginTop: 8 }}>
                <span style={{ fontSize: 46, fontWeight: 300, color: "#e2e8f0" }}>Skapa ett </span>
                <AccentText color="#06b6d4" fontSize={46} fontWeight={800} glow={12}>interaktivt quiz</AccentText>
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
              border: "1px solid rgba(6, 182, 212, 0.2)",
              boxShadow: "0 20px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
              width: 560,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#eab308" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#22c55e" }} />
                <span style={{ marginLeft: 12, fontSize: 12, color: "#475569", fontFamily: "'JetBrains Mono', monospace" }}>quiz.py</span>
              </div>

              <CodeLine num={1} text='prompt = """' color="#6ee7b7" delay={20} />
              <CodeLine num={2} text="  Skapa ett quiz om" color="#86efac" delay={28} />
              <CodeLine num={3} text="  fotosyntesen f&ouml;r &aring;k 7." color="#86efac" delay={38} />
              <CodeLine num={4} text="  5 fr&aring;gor, flerval." color="#86efac" delay={48} />
              <CodeLine num={5} text="  Visa r&auml;tt svar direkt." color="#86efac" delay={56} />
              <CodeLine num={6} text='"""' color="#6ee7b7" delay={64} speed={4} />
              <CodeLine num={7} text="" color="#475569" delay={999} />
              <CodeLine num={8} text="quiz = vibecode(prompt)" color="#93c5fd" delay={70} speed={2.5} />
              <CodeLine num={9} text="quiz.share(klass='7B')" color="#93c5fd" delay={82} speed={2} />

              <div style={{
                marginTop: 14, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.05)",
                fontSize: 13, fontFamily: "'JetBrains Mono', monospace",
                opacity: interpolate(frame, [88, 98], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              }}>
                <span style={{ color: "#06b6d4" }}>✓</span>
                <span style={{ color: "#64748b" }}> Quiz skapat &mdash; delat med klass 7B</span>
              </div>
            </div>

            {/* Quiz preview */}
            <div style={{
              opacity: quizProgress,
              transform: `translateX(${interpolate(quizProgress, [0, 1], [50, 0])}px)`,
              width: 380,
            }}>
              <div style={{
                background: "rgba(8, 12, 28, 0.9)",
                borderRadius: 18, padding: "20px 22px 22px",
                border: "1px solid rgba(6, 182, 212, 0.2)",
                boxShadow: `0 20px 50px rgba(0,0,0,0.5), 0 0 ${sparkle * 30}px rgba(6, 182, 212, ${sparkle * 0.3})`,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, paddingBottom: 10, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <span style={{ fontSize: 12, color: "#06b6d4", fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>LIVE PREVIEW</span>
                  <span style={{ fontSize: 12, color: "#64748b", fontFamily: "'JetBrains Mono', monospace" }}>Fr&aring;ga 2/5</span>
                </div>

                {/* Progress bar */}
                <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2, marginBottom: 18 }}>
                  <div style={{ height: 4, borderRadius: 2, background: "#06b6d4", width: `${progressBar}%` }} />
                </div>

                {/* Question */}
                <div style={{ fontSize: 18, color: "#f1f5f9", fontWeight: 600, marginBottom: 18, lineHeight: 1.4 }}>
                  Vad beh&ouml;ver en v&auml;xt f&ouml;r att utf&ouml;ra fotosyntes?
                </div>

                {/* Options */}
                <QuizOption text="Solljus, vatten och koldioxid" isCorrect={true} index={0} />
                <QuizOption text="Solljus, jord och vatten" isCorrect={false} index={1} />
                <QuizOption text="Syre, vatten och socker" isCorrect={false} index={2} />
                <QuizOption text="Koldioxid, syre och jord" isCorrect={false} index={3} />

                {/* Feedback */}
                <div style={{
                  marginTop: 12, padding: "10px 14px",
                  background: "rgba(34, 197, 94, 0.1)", borderRadius: 10,
                  border: "1px solid rgba(34, 197, 94, 0.2)",
                  opacity: interpolate(checkmark, [0, 1], [0, 1]),
                  transform: `translateY(${interpolate(checkmark, [0, 1], [10, 0])}px)`,
                }}>
                  <span style={{ fontSize: 13, color: "#22c55e", fontWeight: 600 }}>
                    ✓ R&auml;tt! V&auml;xter anv&auml;nder solljus, vatten och CO₂.
                  </span>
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
