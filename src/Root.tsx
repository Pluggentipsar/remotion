import { Composition } from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { SETTPromo } from "./SETTPromo";

loadInter();
loadJetBrainsMono();

// 7 scenes: 120 + 150 + 210 + 210 + 120 + 140 + 180 = 1130
// 6 transitions: 20 + 18 + 20 + 18 + 20 + 22 = 118
// Net: 1012 frames = ~33.7 seconds
const DURATION = 1012;

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="SETTPromo"
        component={SETTPromo}
        durationInFrames={DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
