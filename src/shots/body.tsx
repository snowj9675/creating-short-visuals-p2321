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

/** One continuous shot covering the pain-pathway and central-action sentences. */
export const Pathway: React.FC<ShotProps> = ({ f, len, cue }) => {
  const brain = cue("brain", "pain-pathway");
  const second = cue("Paracetamol", "central-action");
  const cns = cue("central nervous system", "central-action");
  const travel = prog(f, 8, brain, (t) => t * t * (3 - 2 * t));
  const head = pointAt(travel);
  const arrive = prog(f, brain, brain + 18);
  const back = prog(f, second - 8, second + 24);
  const focus = prog(f, cns, cns + 14);

  // Camera: follow the signal, settle on the brain, then pull back to the whole system.
  const fx = lerp(lerp(head[0] + 90 * (1 - travel), 500, arrive), 500, back);
  const fy = lerp(lerp(head[1] - 50, 260, arrive), 405, back);
  const zoom = lerp(lerp(lerp(1.85, 1.6, travel), 2.25, arrive), 1.1, back);
  const exit = prog(f, len - 10, len - 1);
  const signal = prog(f, 0, 8) * (1 - back);
  const cnsColor = f >= cns ? C.lime : C.cyan;

  return (
    <g transform={`translate(500 420) scale(${zoom * (1 + exit * 1.6)}) translate(${-fx} ${-fy})`} opacity={1 - exit}>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g opacity={1 - 0.75 * focus} stroke={C.cyan}>
          <path d={BODY_D} fill="#0D2838" fillOpacity=".75" stroke="none" />
          <path d={OUTLINE_D} strokeWidth="4" strokeOpacity=".55" />
          {["translate(173 1031) rotate(14.5) scale(.86)", "translate(827 1031) rotate(-14.5) scale(-.86 .86)"].map((t) => (
            <path key={t} d={HAND_D} transform={t} fill="#0D2838" fillOpacity=".75" strokeWidth="4.6" strokeOpacity=".55" />
          ))}
          <ellipse cx="500" cy="235" rx="140" ry="168" fill="#0D2838" fillOpacity=".75" strokeWidth="4" strokeOpacity=".55" />
        </g>
        <path d={NERVE_D} stroke={C.line} strokeWidth="9" opacity={1 - 0.85 * focus} />
        <path d={NERVE_D} stroke={C.coral} strokeWidth="9" strokeDasharray={`${travel * TOTAL} ${TOTAL}`} opacity={1 - back} />
        {/* spinal cord and vertebrae */}
        <path d="M500 285V745" stroke={cnsColor} strokeWidth={14 + 8 * focus} opacity={0.35 + 0.65 * focus} />
        {Array.from({ length: 13 }).map((_, i) => (
          <path key={i} d={`M476 ${425 + i * 25}h48`} stroke={cnsColor} strokeWidth="7" opacity={0.18 + 0.5 * pop(f, cns + i * 1.2)} />
        ))}
        <path d={BRAIN_D} fill={cnsColor} fillOpacity={0.12 + 0.3 * Math.max(arrive * (1 - back), focus)} stroke={cnsColor} strokeWidth="6" />
        <path d={FOLDS} stroke={cnsColor} strokeWidth="5" opacity=".75" />
      </g>
      {/* arrival rings, then the pulse that marks the central nervous system */}
      {[brain, brain + 9, cns, cns + 12].map((at, i) => {
        const t = prog(f, at, at + 26, (x) => 1 - (1 - x) ** 2);
        return <circle key={i} cx="500" cy={i < 2 ? 205 : 330} r={60 + t * (i < 2 ? 150 : 330)} fill="none" stroke={i < 2 ? C.coral : C.lime} strokeWidth="5" opacity={t > 0 ? 0.85 * (1 - t) : 0} />;
      })}
      <ellipse cx="500" cy="430" rx="250" ry={80 + 14 * Math.sin(f / 14)} fill="none" stroke={C.lime} strokeWidth="4" strokeDasharray="3 22" strokeLinecap="round" strokeDashoffset={-f * 2.2} opacity={focus * 0.8} />
      {[0, 1, 2, 3, 4].map((i) => {
        const [x, y] = pointAt(travel - i * 0.022);
        return <circle key={i} cx={x} cy={y} r={15 - i * 2.4} fill={i ? C.coral : C.white} opacity={signal * (1 - i * 0.17)} />;
      })}
      <circle cx={head[0]} cy={head[1]} r={26 + 8 * Math.sin(f / 3)} fill={C.coral} opacity={0.35 * signal} />
    </g>
  );
};
