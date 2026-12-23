import React from "react";
import { useCurrentFrame } from "remotion";
import { measureText } from "@remotion/layout-utils";
import { C, F, ZONES, pop, prog } from "../design";
import type { TimedBeat } from "../timeline";

const NEQ = 0.62; // width of the drawn "not equal" sign, in em

const titleWidthAt100 = (line: string) =>
  measureText({ text: line.replace("≠", ""), fontFamily: F.display, fontSize: 100, fontWeight: "400", letterSpacing: "1px" }).width +
  (line.includes("≠") ? NEQ * 100 : 0);

/** Largest size at which every line fits the lane. A term that cannot fit stops the render. */
const fitTitle = (lines: string[], maxSize: number) => {
  const size = Math.floor(Math.min(maxSize, ...lines.map((l) => (ZONES.keyword.w / titleWidthAt100(l)) * 100)));
  if (size < 70) throw new Error(`Keyword too long for its lane: "${lines.join(" ")}"`);
  return size;
};

const NotEqual: React.FC<{ color: string }> = ({ color }) => (
  <svg viewBox="0 0 62 100" style={{ width: `${NEQ}em`, height: "1em", verticalAlign: "-0.14em" }}>
    <path d="M10 40H52M10 62H52M42 24L20 78" stroke={color} strokeWidth="9" strokeLinecap="round" fill="none" />
  </svg>
);

/** Big spoken term. One at a time, in its own lane. */
export const KeywordLane: React.FC<{ beat: TimedBeat }> = ({ beat }) => {
  const f = useCurrentFrame();
  const active = [...beat.keywords].reverse().find((k) => f >= beat.cue(k.on));
  if (!active) return null;
  const at = beat.cue(active.on);
  const color = C[active.tone ?? "lime"];
  const size = fitTitle(active.lines, active.lines.length > 1 ? 104 : 158);
  const leave = 1 - prog(f, beat.frames - 6, beat.frames - 1);
  const z = ZONES.keyword;
  let letter = 0;
  return (
    <div style={{ position: "absolute", left: z.x, top: z.y, width: z.w, height: z.h, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: leave }}>
      {active.lines.map((line, li) => (
        <div key={active.on + li} style={{ display: "flex", overflow: "hidden", fontFamily: F.display, fontSize: size, lineHeight: 1.13, letterSpacing: 1, color: li === active.lines.length - 1 ? color : C.white, whiteSpace: "pre" }}>
          {Array.from(line).map((ch, i) => {
            const s = pop(f, at + letter++ * 0.5, 15);
            return (
              <span key={i} style={{ display: "inline-block", transform: `translateY(${(1 - s) * 105}%)` }}>
                {ch === "≠" ? <NotEqual color={color} /> : ch}
              </span>
            );
          })}
        </div>
      ))}
      <div style={{ height: 8, width: 190 * prog(f, at + 4, at + 16), borderRadius: 8, background: color, marginTop: 8 }} />
      {active.gloss ? (
        <div style={{ fontFamily: F.text, fontWeight: 700, fontSize: 40, lineHeight: 1.2, color: C.white, marginTop: 14, height: 48, opacity: prog(f, beat.cue(active.gloss.on), beat.cue(active.gloss.on) + 7), transform: `translateY(${(1 - pop(f, beat.cue(active.gloss.on))) * 18}px)` }}>
          {active.gloss.text}
        </div>
      ) : null}
    </div>
  );
};

/** The sentence, a phrase at a time, each word lighting up as it is spoken. */
export const CaptionLane: React.FC<{ beat: TimedBeat }> = ({ beat }) => {
  const f = useCurrentFrame();
  const current = [...beat.words].reverse().find((w) => f >= w.start) ?? beat.words[0];
  const words = beat.words.filter((w) => w.chunk === current.chunk);
  const phrase = words.map((w) => w.text).join(" ");
  const z = ZONES.caption;
  if (measureText({ text: phrase, fontFamily: F.text, fontSize: 56, fontWeight: "800" }).width > z.w * 1.8) {
    throw new Error(`Caption phrase longer than two lines, split it: "${phrase}"`);
  }
  const at = current.chunk === 0 ? 0 : words[0].start;
  const enter = prog(f, at, at + 5);
  return (
    <div style={{ position: "absolute", left: z.x, top: z.y, width: z.w, height: z.h, display: "flex", flexWrap: "wrap", alignContent: "center", justifyContent: "center", columnGap: 16, fontFamily: F.text, fontWeight: 800, fontSize: 56, lineHeight: 1.3, opacity: enter, transform: `translateY(${(1 - enter) * 16}px)` }}>
      {words.map((w, i) => {
        const spoken = f >= w.start;
        const now = spoken && w === current && f <= w.end + 3;
        return (
          <span key={i} style={{ whiteSpace: "nowrap", color: now ? C.lime : spoken ? C.white : "rgba(245,249,248,.28)" }}>
            {w.text}
          </span>
        );
      })}
    </div>
  );
};
