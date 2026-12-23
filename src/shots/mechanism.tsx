import React from "react";
import { interpolateColors } from "remotion";
import { C, ShotProps, lerp, pop, prog } from "../design";
import { Arrow, Box, T } from "./kit";
import { Tablet } from "./Tablet";

/** The same drug meets COX where peroxide is low and where it is high. */
export const Cox: React.FC<ShotProps> = ({ f, cue }) => {
  const arrive = cue("cox");
  const many = cue("peroxide");
  const brain = cue("brain");
  const inflamed = cue("inflamed");
  const panel = (y: number, high: boolean) => {
    const blocked = !high && f >= brain;
    const bounce = high && f >= inflamed;
    const color = blocked ? C.cyan : C.coral;
    const drug = prog(f, arrive, brain);
    const x = high && bounce ? lerp(350, 190, prog(f, inflamed, inflamed + 14)) : lerp(100, 350, drug);
    return (
      <g>
        <rect x="40" y={y} width="920" height="366" rx="40" fill={C.surface} opacity=".7" />
        <T x={76} y={y + 56} size={32} anchor="start" color={high ? C.amber : C.cyan} spacing={3}>
          {high ? "INFLAMED TISSUE · HIGH PEROXIDE" : "BRAIN · LOW PEROXIDE"}
        </T>
        {Array.from({ length: high ? 22 : 3 }).map((_, i) => {
          const a = i * 2.4 + f / (high ? 14 : 30);
          const r = 126 + (i % 4) * 15;
          return <circle key={i} cx={500 + Math.cos(a) * r * 1.35} cy={y + 215 + Math.sin(a) * r * 0.62} r="13" fill={C.amber} opacity={prog(f, many - 10 + i, many + i) * (high ? 0.95 : 0.6)} />;
        })}
        <circle cx="500" cy={y + 215} r={104 + (blocked ? 0 : 6 * Math.sin(f / 4))} fill={color} fillOpacity=".22" stroke={color} strokeWidth="9" />
        <T x={500} y={y + 234} size={58} display color={color}>COX</T>
        {Array.from({ length: 5 }).map((_, i) => {
          const t = ((f / 26 + i / 5) % 1);
          return <circle key={i} cx={622 + t * 280} cy={y + 215} r="15" fill={C.coral} opacity={blocked ? 0 : (1 - t) * 0.95} />;
        })}
        <T x={790} y={y + 128} size={30} color={blocked ? C.cyan : C.coral}>{blocked ? "prostaglandins fall" : "prostaglandins"}</T>
        <g transform={`translate(${x} ${y + 215}) rotate(${-18 + (bounce ? f * 6 : 0)}) scale(.3)`} opacity={prog(f, arrive - 4, arrive + 4)}>
          <Tablet id={`cox-${high ? "a" : "b"}`} sheen={0.5} />
        </g>
      </g>
    );
  };
  return (
    <>
      {panel(40, false)}
      {panel(434, true)}
    </>
  );
};

/** Paracetamol to p-aminophenol to AM404, then its targets. */
export const Am404: React.FC<ShotProps> = ({ f, cue }) => {
  const faah = cue("F A A H");
  const am = cue("A M four");
  const trp = cue("T R P V");
  const cb = cue("cannabinoid");
  return (
    <>
      <Box f={f} at={0} x={300} y={40} w={400} h={96} color={C.white}><T x={500} y={102} size={42}>Paracetamol</T></Box>
      <Arrow d="M500 146V232" length={90} t={prog(f, 8, 24)} color={C.muted} tip={[500, 232, 90]} />
      <T x={530} y={200} size={34} anchor="start" color={C.muted} opacity={prog(f, 14, 24)}>deacetylation</T>
      <Box f={f} at={20} x={270} y={245} w={460} h={96} color={C.cyan}><T x={500} y={307} size={42}>p-aminophenol</T></Box>
      <Arrow d="M500 352V448" length={100} t={prog(f, faah, am)} color={C.lime} tip={[500, 448, 90]} />
      <T x={530} y={394} size={38} anchor="start" color={C.lime} opacity={prog(f, faah, faah + 8)}>FAAH</T>
      <T x={530} y={432} size={30} anchor="start" color={C.muted} opacity={prog(f, faah, faah + 8)}>+ arachidonic acid</T>
      <Box f={f} at={am} x={310} y={462} w={380} h={130} color={C.lime} lit><T x={500} y={556} size={84} display color={C.lime}>AM404</T></Box>
      <Arrow d="M420 602C400 660 260 640 250 690" length={220} t={prog(f, trp - 6, trp + 8)} color={C.coral} tip={[250, 690, 100]} />
      <Arrow d="M580 602C600 660 740 640 750 690" length={220} t={prog(f, cb - 6, cb + 8)} color={C.amber} tip={[750, 690, 80]} />
      <Box f={f} at={trp} x={60} y={702} w={380} h={98} color={C.coral} lit><T x={250} y={766} size={46} display>TRPV1</T></Box>
      <Box f={f} at={cb} x={560} y={702} w={380} h={98} color={C.amber} lit><T x={750} y={764} size={36}>cannabinoid (CB1)</T></Box>
    </>
  );
};

