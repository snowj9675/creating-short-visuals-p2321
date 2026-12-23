import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolateColors, staticFile, useCurrentFrame } from "remotion";
import { C, F, ShotProps, ZONES, prog } from "./design";
import { beatById, beats, totalFrames } from "./timeline";
import { FontGate } from "./text/fonts";
import { CaptionLane, KeywordLane } from "./text/Lanes";
import { Hook, Molecule } from "./shots/opening";
import { Analgesic, Antipyretic, Fever } from "./shots/actions";
import { Pathway } from "./shots/body";
import { Duplicates, Liver, NotCure, Urgent } from "./shots/safety";

type Shot = { beats: string[]; view: React.FC<ShotProps>; fadeIn?: boolean; fadeOut?: boolean };

/** A shot may span several sentences when the camera should not cut. */
const SHOTS: Shot[] = [
  { beats: ["hook"], view: Hook, fadeIn: false, fadeOut: false }, // the tablet carries into the next shot
  { beats: ["ingredient"], view: Molecule, fadeIn: false },
  { beats: ["analgesic"], view: Analgesic, fadeOut: false }, // the trace turns into the thermometer
  { beats: ["antipyretic"], view: Antipyretic, fadeIn: false },
  { beats: ["pain-pathway", "central-action"], view: Pathway, fadeOut: false },
  { beats: ["fever"], view: Fever, fadeIn: false },
  { beats: ["not-cure"], view: NotCure },
  { beats: ["duplicate-products"], view: Duplicates },
  { beats: ["liver-warning"], view: Liver },
  { beats: ["urgent-help"], view: Urgent, fadeOut: false },
];

const span = (shot: Shot) => {
  const list = shot.beats.map(beatById);
  return { from: list[0].from, len: list.reduce((n, b) => n + b.frames, 0) };
};

const ShotView: React.FC<{ shot: Shot }> = ({ shot }) => {
  const f = useCurrentFrame();
  const { from, len } = span(shot);
  const cue = (phrase: string, beatId = shot.beats[0]) => {
    const beat = beatById(beatId);
    return beat.from - from + beat.cue(phrase);
  };
  const inT = shot.fadeIn === false ? 1 : prog(f, 0, 9);
  const outT = shot.fadeOut === false ? 0 : prog(f, len - 8, len - 1);
  const z = ZONES.stage;
  const View = shot.view;
  // The mask keeps every piece of artwork inside the stage, away from the text lanes.
  const mask = "linear-gradient(to bottom, transparent 0, #000 36px, #000 calc(100% - 36px), transparent 100%)";
  const sides = "linear-gradient(to right, transparent 0, #000 30px, #000 calc(100% - 30px), transparent 100%)";
  return (
    <div style={{ position: "absolute", left: z.x, top: z.y, width: z.w, height: z.h, overflow: "hidden", maskImage: mask, WebkitMaskImage: mask }}>
      <div style={{ maskImage: sides, WebkitMaskImage: sides }}>
      <svg width={z.w} height={z.h} viewBox={`0 0 ${z.w} ${z.h}`} style={{ display: "block", opacity: inT * (1 - outT), transform: `scale(${0.9 + 0.1 * inT + 0.08 * outT})` }}>
        <View f={f} len={len} cue={cue} />
      </svg>
      </div>
    </div>
  );
};

/** One soft light whose colour follows the subject of the sentence. */
const TINTS: Record<string, string> = {
  hook: "#10404A", ingredient: "#0F3A55", analgesic: "#4A1F27", antipyretic: "#4A3016", "pain-pathway": "#3B2233",
  "central-action": "#21402A", fever: "#0F3D4F", "not-cure": "#43222A", "duplicate-products": "#40330F", "liver-warning": "#4A1C1C", "urgent-help": "#3A1418",
};
const Background: React.FC = () => {
  const f = useCurrentFrame();
  const points = beats.flatMap((b) => [b.from + 6, b.from + b.frames - 6]);
  const colors = beats.flatMap((b) => [TINTS[b.id] ?? C.deep, TINTS[b.id] ?? C.deep]);
  const tint = interpolateColors(f, points, colors);
  return <AbsoluteFill style={{ background: `radial-gradient(ellipse 95% 55% at 50% 47%, ${tint} 0%, ${C.deep} 55%, ${C.bg} 100%)` }} />;
};

export type VideoProps = { showCaptions: boolean };

export const PanadolVideo: React.FC<VideoProps> = ({ showCaptions }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <Background />
      <FontGate>
        {SHOTS.map((shot) => {
          const { from, len } = span(shot);
          return (
            <Sequence key={shot.beats[0]} from={from} durationInFrames={len}>
              <ShotView shot={shot} />
            </Sequence>
          );
        })}
        {beats.map((beat) => (
          <Sequence key={beat.id} from={beat.from} durationInFrames={beat.frames}>
            <KeywordLane beat={beat} />
            {showCaptions ? <CaptionLane beat={beat} /> : null}
            {beat.audio ? <Audio src={staticFile(beat.audio)} /> : null}
          </Sequence>
        ))}
        <div style={{ position: "absolute", left: 0, width: "100%", top: 1565, textAlign: "center", fontFamily: F.text, fontWeight: 700, fontSize: 32, color: C.muted, opacity: prog(f, totalFrames - 70, totalFrames - 58) }}>
          General information. Always follow the product label.
        </div>
      </FontGate>
    </AbsoluteFill>
  );
};
