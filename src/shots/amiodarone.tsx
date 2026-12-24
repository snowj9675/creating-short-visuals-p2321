import React from "react";
import { C, ShotProps, lerp, pop, prog } from "../design";
import { T, Box, Arrow } from "./kit";

const Lung: React.FC<{x:number;y:number;s?:number;opacity?:number;scar?:number}> = ({x,y,s=1,opacity=1,scar=0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
    <path d="M0 0 C-25 30 -34 70 -52 105 C-85 155 -180 160 -190 90 C-202 22 -166 -66 -114 -98 C-65 -126 -20 -68 0 0Z" fill="#173D4B" stroke={C.cyan} strokeWidth="7"/>
    <path d="M0 0 C25 30 34 70 52 105 C85 155 180 160 190 90 C202 22 166 -66 114 -98 C65 -126 20 -68 0 0Z" fill="#173D4B" stroke={C.cyan} strokeWidth="7"/>
    <path d="M0 -165V-30M0 -30L-70 28M0 -30L70 28M-70 28L-118 88M70 28L118 88" fill="none" stroke={C.white} strokeWidth="12" strokeLinecap="round"/>
    {Array.from({length:9}).map((_,i)=><circle key={i} cx={-130+(i%3)*35} cy={-30+Math.floor(i/3)*48} r={15+scar*4} fill={scar?C.coral:C.cyan} opacity=".55"/>)}
    {Array.from({length:9}).map((_,i)=><circle key={i} cx={25+(i%3)*35} cy={-30+Math.floor(i/3)*48} r={15+scar*4} fill={scar?C.coral:C.cyan} opacity=".55"/>)}
  </g>
);

export const AmioHook: React.FC<ShotProps> = ({f,cue}) => {
  const at=cue("amiodarone");
  return <>
    <circle cx="500" cy="350" r={230+30*Math.sin(f/18)} fill={C.cyan} opacity=".06"/>
    <g transform={`translate(500 330) rotate(-28) scale(${.8+.15*pop(f,at)})`}>
      <rect x="-210" y="-82" width="420" height="164" rx="82" fill={C.deep} stroke={C.lime} strokeWidth="9"/>
      <path d="M0 -80V80" stroke={C.lime} strokeWidth="7"/>
      <path d="M-190 0A80 80 0 0 1 -30 -80V80A80 80 0 0 1 -190 0" fill={C.lime} opacity=".22"/>
      <T x={-105} y={15} size={35} color={C.white}>AMIO</T><T x={105} y={15} size={35} color={C.lime}>DRONE</T>
    </g>
    <Lung x={500} y={590} s={.72} opacity={prog(f,at,at+15)}/>
    <path d="M500 445V505" stroke={C.coral} strokeWidth="7" strokeDasharray="10 12" opacity={prog(f,at+5,at+18)}/>
  </>;
};

export const DrugRisk: React.FC<ShotProps> = ({f,cue}) => {
  const anti=cue("antiarrhythmic"), lung=cue("pulmonary toxicity");
  return <>
    <g transform="translate(500 350)">
      <path d="M0 -130 C-150 -245 -260 -90 -180 20 C-130 95 -35 160 0 195 C35 160 130 95 180 20 C260 -90 150 -245 0 -130Z" fill="#153A4B" stroke={C.cyan} strokeWidth="8"/>
      <path d="M0 -110V110" stroke={C.line} strokeWidth="8"/>
      <path d="M-150 -30L-40 55L0 0L55 55L155 -45" fill="none" stroke={C.lime} strokeWidth="9" strokeLinecap="round"/>
    </g>
    <Box f={f} at={anti} x={70} y={620} w={380} h={100} color={C.cyan}><T x={260} y={683} size={37}>ANTIARRHYTHMIC</T></Box>
    <Box f={f} at={lung} x={550} y={620} w={380} h={100} color={C.coral} lit><T x={740} y={683} size={37}>LUNG TOXICITY</T></Box>
    <Arrow d="M450 670H535" length={85} t={prog(f,anti,lung)} color={C.coral}/>
  </>;
};

export const FibrosisBasics: React.FC<ShotProps> = ({f,cue}) => {
  const col=cue("collagen","collagen");
  return <>
    <circle cx="500" cy="370" r="245" fill={C.surface} stroke={C.cyan} strokeWidth="7"/>
    {Array.from({length:7}).map((_,i)=><path key={i} d={`M${280+i*70} 170 Q${350+i*28} 370 ${280+i*70} 570`} fill="none" stroke={C.coral} strokeWidth="7" opacity={prog(f,col-10+i*2,col+18+i*2)}/>)}
    {Array.from({length:6}).map((_,i)=><path key={i} d={`M260 ${220+i*58} Q500 ${160+i*58} 740 ${220+i*58}`} fill="none" stroke={C.amber} strokeWidth="7" opacity={prog(f,col-5+i*2,col+22+i*2)}/>)}
    <T x={500} y={385} size={72} display color={C.white}>FIBROSIS</T>
    <T x={500} y={650} size={35} color={C.coral} opacity={prog(f,col,col+10)}>EXCESS COLLAGEN</T>
  </>;
};

export const Compliance: React.FC<ShotProps> = ({f,cue}) => {
  const stiff=cue("stiffer"), expand=cue("expand");
  const r=lerp(205,145,prog(f,stiff,expand));
  return <>
    <circle cx="300" cy="390" r="220" fill="none" stroke={C.cyan} strokeWidth="8"/>
    <circle cx="300" cy="390" r={r} fill="#164758" stroke={C.cyan} strokeWidth="8"/>
    <path d="M300 170V75M300 610V705M80 390H-5M520 390H605" stroke={C.cyan} strokeWidth="7" opacity=".65"/>
    <T x={300} y={760} size={36} color={C.cyan}>NORMAL · EXPANDS</T>
    <circle cx="760" cy="390" r="220" fill="none" stroke={C.coral} strokeWidth="8"/>
    <circle cx="760" cy="390" r={r*.72} fill="#4A2730" stroke={C.coral} strokeWidth="8"/>
    {Array.from({length:7}).map((_,i)=><path key={i} d={`M${620+i*45} 230L${650+i*35} 550`} stroke={C.amber} strokeWidth="6" opacity=".55"/>)}
    <T x={760} y={760} size={36} color={C.coral}>FIBROTIC · STIFF</T>
  </>;
};

export const CellAccumulation: React.FC<ShotProps> = ({f,cue}) => {
  const lipid=cue("lipid-soluble"), mac=cue("macrophages","cells"), pneu=cue("pneumocytes","cells");
  return <>
    <circle cx="500" cy="385" r="245" fill="#123546" stroke={C.cyan} strokeWidth="8"/>
    <circle cx="500" cy="385" r="115" fill="#1C4D5B" stroke={C.lime} strokeWidth="7"/>
    {Array.from({length:22}).map((_,i)=>{
      const a=i*2.399, r=155+(i%3)*18, t=prog(f,lipid+i%5,lipid+22+i%5);
      return <circle key={i} cx={500+Math.cos(a)*r} cy={385+Math.sin(a)*r} r={10+7*t} fill={i%2?C.amber:C.lime} opacity={t*.9}/>;
    })}
    <T x={500} y={398} size={38}>LUNG CELL</T>
    <Box f={f} at={mac} x={45} y={680} w={420} h={90} color={C.cyan}><T x={255} y={738} size={34}>MACROPHAGE</T></Box>
    <Box f={f} at={pneu} x={535} y={680} w={420} h={90} color={C.amber}><T x={745} y={738} size={34}>TYPE II PNEUMOCYTE</T></Box>
  </>;
};

export const Phospholipidosis: React.FC<ShotProps> = ({f,cue}) => {
  const phos=cue("phospholipid breakdown"), acc=cue("accumulate");
  return <>
    <circle cx="500" cy="385" r="260" fill="#123546" stroke={C.cyan} strokeWidth="9"/>
    <circle cx="500" cy="385" r="95" fill={C.deep} stroke={C.line} strokeWidth="6"/>
    {Array.from({length:8}).map((_,i)=>{
      const a=i*Math.PI/4, x=500+Math.cos(a)*175, y=385+Math.sin(a)*175;
      return <g key={i} transform={`translate(${x} ${y}) rotate(${i*45})`} opacity={prog(f,phos+i,phos+20+i)}>
        {[0,1,2].map(j=><ellipse key={j} cx="0" cy="0" rx={35+j*13} ry={17+j*9} fill="none" stroke={j===2?C.coral:C.amber} strokeWidth="6"/>)}
      </g>;
    })}
    <T x={500} y={392} size={35}>LYSOSOME</T>
    <T x={500} y={735} size={42} color={C.coral} opacity={prog(f,acc,acc+12)}>PHOSPHOLIPIDOSIS</T>
  </>;
};

export const CellInjury: React.FC<ShotProps> = ({f,cue}) => {
  const ros=cue("oxidative stress"), mito=cue("mitochondrial");
  return <>
    <path d="M160 390 C160 170 350 130 500 250 C650 130 840 170 840 390 C840 610 650 650 500 530 C350 650 160 610 160 390Z" fill="#123546" stroke={C.cyan} strokeWidth="8"/>
    <path d="M385 370 C380 260 560 250 650 330 C730 400 600 510 485 485 C400 470 350 420 385 370Z" fill="#47352B" stroke={C.amber} strokeWidth="8"/>
    <path d="M420 365Q470 285 520 365T620 365M420 420Q470 340 520 420T620 420" fill="none" stroke={C.amber} strokeWidth="6"/>
    {Array.from({length:14}).map((_,i)=>{
      const a=i*2.4+f/18, r=210+(i%3)*28;
      return <path key={i} d={`M${500+Math.cos(a)*r} ${385+Math.sin(a)*r}l-12 -24 24 0 -12 24`} fill={C.coral} opacity={prog(f,ros+i,ros+18+i)}/>;
    })}
    <T x={500} y={690} size={40} color={C.amber} opacity={prog(f,mito,mito+12)}>MITOCHONDRIAL STRESS</T>
  </>;
};

export const FibroticCascade: React.FC<ShotProps> = ({f,cue}) => {
  const infl=cue("inflammation"), tgf=cue("T G F beta","tgf"), fibro=cue("fibroblasts","tgf"), col=cue("collagen","collagen");
  return <>
    <circle cx="180" cy="300" r="85" fill={C.surface} stroke={C.cyan} strokeWidth="7"/>
    <T x={180} y={313} size={28}>INJURY</T>
    <Arrow d="M270 300H380" length={110} t={prog(f,infl,tgf)} color={C.cyan}/>
    <Box f={f} at={tgf} x={385} y={220} w={230} h={160} color={C.lime} lit><T x={500} y={285} size={55} color={C.lime}>TGF-β</T><T x={500} y={335} size={25}>SIGNAL</T></Box>
    <Arrow d="M620 300H725" length={105} t={prog(f,tgf,fibro)} color={C.lime}/>
    <circle cx="820" cy="300" r="90" fill="#3D3029" stroke={C.amber} strokeWidth="7" opacity={prog(f,fibro,fibro+12)}/>
    <T x={820} y={313} size={27} color={C.amber}>FIBROBLAST</T>
    {Array.from({length:9}).map((_,i)=><path key={i} d={`M${650+i*38} 500q45 -90 85 0t85 0`} fill="none" stroke={C.coral} strokeWidth="7" opacity={prog(f,col+i,col+18+i)}/>)}
    <T x={500} y={650} size={43} color={C.coral} opacity={prog(f,col,col+12)}>COLLAGEN MATRIX</T>
  </>;
};

export const GasBarrier: React.FC<ShotProps> = ({f,cue}) => {
  const thick=cue("thicken","barrier"), oxygen=cue("oxygen diffusion","exchange");
  return <>
    <path d="M80 160Q300 80 480 160T920 160V590Q700 670 520 590T80 590Z" fill="#123546" stroke={C.cyan} strokeWidth="8"/>
    <path d={`M80 360Q300 ${300+prog(f,thick,thick+24)*65} 480 360T920 360`} fill="none" stroke={C.coral} strokeWidth={10+prog(f,thick,thick+24)*48} strokeLinecap="round"/>
    <path d="M80 420Q300 360 480 420T920 420" fill="none" stroke={C.amber} strokeWidth="8" strokeDasharray="18 14"/>
    {Array.from({length:8}).map((_,i)=>{
      const x=130+i*115, t=prog(f,oxygen+i*2,oxygen+18+i*2);
      return <g key={i} opacity={.95-t*.8}>
        <circle cx={x} cy={260+(i%3)*35} r="16" fill={C.cyan}/>
        <path d={`M${x} 290V${410+50*t}`} stroke={C.cyan} strokeWidth="6" strokeDasharray="10 12"/>
      </g>;
    })}
    <T x={500} y={720} size={39} color={C.coral}>THICKENED ALVEOLAR–CAPILLARY BARRIER</T>
  </>;
};

export const Takeaway: React.FC<ShotProps> = ({f,cue}) => {
  const settle=cue("not completely settled");
  return <>
    <Lung x={500} y={440} s={1.15} scar={1}/>
    <circle cx="500" cy="390" r="300" fill="none" stroke={C.lime} strokeWidth="4" strokeDasharray="16 18" opacity={prog(f,settle,settle+18)}/>
    <T x={500} y={745} size={38} color={C.lime}>MULTIPLE PATHWAYS · VARIABLE RISK</T>
  </>;
};
