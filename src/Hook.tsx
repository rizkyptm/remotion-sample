import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { BLUE, clamp, DISPLAY, INK, YELLOW } from "./theme";

const Word: React.FC<{
  text: string;
  at: number;
  children?: React.ReactNode;
}> = ({ text, at, children }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        overflow: "hidden",
        paddingBottom: 14,
        display: "flex",
        alignItems: "baseline",
      }}
    >
      <Interactive.Div
        name={text}
        style={{
          translate: interpolate(
            frame,
            [at, at + 14],
            ["0px 280px", "0px 0px"],
            {
              ...clamp,
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            },
          ),
        }}
      >
        {text}
      </Interactive.Div>
      {children}
    </div>
  );
};

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: YELLOW,
        color: INK,
        fontFamily: DISPLAY,
        fontSize: 214,
        lineHeight: 1.08,
        letterSpacing: "-0.035em",
        justifyContent: "center",
        paddingLeft: 80,
      }}
    >
      <Word text="This" at={2} />
      <Word text="video" at={10} />
      <Word text="is" at={18} />
      <Word text="code" at={26}>
        <Interactive.Div
          name="Square full stop"
          style={{
            width: 62,
            height: 62,
            marginLeft: 22,
            backgroundColor: BLUE,
            scale: interpolate(frame, [42, 58], [0, 1], {
              ...clamp,
              easing: Easing.spring({ damping: 11 }),
            }),
            rotate: interpolate(frame, [42, 58], ["-180deg", "0deg"], {
              ...clamp,
              easing: Easing.out(Easing.cubic),
            }),
          }}
        />
      </Word>
    </AbsoluteFill>
  );
};
