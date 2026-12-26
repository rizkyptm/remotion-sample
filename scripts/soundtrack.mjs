// Generates public/soundtrack.wav: a small beat plus cues placed on video frames.
import { writeFileSync } from "node:fs";
const SR = 48000,
  FPS = 30,
  N = Math.round((444 / FPS) * SR);
const out = new Float32Array(N);
let seed = 7;
const noise = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const add = (frame, dur, gain, fn) => {
  const s = Math.round((frame / FPS) * SR),
    n = Math.round(dur * SR);
  for (let i = 0; i < n && s + i < N; i++) {
    const fadeOut = Math.min(1, (n - i) / 400),
      fadeIn = Math.min(1, i / 60);
    out[s + i] += gain * fadeIn * fadeOut * fn(i / SR, i / n);
  }
};
const sin = (f, t) => Math.sin(2 * Math.PI * f * t);
const kick = (f, g = 0.5) =>
  add(
    f,
    0.3,
    g,
    (t) =>
      Math.sin(2 * Math.PI * (48 * t + 6 * (1 - Math.exp(-t * 28)))) *
      Math.exp(-t * 11),
  );
const hat = (f, g = 0.05) => {
  let p = 0;
  add(f, 0.06, g, (t) => {
    const x = noise(),
      y = x - p;
    p = x;
    return y * Math.exp(-t * 70);
  });
};
const key = (f) => {
  let p = 0;
  add(f, 0.04, 0.12, (t) => {
    p += 0.35 * (noise() - p);
    return (p + 0.3 * sin(1500, t)) * Math.exp(-t * 130);
  });
};
const pluck = (f, hz, g = 0.16) =>
  add(
    f,
    0.7,
    g,
    (t) =>
      (sin(hz, t) + 0.35 * sin(hz * 2, t) + 0.12 * sin(hz * 3, t)) *
      Math.exp(-t * 7),
  );
const whoosh = (f) => {
  let p = 0;
  add(f - 3, 0.6, 0.55, (t, u) => {
    p += (0.03 + 0.2 * Math.sin(Math.PI * u)) * (noise() - p);
    return p * Math.sin(Math.PI * u) ** 2;
  });
};

[2, 10, 18, 26].forEach((f) => kick(f, 0.7)); // words
pluck(44, 659, 0.22); // square full stop
[78, 231, 339].forEach(whoosh); // transitions
const C = 78; // code scene
for (const [a, b, n] of [
  [14, 24, 7],
  [34, 50, 14],
  [62, 74, 10],
  [88, 108, 18],
  [112, 115, 2],
])
  for (let i = 0; i < n; i++) key(C + a + ((b - a) * i) / n);
[
  [25, 330],
  [51, 440],
  [75, 554],
  [109, 659],
].forEach(([f, hz]) => {
  pluck(C + f, hz, 0.2);
  pluck(C + f, hz / 2, 0.12);
});
for (let i = 0; i < 9; i++)
  pluck(
    339 + 16 + i * 4,
    330 * 2 ** ([0, 2, 4, 7, 9, 12, 14, 16, 19][i] / 12),
    0.13,
  ); // tiles
for (let f = 90; f < 400; f += 15) {
  kick(f, 0.34);
  hat(f + 7.5);
} // 120 bpm
const chords = [
  [110, 220, 277],
  [92.5, 185, 220],
  [73.4, 185, 220],
  [82.4, 208, 247],
];
for (let i = 0; i < 6; i++)
  chords[i % 4].forEach((hz) =>
    add(
      45 + i * 60,
      2.1,
      0.045,
      (t, u) =>
        (sin(hz, t) + 0.4 * sin(hz * 2.003, t)) * Math.sin(Math.PI * u) ** 0.5,
    ),
  );
[110, 220, 277, 330, 440].forEach((hz) =>
  add(405, 1.3, 0.09, (t) => sin(hz, t) * Math.exp(-t * 2.6)),
);

let peak = 0;
for (let i = 0; i < N; i++) {
  out[i] = Math.tanh(out[i] * 1.3);
  peak = Math.max(peak, Math.abs(out[i]));
}
const buf = Buffer.alloc(44 + N * 2);
buf.write("RIFF", 0);
buf.writeUInt32LE(36 + N * 2, 4);
buf.write("WAVEfmt ", 8);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(1, 22);
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 2, 28);
buf.writeUInt16LE(2, 32);
buf.writeUInt16LE(16, 34);
buf.write("data", 36);
buf.writeUInt32LE(N * 2, 40);
for (let i = 0; i < N; i++)
  buf.writeInt16LE(Math.round((out[i] / peak) * 0.84 * 32767), 44 + i * 2);
writeFileSync(new URL("../public/soundtrack.wav", import.meta.url), buf);
