import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolateColors, staticFile, useCurrentFrame } from "remotion";
import { C, F, ShotProps, ZONES, prog } from "./design";
import type { Section } from "./content/panadol-beats";
import { LEAD, RATE, beatById, beats, totalFrames } from "./timeline";
import { FontGate } from "./text/fonts";
import { CaptionLane, KeywordLane } from "./text/Lanes";
import { Hook, Molecule } from "./shots/opening";
import { Am404, Cox, Curve, Metabolism, SetPoint } from "./shots/mechanism";
import { Descending } from "./shots/body";
import { Clock, Duplicates, Risk, Warfarin, Weight } from "./shots/dosing";
import { Depletion, Lobule, Stages } from "./shots/toxicity";
import { Kings, Nomogram, Recall, Regimen, Rescue } from "./shots/management";

type Shot = { beats: string[]; view: React.FC<ShotProps>; fadeIn?: boolean; fadeOut?: boolean };

/** A shot may span several sentences when the picture should build up. */
const SHOTS: Shot[] = [
  { beats: ["hook"], view: Hook, fadeIn: false, fadeOut: false }, // the tablet carries into the next shot
  { beats: ["structure"], view: Molecule, fadeIn: false },
  { beats: ["cox"], view: Cox },
  { beats: ["am404"], view: Am404 },
  { beats: ["serotonin"], view: Descending },
  { beats: ["fever"], view: SetPoint },
  { beats: ["kinetics"], view: Curve },
  { beats: ["conjugation", "oxidation"], view: Metabolism },
  { beats: ["dose"], view: Clock },
  { beats: ["weight"], view: Weight },
  { beats: ["risk"], view: Risk },
  { beats: ["combos"], view: Duplicates },
  { beats: ["warfarin"], view: Warfarin },
  { beats: ["glutathione", "overdose"], view: Depletion },
  { beats: ["zone3"], view: Lobule },
  { beats: ["stages"], view: Stages },
  { beats: ["nomogram", "lines", "staggered"], view: Nomogram },
  { beats: ["nac"], view: Rescue },
  { beats: ["regimen"], view: Regimen },
  { beats: ["kings"], view: Kings },
  { beats: ["recall"], view: Recall, fadeOut: false },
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

/** One soft light whose colour follows the section. */
const TINTS: Record<Section, string> = {
  RECALL: "#1C3D2A", BASICS: "#0F3A55", MECHANISM: "#10404A", KINETICS: "#14385C",
  METABOLISM: "#3B2D20", DOSING: "#40330F", TOXICITY: "#4A1C1F", MANAGEMENT: "#123F33",
};
const Background: React.FC = () => {
  const f = useCurrentFrame();
  const points = beats.flatMap((b) => [b.from + 6, b.from + b.frames - 6]);
  const colors = beats.flatMap((b) => [TINTS[b.section], TINTS[b.section]]);
  const tint = interpolateColors(f, points, colors);
  return <AbsoluteFill style={{ background: `radial-gradient(ellipse 95% 55% at 50% 47%, ${tint} 0%, ${C.deep} 55%, ${C.bg} 100%)` }} />;
};

/** Section name and overall progress, to help the viewer file each fact. */
const Header: React.FC = () => {
  const f = useCurrentFrame();
  const beat = [...beats].reverse().find((b) => f >= b.from) ?? beats[0];
  return (
    <div style={{ position: "absolute", left: 90, width: 900, top: 112, textAlign: "center", fontFamily: F.text, fontWeight: 800, fontSize: 30, letterSpacing: 8, color: C.muted }}>
      {beat.section}
      <div style={{ margin: "14px auto 0", width: 420, height: 6, borderRadius: 6, background: C.surface }}>
        <div style={{ width: `${(100 * f) / totalFrames}%`, height: 6, borderRadius: 6, background: C.lime }} />
      </div>
    </div>
  );
};

export type VideoProps = { showCaptions: boolean };

export const PanadolVideo: React.FC<VideoProps> = ({ showCaptions }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <Background />
      <FontGate>
        <Header />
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
            {beat.audio ? (
              <Sequence from={LEAD} layout="none">
                <Audio src={staticFile(beat.audio)} playbackRate={RATE} />
              </Sequence>
            ) : null}
          </Sequence>
        ))}
        <div style={{ position: "absolute", left: 0, width: "100%", top: 1565, textAlign: "center", fontFamily: F.text, fontWeight: 700, fontSize: 30, color: C.muted, opacity: prog(f, totalFrames - 80, totalFrames - 68) }}>
          Revision aid. Follow current local protocols.
        </div>
      </FontGate>
    </AbsoluteFill>
  );
};
