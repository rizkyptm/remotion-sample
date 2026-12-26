import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { Easing, staticFile } from "remotion";
import { Code } from "./Code";
import { Frames } from "./Frames";
import { Hook } from "./Hook";
import { Outro } from "./Outro";

const timing = linearTiming({
  durationInFrames: 12,
  easing: Easing.inOut(Easing.cubic),
});

// 90 + 165 + 120 + 105 - 3 * 12 = 444 frames
export const SampleVideo: React.FC = () => (
  <>
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={90}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={timing}
      />
      <TransitionSeries.Sequence name="Code" durationInFrames={165}>
        <Code />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={timing}
      />
      <TransitionSeries.Sequence name="Frames" durationInFrames={120}>
        <Frames startsAt={231} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={timing}
      />
      <TransitionSeries.Sequence name="Outro" durationInFrames={105}>
        <Outro />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <Audio name="Soundtrack" src={staticFile("soundtrack.wav")} />
  </>
);
