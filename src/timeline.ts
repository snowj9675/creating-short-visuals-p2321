import { panadolBeats, type Beat } from "./content/panadol-beats";
import { wordTimings } from "./content/word-timings";

export const FPS = 30;
const LEAD = 6;
const DEFAULT_TAIL = 24;

export type TimedWord = { text: string; chunk: number; start: number; end: number };
export type TimedBeat = Beat & {
  from: number;
  frames: number;
  words: TimedWord[];
  audio?: string;
  /** Local frame at which a spoken word or phrase starts. Throws if absent. */
  cue: (phrase: string) => number;
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const msToFrame = (ms: number) => Math.round((ms / 1000) * FPS);

const timeWords = (beat: Beat): TimedWord[] => {
  const tokens = beat.captions.flatMap((c, chunk) => c.split(/\s+/).map((text) => ({ text, chunk })));
  const narration = wordTimings[beat.id];
  if (narration) {
    if (narration.words.length !== tokens.length) {
      throw new Error(`${beat.id}: ${narration.words.length} timed words, script has ${tokens.length}`);
    }
    return tokens.map((t, i) => {
      const w = narration.words[i];
      if (norm(w.word) !== norm(t.text)) throw new Error(`${beat.id}: timed word "${w.word}" does not match "${t.text}"`);
      return { ...t, start: msToFrame(w.startMs), end: msToFrame(w.endMs) };
    });
  }
  // Silent preview only: an approximate speaking pace, replaced by real alignment later.
  let ms = (LEAD / FPS) * 1000;
  return tokens.map((t) => {
    const start = ms;
    const end = start + 130 + 38 * norm(t.text).length;
    ms = end + (t.text.endsWith(",") ? 220 : 0);
    return { ...t, start: msToFrame(start), end: msToFrame(end) };
  });
};

let cursor = 0;
export const beats: TimedBeat[] = panadolBeats.map((beat) => {
  const words = timeWords(beat);
  const spoken = words[words.length - 1].end + (beat.tailFrames ?? DEFAULT_TAIL);
  const frames = Math.max(beat.minFrames, spoken);
  const cue = (phrase: string) => {
    const target = phrase.split(/\s+/).map(norm);
    const i = words.findIndex((_, start) => target.every((t, k) => words[start + k] && norm(words[start + k].text) === t));
    if (i < 0) throw new Error(`${beat.id}: cue "${phrase}" is not in the sentence`);
    return words[i].start;
  };
  // Fail early if a keyword points at a word that is not spoken.
  beat.keywords.forEach((k) => {
    cue(k.on);
    if (k.gloss) cue(k.gloss.on);
  });
  const timed = { ...beat, from: cursor, frames, words, audio: wordTimings[beat.id]?.audio, cue };
  cursor += frames;
  return timed;
});

export const totalFrames = cursor;
export const beatById = (id: string) => {
  const b = beats.find((x) => x.id === id);
  if (!b) throw new Error(`Unknown beat ${id}`);
  return b;
};
