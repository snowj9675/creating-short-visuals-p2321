import React from "react";
import { C, F, pop, prog } from "../design";

type TextProps = { x: number; y: number; size?: number; color?: string; display?: boolean; anchor?: "start" | "middle" | "end"; spacing?: number; opacity?: number; children: React.ReactNode };

export const T: React.FC<TextProps> = ({ x, y, size = 36, color = C.white, display, anchor = "middle", spacing = 0, opacity = 1, children }) => (
  <text x={x} y={y} fontFamily={display ? F.display : F.text} fontWeight={display ? 400 : 800} fontSize={size} fill={color} textAnchor={anchor} letterSpacing={spacing} opacity={opacity}>
    {children}
  </text>
);

/** A labelled box that springs in at frame `at`. Lights up when `lit`. */
export const Box: React.FC<{ f: number; at: number; x: number; y: number; w: number; h: number; color: string; lit?: boolean; children?: React.ReactNode }> = ({ f, at, x, y, w, h, color, lit, children }) => {
  const s = pop(f, at, 15);
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${0.6 + 0.4 * s}) translate(${-cx} ${-cy})`} opacity={prog(f, at, at + 5)}>
      <rect x={x} y={y} width={w} height={h} rx="28" fill={lit ? color : C.surface} fillOpacity={lit ? 0.2 : 1} stroke={color} strokeWidth={lit ? 8 : 4} />
      {children}
    </g>
  );
};

/** A line that draws itself, with an arrow head once complete. */
export const Arrow: React.FC<{ d: string; t: number; color: string; width?: number; length: number; tip?: [number, number, number] }> = ({ d, t, color, width = 10, length, tip }) => (
  <g fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" opacity={t > 0 ? 1 : 0}>
    <path d={d} strokeWidth={width} strokeDasharray={length} strokeDashoffset={length * (1 - t)} />
    {tip && t > 0.95 ? <path d="M-18 -18L0 0L-18 18" strokeWidth={Math.min(width, 10)} transform={`translate(${tip[0]} ${tip[1]}) rotate(${tip[2]})`} /> : null}
  </g>
);

/** Glutathione store. `level` is 0..1. */
export const Tank: React.FC<{ x: number; y: number; w: number; h: number; level: number; color: string; f: number }> = ({ x, y, w, h, level, color, f }) => {
  const top = y + h - h * Math.max(0, Math.min(1, level));
  let surface = `M${x} ${y + h}L${x} ${top}`;
  for (let i = 0; i <= w; i += 10) surface += `L${x + i} ${top + Math.sin(i / 34 + f / 6) * 9 * Math.min(1, level * 5)}`;
  surface += `L${x + w} ${y + h}Z`;
  return (
    <g>
      <clipPath id={`tank-${x}`}><rect x={x} y={y} width={w} height={h} rx="50" /></clipPath>
      <rect x={x} y={y} width={w} height={h} rx="50" fill={C.deep} />
      <path d={surface} fill={color} clipPath={`url(#tank-${x})`} />
      <rect x={x} y={y} width={w} height={h} rx="50" fill="none" stroke={level < 0.2 ? C.coral : "#C4DBE0"} strokeWidth="7" />
      <path d={`M${x + 34} ${y + 50}V${y + h - 60}`} stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" opacity=".2" />
    </g>
  );
};
