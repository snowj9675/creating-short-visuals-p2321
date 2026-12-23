/**
 * Narration timing for each beat, keyed by beat id.
 *
 * `scripts/generate-narration.mjs` writes narration.json during the render
 * workflow. The committed file is empty, which gives a silent preview with a
 * placeholder speaking pace.
 */
import narration from "./narration.json";

export type WordTiming = { word: string; startMs: number; endMs: number };
export type BeatNarration = { audio?: string; words: WordTiming[] };

export const wordTimings: Partial<Record<string, BeatNarration>> = narration;
