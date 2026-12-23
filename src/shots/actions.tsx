import React from "react";
import { interpolateColors } from "remotion";
import { C, ShotProps, lerp, pop, prog } from "../design";
import { Tablet } from "./Tablet";

/** A jagged pain trace is swept into a calm one. It illustrates relief, not the mechanism. */
export const Analgesic: React.FC<ShotProps> = ({ f, len, cue }) => {
  const relief = cue("relieve pain");
  const sweep = lerp(-160, 1160, prog(f, relief, relief + 34));
  const calmed = prog(f, relief, relief + 34);
  const turn = prog(f, len - 13, len - 1);
  const grow = prog(f, 0, 10);
  const trace = (offset: number, scale: number) => {
    let d = "";
    for (let x = -20; x <= 1020; x += 5) {
      const u = (((x + f * 11 + offset) % 250) + 250) % 250;
      const spike = Math.exp(-(((u - 110) / 13) ** 2)) - 0.72 * Math.exp(-(((u - 142) / 12) ** 2)) + 0.13 * Math.sin((x + f * 15 + offset) / 19);
      const k = Math.min(1, Math.max(0, (x - sweep + 70) / 140)); // 0 = relieved, 1 = not yet
      const calm = 26 * Math.sin((x + f * 5 + offset) / 75);
      const y = 420 + lerp(calm, spike * 270 * grow, k) * scale * (1 - turn);
      d += `${d ? "L" : "M"}${x} ${y.toFixed(1)}`;
    }
    return d;
  };
  const main = trace(0, 1);
  const beat = (f % 23) / 23;
  return (
    <>
      <defs>
        <clipPath id="an-hot"><rect x={Math.max(-20, sweep)} y="-200" width="1400" height="1240" /></clipPath>
        <clipPath id="an-calm"><rect x="-200" y="-200" width={Math.max(0, sweep + 200)} height="1240" /></clipPath>
      </defs>
      <g opacity={(1 - calmed) * (1 - turn)}>
        {[0, 1, 2].map((i) => (
          <circle key={i} cx="500" cy="420" r={90 + ((i + beat) / 3) * 330} fill="none" stroke={C.coral} strokeWidth="4" opacity={0.35 * (1 - (i + beat) / 3)} />
        ))}
      </g>
      <g transform={`rotate(${90 * turn} 500 420) translate(500 420) scale(${1 - 0.46 * turn} 1) translate(-500 -420)`}>
        <path d={trace(95, 0.5)} fill="none" stroke={C.muted} strokeWidth="3" opacity={0.3 * (1 - turn)} />
        {[["an-hot", C.coral], ["an-calm", C.cyan]].map(([clip, color]) => (
          <g key={clip} clipPath={`url(#${clip})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={main} stroke={color} strokeWidth={34 + turn * 30} opacity=".16" />
            <path d={main} stroke={color} strokeWidth={11 + turn * 22} />
          </g>
        ))}
      </g>
      {f >= relief && sweep < 1100 ? (
        <g transform={`translate(${sweep} 0)`}>
          <path d="M0 110V730" stroke={C.cyan} strokeWidth="5" opacity=".7" strokeLinecap="round" />
          <g transform="translate(0 105) rotate(-18) scale(.3)"><Tablet id="an-tab" sheen={0.5} /></g>
        </g>
      ) : null}
    </>
  );
};

/** Thermometer: high on the keyword, settling on "reduce fever". */
export const Antipyretic: React.FC<ShotProps> = ({ f, len, cue }) => {
  const word = cue("antipyretic");
  const down = cue("reduce fever");
  const level = lerp(lerp(0.3, 0.9, prog(f, 4, word + 8)), 0.42, prog(f, down, down + 34));
  const heat = Math.min(1, Math.max(0, (level - 0.45) / 0.4));
  const color = interpolateColors(heat, [0, 1], [C.cyan, C.coral]);
  const top = 600 - level * 500;
  const build = pop(f, 0, 16);
  const push = 1 + 0.07 * prog(f, 0, len, (t) => t);
  return (
    <g transform={`translate(500 420) scale(${push}) translate(-500 -420)`}>
      <circle cx="500" cy="420" r="360" fill={color} opacity=".07" />
      {[-1, 1].map((side) =>
        [0, 1].map((i) => {
          const x = 500 + side * (190 + i * 105);
          let d = "";
          for (let y = 180; y <= 640; y += 10) d += `${d ? "L" : "M"}${x + Math.sin(y / 42 + f / 5 + i) * 24} ${y}`;
          return <path key={`${side}${i}`} d={d} fill="none" stroke={C.coral} strokeWidth={9 - i * 3} strokeLinecap="round" opacity={heat * (0.75 - i * 0.35)} />;
        }),
      )}
      <g transform={`translate(500 680) scale(1 ${build}) translate(-500 -680)`}>
        <rect x="438" y="50" width="124" height="640" rx="62" fill={C.deep} stroke="#C4DBE0" strokeWidth="7" />
        <circle cx="500" cy="680" r="108" fill={C.deep} stroke="#C4DBE0" strokeWidth="7" />
        <rect x="472" y={top} width="56" height={680 - top} rx="28" fill={color} />
        <circle cx="500" cy="680" r="80" fill={color} />
        <path d="M466 90V560" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" opacity=".22" />
        <circle cx="470" cy="650" r="17" fill="#FFFFFF" opacity=".45" />
        {Array.from({ length: 11 }).map((_, i) => (
          <path key={i} d={`M578 ${110 + i * 48}h${i % 5 === 0 ? 46 : 26}`} stroke={C.muted} strokeWidth="5" strokeLinecap="round" />
        ))}
        <path d={`M430 ${top}l-42 -24v48z`} fill={color} />
      </g>
    </g>
  );
};

/** A dial that counts down. The numbers are illustrative only. */
export const Fever: React.FC<ShotProps> = ({ f, cue }) => {
  const start = cue("raised temperature");
  const end = cue("down") + 16;
  const temp = lerp(39.0, 37.4, prog(f, start + 6, end));
  const t = (temp - 36) / 4;
  const color = interpolateColors(temp, [37.4, 39], [C.cyan, C.coral]);
  const open = pop(f, 0, 15);
  const R = 300;
  const circ = 2 * Math.PI * R;
  const arc = (value: number) => `${circ * 0.75 * value} ${circ}`;
  return (
    <g transform={`translate(500 390) scale(${open}) translate(-500 -390)`}>
      <circle cx="500" cy="390" r="350" fill={color} opacity=".08" />
      <g transform="rotate(135 500 390)" fill="none" strokeLinecap="round">
        <circle cx="500" cy="390" r={R} stroke={C.surface} strokeWidth="46" strokeDasharray={arc(1)} />
        <circle cx="500" cy="390" r={R} stroke={color} strokeWidth="46" strokeDasharray={arc(t)} />
      </g>
      {Array.from({ length: 28 }).map((_, i) => {
        const a = ((135 + i * 10) * Math.PI) / 180;
        return <path key={i} d={`M${500 + Math.cos(a) * 244} ${390 + Math.sin(a) * 244}L${500 + Math.cos(a) * 258} ${390 + Math.sin(a) * 258}`} stroke={C.muted} strokeWidth="4" opacity=".55" />;
      })}
      <text x="500" y="445" textAnchor="middle" fontFamily="Anton" fontSize="190" fill={C.white}>{temp.toFixed(1)}°</text>
      <text x="500" y="525" textAnchor="middle" fontFamily="Manrope" fontWeight="800" fontSize="28" letterSpacing="7" fill={C.muted}>ILLUSTRATIVE</text>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M430 ${690 + i * 46}l70 38l70 -38`} fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" opacity={prog(f, start, start + 8) * (0.25 + 0.75 * Math.max(0, Math.sin(f / 4 - i * 1.3)))} />
      ))}
    </g>
  );
};