/** Fever: less PGE2, a lower set point, then the temperature follows. */
export const SetPoint: React.FC<ShotProps> = ({ f, cue }) => {
  const pge = cue("prostaglandin");
  const set = cue("set point");
  const lower = cue("lowering");
  const point = lerp(0.82, 0.45, prog(f, lower, lower + 20));
  const level = lerp(0.82, 0.45, prog(f, lower + 10, lower + 46));
  const color = interpolateColors(level, [0.45, 0.82], [C.cyan, C.coral]);
  const y = (v: number) => 640 - v * 520;
  const fewer = prog(f, pge, pge + 34);
  return (
    <>
      <circle cx="230" cy="330" r="185" fill={C.surface} stroke={C.cyan} strokeWidth="5" />
      <T x={230} y={570} size={32} color={C.cyan}>hypothalamus</T>
      {Array.from({ length: 16 }).map((_, i) => {
        const a = i * 2.39;
        const r = 26 + (i % 5) * 29;
        return <circle key={i} cx={230 + Math.cos(a + f / 30) * r} cy={330 + Math.sin(a + f / 30) * r} r="17" fill={C.amber} opacity={i < 4 ? 1 : 1 - fewer} />;
      })}
      <T x={230} y={625} size={34} color={C.amber} opacity={prog(f, pge, pge + 8)}>PGE2 falls</T>
      <rect x="612" y="60" width="96" height="640" rx="48" fill={C.deep} stroke="#C4DBE0" strokeWidth="7" />
      <rect x="638" y={y(level)} width="44" height={690 - y(level)} rx="22" fill={color} />
      <circle cx="660" cy="715" r="84" fill={color} stroke="#C4DBE0" strokeWidth="7" />
      <path d={`M550 ${y(point)}H770`} stroke={C.white} strokeWidth="9" strokeDasharray="20 14" />
      <T x={785} y={y(point) + 12} size={32} anchor="start" opacity={prog(f, set - 10, set)}>set point</T>
    </>
  );
};

/** Concentration against time: the peak, then two half-lives. */
export const Curve: React.FC<ShotProps> = ({ f, cue }) => {
  const peakAt = cue("thirty");
  const half = cue("half-life");
  const ka = 4;
  const ke = Math.log(2) / 2.5;
  const c = (t: number) => Math.exp(-ke * t) - Math.exp(-ka * t);
  const tmax = Math.log(ka / ke) / (ka - ke);
  const X = (t: number) => 120 + (t / 8) * 820;
  const Y = (v: number) => 660 - (v / c(tmax)) * 520;
  let d = "";
  for (let i = 0; i <= 160; i++) d += `${i ? "L" : "M"}${X(i / 20).toFixed(1)} ${Y(c(i / 20)).toFixed(1)}`;
  const draw = prog(f, 4, peakAt + 40, (t) => t);
  const t1 = 1.6;
  const step = (n: number, at: number) => {
    const a = t1 + n * 2.5;
    const s = prog(f, at, at + 14);
    return (
      <g key={n} opacity={s > 0 ? 1 : 0} stroke={C.lime} strokeWidth="6" fill="none" strokeDasharray="14 12">
        <path d={`M${X(a)} ${Y(c(a))}H${lerp(X(a), X(a + 2.5), s)}V${lerp(Y(c(a)), Y(c(a + 2.5)), s)}`} />
        <circle cx={X(a)} cy={Y(c(a))} r="14" fill={C.lime} stroke="none" />
      </g>
    );
  };
  return (
    <>
      <path d="M120 90V660H950" fill="none" stroke={C.line} strokeWidth="7" />
      {[0, 2, 4, 6, 8].map((t) => <T key={t} x={X(t)} y={712} size={30} color={C.muted}>{t}</T>)}
      <T x={535} y={768} size={30} color={C.muted}>hours after an oral dose</T>
      <T x={140} y={80} size={30} color={C.muted} anchor="start">plasma level</T>
      <path d={d} fill="none" stroke={C.cyan} strokeWidth="13" strokeLinecap="round" strokeDasharray="1900" strokeDashoffset={1900 * (1 - draw)} />
      <g opacity={prog(f, peakAt, peakAt + 8)}>
        <path d={`M${X(tmax)} ${Y(c(tmax))}V660`} stroke={C.white} strokeWidth="4" strokeDasharray="10 10" />
        <circle cx={X(tmax)} cy={Y(c(tmax))} r={18 * pop(f, peakAt)} fill={C.white} />
        <T x={X(tmax) + 44} y={Y(c(tmax)) + 6} size={38} anchor="start">Tmax 30–60 min</T>
      </g>
      {step(0, half)}
      {step(1, half + 16)}
      <T x={630} y={628} size={38} color={C.lime} opacity={prog(f, half + 8, half + 16)}>t½ 2–3 h: level halves</T>
    </>
  );
};

