# Remotion sample video

A 15-second vertical video (1080×1920, 30 fps) about being made in code.

```bash
npm install
npm run dev                                          # preview and edit
npx remotion render SampleVideo out/sample-video.mp4 # export
```

- `src/Composition.tsx`: scene order and transitions
- `src/Hook.tsx`, `Code.tsx`, `Frames.tsx`, `Outro.tsx`: the scenes
- `src/theme.ts`: colours and fonts
- `scripts/soundtrack.mjs`: generates `public/soundtrack.wav` (`node scripts/soundtrack.mjs`)

Remotion is free for individuals and small teams; larger companies need a [license](https://www.remotion.dev/docs/license/pricing).
