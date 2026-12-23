import React from "react";
import { interpolateColors } from "remotion";
import { C, ShotProps, lerp, pop, prog } from "../design";
import { Box, T, Tank } from "./kit";

const Spike: React.FC<{ x: number; y: number; r: number; color: string; spin: number }> = ({ x, y, r, color, spin }) => (
  <g transform={`translate(${x} ${y}) rotate(${spin})`}>
    <path d={Array.from({ length: 6 }, (_, i) => `M0 0L${Math.cos((i * Math.PI) / 3) * r * 1.7} ${Math.sin((i * Math.PI) / 3) * r * 1.7}`).join("")} stroke={color} strokeWidth="7" strokeLinecap="round" />
    <circle r={r} fill={color} />
  </g>
);

/** Glutathione neutralises NAPQI until overdose empties the store. */
export const Depletion: React.FC<ShotProps> = ({ f, cue }) => {
  const sat = cue("saturates", "overdose");
  const out = cue("runs out", "overdose");
  const bind = cue("binds", "overdose");
  const level = lerp(0.85, 0.04, prog(f, sat, out + 22));
  const flood = f >= sat;
  const hurt = prog(f, bind, bind + 30);
  const count = flood ? 9 : 3;
  return (
    <>
      <Tank x={70} y={150} w={290} h={550} level={level} color={interpolateColors(level, [0.1, 0.5], [C.coral, C.cyan])} f={f} />
      <T x={215} y={765} size={34} color={level < 0.2 ? C.coral : C.cyan}>glutathione</T>
      <path d="M690 190L890 305V535L690 650L490 535V305Z" fill={interpolateColors(hurt, [0, 1], ["#14384A", "#5C2228"])} stroke={interpolateColors(hurt, [0, 1], [C.cyan, C.coral])} strokeWidth="9" strokeLinejoin="round" />
      <circle cx="690" cy="420" r="68" fill={C.deep} opacity=".85" />
      <T x={690} y={720} size={34} color={hurt > 0.5 ? C.coral : C.muted}>{hurt > 0.5 ? "cell death" : "hepatocyte"}</T>
      {Array.from({ length: count }).map((_, i) => {
        const t = (f / (flood ? 34 : 48) + i / count) % 1;
        const toCell = f >= bind || (f >= out && i % 2 === 0);
        const tx = toCell ? 590 + ((i * 67) % 200) : 215;
        const ty = toCell ? 320 + ((i * 89) % 200) : Math.min(655, 730 - level * 550);
        const caught = !toCell && t > 0.72;
        return <Spike key={i} x={lerp(380 + ((i * 53) % 200), tx, Math.min(1, t / 0.72))} y={lerp(30, ty, Math.min(1, t / 0.72))} r={17} color={caught ? C.muted : C.coral} spin={f * 4 + i * 40} />;
      })}
      {f >= bind
        ? Array.from({ length: 7 }).map((_, i) => (
            <g key={i} transform={`translate(${585 + ((i * 83) % 210)} ${320 + ((i * 59) % 205)}) scale(${pop(f, bind + i * 4)})`}>
              <Spike x={0} y={0} r={15} color={C.amber} spin={i * 25} />
            </g>
          ))
        : null}
    </>
  );
};

const hex = (r: number) => Array.from({ length: 6 }, (_, i) => `${i ? "L" : "M"}${500 + Math.cos((i * Math.PI) / 3) * r} ${420 + Math.sin((i * Math.PI) / 3) * r}`).join("") + "Z";

/** A liver lobule: zone 3 sits around the central vein. */
export const Lobule: React.FC<ShotProps> = ({ f, cue }) => {
  const centre = cue("centrilobular");
  const zone = cue("zone");
  const cyp = cue("where");
  const hot = prog(f, zone, zone + 14);
  return (
    <g transform={`translate(500 420) scale(${0.96 + 0.07 * prog(f, 0, 150, (t) => t)}) translate(-500 -420)`}>
      <path d={hex(372)} fill="#3B2A36" stroke={C.muted} strokeWidth="7" />
      <path d={hex(262)} fill="#4A3040" stroke={C.muted} strokeWidth="4" strokeDasharray="14 12" />
      <path d={hex(160)} fill={interpolateColors(hot, [0, 1], ["#5A3648", "#C83F3B"])} stroke={hot > 0 ? C.coral : C.muted} strokeWidth={4 + 6 * hot} />
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i * Math.PI) / 3;
        return (
          <g key={i} transform={`translate(${500 + Math.cos(a) * 372} ${420 + Math.sin(a) * 372})`}>
            <circle r="30" fill={C.deep} stroke={C.white} strokeWidth="4" />
            <circle cx="-9" cy="-4" r="8" fill={C.coral} />
            <circle cx="10" cy="-6" r="7" fill={C.cyan} />
            <circle cy="11" r="6" fill={C.lime} />
          </g>
        );
      })}
      {Array.from({ length: 24 }).map((_, i) => {
        const a = i * 2.39;
        const r = 72 + (i % 4) * 21;
        return <circle key={i} cx={500 + Math.cos(a) * r} cy={420 + Math.sin(a) * r} r="9" fill={C.amber} opacity={prog(f, cyp + i, cyp + i + 6)} />;
      })}
      <circle cx="500" cy="420" r={50 + 5 * Math.sin(f / 5) * prog(f, centre, centre + 8)} fill={C.deep} stroke="#8FB8FF" strokeWidth="9" />
      {[[210, "2"], [316, "1"]].map(([dx, label]) => (
        <g key={label}>
          <circle cx={500 + Number(dx)} cy="420" r="30" fill={C.deep} />
          <T x={500 + Number(dx)} y={434} size={38} display color={C.muted}>{label}</T>
        </g>
      ))}
      <g transform={`translate(500 ${420 - 120}) scale(${pop(f, zone)})`}>
        <circle r="36" fill={C.white} />
        <T x={0} y={17} size={48} display color="#8E2420">3</T>
      </g>
    </g>
  );
};

const STAGES = [
  { on: "Day one", time: "0–24 h", head: "Often silent", sub: "nausea, vomiting", color: C.cyan },
  { on: "Days two", time: "24–72 h", head: "RUQ pain", sub: "ALT and AST rise", color: C.amber },
  { on: "Days three", time: "72–96 h", head: "Peak injury", sub: "INR up, liver failure", color: C.coral },
];

/** The clinical course, one card per phase. */
export const Stages: React.FC<ShotProps> = ({ f, cue }) => (
  <>
    <path d="M85 150V690" stroke={C.line} strokeWidth="10" strokeLinecap="round" />
    {STAGES.map((s, i) => {
      const at = cue(s.on);
      const y = 40 + i * 260;
      const lit = f >= at;
      return (
        <g key={s.time}>
          <circle cx="85" cy={y + 110} r={lit ? 26 * pop(f, at) : 14} fill={lit ? s.color : C.line} />
          <Box f={f} at={i * 3} x={150} y={y} w={800} h={225} color={lit ? s.color : C.line} lit={lit}>
            <T x={300} y={y + 135} size={62} display color={lit ? s.color : C.muted}>{s.time}</T>
            <T x={470} y={y + 103} size={46} anchor="start" color={C.white} opacity={lit ? 1 : 0.15}>{s.head}</T>
            <T x={470} y={y + 162} size={34} anchor="start" color={C.muted} opacity={lit ? 1 : 0.15}>{s.sub}</T>
          </Box>
        </g>
      );
    })}
  </>
);
