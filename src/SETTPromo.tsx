import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { SceneIntro } from "./scenes/SceneIntro";
import { SceneProblem } from "./scenes/SceneProblem";
import { SceneGameDemo } from "./scenes/SceneGameDemo";
import { SceneQuizDemo } from "./scenes/SceneQuizDemo";
import { SceneSolution } from "./scenes/SceneSolution";
import { SceneDemo } from "./scenes/SceneDemo";
import { SceneCTA } from "./scenes/SceneCTA";

export const SETTPromo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#030014" }}>
      <TransitionSeries>
        {/* 1: Hook + "Vibecoding för lärare" */}
        <TransitionSeries.Sequence durationInFrames={120}>
          <SceneIntro />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })}
        />

        {/* 2: Vad är Vibecoding? (3 steps) */}
        <TransitionSeries.Sequence durationInFrames={150}>
          <SceneProblem />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        {/* 3: Game demo — code → game preview */}
        <TransitionSeries.Sequence durationInFrames={210}>
          <SceneGameDemo />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })}
        />

        {/* 4: Quiz demo — code → quiz preview */}
        <TransitionSeries.Sequence durationInFrames={210}>
          <SceneQuizDemo />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        {/* 5: "Och så mycket mer..." — overview cards */}
        <TransitionSeries.Sequence durationInFrames={120}>
          <SceneSolution />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })}
        />

        {/* 6: "Ytterligare ett språk" — deeper meaning */}
        <TransitionSeries.Sequence durationInFrames={140}>
          <SceneDemo />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 22 })}
        />

        {/* 7: CTA — SETT 2026 */}
        <TransitionSeries.Sequence durationInFrames={180}>
          <SceneCTA />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
