import React from "react";
import { C, F, ShotProps, lerp, pop, prog } from "../design";
import { Box, T } from "./kit";

/** A 24-hour dial filling with 1 g doses. */
export const Clock: React.FC<ShotProps> = ({ f, cue }) => {
  const every = cue("every");
  const max = cue("maximum");
  const doses = [cue("five hundred"), every, Math.round((every + max) / 2), max];
  const count = doses.filter((at) => f >= at).length;
  const filled = doses.reduce((n, at) => n + prog(f, at, at + 10), 0) / 4;
  const circ = 2 * Math.PI * 270;
  const closed = f >= max;
  return (
    <>
      <circle cx="500" cy="420" r="270" fill="none" stroke={C.surface} strokeWidth="44" />
      <circle cx="500" cy="420" r="270" fill="none" stroke={closed ? C.coral : C.cyan} strokeWidth="44" strokeDasharray={circ} strokeDashoffset={circ * (1 - filled)} transform="rotate(-90 500 420)" />
      {[[500, 150], [770, 420], [500, 690], [230, 420]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${pop(f, doses[i])})`}>
          <circle r="62" fill={C.deep} stroke={C.white} strokeWidth="7" />
          <T x={0} y={16} size={46} display>1 g</T>
        </g>
      ))}
      <T x={500} y={450} size={170} display color={closed ? C.coral : C.white}>{`${count} g`}</T>
      <T x={500} y={525} size={34} color={C.muted}>in 24 hours</T>
      <T x={500} y={800} size={32} color={C.muted} opacity={prog(f, every, every + 8)}>at least 4 hours between doses</T>
    </>
  );
};

/** A worked weight-based example. */
export const Weight: React.FC<ShotProps> = ({ f, cue }) => {
  const under = cue("fifty");
  const per = cue("fifteen");
  const day = cue("sixty");
  return (
    <>
      <T x={500} y={80} size={32} color={C.muted} spacing={6}>WORKED EXAMPLE</T>
      <Box f={f} at={under} x={290} y={115} w={420} h={170} color={C.white}><T x={500} y={237} size={110} display>45 kg</T></Box>
      <Box f={f} at={per} x={80} y={330} w={840} h={200} color={C.lime} lit>
        <T x={500} y={405} size={42}>45 kg × 15 mg/kg</T>
        <T x={500} y={495} size={82} display color={C.lime}>= 675 mg per dose</T>
      </Box>
      <Box f={f} at={day} x={80} y={575} w={840} h={200} color={C.coral} lit>
        <T x={500} y={650} size={42}>daily ceiling: 45 × 60 mg/kg</T>
        <T x={500} y={740} size={82} display color={C.coral}>= 2.7 g in 24 h</T>
      </Box>
    </>
  );
};

/** Four risk factors light as they are named. */
export const Risk: React.FC<ShotProps> = ({ f, cue }) => {
  const items = [
    { at: cue("alcohol"), label: "Alcohol excess", icon: "M-46 -58H46L34 4Q0 40 -34 4ZM0 26V66M-30 68H30" },
    { at: cue("malnutrition"), label: "Malnutrition", icon: "M-60 -6H60Q52 58 0 58Q-52 58 -60 -6ZM-20 -54L20 -26M20 -54L-20 -26" },
    { at: cue("liver disease"), label: "Liver disease", icon: "M-66 -22C-54 -58 10 -46 66 -30C60 -6 24 -8 6 14C-18 50 -70 44 -66 -22Z" },
    { at: cue("enzyme"), label: "Enzyme inducers", icon: "M-30 56V-52M-58 -24L-30 -56L-2 -24M34 56V-20M14 0L34 -24L56 0" },
  ];
  return (
    <>
      {items.map((it, i) => {
        const x = 50 + (i % 2) * 470;
        const y = 50 + Math.floor(i / 2) * 385;
        const lit = f >= it.at;
        return (
          <Box key={it.label} f={f} at={i * 3} x={x} y={y} w={430} h={345} color={lit ? C.amber : C.line} lit={lit}>
            <g transform={`translate(${x + 215} ${y + 140}) scale(${1.25 + 0.18 * (lit ? 1 - prog(f, it.at, it.at + 14) : 0)})`}>
              <path d={it.icon} fill="none" stroke={lit ? C.amber : C.muted} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <T x={x + 215} y={y + 290} size={38} color={lit ? C.white : C.muted}>{it.label}</T>
          </Box>
        );
      })}
    </>
  );
};

const PACKS = [
  { name: "COLD & FLU", ingredient: "PARACETAMOL", repeat: true },
  { name: "PAIN + CODEINE", ingredient: "PARACETAMOL", repeat: true },
  { name: "ALLERGY", ingredient: "CETIRIZINE", repeat: false },
];

/** Three generic packs; a scan shows which ones repeat paracetamol. */
export const Duplicates: React.FC<ShotProps> = ({ f, cue }) => {
  const scanAt = cue("combination");
  const match = cue("before");
  const scan = lerp(20, 800, prog(f, scanAt, match));
  return (
    <>
      {PACKS.map((p, i) => {
        const s = pop(f, 2 + i * 6, 15);
        const y = 45 + i * 265;
        const found = f >= scanAt && scan > y + 150;
        const hot = p.repeat && f >= match;
        return (
          <g key={p.name} transform={`translate(${lerp(1100, 0, s)} 0)`} opacity={!p.repeat && f >= match ? 0.4 : 1}>
            <path d={`M850 ${y}l44 -28v220l-44 28z`} fill="#0C2231" stroke={C.line} strokeWidth="4" strokeLinejoin="round" />
            <path d={`M150 ${y}l44 -28h700l-44 28z`} fill="#1C4358" stroke={C.line} strokeWidth="4" strokeLinejoin="round" />
            <rect x="150" y={y} width="700" height="220" rx="8" fill={C.surface} stroke={hot ? C.amber : C.line} strokeWidth={hot ? 8 : 4} />
            <text x="190" y={y + 88} fontFamily={F.display} fontSize="66" letterSpacing="2" fill={C.white}>{p.name}</text>
            <rect x="180" y={y + 122} width="640" height="70" rx="14" fill={hot ? C.amber : "#071925"} />
            {found ? (
              <T x={500} y={y + 171} size={40} spacing={4} color={hot ? "#1B1304" : p.repeat ? C.amber : C.muted}>{p.ingredient}</T>
            ) : (
              <path d={`M230 ${y + 157}H770`} stroke={C.line} strokeWidth="12" strokeLinecap="round" strokeDasharray="70 26" />
            )}
          </g>
        );
      })}
      {f >= scanAt && f < match + 4 ? <path d={`M110 ${scan}H940`} stroke={C.cyan} strokeWidth="8" strokeLinecap="round" /> : null}
      <path d="M140 202H80V467H140" fill="none" stroke={C.amber} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="400" strokeDashoffset={400 * (1 - prog(f, match + 4, match + 18))} />
    </>
  );
};

/** An INR needle climbs with regular use. */
export const Warfarin: React.FC<ShotProps> = ({ f, cue }) => {
  const raise = cue("raise");
  const on = cue("warfarin");
  const angle = lerp(-55, 48, prog(f, raise, raise + 36));
  const arc = (from: number, to: number) => {
    const p = (a: number) => [500 + Math.sin((a * Math.PI) / 180) * 320, 500 - Math.cos((a * Math.PI) / 180) * 320];
    const [x1, y1] = p(from);
    const [x2, y2] = p(to);
    return `M${x1} ${y1}A320 320 0 0 1 ${x2} ${y2}`;
  };
  return (
    <>
      <Box f={f} at={0} x={60} y={40} w={420} h={96} color={C.cyan}><T x={270} y={101} size={36}>regular paracetamol</T></Box>
      <Box f={f} at={on} x={520} y={40} w={420} h={96} color={C.amber} lit><T x={730} y={101} size={36}>warfarin</T></Box>
      <g fill="none" strokeWidth="56">
        <path d={arc(-80, -20)} stroke={C.line} />
        <path d={arc(-20, 30)} stroke={C.cyan} />
        <path d={arc(30, 80)} stroke={C.coral} />
      </g>
      <g transform={`rotate(${angle} 500 500)`}>
        <path d="M500 500V225" stroke={C.white} strokeWidth="18" strokeLinecap="round" />
      </g>
      <circle cx="500" cy="500" r="42" fill={C.white} />
      <T x={500} y={688} size={130} display>INR</T>
      <T x={500} y={768} size={36} color={C.amber} opacity={prog(f, on, on + 10)}>check INR: bleeding risk rises</T>
    </>
  );
};
