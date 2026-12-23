import React from "react";
import {
  AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame, useVideoConfig,
} from "remotion";

const T = {
  bg: "#071521", panel: "#102535", panel2: "#142D3F", line: "#294354",
  text: "#F1F5F3", muted: "#9EB2BC", lime: "#D0F078", cyan: "#69D4D2",
  coral: "#FF8D79", gold: "#F5C46B", white: "#FFFFFF",
};
const ease = Easing.out(Easing.cubic);
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const reveal = (f: number, start = 0, duration = 22) =>
  interpolate(f, [start, start + duration], [0, 1], { ...clamp, easing: ease });
const rise = (f: number, start = 0, distance = 34) =>
  interpolate(reveal(f, start), [0, 1], [distance, 0]);

const scenes = [
  { id: "01", eyebrow: "MEDICINE, EXPLAINED", title: "What happens when you take Panadol?", sub: "A closer look at paracetamol — from the active ingredient to the way it helps relieve symptoms.", kind: "opening" },
  { id: "02", eyebrow: "THE ACTIVE INGREDIENT", title: "One medicine. Two familiar names.", sub: "Panadol products commonly contain paracetamol, also known as acetaminophen.", kind: "ingredient" },
  { id: "03", eyebrow: "FOLLOW THE SIGNAL", title: "Pain is a message travelling to your brain.", sub: "Paracetamol acts mainly in the central nervous system, helping reduce the perception of pain.", kind: "pain" },
  { id: "04", eyebrow: "TEMPERATURE CONTROL", title: "Fever is part of the body's response.", sub: "Paracetamol can help bring a raised temperature down and make you feel more comfortable.", kind: "fever" },
  { id: "05", eyebrow: "KNOW WHAT IT DOES", title: "Relief is not the same as a cure.", sub: "It can ease pain and fever. It does not treat the underlying infection or cause of the symptoms.", kind: "limits" },
  { id: "06", eyebrow: "SAFETY FIRST", title: "The most important part: use it safely.", sub: "Taking too much paracetamol can seriously damage the liver — even before you feel unwell.", kind: "safety" },
];

const Background: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 82% 8%, #183B4A 0%, #0B202E 38%, #071521 78%)" }}>
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
          <path d="M64 0H0V64" fill="none" stroke="#A9C5CE" strokeOpacity=".055" strokeWidth="1"/>
        </pattern>
        <radialGradient id="glow"><stop stopColor="#69D4D2" stopOpacity=".16"/><stop offset="1" stopColor="#69D4D2" stopOpacity="0"/></radialGradient>
      </defs>
      <rect width="1080" height="1920" fill="url(#grid)"/>
      <circle cx="920" cy={330 + Math.sin(frame / 55) * 24} r="440" fill="url(#glow)"/>
      <circle cx="30" cy="1500" r="380" fill="url(#glow)" opacity=".35"/>
    </svg>
    <div style={{ position: "absolute", top: 0, left: 70, width: 2, height: 1920, background: "linear-gradient(transparent,rgba(208,240,120,.22),transparent)" }}/>
  </AbsoluteFill>
);

const Label: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = T.lime }) => (
  <div style={{ fontSize: 19, letterSpacing: 4, fontWeight: 800, color, textTransform: "uppercase" }}>{children}</div>
);
const Panel: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: "linear-gradient(145deg,rgba(24,53,70,.94),rgba(13,34,48,.94))", border: "1px solid rgba(178,211,218,.15)", borderRadius: 28, boxShadow: "0 24px 70px rgba(0,0,0,.2)", ...style }}>{children}</div>
);
const Dot: React.FC<{ x: number; y: number; color?: string; r?: number }> = ({ x, y, color = T.cyan, r = 8 }) =>
  <circle cx={x} cy={y} r={r} fill={color} />;

const PillRender: React.FC<{ frame: number; x?: number; y?: number; scale?: number }> = ({ frame, x = 0, y = 0, scale = 1 }) => {
  const bob = Math.sin(frame / 18) * 9;
  return (
    <g transform={`translate(${x} ${y + bob}) rotate(-24) scale(${scale})`} filter="url(#shadow)">
      <rect x="-175" y="-76" width="350" height="152" rx="76" fill="#DCE8E6" opacity=".14" transform="translate(0 13)"/>
      <rect x="-175" y="-82" width="350" height="164" rx="82" fill="#F0F4EF" stroke="#C7D7D2" strokeWidth="5"/>
      <path d="M0 -78V78" stroke="#A8BCB9" strokeWidth="5"/>
      <path d="M-165 -10Q-145 -78 -75 -78H0V78H-75Q-145 78 -165 10Z" fill="#FFFFFF" opacity=".55"/>
      <path d="M18 -60H145" stroke="#FFFFFF" strokeOpacity=".65" strokeWidth="5" strokeLinecap="round"/>
      <text x="-85" y="13" fontSize="30" fontWeight="800" fill="#8DA5A2" textAnchor="middle" letterSpacing="5">P</text>
    </g>
  );
};

