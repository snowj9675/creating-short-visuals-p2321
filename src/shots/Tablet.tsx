import React from "react";

/** A scored caplet with visible thickness and a moving highlight. Centred on 0,0. */
export const Tablet: React.FC<{ sheen: number; id: string }> = ({ sheen, id }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-face`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.6" stopColor="#E7EFEC" />
        <stop offset="1" stopColor="#BFD0CD" />
      </linearGradient>
      <clipPath id={`${id}-clip`}>
        <rect x="-220" y="-92" width="440" height="184" rx="92" />
      </clipPath>
    </defs>
    {Array.from({ length: 12 }).map((_, i) => (
      <rect key={i} x="-220" y={-92 + (12 - i) * 3} width="440" height="184" rx="92" fill={i < 6 ? "#6F898C" : "#93ACAD"} />
    ))}
    <rect x="-220" y="-92" width="440" height="184" rx="92" fill={`url(#${id}-face)`} />
    <rect x="-204" y="-78" width="408" height="156" rx="78" fill="none" stroke="#FFFFFF" strokeWidth="4" opacity=".8" />
    <path d="M0 -76V76" stroke="#A9BFBC" strokeWidth="9" strokeLinecap="round" />
    <path d="M7 -74V74" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
    <g clipPath={`url(#${id}-clip)`}>
      <path d={`M${-340 + sheen * 680} -100h60l-70 200h-60z`} fill="#FFFFFF" opacity=".75" />
    </g>
  </g>
);
