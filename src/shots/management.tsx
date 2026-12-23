import React from "react";
import { C, ShotProps, lerp, pop, prog } from "../design";
import { Arrow, Box, T, Tank } from "./kit";

// Semi-logarithmic plot: 0–24 h across, 2–400 mg/L up.
const X = (h: number) => 150 + (h / 24) * 780;
const Y = (mgL: number) => 700 - (Math.log10(mgL / 2) / Math.log10(200)) * 620;
const line = (at4: number) => `M${X(4)} ${Y(at4)}L${X(24)} ${Y(at4 / 32)}`;

/** Rumack–Matthew: treatment lines halve every four hours. */
export const Nomogram: React.FC<ShotProps> = ({ f, cue }) => {
  const plot = cue("plot", "nomogram");
  const early = cue("four hours", "nomogram");
  const us = cue("one hundred and fifty", "lines");
  const uk = cue("but from", "lines");
  const stag = cue("Staggered", "staggered");
  const invalid = cue("invalid", "staggered");
  const start = cue("start", "staggered");
  const shrink = prog(f, stag, stag + 18);
  return (
    <>
      <g transform={`translate(500 40) scale(${1 - 0.3 * shrink}) translate(-500 -40)`}>
        <g opacity={1 - 0.6 * prog(f, invalid, invalid + 10)}>
          <path d="M150 70V700H940" fill="none" stroke={C.line} strokeWidth="7" />
          {[3, 10, 30, 100, 300].map((v) => (
            <g key={v}>
              <path d={`M150 ${Y(v)}H930`} stroke={C.line} strokeWidth="2" opacity=".5" />
              <T x={130} y={Y(v) + 11} size={30} anchor="end" color={C.muted}>{v}</T>
            </g>
          ))}
          {[0, 4, 8, 12, 16, 20, 24].map((h) => <T key={h} x={X(h)} y={748} size={30} color={C.muted}>{h}</T>)}
          <T x={540} y={800} size={30} color={C.muted}>hours after ingestion</T>
          <T x={170} y={66} size={30} anchor="start" color={C.muted}>mg/L (log scale)</T>
          <g opacity={prog(f, early, early + 10)}>
            <rect x={X(0) + 4} y="90" width={X(4) - X(0) - 8} height="606" fill={C.coral} opacity=".18" />
            <T x={X(2)} y={610} size={32} color={C.coral}>too</T>
            <T x={X(2)} y={650} size={32} color={C.coral}>early</T>
          </g>
          <Arrow d={line(150)} length={1000} t={prog(f, us, us + 24)} color={C.cyan} />
          <Arrow d={line(100)} length={1000} t={prog(f, uk, uk + 24)} color={C.amber} />
          <T x={X(11) + 20} y={Y(80) - 22} size={38} anchor="start" color={C.cyan} opacity={prog(f, us + 12, us + 20)}>US 150</T>
          <T x={X(9) - 30} y={Y(42) + 56} size={38} anchor="end" color={C.amber} opacity={prog(f, uk + 12, uk + 20)}>UK 100</T>
          <g transform={`translate(${X(5)} ${lerp(80, Y(220), prog(f, plot, plot + 14))})`} opacity={prog(f, plot, plot + 4) * (1 - shrink)}>
            <circle r="20" fill={C.coral} stroke={C.white} strokeWidth="6" />
            <T x={36} y={10} size={32} anchor="start">{f >= us + 20 ? "above the line: treat" : "plotted level"}</T>
          </g>
        </g>
        <path d="M250 140L830 640M830 140L250 640" stroke={C.coral} strokeWidth="24" strokeLinecap="round" opacity={prog(f, invalid, invalid + 8) * 0.9} />
      </g>
      <Box f={f} at={start} x={130} y={640} w={740} h={150} color={C.lime} lit>
        <T x={500} y={743} size={80} display color={C.lime}>START NAC NOW</T>
      </Box>
    </>
  );
};

/** NAC refills glutathione; the first eight hours matter. */
export const Rescue: React.FC<ShotProps> = ({ f, cue }) => {
  const restore = cue("restores");
  const within = cue("within");
  const level = lerp(0.06, 0.88, prog(f, restore, restore + 50));
  const circ = 2 * Math.PI * 190;
  return (
    <>
      <Tank x={90} y={170} w={280} h={520} level={level} color={level > 0.3 ? C.cyan : C.coral} f={f} />
      <T x={230} y={755} size={34} color={C.cyan}>glutathione</T>
      {Array.from({ length: 5 }).map((_, i) => {
        const t = (f / 26 + i / 5) % 1;
        return <circle key={i} cx={150 + ((i * 47) % 160)} cy={lerp(142, 690 - level * 520, t)} r="15" fill={C.lime} opacity={f >= restore - 6 ? 1 : 0} />;
      })}
      <T x={230} y={96} size={44} color={C.lime}>NAC</T>
      <circle cx="710" cy="420" r="190" fill="none" stroke={C.surface} strokeWidth="50" />
      <circle cx="710" cy="420" r="190" fill="none" stroke={C.lime} strokeWidth="50" strokeDasharray={`${(circ / 3) * prog(f, within, within + 16)} ${circ}`} transform="rotate(-90 710 420)" />
      <T x={710} y={455} size={110} display color={f >= within ? C.lime : C.muted}>0–8 h</T>
      <T x={710} y={690} size={34} color={C.muted} opacity={prog(f, within + 8, within + 16)}>near-complete protection</T>
    </>
  );
};