const OpeningArt: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width="100%" height="100%" viewBox="0 0 900 720">
    <defs>
      <filter id="shadow"><feGaussianBlur stdDeviation="18"/></filter>
      <radialGradient id="halo"><stop stopColor={T.cyan} stopOpacity=".26"/><stop offset="1" stopColor={T.cyan} stopOpacity="0"/></radialGradient>
    </defs>
    <circle cx="450" cy="350" r="310" fill="url(#halo)"/>
    {[0,1,2].map(i => <circle key={i} cx="450" cy="350" r={205 + i * 65} fill="none" stroke={T.cyan} strokeOpacity={.2 - i*.04} strokeWidth="2" strokeDasharray="4 18" transform={`rotate(${frame * (i%2 ? -0.15 : 0.2)} 450 350)`}/>)}
    <path d="M450 70V145M450 555V630M170 350H245M655 350H730" stroke={T.lime} strokeOpacity=".55" strokeWidth="2"/>
    <PillRender frame={frame} x={450} y={350} scale={1.05}/>
    <g fill={T.text} fontSize="18" letterSpacing="3" fontWeight="700">
      <text x="450" y="110" textAnchor="middle">ACTIVE INGREDIENT</text>
      <text x="450" y="620" textAnchor="middle" fill={T.cyan}>PARACETAMOL</text>
    </g>
    <g fill={T.lime}><circle cx="215" cy="220" r="5"/><circle cx="685" cy="490" r="5"/><circle cx="700" cy="205" r="4"/></g>
  </svg>
);

const IngredientArt: React.FC<{ frame: number }> = ({ frame }) => {
  const nodes = [{x:450,y:115,c:T.lime,t:"ACTIVE"},{x:245,y:280,c:T.cyan,t:"PAIN"},{x:655,y:280,c:T.coral,t:"FEVER"},{x:450,y:470,c:T.gold,t:"RELIEF"}];
  return (
    <svg width="100%" height="100%" viewBox="0 0 900 610">
      <defs><filter id="soft"><feGaussianBlur stdDeviation="25"/></filter></defs>
      <circle cx="450" cy="300" r="210" fill={T.cyan} opacity=".06" filter="url(#soft)"/>
      {nodes.slice(1).map((n,i)=><g key={i}>
        <path d={`M450 300L${n.x} ${n.y}`} stroke={n.c} strokeOpacity=".7" strokeWidth="3" strokeDasharray="8 12"/>
        <circle cx={450 + (n.x - 450) * ((frame / 54 + i / 3) % 1)} cy={300 + (n.y - 300) * ((frame / 54 + i / 3) % 1)} r="8" fill={n.c}/>
      </g>)}
      <circle cx="450" cy="300" r="125" fill="#17394A" stroke={T.lime} strokeWidth="3"/>
      <circle cx="450" cy="300" r="105" fill="none" stroke={T.lime} strokeOpacity=".3" strokeDasharray="4 12" transform={`rotate(${frame*.35} 450 300)`}/>
      <text x="450" y="286" textAnchor="middle" fill={T.text} fontSize="30" fontWeight="900">PARA</text>
      <text x="450" y="326" textAnchor="middle" fill={T.lime} fontSize="18" letterSpacing="3">CETAMOL</text>
      {nodes.filter((_,i)=>i>0).map(n=><g key={n.t}>
        <circle cx={n.x} cy={n.y} r="72" fill="#102A3A" stroke={n.c} strokeWidth="3"/>
        <circle cx={n.x} cy={n.y} r="58" fill="none" stroke={n.c} strokeOpacity=".25" strokeWidth="2"/>
        <text x={n.x} y={n.y+7} textAnchor="middle" fill={n.c} fontSize="18" fontWeight="900" letterSpacing="2">{n.t}</text>
      </g>)}
      <text x="450" y="580" fill={T.muted} textAnchor="middle" fontSize="19" letterSpacing="2">ONE ACTIVE INGREDIENT · DIFFERENT REGIONAL NAME</text>
    </svg>
  );
};

