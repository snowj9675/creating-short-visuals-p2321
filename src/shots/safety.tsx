import React from "react";
import { interpolateColors } from "remotion";
import { C, F, ShotProps, lerp, pop, prog } from "../design";

/** The calmed symptom layer peels away; the cause is still there. */
export const NotCure: React.FC<ShotProps> = ({ f, cue }) => {
  const reveal = cue("underlying cause");
  const calm = prog(f, cue("symptom relief"), reveal - 8);
  const peel = prog(f, reveal - 7, reveal + 13);
  const lock = pop(f, reveal + 6);
  let wave = "";
  for (let x = 190; x <= 810; x += 6) {
    const u = (x + f * 9) % 170;
    const spike = Math.exp(-(((u - 70) / 11) ** 2)) - 0.7 * Math.exp(-(((u - 98) / 10) ** 2));
    wave += `${wave ? "L" : "M"}${x} ${330 + spike * 170 * (1 - calm) + 9 * Math.sin((x + f * 4) / 50) * calm}`;
  }
  const waveColor = interpolateColors(calm, [0, 1], [C.coral, C.cyan]);
  return (
    <>
      <g transform={`translate(500 390) scale(${1 + 0.035 * Math.sin(f / 7)}) rotate(${f * 0.5})`}>
        <circle r="250" fill={C.coral} opacity=".08" />
        {Array.from({ length: 12 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 30})`}>
            <path d="M0 -130V-198" stroke={C.coral} strokeWidth="15" strokeLinecap="round" />
            <circle cy="-206" r="24" fill={C.coral} />
          </g>
        ))}
        <circle r="142" fill="#5A2730" stroke={C.coral} strokeWidth="11" />
        {[[-48, -38, 30], [52, -10, 22], [-6, 58, 36], [28, -74, 14]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={C.coral} opacity=".55" />
        ))}
      </g>
      <g opacity={f > reveal ? 1 : 0} transform={`translate(500 390) scale(${lerp(1.7, 1, lock)})`} fill="none" stroke={C.white} strokeWidth="9" strokeLinecap="round">
        {[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M-270 -205V-270H-205" />)}
      </g>
      <text x="500" y="760" textAnchor="middle" fontFamily={F.text} fontWeight="800" fontSize="38" letterSpacing="6" fill={C.white} opacity={prog(f, reveal + 10, reveal + 20)}>
        CAUSE STILL THERE
      </text>
      <g transform={`translate(0 ${-930 * peel}) rotate(${-9 * peel} 500 420)`} opacity={peel >= 1 ? 0 : 1}>
        <rect x="140" y="80" width="720" height="640" rx="56" fill={C.surface} stroke={waveColor} strokeWidth="6" />
        <path d={wave} fill="none" stroke={waveColor} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <text x="500" y="600" textAnchor="middle" fontFamily={F.text} fontWeight="800" fontSize="42" letterSpacing="7" fill={waveColor}>
          {calm > 0.6 ? "FEELING BETTER" : "SYMPTOMS"}
        </text>
      </g>
    </>
  );
};

const PACKS = [
  { name: "COLD & FLU", ingredient: "PARACETAMOL", repeat: true },
  { name: "PAIN RELIEF", ingredient: "PARACETAMOL", repeat: true },
  { name: "ALLERGY", ingredient: "CETIRIZINE", repeat: false },
];

/** Three generic packs; a scan shows which ones repeat paracetamol. */
export const Duplicates: React.FC<ShotProps> = ({ f, cue }) => {
  const scanAt = cue("some contain");
  const match = cue("paracetamol");
  const scan = lerp(20, 800, prog(f, scanAt, match));
  return (
    <>
      {PACKS.map((p, i) => {
        const inAt = [0, cue("cold and flu") + 4, cue("medicines") + 4][i];
        const s = pop(f, inAt, 15);
        const y = 45 + i * 265;
        const found = f >= scanAt && scan > y + 150;
        const hot = p.repeat && f >= match;
        const dim = !p.repeat && f >= match;
        return (
          <g key={p.name} transform={`translate(${lerp(1100, 0, s)} 0)`} opacity={dim ? 0.4 : 1}>
            <path d={`M850 ${y}l44 -28v220l-44 28z`} fill="#0C2231" stroke={C.line} strokeWidth="4" strokeLinejoin="round" />
            <path d={`M150 ${y}l44 -28h700l-44 28z`} fill="#1C4358" stroke={C.line} strokeWidth="4" strokeLinejoin="round" />
            <rect x="150" y={y} width="700" height="220" rx="8" fill={C.surface} stroke={hot ? C.amber : C.line} strokeWidth={hot ? 8 : 4} />
            <text x="190" y={y + 88} fontFamily={F.display} fontSize="66" letterSpacing="2" fill={C.white}>{p.name}</text>
            <rect x="180" y={y + 122} width="640" height="70" rx="14" fill={hot ? C.amber : "#071925"} />
            {found ? (
              <text x="500" y={y + 171} textAnchor="middle" fontFamily={F.text} fontWeight="800" fontSize="40" letterSpacing="4" fill={hot ? "#1B1304" : p.repeat ? C.amber : C.muted}>{p.ingredient}</text>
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

const LIVER_D = "M80 250C90 130 220 76 370 96C510 114 650 132 764 170C808 186 792 218 748 238C660 278 566 298 506 350C430 414 332 474 222 466C112 456 68 364 80 250Z";

/** A level passes the label maximum, then a warning pulse crosses the liver. */
export const Liver: React.FC<ShotProps> = ({ f, len, cue }) => {
  const much = cue("too much");
  const damage = cue("liver damage");
  const level = lerp(0.12, 0.96, prog(f, much, damage));
  const over = level > 0.62;
  const alarm = prog(f, damage, damage + 14);
  const sweep = prog(f, damage, damage + 30);
  const top = 700 - level * 560;
  const shake = f >= damage && f < damage + 14 ? Math.sin(f * 2.4) * 9 * (1 - alarm) : 0;
  const push = 1 + 0.05 * prog(f, 0, len, (t) => t);
  return (
    <g transform={`translate(500 420) scale(${push}) translate(-500 -420)`}>
      <rect x="55" y="140" width="86" height="560" rx="43" fill={C.deep} stroke={C.line} strokeWidth="6" />
      <rect x="69" y={top} width="58" height={686 - top} rx="29" fill={over ? C.coral : C.amber} />
      <path d="M38 353H190" stroke={C.white} strokeWidth="6" strokeDasharray="14 12" />
      <g fontFamily={F.text} fontWeight="800" fontSize="28" fill={C.white} letterSpacing="2">
        <text x="200" y="560">LABEL</text>
        <text x="200" y="594">MAXIMUM</text>
      </g>
      <path d="M186 353C225 360 245 420 255 515" fill="none" stroke={C.muted} strokeWidth="3" />
      <g transform={`translate(${270 + shake} ${150 + lerp(60, 0, pop(f, 0))}) scale(.84)`}>
        <defs><clipPath id="liver-clip"><path d={LIVER_D} /></clipPath></defs>
        <path d={LIVER_D} fill="none" stroke={C.coral} strokeWidth={52 + 14 * Math.sin(f / 5)} opacity={0.2 * alarm} />
        <path d={LIVER_D} fill={interpolateColors(alarm, [0, 1], ["#7E3B3A", "#B23C39"])} />
        <g clipPath="url(#liver-clip)">
          <ellipse cx="280" cy="170" rx="230" ry="90" fill="#FFFFFF" opacity=".09" />
          {sweep > 0 && sweep < 1 ? <rect x={-200 + sweep * 1100} y="0" width="130" height="560" fill={C.amber} opacity=".65" transform="skewX(-14)" /> : null}
        </g>
        <path d={LIVER_D} fill="none" stroke={interpolateColors(alarm, [0, 1], ["#C9817B", C.coral])} strokeWidth="9" strokeLinejoin="round" />
        <path d="M500 118C476 190 516 262 500 348" fill="none" stroke="#E2A69F" strokeWidth="7" strokeLinecap="round" opacity=".6" />
      </g>
      <g transform={`translate(640 650) scale(${pop(f, damage + 5, 10)})`}>
        <path d="M0 -92L98 78H-98Z" fill={C.coral} stroke={C.coral} strokeWidth="22" strokeLinejoin="round" />
        <path d="M0 -34V22" stroke="#210B0A" strokeWidth="20" strokeLinecap="round" />
        <circle cy="56" r="12" fill="#210B0A" />
      </g>
    </g>
  );
};

/** End frame: one action, large, held long enough to read. */
export const Urgent: React.FC<ShotProps> = ({ f, cue }) => {
  const seek = cue("seek urgent");
  const even = cue("even if");
  const beat = (f % 45) / 45;
  return (
    <>
      {[0, 1].map((i) => (
        <circle key={i} cx="500" cy="190" r={120 + ((beat + i / 2) % 1) * 48} fill="none" stroke={C.coral} strokeWidth="5" opacity={0.6 * (1 - ((beat + i / 2) % 1))} />
      ))}
      <g transform={`translate(500 190) scale(${pop(f, 4, 11)})`}>
        <circle r="116" fill={C.coral} />
        <g transform="translate(-66 -66) scale(5.5)">
          <path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.600l2.200-2.200c.3-.3.7-.4 1-.2 1.100.4 2.300.6 3.600.6.600 0 1 .4 1 1V20c0 .600-.4 1-1 1C10.600 21 3 13.400 3 4c0-.600.4-1 1-1h3.500c.600 0 1 .400 1 1 0 1.200.2 2.500.6 3.600.1.300 0 .700-.2 1z" fill="#FFFFFF" />
        </g>
      </g>
      {["SEEK URGENT", "MEDICAL HELP"].map((line, i) => {
        const s = pop(f, seek + i * 5, 14);
        return (
          <text key={line} x="500" y={495 + i * 140 + (1 - s) * 60} textAnchor="middle" fontFamily={F.display} fontSize="138" fill={C.white} opacity={prog(f, seek + i * 5, seek + i * 5 + 6)}>
            {line}
          </text>
        );
      })}
      <g transform={`translate(500 745) scale(${pop(f, even, 13)})`}>
        <rect x="-355" y="-52" width="710" height="104" rx="52" fill="none" stroke={C.lime} strokeWidth="6" />
        <text y="15" textAnchor="middle" fontFamily={F.text} fontWeight="800" fontSize="42" letterSpacing="3" fill={C.lime}>EVEN IF YOU FEEL WELL</text>
      </g>
    </>
  );
};
