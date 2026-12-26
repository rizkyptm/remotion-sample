import { Composition } from "remotion";
import { SampleVideo } from "./Composition";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="SampleVideo"
    component={SampleVideo}
    durationInFrames={444}
    fps={30}
    width={1080}
    height={1920}
  />
);