const PainArt: React.FC<{ frame: number }> = ({ frame }) => {
  const pulse = (frame % 50) / 50;
  return (
    <svg width="100%" height="100%" viewBox="0 0 900 700">
      <defs>
        <linearGradient id="nerve" x1="0" x2="1"><stop stopColor={T.coral}/><stop offset="1" stopColor={T.lime}/></linearGradient>
      </defs>
      <g transform="translate(40 35)">
        <path d="M125 260C80 175 125 80 240 65C315 55 350 110 355 165C390 190 405 255 375 300C360 350 315 390 245 382C180 400 120 350 125 260Z" fill="#16394A" stroke={T.cyan} strokeWidth="5"/>
        <path d="M220 78C180 120 185 165 220 195C190 230 195 275 235 300C205 340 220 365 255 380M245 65C270 120 255 155 285 190C260 230 280 260 310 285C285 330 300 360 325 370" fill="none" stroke={T.cyan} strokeWidth="5" strokeOpacity=".7"/>
        <path d="M120 255C35 235 25 305 90 330C135 350 165 325 190 305" fill="none" stroke={T.coral} strokeWidth="13" strokeLinecap="round"/>
        <text x="245" y="455" fill={T.text} textAnchor="middle" fontSize="21" fontWeight="800" letterSpacing="3">BRAIN</text>
        <text x="245" y="488" fill={T.muted} textAnchor="middle" fontSize="17">CENTRAL NERVOUS SYSTEM</text>
      </g>
      <g transform="translate(520 55)">
        <path d="M115 70C180 100 200 170 165 225C135 270 155 335 220 390" fill="none" stroke="#38576A" strokeWidth="44" strokeLinecap="round"/>
        <path d="M115 70C180 100 200 170 165 225C135 270 155 335 220 390" fill="none" stroke="url(#nerve)" strokeWidth="8" strokeLinecap="round" strokeDasharray="14 22" strokeDashoffset={-frame*2}/>
        <circle cx="115" cy="70" r="60" fill="#442F3B" stroke={T.coral} strokeWidth="4"/>
        <path d="M90 70H140M115 45V95" stroke={T.coral} strokeWidth="5" strokeLinecap="round"/>
        <text x="115" y="165" fill={T.text} fontSize="18" textAnchor="middle" fontWeight="800">SIGNAL</text>
        <circle cx="220" cy="390" r="65" fill="#16394A" stroke={T.lime} strokeWidth="4"/>
        <path d="M195 390H245M220 365V415" stroke={T.lime} strokeWidth="5" strokeLinecap="round"/>
        <text x="220" y="490" fill={T.text} fontSize="18" textAnchor="middle" fontWeight="800">BODY</text>
      </g>
      <path d="M435 315H505" stroke={T.lime} strokeWidth="3" strokeDasharray="6 9"/>
      <circle cx={435 + pulse*70} cy="315" r="9" fill={T.lime}/>
      <text x="450" y="655" fill={T.muted} fontSize="18" textAnchor="middle" letterSpacing="2">SIMPLIFIED PAIN-SIGNAL PATHWAY</text>
    </svg>
  );
};

const FeverArt: React.FC<{ frame: number }> = ({ frame }) => {
  const mercury = 300 + Math.sin(frame / 17) * 12;
  return (
    <svg width="100%" height="100%" viewBox="0 0 900 640">
      <circle cx="450" cy="295" r="230" fill={T.coral} opacity=".055"/>
      <g transform="translate(220 65)">
        <rect x="165" y="35" width="110" height="390" rx="55" fill="#17394A" stroke="#A9C5CE" strokeWidth="5"/>
        <rect x="199" y={mercury} width="42" height={425-mercury} rx="20" fill={T.coral}/>
        <circle cx="220" cy="450" r="82" fill={T.coral} stroke="#F7D0C3" strokeWidth="8"/>
        <circle cx="220" cy="450" r="48" fill="#FFB19F" opacity=".45"/>
        {[0,1,2,3,4].map(i=><g key={i}>
          <path d={`M295 ${95+i*65}H330`} stroke={i===3?T.lime:T.muted} strokeWidth="3"/>
          <text x="350" y={102+i*65} fill={i===3?T.lime:T.muted} fontSize="18">{(39-i*.5).toFixed(1)}°</text>
        </g>)}
      </g>
      <g transform="translate(590 135)">
        <circle cx="95" cy="95" r="88" fill="#16394A" stroke={T.cyan} strokeWidth="3"/>
        <path d="M95 35V95L140 125" fill="none" stroke={T.cyan} strokeWidth="7" strokeLinecap="round"/>
        <circle cx="95" cy="95" r="9" fill={T.lime}/>
        <text x="95" y="230" fill={T.text} fontSize="20" fontWeight="800" textAnchor="middle">COMFORT</text>
        <text x="95" y="262" fill={T.muted} fontSize="17" textAnchor="middle">NOT A CURE</text>
      </g>
      <path d="M475 305C525 245 555 245 600 265" fill="none" stroke={T.lime} strokeWidth="3" strokeDasharray="7 10"/>
      <text x="450" y="590" fill={T.muted} textAnchor="middle" fontSize="18" letterSpacing="2">ILLUSTRATIVE TEMPERATURE SCALE · NOT A DOSING GUIDE</text>
    </svg>
  );
};