/** The two regimens as infusion bars (not to time scale). */
export const Regimen: React.FC<ShotProps> = ({ f, cue }) => {
  const total = cue("three hundred");
  const hours = cue("twenty");
  const snap = cue("or twelve");
  const row = (y: number, title: string, bars: { dose: string; time: string; w: number }[], at: number, color: string) => {
    let x = 50;
    return (
      <g>
        <T x={50} y={y} size={40} anchor="start" color={color} opacity={prog(f, at, at + 8)}>{title}</T>
        {bars.map((b, i) => {
          const left = x;
          x += b.w + 16;
          return (
            <Box key={b.dose} f={f} at={at + i * 9} x={left} y={y + 30} w={b.w} h={180} color={color} lit>
              <T x={left + b.w / 2} y={y + 130} size={72} display>{b.dose}</T>
              <T x={left + b.w / 2} y={y + 182} size={30} color={C.muted}>{b.time}</T>
            </Box>
          );
        })}
      </g>
    );
  };
  return (
    <>
      <T x={500} y={80} size={30} color={C.muted} spacing={4}>DOSES IN mg/kg</T>
      {row(170, "Three-bag · 21 h", [{ dose: "150", time: "1 h", w: 240 }, { dose: "50", time: "4 h", w: 260 }, { dose: "100", time: "16 h", w: 368 }], Math.min(total, hours), C.cyan)}
      {row(500, "SNAP · 12 h", [{ dose: "100", time: "2 h", w: 300 }, { dose: "200", time: "10 h", w: 584 }], snap, C.lime)}
    </>
  );
};

/** King's College criteria: one pH limb, or all of the other three. */
export const Kings: React.FC<ShotProps> = ({ f, cue }) => {
  const ph = cue("p H");
  const all = cue("all three");
  const items = [
    { at: cue("I N R"), text: "INR > 6.5", y: 355 },
    { at: cue("creatinine"), text: "Creatinine > 300 µmol/L", y: 505 },
    { at: cue("grade"), text: "Encephalopathy III–IV", y: 655 },
  ];
  return (
    <>
      <Box f={f} at={0} x={50} y={40} w={900} h={170} color={f >= ph ? C.coral : C.line} lit={f >= ph}>
        <T x={500} y={125} size={70} display opacity={f >= ph ? 1 : 0.2}>ARTERIAL pH {"<"} 7.3</T>
        <T x={500} y={180} size={30} color={C.muted} opacity={f >= ph ? 1 : 0.2}>after fluid resuscitation</T>
      </Box>
      <T x={500} y={305} size={44} color={C.amber} opacity={prog(f, all - 6, all + 4)}>OR ALL THREE</T>
      {items.map((it) => (
        <Box key={it.text} f={f} at={all} x={50} y={it.y} w={900} h={125} color={f >= it.at ? C.amber : C.line} lit={f >= it.at}>
          <T x={500} y={it.y + 80} size={50} opacity={f >= it.at ? 1 : 0.2}>{it.text}</T>
        </Box>
      ))}
    </>
  );
};

/** The three numbers to leave with. */
export const Recall: React.FC<ShotProps> = ({ f, cue }) => {
  const rows = [
    { at: cue("four grams"), big: "4 g", line: "adult maximum", sub: "per 24 hours", color: C.cyan },
    { at: cue("first level"), big: "4 h", line: "earliest level", sub: "for the nomogram", color: C.amber },
    { at: cue("antidote"), big: "8 h", line: "give NAC", sub: "within this window", color: C.lime },
  ];
  return (
    <>
      {rows.map((r, i) => {
        const y = 50 + i * 260;
        return (
          <Box key={r.big} f={f} at={r.at} x={50} y={y} w={900} h={225} color={r.color} lit>
            <g transform={`translate(260 ${y + 160}) scale(${1 + 0.12 * (1 - pop(f, r.at + 4))})`}>
              <T x={0} y={0} size={150} display color={r.color}>{r.big}</T>
            </g>
            <T x={470} y={y + 105} size={50} anchor="start">{r.line}</T>
            <T x={470} y={y + 165} size={34} anchor="start" color={C.muted}>{r.sub}</T>
          </Box>
        );
      })}
    </>
  );
};
