"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export type CoreMark = "mk3" | "mk6" | "mk8";
export type AccentBlue = "ice" | "cobalt" | "sapphire" | "cerulean" | "glacier";

type CoilSkill = {
  id: string;
  label: string;
  detail: string;
  action: { type: "filter"; value: "ALL" | "INFERENCE" | "LANGUAGES" | "TOOLING" } | { type: "route"; value: string };
};

const COIL_SKILLS: CoilSkill[] = [
  { id: "mlx", label: "MLX", detail: "Apple Silicon bindings & C++ bridge", action: { type: "filter", value: "INFERENCE" } },
  { id: "cuda", label: "CUDA", detail: "GPU kernel experiments & memory tiling", action: { type: "filter", value: "INFERENCE" } },
  { id: "triton", label: "TRITON", detail: "Fused attention & kernel ergonomics", action: { type: "filter", value: "INFERENCE" } },
  { id: "wasm", label: "WASM", detail: "WasmEdge WASI-NN inference plugin", action: { type: "route", value: "/posts/my_LFX_Journey/" } },
  { id: "go", label: "GO", detail: "mlx_go v0.1.0 Apple MLX bindings", action: { type: "filter", value: "INFERENCE" } },
  { id: "lang", label: "MANTRA", detail: "Interpreted language from scratch", action: { type: "filter", value: "LANGUAGES" } },
  { id: "c", label: "C / C++", detail: "micrograd-c & mlx_llm.cpp runtime", action: { type: "filter", value: "TOOLING" } },
  { id: "python", label: "PYTORCH", detail: "Code-Generator & Diffusers OSS", action: { type: "route", value: "/posts/quansight_intern/" } },
  { id: "oss", label: "OSS", detail: "Scientific Python & ML communities", action: { type: "route", value: "/posts/My_Open_Source_Journey/" } },
  { id: "hw", label: "CIRCUITS", detail: "IIT Roorkee EE roots to systems ML", action: { type: "route", value: "/about/" } },
];

const CORE_LABELS: Record<CoreMark, string> = {
  mk3: "MK-III · RING CORE",
  mk6: "MK-VI · TRI CORE",
  mk8: "MK-VIII · SILICON HEX",
};

const ACCENTS: Array<{ id: AccentBlue; name: string; swatch: string }> = [
  { id: "cobalt", name: "Stark Azure", swatch: "#58a6ff" },
  { id: "ice", name: "Arc Ice", swatch: "#67d8ef" },
  { id: "sapphire", name: "Sapphire", swatch: "#5c92e6" },
  { id: "cerulean", name: "Cerulean", swatch: "#1fb6c9" },
  { id: "glacier", name: "Glacier", swatch: "#9ac5ea" },
];