const LimitsArt: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width="100%" height="100%" viewBox="0 0 900 620">
    <g transform="translate(95 90)">
      <circle cx="165" cy="180" r="130" fill="#16394A" stroke={T.lime} strokeWidth="4"/>
      <path d="M105 180L150 225L235 130" fill="none" stroke={T.lime} strokeWidth="17" strokeLinecap="round" strokeLinejoin="round"/>
      <text x="165" y="365" fill={T.lime} fontSize="24" fontWeight="900" textAnchor="middle">SYMPTOM RELIEF</text>
      <text x="165" y="402" fill={T.muted} fontSize="18" textAnchor="middle">Pain and fever</text>
    </g>
    <g transform="translate(500 90)">
      <circle cx="165" cy="180" r="130" fill="#2A2834" stroke={T.coral} strokeWidth="4"/>
      <path d="M105 120L225 240M225 120L105 240" stroke={T.coral} strokeWidth="17" strokeLinecap="round"/>
      <text x="165" y="365" fill={T.coral} fontSize="24" fontWeight="900" textAnchor="middle">NOT A CURE</text>
      <text x="165" y="402" fill={T.muted} fontSize="18" textAnchor="middle">Underlying cause</text>
    </g>
    <path d="M450 210H500" stroke={T.muted} strokeWidth="3" strokeDasharray="6 8"/>
    <text x="450" y="575" fill={T.text} fontSize="21" fontWeight="700" textAnchor="middle">Symptoms may improve while the cause remains.</text>
  </svg>
);

const SafetyArt: React.FC<{ frame: number }> = ({ frame }) => {
  const pulse = 1 + Math.sin(frame / 10) * .035;
  return (
    <svg width="100%" height="100%" viewBox="0 0 900 650">
      <g transform={`translate(450 270) scale(${pulse})`}>
        <path d="M0 -210C80 -160 145 -150 210 -145V15C210 135 115 220 0 270C-115 220 -210 135 -210 15V-145C-145 -150 -80 -160 0 -210Z" fill="#3A2931" stroke={T.coral} strokeWidth="7"/>
        <path d="M0 -125V65" stroke={T.coral} strokeWidth="20" strokeLinecap="round"/>
        <circle cy="115" r="13" fill={T.coral}/>
      </g>
      <g fill={T.text} fontSize="20" fontWeight="800">
        <text x="450" y="585" textAnchor="middle" letterSpacing="3">CHECK EVERY ACTIVE INGREDIENT</text>
      </g>
      <g fill={T.muted} fontSize="17">
        <text x="450" y="620" textAnchor="middle">Cold &amp; flu products may also contain paracetamol.</text>
      </g>
      <path d="M150 270H270M630 270H750" stroke={T.coral} strokeOpacity=".6" strokeWidth="3" strokeDasharray="6 10"/>
    </svg>
  );
};

const Art: React.FC<{ kind: string; frame: number }> = ({ kind, frame }) => {
  if (kind === "opening") return <OpeningArt frame={frame}/>;
  if (kind === "ingredient") return <IngredientArt frame={frame}/>;
  if (kind === "pain") return <PainArt frame={frame}/>;
  if (kind === "fever") return <FeverArt frame={frame}/>;
  if (kind === "limits") return <LimitsArt frame={frame}/>;
  return <SafetyArt frame={frame}/>;
};

