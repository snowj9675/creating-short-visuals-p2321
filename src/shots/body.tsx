import React from "react";
import { C, ShotProps, lerp, pop, prog } from "../design";

type Pt = [number, number];
// Hand, up the arm, into the spinal cord, up to the brain.
const NERVE: Pt[] = [[146, 1165], [158, 1100], [176, 1028], [208, 925], [242, 825], [272, 725], [300, 620], [322, 575], [362, 540], [430, 520], [488, 505], [500, 455], [500, 380], [500, 300], [500, 215]];

/** Smooth curve through the points, sampled once so position along it is exact. */
const SAMPLES: Pt[] = (() => {
  const out: Pt[] = [];
  for (let i = 0; i < NERVE.length - 1; i++) {
    const p0 = NERVE[Math.max(0, i - 1)], p1 = NERVE[i], p2 = NERVE[i + 1], p3 = NERVE[Math.min(NERVE.length - 1, i + 2)];
    for (let s = 0; s < 14; s++) {
      const t = s / 14;
      const at = (k: 0 | 1) =>
        0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t * t * t);
      out.push([at(0), at(1)]);
    }
  }
  out.push(NERVE[NERVE.length - 1]);
  return out;
})();
const DIST = SAMPLES.reduce<number[]>((acc, p, i) => (i ? [...acc, acc[i - 1] + Math.hypot(p[0] - SAMPLES[i - 1][0], p[1] - SAMPLES[i - 1][1])] : [0]), []);
const TOTAL = DIST[DIST.length - 1];
const pointAt = (t: number): Pt => {
  const d = Math.min(1, Math.max(0, t)) * TOTAL;
  const i = Math.max(1, DIST.findIndex((x) => x >= d));
  const u = (d - DIST[i - 1]) / (DIST[i] - DIST[i - 1] || 1);
  return [lerp(SAMPLES[i - 1][0], SAMPLES[i][0], u), lerp(SAMPLES[i - 1][1], SAMPLES[i][1], u)];
};
const NERVE_D = SAMPLES.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("");

const BRAIN_D = (() => {
  let d = "";
  for (let i = 0; i <= 160; i++) {
    const a = (i / 160) * Math.PI * 2;
    const r = 1 + 0.055 * Math.abs(Math.sin(a * 7)) - 0.03 - 0.05 * Math.exp(-(((a - Math.PI * 1.5) / 0.09) ** 2));
    d += `${i ? "L" : "M"}${(500 + Math.cos(a) * 108 * r).toFixed(1)} ${(205 + Math.sin(a) * 90 * r).toFixed(1)}`;
  }
  return `${d}Z`;
})();
const FOLDS = "M500 128V284M470 140C435 150 460 180 428 188C400 196 430 222 405 232M466 196C490 214 450 232 472 248C488 262 455 268 452 280M530 140C565 150 540 180 572 188C600 196 570 222 595 232M534 196C510 214 550 232 528 248C512 262 545 268 548 280";
// Torso and arms. The hips run out of frame, and the hands are drawn separately.
const BODY_D = "M448 386L445 455C380 480 300 478 262 540C232 590 212 700 182 830L131 1020L214 1043L302 780L338 662L348 900L342 1420L658 1420L652 900L662 662L698 780L786 1043L869 1020L818 830C788 700 768 590 738 540C700 478 620 480 555 455L552 386";
const OUTLINE_D = BODY_D.replace("L214 1043", "M214 1043").replace("L869 1020", "M869 1020");
// Hand with the wrist at 0,0 and the fingers pointing down.
const HAND_D = "M-43 -4C-50 28 -54 44 -54 68L-58 126Q-55 143 -45 141Q-36 139 -35 124L-31 90L-30 151Q-28 167 -18 167Q-8 167 -7 151L-5 94L-2 163Q0 179 10 179Q20 178 20 162L19 92L25 146Q29 161 38 159Q47 156 45 140L39 72C49 84 59 99 69 105Q81 110 84 99Q86 90 76 80C64 62 52 30 43 -4";

/** Descending control: the brain damps a pain signal at the spinal cord. */
export const Descending: React.FC<ShotProps> = ({ f, cue }) => {
  const boost = cue("boost");
  const down = cue("descending");
  const damp = cue("inhibition");
  const go = prog(f, down, down + 26);
  const quiet = prog(f, damp, damp + 16);
  const gate = 505;
  return (
    <g transform={`translate(500 465) scale(${1.17 + 0.05 * prog(f, 0, 150, (t) => t)}) translate(-500 -420)`}>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g stroke={C.cyan}>
          <path d={BODY_D} fill="#0D2838" fillOpacity=".75" stroke="none" />
          <path d={OUTLINE_D} strokeWidth="4" strokeOpacity=".4" />
          <ellipse cx="500" cy="235" rx="140" ry="168" fill="#0D2838" fillOpacity=".75" strokeWidth="4" strokeOpacity=".4" />
        </g>
        <path d={NERVE_D} stroke={C.line} strokeWidth="8" />
        <path d="M500 285V745" stroke={C.cyan} strokeWidth="14" opacity=".55" />
        <path d={BRAIN_D} fill={C.lime} fillOpacity={0.14 + 0.3 * prog(f, boost, boost + 14)} stroke={C.lime} strokeWidth="6" />
        <path d={FOLDS} stroke={C.lime} strokeWidth="5" opacity=".7" />
        <path d={`M500 300V${lerp(300, gate, go)}`} stroke={C.lime} strokeWidth="12" opacity={go > 0 ? 1 : 0} />
      </g>
      {[0, 1, 2].map((i) => {
        const t = (f / 40 + i / 3) % 1;
        const [x, y] = pointAt(t * 0.62);
        return <circle key={i} cx={x} cy={y} r={15 - 8 * quiet} fill={C.coral} opacity={1 - 0.7 * quiet} />;
      })}
      {[0, 1, 2].map((i) => {
        const t = (f / 22 + i / 3) % 1;
        return <circle key={i} cx="500" cy={lerp(300, gate, t)} r="10" fill={C.white} opacity={go >= 1 ? 0.9 : 0} />;
      })}
      <circle cx="500" cy={gate} r={26 + 30 * quiet + 5 * Math.sin(f / 4)} fill="none" stroke={C.lime} strokeWidth="7" opacity={go >= 1 ? 1 : 0} />
      <g opacity={go}>
        <rect x="560" y="470" width="120" height="70" rx="35" fill={C.deep} stroke={C.lime} strokeWidth="4" />
        <text x="620" y="518" textAnchor="middle" fontFamily="Manrope" fontWeight="800" fontSize="36" fill={C.lime}>5-HT</text>
      </g>
    </g>
  );
};
