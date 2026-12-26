import { AbsoluteFill, interpolate, spring, useCurrentFrame } from "remotion";
import { BLUE, clamp, CORAL, DISPLAY, INK, MONO, WHITE, YELLOW } from "./theme";

const W = 920;
const H = 560;
const START = 14;
const END = 100;
const value = (t: number) =>
  spring({ frame: t * 60, fps: 30, config: { damping: 7, stiffness: 60 } });
const point = (t: number) => ({ x: t * W, y: H - value(t) * H * 0.68 });

export const Frames: React.FC<{ startsAt: number }> = ({ startsAt }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [START, END], [0, 1], clamp);
  const steps = Math.max(1, Math.round(t * 120));
  const path = Array.from({ length: steps + 1 }, (_, i) =>
    point((i / steps) * t),
  )
    .map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`)
    .join(" ");
  const dot = point(t);
  return (
    <AbsoluteFill
      style={{
        backgroundColor: INK,
        color: WHITE,
        padding: "200px 80px",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          fontFamily: DISPLAY,
          fontSize: 104,
          lineHeight: 1.08,
          letterSpacing: "-0.03em",
        }}
      >
        One number drives every pixel.
      </div>
      <svg width={W} height={H} style={{ overflow: "visible" }}>
        {Array.from({ length: 24 }, (_, i) => (
          <line
            key={i}
            x1={(i / 23) * W}
            x2={(i / 23) * W}
            y1={H + 30}
            y2={H + (i / 23 <= t ? 80 : 50)}
            stroke={i / 23 <= t ? YELLOW : WHITE}
            strokeOpacity={i / 23 <= t ? 1 : 0.35}
            strokeWidth={6}
          />
        ))}
        <path
          d={path}
          fill="none"
          stroke={BLUE}
          strokeWidth={16}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x={dot.x - 44}
          y={dot.y - 44}
          width={88}
          height={88}
          fill={CORAL}
          transform={`rotate(${value(t) * 180} ${dot.x} ${dot.y})`}
        />
      </svg>
      <div>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 52 }}>
          frame
        </div>
        <div
          style={{
            fontFamily: DISPLAY,
            fontSize: 340,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            color: YELLOW,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {startsAt + frame}
        </div>
      </div>
    </AbsoluteFill>
  );
};