const Scene: React.FC<{ index: number; frame: number }> = ({ index, frame }) => {
  const s = scenes[index];
  const { fps } = useVideoConfig();
  const duration = 7 * fps;
  const local = frame - index * duration;
  const opacity = interpolate(local, [0, 18, duration-18, duration], [0,1,1,0], clamp);
  const cards = [
    ["ACTIVE INGREDIENT", "Paracetamol"],
    ["MAIN SITE OF ACTION", "Central nervous system"],
    ["WHAT IT CAN HELP", "Pain · Raised temperature"],
    ["REMEMBER", "Relief does not treat the cause"],
    ["AVOID", "Duplicate paracetamol products"],
    ["URGENT WARNING", "Possible overdose needs immediate medical advice"],
  ];
  return (
    <AbsoluteFill style={{ opacity, padding: "0 76px" }}>
      <div style={{ position: "absolute", top: 188, left: 76, right: 76, transform: `translateY(${rise(local, 3)}px)` }}>
        <Label>{s.eyebrow}</Label>
        <div style={{ marginTop: 30, fontSize: s.title.length > 38 ? 57 : 66, lineHeight: 1.04, letterSpacing: -2.4, fontWeight: 900, color: T.text, maxWidth: 910 }}>{s.title}</div>
        <div style={{ marginTop: 24, fontSize: 27, lineHeight: 1.42, color: T.muted, maxWidth: 900, fontWeight: 500 }}>{s.sub}</div>
      </div>
      <div style={{ position: "absolute", top: 650, left: 55, right: 55, height: 650, transform: `translateY(${rise(local, 9, 24)}px)` }}>
        <Art kind={s.kind} frame={local}/>
      </div>
      <Panel style={{ position: "absolute", left: 76, right: 76, bottom: 255, padding: "28px 32px", display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ width: 5, height: 64, borderRadius: 5, background: index === 5 ? T.coral : T.lime }}/>
        <div style={{ flex: 1 }}>
          <div style={{ color: T.muted, fontSize: 15, fontWeight: 800, letterSpacing: 2 }}>{cards[index][0]}</div>
          <div style={{ color: T.text, fontSize: index === 5 ? 22 : 25, fontWeight: 800, marginTop: 7 }}>{cards[index][1]}</div>
        </div>
        <div style={{ fontSize: 24, color: index === 5 ? T.coral : T.lime, fontWeight: 900 }}>{String(index+1).padStart(2,"0")}</div>
      </Panel>
    </AbsoluteFill>
  );
};

export const PanadolVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sceneDuration = 7 * fps;
  const index = Math.min(scenes.length - 1, Math.floor(frame / sceneDuration));
  const s = scenes[index];
  return (
    <AbsoluteFill style={{ fontFamily: "Inter, Arial, sans-serif", color: T.text, overflow: "hidden" }}>
      <Background frame={frame}/>
      <div style={{ position: "absolute", top: 82, left: 76, right: 76, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 12, height: 12, background: T.lime, borderRadius: 3, transform: "rotate(45deg)" }}/>
          <div style={{ color: T.text, fontSize: 18, fontWeight: 900, letterSpacing: 4 }}>FIELD NOTES <span style={{ color: T.muted, fontWeight: 500 }}>/ HEALTH</span></div>
        </div>
        <div style={{ color: T.muted, fontSize: 17, letterSpacing: 2, fontWeight: 700 }}>EXPLAINER 01</div>
      </div>
      <Scene index={index} frame={frame}/>
      <div style={{ position: "absolute", bottom: 105, left: 76, right: 76 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 17 }}>
          <div style={{ color: T.muted, fontSize: 15, letterSpacing: 2, fontWeight: 800 }}>GENERAL MEDICINE EDUCATION</div>
          <div style={{ color: T.muted, fontSize: 16, fontVariantNumeric: "tabular-nums" }}>{String(Math.floor(frame/fps)).padStart(2,"0")} / 42 SEC</div>
        </div>
        <div style={{ height: 4, borderRadius: 4, background: "rgba(196,220,222,.16)", display: "flex", gap: 5, overflow: "hidden" }}>
          {scenes.map((scene, i) => <div key={scene.id} style={{ flex: 1, background: i < index ? T.lime : i === index ? T.cyan : "rgba(196,220,222,.12)", opacity: i === index ? .95 : 1 }}/>)}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 15 }}>
          <div style={{ color: T.text, fontSize: 15, letterSpacing: 2, fontWeight: 800 }}>{s.id} <span style={{ color: T.muted }}>/ 06</span></div>
          <div style={{ color: T.muted, fontSize: 14 }}>Always follow the product label.</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
