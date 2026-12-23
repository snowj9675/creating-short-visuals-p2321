import { Easing, interpolate, spring } from "remotion";

/**
 * Fixed zones on the 1080x1920 canvas. They never overlap, so text cannot cross
 * artwork. The margins keep clear of the buttons and titles that short-video
 * apps draw over the picture.
 */
export const ZONES = {
  keyword: { x: 90, y: 200, w: 900, h: 260 },
  stage: { x: 40, y: 480, w: 1000, h: 840 },
  caption: { x: 120, y: 1345, w: 840, h: 190 },
} as const;

export const C = {
  bg: "#050E17", deep: "#0B1D2B", surface: "#102A3B", line: "#2B4B5E",
  white: "#F5F9F8", muted: "#8FA8B4",
  cyan: "#4FE3D0", lime: "#C9F45C", coral: "#FF6B5E", amber: "#FFC24B",
};

export const F = { display: "Anton", text: "Manrope" };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** 0..1 eased progress between two frames. */
export const prog = (f: number, a: number, b: number, easing = Easing.inOut(Easing.cubic)) =>
  interpolate(f, [a, Math.max(a + 1, b)], [0, 1], { ...clamp, easing });
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Springy 0..1 entrance that starts at frame `at`. */
export const pop = (f: number, at: number, damping = 13) =>
  spring({ frame: f - at, fps: 30, config: { damping, stiffness: 170, mass: 0.7 } });

/** Props every shot receives. `f` is local to the shot; `cue` returns a local frame. */
export type ShotProps = { f: number; len: number; cue: (phrase: string, beatId?: string) => number };
