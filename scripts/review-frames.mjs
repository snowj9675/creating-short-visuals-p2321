// Renders stills at the busiest moments (each keyword, gloss and sentence end)
// into out/review/ so layout can be checked before a full render.
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync } from "node:fs";
import path from "node:path";

const browserExecutable = process.env.REMOTION_BROWSER || null;
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.tsx") });
const composition = await selectComposition({ serveUrl, id: "PanadolVideo", browserExecutable });

// Pass frame numbers to check specific moments, or get 36 evenly spaced ones.
const frames = process.argv.slice(2).map(Number).filter(Number.isFinite);
const list = frames.length ? frames : Array.from({ length: 36 }, (_, i) => Math.round((i + 0.5) * (composition.durationInFrames / 36)));

mkdirSync("out/review", { recursive: true });
for (const frame of list) {
  await renderStill({ serveUrl, composition, frame, scale: 0.4, browserExecutable, imageFormat: "jpeg", output: `out/review/f${String(frame).padStart(4, "0")}.jpg` });
}
console.log(`${list.length} stills in out/review (video is ${composition.durationInFrames} frames)`);
