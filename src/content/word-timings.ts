/**
 * Narration alignment, filled in when audio exists.
 *
 * Key = beat id. `audio` is a file under /public. `words` must contain the same
 * words, in the same order, as that beat's captions, with times measured from
 * the start of the audio file. A beat with no entry uses placeholder timing.
 *
 * Example:
 *   antipyretic: {
 *     audio: "narration/antipyretic.mp3",
 *     words: [{ word: "It", startMs: 80, endMs: 190 }, ...],
 *   },
 */
export type WordTiming = { word: string; startMs: number; endMs: number };
export type BeatNarration = { audio?: string; words: WordTiming[] };

export const wordTimings: Partial<Record<string, BeatNarration>> = {};
