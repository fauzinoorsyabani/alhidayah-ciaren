"use client";

import React from "react";

export function GeometricOrbit() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center"
    >
      {/* Ambient Emerald & Gold Radial Auras */}
      <div className="animate-pulse-aura absolute -top-28 left-1/2 -translate-x-1/2 h-[540px] w-[540px] rounded-full bg-emerald-500/15 blur-[130px]" />
      <div className="animate-pulse-aura absolute top-1/3 right-[-8%] h-[420px] w-[420px] rounded-full bg-amber-400/10 blur-[120px]" />

      {/* Outer Orbital Ring */}
      <svg
        viewBox="0 0 800 800"
        className="animate-spin-slow w-[680px] h-[680px] md:w-[880px] md:h-[880px] opacity-25"
        fill="none"
      >
        <defs>
          <linearGradient id="goldRing" x1="0" y1="0" x2="800" y2="800" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5D061" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#10B981" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.65" />
          </linearGradient>
        </defs>
        <circle cx="400" cy="400" r="370" stroke="url(#goldRing)" strokeWidth="1" strokeDasharray="6 10" />
        <circle cx="400" cy="400" r="310" stroke="#10B981" strokeOpacity="0.22" strokeWidth="1" />
        {/* 8-Point Islamic Star (Rub el Hizb) */}
        <rect
          x="190"
          y="190"
          width="420"
          height="420"
          stroke="url(#goldRing)"
          strokeWidth="1.1"
          opacity="0.45"
        />
        <rect
          x="190"
          y="190"
          width="420"
          height="420"
          transform="rotate(45 400 400)"
          stroke="url(#goldRing)"
          strokeWidth="1.1"
          opacity="0.45"
        />
      </svg>

      {/* Inner Counter-Rotating Geometric Star */}
      <svg
        viewBox="0 0 600 600"
        className="animate-spin-reverse absolute w-[420px] h-[420px] md:w-[560px] md:h-[560px] opacity-20"
        fill="none"
      >
        <circle cx="300" cy="300" r="240" stroke="#F5D061" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 8" />
        <polygon
          points="300,70 500,415 100,415"
          stroke="#34D399"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <polygon
          points="300,530 100,185 500,185"
          stroke="#F5D061"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
