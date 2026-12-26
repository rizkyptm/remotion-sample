import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const YELLOW = "#FFD21F";
export const BLUE = "#2340FF";
export const INK = "#0D1024";
export const WHITE = "#FFFFFF";
export const CORAL = "#FF5B3D";

export const DISPLAY = "Archivo Black";
export const MONO = "JetBrains Mono";

loadFont({
  family: DISPLAY,
  url: staticFile("archivo-black-latin-400-normal.woff2"),
});
loadFont({
  family: MONO,
  url: staticFile("jetbrains-mono-latin-700-normal.woff2"),
  weight: "700",
});

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;