/** Three routes of metabolism; line width shows the share. */
export const Metabolism: React.FC<ShotProps> = ({ f, cue }) => {
  const glu = cue("glucuronidated", "conjugation");
  const sul = cue("sulfated", "conjugation");
  const urine = cue("urine", "conjugation");
  const five = cue("five", "oxidation");
  const cyp = cue("C Y P", "oxidation");
  const nap = cue("nap Q I", "oxidation");
  const flow = (x: number, color: string, at: number, width: number) => (
    <>
      <Arrow d={`M500 150C500 240 ${x} 200 ${x} 300`} length={470} t={prog(f, at - 4, at + 12)} color={color} width={width} />
      {[0, 1, 2].map((i) => {
        const t = (f / 30 + i / 3) % 1;
        const u = 1 - t;
        const bx = u * u * u * 500 + 3 * u * u * t * 500 + 3 * u * t * t * x + t * t * t * x;
        const by = u * u * u * 150 + 3 * u * u * t * 240 + 3 * u * t * t * 200 + t * t * t * 300;
        return <circle key={i} cx={bx} cy={by} r={width / 3 + 5} fill={C.white} opacity={f > at + 8 ? 0.85 : 0} />;
      })}
    </>
  );
  return (
    <>
      <Box f={f} at={0} x={290} y={50} w={420} h={100} color={C.white}><T x={500} y={114} size={42}>Paracetamol</T></Box>
      {flow(180, C.cyan, glu, 40)}
      {flow(500, C.lime, sul, 26)}
      {flow(820, C.coral, five, 12)}
      <Box f={f} at={glu} x={35} y={310} w={290} h={160} color={C.cyan} lit><T x={180} y={388} size={66} display color={C.cyan}>~55%</T><T x={180} y={440} size={30}>glucuronide</T></Box>
      <Box f={f} at={sul} x={355} y={310} w={290} h={160} color={C.lime} lit><T x={500} y={388} size={66} display color={C.lime}>~30%</T><T x={500} y={440} size={30}>sulfate</T></Box>
      <Box f={f} at={five} x={675} y={310} w={290} h={160} color={C.coral} lit={f >= cyp}><T x={820} y={388} size={66} display color={C.coral}>5–10%</T><T x={820} y={440} size={30}>{f >= cyp ? "CYP2E1" : "oxidation"}</T></Box>
      <Arrow d="M180 484V580C180 620 220 640 270 650" length={220} t={prog(f, urine - 8, urine + 6)} color={C.muted} />
      <Arrow d="M500 484V580C500 620 460 640 410 650" length={220} t={prog(f, urine - 8, urine + 6)} color={C.muted} />
      <Box f={f} at={urine} x={190} y={660} w={300} h={110} color={C.muted}><T x={340} y={730} size={38}>urine</T></Box>
      <Arrow d="M820 484V610" length={130} t={prog(f, nap - 10, nap)} color={C.coral} tip={[820, 610, 90]} />
      <g transform={`translate(820 715) scale(${1 + 0.04 * Math.sin(f / 4)}) translate(-820 -715)`}>
        <Box f={f} at={nap} x={675} y={628} w={290} h={170} color={C.coral} lit><T x={820} y={742} size={78} display color={C.coral}>NAPQI</T></Box>
      </g>
    </>
  );
};
