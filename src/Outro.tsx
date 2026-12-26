import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { BLUE, clamp, CORAL, DISPLAY, INK, WHITE, YELLOW } from "./theme";

// [background, text, square]
const VARIANTS = [
  [BLUE, WHITE, YELLOW],
  [INK, YELLOW, CORAL],
  [CORAL, INK, WHITE],
  [WHITE, INK, CORAL],
  [CORAL, WHITE, YELLOW],
  [BLUE, YELLOW, WHITE],
  [INK, WHITE, BLUE],
  [BLUE, WHITE, CORAL],
  [WHITE, BLUE, INK],
];

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: YELLOW,
        color: INK,
        fontFamily: DISPLAY,
        padding: "150px 80px 130px",
        justifyContent: "space-between",
      }}
    >
      <Interactive.Div
        name="Headline"
        style={{ fontSize: 112, lineHeight: 1.05, letterSpacing: "-0.035em" }}
      >
        Change a line. Get a new video.
      </Interactive.Div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 25,
        }}
      >
        {VARIANTS.map(([bg, fg, sq], i) => (
          <div
            key={i}
            style={{
              height: 330,
              backgroundColor: bg,
              color: fg,
              fontSize: 64,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              padding: 26,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              scale: interpolate(frame, [14 + i * 4, 28 + i * 4], [0, 1], {
                ...clamp,
                easing: Easing.spring({ damping: 14 }),
              }),
            }}
          >
            <span>This</span>
            <span>video</span>
            <span>is code</span>
            <div
              style={{
                position: "absolute",
                top: 26,
                right: 26,
                width: 56,
                height: 56,
                backgroundColor: sq,
                rotate: `${frame * 3}deg`,
              }}
            />
          </div>
        ))}
      </div>
      <Interactive.Div
        name="Credit"
        style={{
          fontSize: 52,
          opacity: interpolate(frame, [54, 64], [0, 1], clamp),
        }}
      >
        Made with Remotion + Claude
      </Interactive.Div>
    </AbsoluteFill>
  );
};
