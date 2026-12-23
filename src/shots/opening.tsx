import React from "react";
import { C, F, ShotProps, lerp, pop, prog } from "../design";
import { Tablet } from "./Tablet";

export const Hook: React.FC<ShotProps> = ({ f, len }) => {
  const s = pop(f, 0, 14);
  const push = prog(f, 14, len, (t) => t);
  const scale = lerp(0.15, 1.12, s) + push * 0.18;
  const settle = 1 - prog(f, len - 16, len - 1);
  return (
    <>
      <defs>
        <radialGradient id="hook-glow">
          <stop offset="0" stopColor={C.cyan} stopOpacity=".32" />
          <stop offset="1" stopColor={C.cyan} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="500" cy="420" r="400" fill="url(#hook-glow)" opacity={settle} />
      {[0, 1, 2].map((i) => {
        const t = prog(f, 9 + i * 8, 49 + i * 8, (x) => 1 - (1 - x) ** 3);
        return <ellipse key={i} cx="500" cy="560" rx={120 + t * 370} ry={30 + t * 92} fill="none" stroke={C.cyan} strokeWidth={5 - i} opacity={t > 0 ? (1 - t) * 0.9 : 0} />;
      })}
      <ellipse cx="500" cy="620" rx={240 * scale} ry={34 * scale} fill="#000" opacity={0.35 * s * settle} />
      <g transform={`translate(500 ${lerp(60, 420, s) + Math.sin(f / 16) * 8 * settle}) rotate(${lerp(-230, -20, s)}) scale(${scale})`}>
        <Tablet id="hook-tab" sheen={prog(f, 20, 55)} />
      </g>
    </>
  );
};

// Paracetamol, N-(4-hydroxyphenyl)acetamide. Ring bond length = 120.
const L = 120;
const H = L * 0.866;
const P = {
  r0: [L, 0], r1: [L / 2, H], r2: [-L / 2, H], r3: [-L, 0], r4: [-L / 2, -H], r5: [L / 2, -H],
  o1: [-2 * L, 0], n: [2 * L, 0], c: [2.5 * L, -H], o2: [2 * L, -2 * H], me: [3.5 * L, -H],
} as const;
type K = keyof typeof P;
const BONDS: [K, K, boolean?][] = [
  ["o1", "r3"], ["r3", "r4", true], ["r4", "r5"], ["r5", "r0", true], ["r0", "r1"], ["r1", "r2", true], ["r2", "r3"],
  ["r0", "n"], ["n", "c"], ["c", "o2", true], ["c", "me"],
];
const ATOMS: { at: K; text: string; color: string; w: number }[] = [
  { at: "o1", text: "HO", color: C.coral, w: 92 },
  { at: "n", text: "NH", color: C.cyan, w: 92 },
  { at: "o2", text: "O", color: C.coral, w: 66 },
  { at: "me", text: "CH₃", color: C.white, w: 112 },
];

const Bond: React.FC<{ a: K; b: K; double?: boolean; t: number; color: string }> = ({ a, b, double, t, color }) => {
  const [x1, y1] = P[a];
  const [x2, y2] = P[b];
  const len = Math.hypot(x2 - x1, y2 - y1);
  const nx = -(y2 - y1) / len;
  const ny = (x2 - x1) / len;
  // Ring double bonds sit inside the ring; the carbonyl pair is centred on the bond.
  const ring = a.startsWith("r") && b.startsWith("r");
  const towardCentre = Math.sign(-(nx * (x1 + x2)) - ny * (y1 + y2)) || 1;
  const offsets = !double ? [0] : ring ? [0, 20 * towardCentre] : [-10, 10];
  return (
    <>
      {offsets.map((o, i) => {
        const inset = ring && i === 1 ? 0.14 : 0;
        const px = (u: number) => x1 + (x2 - x1) * u + nx * o;
        const py = (u: number) => y1 + (y2 - y1) * u + ny * o;
        return t > 0 ? (
          <line key={i} x1={px(inset)} y1={py(inset)} x2={px(inset + (1 - 2 * inset) * t)} y2={py(inset + (1 - 2 * inset) * t)} stroke={color} strokeWidth="11" strokeLinecap="round" />
        ) : null;
      })}
    </>
  );
};

export const Molecule: React.FC<ShotProps> = ({ f, cue }) => {
  const name = cue("paracetamol");
  const alt = cue("acetaminophen");
  const drop = prog(f, 0, 22);
  const lit = pop(f, name);
  const sway = Math.sin((f - 20) / 30);
  const ringColor = f >= name ? C.cyan : C.white;
  return (
    <>
      <defs>
        <radialGradient id="mol-glow">
          <stop offset="0" stopColor={C.cyan} stopOpacity=".3" />
          <stop offset="1" stopColor={C.cyan} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="500" cy="300" r={300 + lit * 110} fill="url(#mol-glow)" opacity={prog(f, 8, 30)} />
      {[name, alt].map((at) => {
        const t = prog(f, at, at + 28, (x) => 1 - (1 - x) ** 2);
        return <ellipse key={at} cx="500" cy="300" rx={200 + t * 290} ry={130 + t * 190} fill="none" stroke={C.cyan} strokeWidth="5" opacity={t > 0 ? 1 - t : 0} />;
      })}
      {/* dotted tether: the molecule is what is inside the tablet */}
      <path d="M500 655V610" stroke={C.cyan} strokeWidth="5" strokeDasharray="4 18" strokeLinecap="round" strokeDashoffset={f * 2} opacity={prog(f, 16, 28) * 0.8} />
      <g transform={`translate(500 ${330}) rotate(${sway * 2}) scale(${(1 + lit * 0.05) * (1 - 0.035 * (1 - Math.cos(f / 24)))} ${1 + lit * 0.05}) translate(-108 0)`}>
        {BONDS.map(([a, b, d], i) => (
          <Bond key={i} a={a} b={b} double={d} t={prog(f, 6 + i * 2.6, 14 + i * 2.6)} color={a.startsWith("r") && b.startsWith("r") ? ringColor : C.white} />
        ))}
        {ATOMS.map((a) => {
          const i = BONDS.findIndex(([x, y]) => x === a.at || y === a.at);
          const s = pop(f, a.at === "o1" ? 4 : 10 + i * 2.6);
          const [x, y] = P[a.at];
          return (
            <g key={a.at} transform={`translate(${x} ${y}) scale(${s})`}>
              <rect x={-a.w / 2} y="-36" width={a.w} height="72" rx="36" fill={C.deep} stroke={a.color} strokeWidth="4" />
              <text y="15" textAnchor="middle" fontFamily={F.text} fontWeight="800" fontSize="40" fill={a.color}>{a.text}</text>
            </g>
          );
        })}
      </g>
      <g transform={`translate(500 ${lerp(420, 720, drop)}) rotate(${lerp(-20, -8, drop)}) scale(${lerp(1.3, 0.46, drop)})`}>
        <Tablet id="mol-tab" sheen={prog(f, name, name + 26)} />
      </g>
      <text x="500" y="562" textAnchor="middle" fontFamily={F.text} fontWeight="800" fontSize="36" letterSpacing="2" fill={C.muted} opacity={prog(f, name + 4, name + 14)}>
        C₈H₉NO₂
      </text>
    </>
  );
};
