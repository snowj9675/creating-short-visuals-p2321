import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";

const C = {
  ink: "#15243A", muted: "#61738B", blue: "#1769AA", cyan: "#6ED7E8",
  pale: "#EAF7FB", white: "#FFFFFF", red: "#F16C70", orange: "#FFB45B",
  green: "#42B98B", navy: "#10243D", lavender: "#DCD8FF"
};

const scenes = [
  {title:"PANADOL",sub:"What happens after you take it?",tag:"MEDICINE EXPLAINED",kind:"intro"},
  {title:"THE ACTIVE INGREDIENT",sub:"Panadol contains paracetamol (acetaminophen).",tag:"01  •  WHAT'S INSIDE",kind:"tablet"},
  {title:"PAIN & FEVER SIGNALS",sub:"Paracetamol acts mainly within the central nervous system.",tag:"02  •  HOW IT WORKS",kind:"signals"},
  {title:"FEELING BETTER",sub:"It helps relieve pain and reduce a raised temperature.",tag:"03  •  THE EFFECT",kind:"relief"},
  {title:"USE IT SAFELY",sub:"Check the label. Avoid taking it with other medicines containing paracetamol.",tag:"04  •  IMPORTANT",kind:"safety"}
];

const ease = Easing.out(Easing.cubic);
const appear = (f:number,start:number,d=22) => interpolate(f,[start,start+d],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp",easing:ease});

const Backdrop:React.FC<{frame:number}> = ({frame}) => (
  <AbsoluteFill style={{background:"linear-gradient(155deg,#F7FCFF 0%,#E7F5FA 58%,#D9ECF7 100%)"}}>
    <div style={{position:"absolute",width:850,height:850,borderRadius:500,background:"rgba(110,215,232,.18)",top:-330,right:-280,transform:`translateY(${Math.sin(frame/45)*20}px)`}}/>
    <div style={{position:"absolute",width:600,height:600,borderRadius:500,border:"2px solid rgba(23,105,170,.08)",bottom:-240,left:-230}}/>
    <div style={{position:"absolute",top:90,left:70,width:940,height:1,background:"rgba(21,36,58,.10)"}}/>
  </AbsoluteFill>
);

const Tablet:React.FC<{frame:number;large?:boolean}> = ({frame,large=false}) => {
  const bob=Math.sin(frame/13)*13;
  return <div style={{width:large?370:230,height:large?170:105,borderRadius:large?90:58,background:"linear-gradient(135deg,#FFFFFF,#DDEBF3)",border:"5px solid #C8DCE8",boxShadow:"0 24px 55px rgba(28,76,111,.18)",display:"flex",alignItems:"center",justifyContent:"center",transform:`rotate(-17deg) translateY(${bob}px)`,position:"relative"}}>
    <div style={{position:"absolute",left:"50%",top:8,bottom:8,width:4,background:"#D0E0E9",borderRadius:4}}/>
    <div style={{fontSize:large?28:19,fontWeight:900,letterSpacing:3,color:"#8AA7B9",marginLeft:-16}}>P</div>
  </div>;
};

const Molecule:React.FC<{frame:number}> = ({frame}) => {
 const nodes=[{x:0,y:-100},{x:90,y:-35},{x:55,y:75},{x:-55,y:75},{x:-90,y:-35}];
 return <svg width="430" height="390" viewBox="-220 -190 440 390">
   {nodes.map((n,i)=><g key={i}><line x1="0" y1="0" x2={n.x} y2={n.y} stroke={C.blue} strokeWidth="13" strokeLinecap="round"/><circle cx={n.x} cy={n.y} r="35" fill={i%2?C.cyan:C.blue}/></g>)}
   <circle r="47" fill={C.orange} stroke="white" strokeWidth="9"/>
   <circle cx="0" cy="0" r="68" fill="none" stroke={C.blue} strokeWidth="3" strokeDasharray="8 12" transform={`rotate(${frame*1.5})`}/>
 </svg>;
};

const Character:React.FC<{frame:number;happy?:boolean}> = ({frame,happy=false}) => (
 <svg width="330" height="390" viewBox="0 0 330 390">
  <ellipse cx="165" cy="360" rx="105" ry="18" fill="rgba(21,36,58,.12)"/>
  <path d="M85 220 Q165 175 245 220 L270 345 Q165 380 60 345Z" fill={C.blue}/>
  <circle cx="165" cy="145" r="105" fill="#F4C99F"/>
  <path d="M65 135 Q58 25 166 28 Q278 30 270 140 Q235 92 190 95 Q125 110 65 135" fill={C.ink}/>
  <circle cx="128" cy="150" r="10" fill={C.ink}/><circle cx="202" cy="150" r="10" fill={C.ink}/>
  <path d={happy?"M128 190 Q165 225 205 190":"M132 205 Q165 185 198 205"} fill="none" stroke="#9A514C" strokeWidth="8" strokeLinecap="round"/>
  <circle cx="92" cy="185" r="16" fill="#EE9E91" opacity=".65"/><circle cx="238" cy="185" r="16" fill="#EE9E91" opacity=".65"/>
  <path d="M90 345 L80 382 M240 345 L250 382" stroke={C.ink} strokeWidth="20" strokeLinecap="round"/>
  <path d="M70 255 L22 305 M260 255 L308 305" stroke="#F4C99F" strokeWidth="20" strokeLinecap="round"/>
 </svg>
);

const Scene:React.FC<{kind:string;frame:number}> = ({kind,frame}) => {
 const p=appear(frame,8);
 if(kind==="intro") return <><div style={{position:"absolute",top:350,left:0,right:0,display:"flex",justifyContent:"center",transform:`scale(${.8+p*.2})`}}><Tablet frame={frame} large/></div><div style={{position:"absolute",top:650,left:0,right:0,display:"flex",justifyContent:"center"}}><div style={{width:230,height:230,borderRadius:150,background:"rgba(23,105,170,.10)",display:"grid",placeItems:"center"}}><div style={{fontSize:120}}>✚</div></div></div></>;
 if(kind==="tablet") return <><div style={{position:"absolute",top:390,left:0,right:0,display:"flex",justifyContent:"center"}}><Tablet frame={frame} large/></div><div style={{position:"absolute",top:700,left:0,right:0,textAlign:"center",fontSize:28,color:C.muted,fontWeight:700}}>PARACETAMOL</div><div style={{position:"absolute",top:800,left:0,right:0,display:"flex",justifyContent:"center"}}><Molecule frame={frame}/></div></>;
 if(kind==="signals") return <><div style={{position:"absolute",top:360,left:0,right:0,display:"flex",justifyContent:"center"}}><Character frame={frame}/></div>{[0,1,2,3].map(i=><div key={i} style={{position:"absolute",top:510+i*80,left:570+i%2*70,width:35,height:35,borderRadius:30,background:i%2?C.red:C.orange,opacity:.9,transform:`scale(${.7+Math.sin(frame/7+i)*.25})`}}/>)}<div style={{position:"absolute",top:1060,left:0,right:0,display:"flex",justifyContent:"center"}}><div style={{padding:"22px 35px",borderRadius:50,background:"white",color:C.blue,fontWeight:900,fontSize:27,boxShadow:"0 12px 30px rgba(21,36,58,.08)"}}>CENTRAL NERVOUS SYSTEM</div></div></>;
 if(kind==="relief") return <><div style={{position:"absolute",top:350,left:0,right:0,display:"flex",justifyContent:"center"}}><Character frame={frame} happy/></div><div style={{position:"absolute",top:850,left:0,right:0,display:"flex",justifyContent:"center",gap:25}}>{["PAIN RELIEF","FEVER REDUCTION"].map((t,i)=><div key={t} style={{background:"white",padding:"25px 28px",borderRadius:28,color:i?C.orange:C.blue,fontSize:22,fontWeight:900,boxShadow:"0 14px 35px rgba(21,36,58,.08)"}}>{t}</div>)}</div></>;
 return <><div style={{position:"absolute",top:360,left:0,right:0,display:"flex",justifyContent:"center"}}><div style={{width:300,height:300,borderRadius:160,background:"#FFF1E7",display:"grid",placeItems:"center",border:"8px solid white",boxShadow:"0 20px 45px rgba(21,36,58,.1)"}}><div style={{fontSize:150,color:C.red,fontWeight:900}}>!</div></div></div><div style={{position:"absolute",top:790,left:0,right:0,textAlign:"center",fontSize:30,color:C.ink,fontWeight:900}}>TOO MUCH CAN HARM THE LIVER</div><div style={{position:"absolute",top:900,left:100,right:100,height:8,background:"#E5B4A5",borderRadius:10}}><div style={{height:8,width:`${Math.min(100,frame/2)}%`,background:C.red,borderRadius:10}}/></div></>;
};

export const PanadolVideo:React.FC = () => {
 const frame=useCurrentFrame(); const {fps}=useVideoConfig();
 const sceneIndex=Math.min(4,Math.floor(frame/210));
 const local=frame-sceneIndex*210;
 const s=scenes[sceneIndex];
 const fade=interpolate(local,[0,18,192,210],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
 const y=interpolate(appear(local,4),[0,1],[45,0]);
 return <AbsoluteFill style={{fontFamily:"Arial, Helvetica, sans-serif",color:C.ink,overflow:"hidden"}}>
  <Backdrop frame={frame}/>
  <div style={{position:"absolute",top:125,left:75,right:75,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
   <div style={{fontSize:23,fontWeight:900,letterSpacing:4,color:C.blue}}>HEALTH / EXPLAINED</div>
   <div style={{fontSize:19,fontWeight:800,color:C.muted}}>35 SEC</div>
  </div>
  <div style={{position:"absolute",top:235,left:75,right:75,opacity:fade,transform:`translateY(${y}px)`}}>
   <div style={{fontSize:20,fontWeight:900,letterSpacing:3,color:C.blue,marginBottom:28}}>{s.tag}</div>
   <div style={{fontSize:s.title.length>18?52:68,fontWeight:900,lineHeight:1.05,letterSpacing:-2,maxWidth:900}}>{s.title}</div>
   <div style={{fontSize:29,lineHeight:1.35,color:C.muted,marginTop:24,maxWidth:880,fontWeight:600}}>{s.sub}</div>
  </div>
  <Scene kind={s.kind} frame={local}/>
  <div style={{position:"absolute",bottom:125,left:75,right:75}}>
   <div style={{height:7,background:"rgba(23,105,170,.12)",borderRadius:9,overflow:"hidden"}}><div style={{height:7,width:`${(frame/1050)*100}%`,background:C.blue,borderRadius:9}}/></div>
   <div style={{display:"flex",justifyContent:"space-between",marginTop:22,fontSize:18,fontWeight:800,color:C.muted}}><span>GENERAL MEDICINE EDUCATION</span><span>{String(Math.floor(frame/fps)).padStart(2,"0")} / 35</span></div>
  </div>
 </AbsoluteFill>;
};
