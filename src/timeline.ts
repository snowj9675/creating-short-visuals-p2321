import { panadolBeats, tokens, type Beat } from "./content/panadol-beats";
import { wordTimings } from "./content/word-timings";

export const FPS = 30;
/** Frames of silence before each sentence. */
export const LEAD = 6;
const DEFAULT_TAIL = 24;
// A real voice needs a shorter hold than the silent preview to keep the pace up.
const NARRATED_TAIL = 14;
const NARRATED_TAIL_MAX = 20;
/** Shorts and Reels stop at 3 minutes; stay just under. */
const MAX_FRAMES = 178 * FPS;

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
function msToFrame(ms: number) {
  return Math.round((ms / 1000) * FPS);
}

const tailOf = (beat: Beat) =>
  wordTimings[beat.id]
    ? (beat.narratedTail ?? Math.min(beat.tailFrames ?? NARRATED_TAIL, NARRATED_TAIL_MAX))
    : (beat.tailFrames ?? DEFAULT_TAIL);

/** Speeds the voice up only if the video would otherwise pass the limit. */
const fitRate = () => {
  let speech = 0;
  let pauses = 0;
  for (const beat of panadolBeats) {
    const words = wordTimings[beat.id]?.words;
    if (!words?.length) return 1;
    speech += msToFrame(words[words.length - 1].endMs);
    pauses += LEAD + tailOf(beat);
  }
  return Math.min(1.2, Math.max(1, speech / (MAX_FRAMES - pauses)));
};

/** Times the spoken words, from narration when it exists. */
const timeSpoken = (beat: Beat) => {
  const said = beat.captions.flatMap((c) => tokens(c).flatMap((t) => t.say));
  const narration = wordTimings[beat.id];
  if (narration) {
    if (narration.words.length !== said.length) {
      throw new Error(`${beat.id}: ${narration.words.length} timed words, script has ${said.length}`);
    }
    return said.map((text, i) => {
      const w = narration.words[i];
      if (norm(w.word) !== norm(text)) throw new Error(`${beat.id}: timed word "${w.word}" does not match "${text}"`);
      return { text, start: LEAD + msToFrame(w.startMs / RATE), end: LEAD + msToFrame(w.endMs / RATE) };
    });
  }
  // Silent preview only: an approximate speaking pace.
  let ms = (LEAD / FPS) * 1000;
  return said.map((text) => {
    const start = ms;
    const end = start + 130 + 38 * norm(text).length;
    ms = end + (/[,:.?]$/.test(text) ? 180 : 0);
    return { text, start: msToFrame(start), end: msToFrame(end) };
  });
};

/** What is shown: one caption token can cover several spoken words. */
const shownWords = (beat: Beat, spoken: { start: number; end: number }[]): TimedWord[] => {
  let i = 0;
  return beat.captions.flatMap((c, chunk) =>
    tokens(c).map((t) => {
      const start = spoken[i].start;
      i += t.say.length;
      return { text: t.show, chunk, start, end: spoken[i - 1].end };
    }),
  );
};

/** Playback speed of the narration. */
export const RATE = fitRate();

let cursor = 0;
export const beats: TimedBeat[] = panadolBeats.map((beat) => {
  const spoken = timeSpoken(beat);
  const words = shownWords(beat, spoken);
  const end = spoken[spoken.length - 1].end + tailOf(beat);
  const frames = Math.max(beat.minFrames ?? 90, end);
  const cue = (phrase: string) => {
    const target = phrase.split(/\s+/).map(norm);
    const i = spoken.findIndex((_, at) => target.every((t, k) => spoken[at + k] && norm(spoken[at + k].text) === t));
    if (i < 0) throw new Error(`${beat.id}: cue "${phrase}" is not in the sentence`);
    return spoken[i].start;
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
