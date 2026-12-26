import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  interpolateColors,
  useCurrentFrame,
} from "remotion";
import { BLUE, clamp, INK, MONO, WHITE, YELLOW } from "./theme";

// Each line is typed between two frames; the shape reacts when it is finished.
const LINES = [
  { text: "<Square", from: 14, to: 24 },
  { text: '  color="yellow"', from: 34, to: 50 },
  { text: "  size={520}", from: 62, to: 74 },
  { text: "  rotate={frame * 3}", from: 88, to: 108 },
  { text: "/>", from: 112, to: 115 },
];

const Editor: React.FC = () => {
  const frame = useCurrentFrame();
  const active = LINES.reduce((acc, l, i) => (frame >= l.from ? i : acc), 0);
  return (
    <div
      style={{
        fontFamily: MONO,
        fontWeight: 700,
        fontSize: 60,
        lineHeight: 1.6,
        whiteSpace: "pre",
        color: WHITE,
      }}
    >
      {LINES.map((l, i) => {
        const count = Math.round(
          interpolate(frame, [l.from, l.to], [0, l.text.length], clamp),
        );
        const typed = l.text.slice(0, count);
        const eq = typed.indexOf("=");
        return (
          <div
            key={l.text}
            style={{ height: 96, display: "flex", alignItems: "center" }}
          >
            <span>{eq < 0 ? typed : typed.slice(0, eq + 1)}</span>
            <span style={{ color: YELLOW }}>
              {eq < 0 ? "" : typed.slice(eq + 1)}
            </span>
            {i === active ? (
              <span
                style={{
                  width: 30,
                  height: 66,
                  marginLeft: 4,
                  backgroundColor: WHITE,
                }}
              />
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

const Shape: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div
      name="Square"
      style={{
        width: 520,
        height: 520,
        backgroundColor: interpolateColors(frame, [50, 58], [WHITE, YELLOW]),
        scale: interpolate(frame, [24, 38, 74, 92], [0, 0.4, 0.4, 1], {
          ...clamp,
          easing: Easing.spring({ damping: 12 }),
        }),
        rotate: `${Math.max(0, frame - 108) * 3}deg`,
      }}
    />
  );
};

export const Code: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: BLUE }}>
    <div
      style={{
        height: 1060,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Shape />
    </div>
    <div style={{ flex: 1, backgroundColor: INK, padding: "90px 80px" }}>
      <Editor />
    </div>
  </AbsoluteFill>
);