export function ArcReactorCore() {
  const router = useRouter();
  const [core, setCore] = useState<CoreMark>("mk6");
  const [accent, setAccent] = useState<AccentBlue>("cobalt");
  const [activeCoil, setActiveCoil] = useState<CoilSkill | null>(null);
  const [surging, setSurging] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0, px: 50, py: 50 });

  useEffect(() => {
    const savedAccent = document.documentElement.dataset.accent as AccentBlue | undefined;
    if (savedAccent && ACCENTS.some((a) => a.id === savedAccent)) {
      setAccent(savedAccent);
    }
    try {
      const savedCore = window.localStorage.getItem("ag-core") as CoreMark | null;
      if (savedCore === "mk3" || savedCore === "mk6" || savedCore === "mk8") {
        setCore(savedCore);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const triggerSurge = useCallback(() => {
    setPulseKey((k) => k + 1);
    setSurging(true);
    window.setTimeout(() => setSurging(false), 780);
  }, []);

  useEffect(() => {
    const onSurge = () => triggerSurge();
    const onAccentSync = (event: Event) => {
      const detail = (event as CustomEvent<AccentBlue>).detail;
      if (ACCENTS.some((a) => a.id === detail)) {
        setAccent(detail);
      }
    };
    window.addEventListener("ag-reactor-surge", onSurge);
    window.addEventListener("ag-accent-change", onAccentSync);
    return () => {
      window.removeEventListener("ag-reactor-surge", onSurge);
      window.removeEventListener("ag-accent-change", onAccentSync);
    };
  }, [triggerSurge]);

  function selectCore(next: CoreMark) {
    setCore(next);
    triggerSurge();
    try {
      window.localStorage.setItem("ag-core", next);
    } catch {
      // ignore storage errors
    }
  }

  function selectAccent(next: AccentBlue) {
    setAccent(next);
    document.documentElement.dataset.accent = next;
    try {
      window.localStorage.setItem("ag-accent", next);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new CustomEvent("ag-accent-change", { detail: next }));
  }

  function handleCoilClick(skill: CoilSkill) {
    triggerSurge();
    if (skill.action.type === "route") {
      router.push(skill.action.value);
      return;
    }
    window.dispatchEvent(new CustomEvent("ag-filter-projects", { detail: skill.action.value }));
    const section = document.getElementById("projects");
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    setTilt({
      x: (ny - 0.5) * -11,
      y: (nx - 0.5) * 11,
      px: Math.round(nx * 100),
      py: Math.round(ny * 100),
    });
  }

  function handleLeave() {
    setTilt({ x: 0, y: 0, px: 50, py: 50 });
    setActiveCoil(null);
  }

  const statusText = surging
    ? "SURGE · 121%"
    : activeCoil
      ? `${activeCoil.label} · CLICK TO OPEN`
      : "NOMINAL · 98.4%";

  const captionText = activeCoil ? activeCoil.detail : CORE_LABELS[core];

  return (
    <div
      className={`reactor-console${surging ? " is-surging" : ""}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <span className="corner-tick tl" aria-hidden="true" />
      <span className="corner-tick tr" aria-hidden="true" />
      <span className="corner-tick bl" aria-hidden="true" />
      <span className="corner-tick br" aria-hidden="true" />

      <div className="reactor-hud-top">
        <span className="reactor-dot" aria-hidden="true" />
        <span className={surging ? "is-surge-text" : ""}>{statusText}</span>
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
          viewBox="0 0 300 300"
          fill="none"
          role="img"
          aria-label="Interactive Arc Reactor with clickable skill coils and switchable core architectures"
        >
          <defs>
            <radialGradient id="ag-plasma" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="var(--core-white)" stopOpacity="0.95" />
              <stop offset="34%" stopColor="var(--core-bright)" stopOpacity="0.86" />
              <stop offset="70%" stopColor="var(--accent)" stopOpacity="0.32" />
              <stop offset="100%" stopColor="var(--core-deep)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Outer precision vernier ring */}
          <g className="ring-slow">
            <circle cx="150" cy="150" r="134" stroke="var(--accent)" strokeOpacity="0.25" strokeDasharray="2 10" strokeWidth="1.4" />
            <circle cx="150" cy="150" r="126" stroke="var(--core-deep)" strokeOpacity="0.4" strokeWidth="1" />
            <path d="M150 10v12M150 278v12M10 150h12M278 150h12" stroke="var(--core-bright)" strokeWidth="1.7" strokeOpacity="0.82" />
            <path d="M51 51l7 7M242 242l7 7M249 51l-7 7M58 242l-7 7" stroke="var(--core-amber)" strokeWidth="1.2" strokeOpacity="0.6" />
          </g>

          {/* Counter-rotating telemetry ring */}
          <g className="ring-reverse">
            <circle cx="150" cy="150" r="113" stroke="var(--accent)" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="44 16 14 16" />
          </g>

          {/* 10 interactive skill coils */}
          <g className="coil-ring">
            {COIL_SKILLS.map((skill, idx) => {
              const deg = idx * 36;
              const isActive = activeCoil?.id === skill.id;
              return (
                <g
                  key={skill.id}
                  transform={`rotate(${deg} 150 150)`}
                  className={`coil-node${isActive ? " is-active" : ""}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${skill.label}: ${skill.detail}`}
                  onPointerEnter={() => setActiveCoil(skill)}
                  onFocus={() => setActiveCoil(skill)}
                  onBlur={() => setActiveCoil(null)}
                  onClick={() => handleCoilClick(skill)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      handleCoilClick(skill);
                    }
                  }}
                >
                  <rect x="140" y="50" width="20" height="30" fill="transparent" />
                  <rect x="143" y="56" width="14" height="21" rx="2.5" className="coil-seg" />
                </g>
              );
            })}
          </g>

          {/* Clickable center core to fire capacitor surge */}
          <g
            className="core-trigger"
            role="button"
            tabIndex={0}
            aria-label="Click to pulse Arc Reactor"
            onClick={triggerSurge}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                triggerSurge();
              }
            }}
          >
            <circle cx="150" cy="150" r="75" fill="var(--core-fill-outer)" stroke="var(--accent)" strokeOpacity="0.48" strokeWidth="1.5" />
            <circle cx="150" cy="150" r="64" fill="url(#ag-plasma)" className="plasma-disc" />

            {core === "mk3" && (
              <g stroke="var(--core-bright)" strokeLinecap="round">
                <circle cx="150" cy="150" r="46" strokeWidth="2.2" fill="var(--core-fill-inner)" fillOpacity="0.55" />
                <circle cx="150" cy="150" r="30" strokeWidth="1.8" stroke="var(--accent)" />
                <circle cx="150" cy="150" r="14" fill="var(--core-bright)" fillOpacity="0.9" stroke="var(--core-white)" strokeWidth="1" />
                <path d="M150 104v16M150 180v16M104 150h16M180 150h16" strokeWidth="2" />
              </g>
            )}

            {core === "mk6" && (
              <g stroke="var(--core-bright)" strokeLinejoin="round" strokeLinecap="round">
                <path d="M150 206 98 118h104Z" fill="var(--core-fill-inner)" fillOpacity="0.62" strokeWidth="2.3" />
                <path d="M150 188 116 130h68Z" fill="var(--accent)" fillOpacity="0.34" stroke="var(--core-white)" strokeOpacity="0.88" strokeWidth="1.4" />
                <path d="M150 172 132 140h36Z" fill="var(--core-white)" fillOpacity="0.94" stroke="var(--core-bright)" strokeWidth="1" />
              </g>
            )}

            {core === "mk8" && (
              <g stroke="var(--core-bright)" strokeLinejoin="round" strokeLinecap="round">
                <path d="m150 104 40 23v46l-40 23-40-23v-46Z" fill="var(--core-fill-inner)" fillOpacity="0.68" strokeWidth="2" />
                <rect x="119" y="119" width="62" height="62" rx="10" fill="var(--core-deep)" fillOpacity="0.3" stroke="var(--accent)" strokeWidth="1.2" />
                <path d="m135 164 15-30 15 30m-22-12h14m-18 18h22" stroke="var(--core-white)" strokeWidth="2.2" />
              </g>
            )}
          </g>

          {/* Capacitor surge shockwave */}
          {pulseKey > 0 && (
            <circle
              key={pulseKey}
              className="pulse-ring is-firing"
              cx="150"
              cy="150"
              r="92"
              stroke="var(--core-bright)"
            />
          )}
        </svg>
      </div>

      <div className="reactor-hud-caption">{captionText}</div>

      <div className="reactor-hud-bottom">
        <div className="reactor-modes" role="group" aria-label="Arc reactor geometry">
          {(["mk3", "mk6", "mk8"] as CoreMark[]).map((item) => (
            <button
              key={item}
              type="button"
              className="mode-btn"
              aria-pressed={core === item}
              onClick={() => selectCore(item)}
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="accent-swatches" role="group" aria-label="Blue spectrum theme">
          {ACCENTS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="accent-dot-btn"
              aria-pressed={accent === item.id}
              aria-label={`Switch blue accent to ${item.name}`}
              title={item.name}
              onClick={() => selectAccent(item.id)}
              style={{ ["--dot-color" as string]: item.swatch }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
