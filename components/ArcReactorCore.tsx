"use client";

import { useState } from "react";

type CoreMode = "CORE" | "THERMAL" | "COMPUTE";

const MODE_META: Record<CoreMode, { label: string; stat: string; detail: string }> = {
  CORE: {
    label: "CORE",
    stat: "NOMINAL · 98.4%",
    detail: "SILICON DIE · AG-MK8",
  },
  THERMAL: {
    label: "THERMAL",
    stat: "METAL · 41°C",
    detail: "UNIFIED MEM · LOW LATENCY",
  },
  COMPUTE: {
    label: "COMPUTE",
    stat: "FP16 · CUDA / MLX",
    detail: "EDGE INFERENCE PIPELINE",
  },
};

export function ArcReactorCore() {
  const [mode, setMode] = useState<CoreMode>("CORE");
  const [tilt, setTilt] = useState({ x: 0, y: 0, px: 50, py: 50 });

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    setTilt({
      x: (ny - 0.5) * -10,
      y: (nx - 0.5) * 10,
      px: Math.round(nx * 100),
      py: Math.round(ny * 100),
    });
  }

  function handleLeave() {
    setTilt({ x: 0, y: 0, px: 50, py: 50 });
  }

  const meta = MODE_META[mode];

  return (
    <div
      className="reactor-console"
      data-mode={mode.toLowerCase()}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <span className="corner-tick tl" aria-hidden="true" />
      <span className="corner-tick tr" aria-hidden="true" />
      <span className="corner-tick bl" aria-hidden="true" />
      <span className="corner-tick br" aria-hidden="true" />

      <div className="reactor-hud-top">
        <span className="reactor-dot" aria-hidden="true" />
        <span>{meta.stat}</span>
        <span className="reactor-coords">
          {String(tilt.px).padStart(2, "0")}:{String(tilt.py).padStart(2, "0")}
        </span>
      </div>

      <div
        className="reactor-stage"
        style={{
          transform: `perspective(680px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        <div className="reactor-glow" aria-hidden="true" />
        <svg
          className="reactor-svg"
          viewBox="0 0 280 280"
          fill="none"
          role="img"
          aria-label="Interactive Aryan Gupta silicon die and arc-reactor schematic"
        >
          <defs>
            <linearGradient id="ag-edge" x1="36" y1="36" x2="244" y2="244" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--core-bright)" />
              <stop offset="0.5" stopColor="var(--accent)" />
              <stop offset="1" stopColor="var(--core-deep)" />
            </linearGradient>
            <radialGradient id="ag-die" cx="0.5" cy="0.5" r="0.5">
              <stop stopColor="var(--core-fill-inner)" />
              <stop offset="1" stopColor="var(--core-fill-outer)" />
            </radialGradient>
          </defs>

          {/* Outer rotating calibration ring */}
          <g className="ring-slow">
            <circle cx="140" cy="140" r="126" stroke="var(--accent)" strokeOpacity="0.24" strokeDasharray="3 9" />
            <path d="M140 8v10M140 262v10M8 140h10M262 140h10" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.7" />
            <path d="M47 47l7 7M226 226l7 7M233 47l-7 7M54 226l-7 7" stroke="var(--core-amber)" strokeWidth="1.2" strokeOpacity="0.65" />
          </g>

          {/* Counter-rotating segmented arc ring */}
          <g className="ring-reverse">
            <circle cx="140" cy="140" r="108" stroke="url(#ag-edge)" strokeWidth="1.5" strokeDasharray="42 18 14 18" strokeOpacity="0.62" />
            <circle cx="140" cy="140" r="98" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="2 6" />
          </g>

          {/* Precision chip package */}
          <g stroke="url(#ag-edge)" strokeLinecap="round" strokeLinejoin="round">
            <path
              className="trace-pulse"
              d="M106 62V44m34 18V33m34 29V44M106 218v18m34-18v29m34-29v18M62 106H44m18 34H33m29 34H44m174-68h18m-18 34h29m-29 34h18"
              strokeWidth="1.6"
            />
            <path
              d="M97 63 63 97v86l34 34h86l34-34V97l-34-34H97Z"
              fill="var(--surface)"
              fillOpacity="0.88"
              strokeWidth="1.6"
            />
            <path
              d="M106 78 78 106v68l28 28h68l28-28v-68l-28-28h-68Z"
              strokeOpacity="0.34"
            />

            {/* Inner silicon die */}
            <rect
              x="98"
              y="98"
              width="84"
              height="84"
              rx="14"
              fill="url(#ag-die)"
              stroke="var(--core-bright)"
              strokeOpacity="0.72"
              strokeWidth="1.3"
            />
            <path
              className="core-hex"
              d="m140 110 28 16v28l-28 16-28-16v-28l28-16Z"
              stroke="var(--core-bright)"
              strokeWidth="1.25"
              strokeOpacity="0.92"
            />

            {/* AG signal monogram */}
            <path
              d="m125 152 15-30 15 30m-22-12h14m-19 24h25m-6-12h8"
              stroke="var(--core-bright)"
              strokeWidth="2.1"
            />
            <path
              d="M140 110V98m28 28 14-8m0 36 13 7m-55 28v13m-28-41-13 7m13-42-13-7"
              strokeOpacity="0.65"
            />
          </g>

          {/* Terminal contact nodes */}
          <g fill="var(--core-bright)">
            <circle cx="140" cy="33" r="2.4" />
            <circle cx="247" cy="140" r="2.4" />
            <circle cx="140" cy="247" r="2.4" />
            <circle cx="33" cy="140" r="2.4" />
          </g>
        </svg>
      </div>

      <div className="reactor-hud-bottom">
        <span className="reactor-caption">{meta.detail}</span>
        <div className="reactor-modes" role="group" aria-label="Schematic readout mode">
          {(["CORE", "THERMAL", "COMPUTE"] as CoreMode[]).map((item) => (
            <button
              key={item}
              type="button"
              className="mode-btn"
              aria-pressed={mode === item}
              onClick={() => setMode(item)}
            >
              {MODE_META[item].label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
