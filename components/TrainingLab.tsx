"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type DatasetKind = "ring" | "xor" | "spiral";
type OptimizerKind = "sgd" | "momentum" | "adam";

type Point = { x: number; y: number; label: 0 | 1 };

const HIDDEN = 8;
const INPUT = 2;
// Total params: 2*8 + 8 + 8*1 + 1 = 33
const PARAM_COUNT = INPUT * HIDDEN + HIDDEN + HIDDEN + 1;

function seededRand(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeDataset(kind: DatasetKind): Point[] {
  const rand = seededRand(kind === "ring" ? 42 : kind === "xor" ? 108 : 256);
  const pts: Point[] = [];
  const n = 96;

  if (kind === "ring") {
    for (let i = 0; i < n; i++) {
      const isOuter = i >= n / 2;
      const r = isOuter ? 0.62 + rand() * 0.28 : rand() * 0.36;
      const angle = rand() * Math.PI * 2;
      pts.push({
        x: r * Math.cos(angle),
        y: r * Math.sin(angle),
        label: isOuter ? 0 : 1,
      });
    }
  } else if (kind === "xor") {
    for (let i = 0; i < n; i++) {
      const x = (rand() * 2 - 1) * 0.88;
      const y = (rand() * 2 - 1) * 0.88;
      const sx = x >= 0 ? x + 0.08 : x - 0.08;
      const sy = y >= 0 ? y + 0.08 : y - 0.08;
      const cx = Math.max(-0.92, Math.min(0.92, sx));
      const cy = Math.max(-0.92, Math.min(0.92, sy));
      pts.push({
        x: cx,
        y: cy,
        label: cx * cy >= 0 ? 1 : 0,
      });
    }
  } else {
    const half = n / 2;
    for (let i = 0; i < half; i++) {
      const t = i / half;
      const r = 0.1 + t * 0.78;
      const a0 = t * Math.PI * 2.7 + (rand() - 0.5) * 0.22;
      const a1 = a0 + Math.PI;
      pts.push({ x: r * Math.cos(a0), y: r * Math.sin(a0), label: 1 });
      pts.push({ x: r * Math.cos(a1), y: r * Math.sin(a1), label: 0 });
    }
  }
  return pts;
}

type NetState = {
  // Flat param vector: [W1 (16), b1 (8), W2 (8), b2 (1)]
  params: Float64Array;
  m: Float64Array; // first moment / velocity
  v: Float64Array; // second moment (Adam)
  step: number;
};

function createNet(seed = 1337): NetState {
  const rand = seededRand(seed);
  const params = new Float64Array(PARAM_COUNT);
  const scale1 = Math.sqrt(2 / (INPUT + HIDDEN)) * 1.4;
  for (let i = 0; i < INPUT * HIDDEN; i++) {
    params[i] = (rand() * 2 - 1) * scale1;
  }
  const w2Offset = INPUT * HIDDEN + HIDDEN;
  const scale2 = Math.sqrt(2 / (HIDDEN + 1)) * 1.4;
  for (let i = 0; i < HIDDEN; i++) {
    params[w2Offset + i] = (rand() * 2 - 1) * scale2;
  }
  return {
    params,
    m: new Float64Array(PARAM_COUNT),
    v: new Float64Array(PARAM_COUNT),
    step: 0,
  };
}

function sigmoid(z: number) {
  if (z > 20) return 1;
  if (z < -20) return 0;
  return 1 / (1 + Math.exp(-z));
}

function forwardSingle(params: Float64Array, x: number, y: number): number {
  const b1Offset = INPUT * HIDDEN;
  const w2Offset = b1Offset + HIDDEN;
  const b2Offset = w2Offset + HIDDEN;

  let z2 = params[b2Offset];
  for (let h = 0; h < HIDDEN; h++) {
    const z1 = params[h * 2] * x + params[h * 2 + 1] * y + params[b1Offset + h];
    z2 += params[w2Offset + h] * Math.tanh(z1);
  }
  return sigmoid(z2);
}

function trainEpoch(
  net: NetState,
  data: Point[],
  lr: number,
  optimizer: OptimizerKind,
): { loss: number; acc: number; gradNorm: number } {
  const { params, m, v } = net;
  const grad = new Float64Array(PARAM_COUNT);
  const b1Offset = INPUT * HIDDEN;
  const w2Offset = b1Offset + HIDDEN;
  const b2Offset = w2Offset + HIDDEN;

  const hAct = new Float64Array(HIDDEN);
  let totalLoss = 0;
  let correct = 0;
  const eps = 1e-7;

  for (let i = 0; i < data.length; i++) {
    const p = data[i];
    let z2 = params[b2Offset];
    for (let h = 0; h < HIDDEN; h++) {
      const z1 = params[h * 2] * p.x + params[h * 2 + 1] * p.y + params[b1Offset + h];
      const a1 = Math.tanh(z1);
      hAct[h] = a1;
      z2 += params[w2Offset + h] * a1;
    }
    const prob = sigmoid(z2);
    totalLoss += -(p.label * Math.log(prob + eps) + (1 - p.label) * Math.log(1 - prob + eps));
    if ((prob >= 0.5 ? 1 : 0) === p.label) correct += 1;

    // dL/dz2 for BCE + sigmoid simplifies cleanly to (prob - y)
    const dz2 = prob - p.label;
    grad[b2Offset] += dz2;
    for (let h = 0; h < HIDDEN; h++) {
      const a1 = hAct[h];
      grad[w2Offset + h] += dz2 * a1;
      const dz1 = dz2 * params[w2Offset + h] * (1 - a1 * a1);
      grad[b1Offset + h] += dz1;
      grad[h * 2] += dz1 * p.x;
      grad[h * 2 + 1] += dz1 * p.y;
    }
  }

  const invN = 1 / data.length;
  let gradSq = 0;
  for (let i = 0; i < PARAM_COUNT; i++) {
    grad[i] *= invN;
    gradSq += grad[i] * grad[i];
  }

  net.step += 1;
  const t = net.step;

  for (let i = 0; i < PARAM_COUNT; i++) {
    const g = grad[i];
    if (optimizer === "sgd") {
      params[i] -= lr * g;
    } else if (optimizer === "momentum") {
      m[i] = 0.88 * m[i] + g;
      params[i] -= lr * m[i];
    } else {
      const b1 = 0.9;
      const b2 = 0.999;
      m[i] = b1 * m[i] + (1 - b1) * g;
      v[i] = b2 * v[i] + (1 - b2) * g * g;
      const mHat = m[i] / (1 - Math.pow(b1, t));
      const vHat = v[i] / (1 - Math.pow(b2, t));
      params[i] -= (lr * 0.45 * mHat) / (Math.sqrt(vHat) + 1e-8);
    }
  }

  return {
    loss: totalLoss * invN,
    acc: Math.round((correct / data.length) * 100),
    gradNorm: Math.sqrt(gradSq),
  };
}

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.trim().replace("#", "");
  if (clean.length === 3) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ];
  }
  return [
    parseInt(clean.slice(0, 2), 16) || 103,
    parseInt(clean.slice(2, 4), 16) || 216,
    parseInt(clean.slice(4, 6), 16) || 239,
  ];
}

export function TrainingLab() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const netRef = useRef<NetState>(createNet(1337));
  const dataRef = useRef<Point[]>(makeDataset("ring"));
  const seedRef = useRef(1337);
  const lossHistoryRef = useRef<number[]>([]);

  const [dataset, setDataset] = useState<DatasetKind>("ring");
  const [optimizer, setOptimizer] = useState<OptimizerKind>("adam");
  const [lr, setLr] = useState(0.12);
  const [running, setRunning] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [metrics, setMetrics] = useState({ loss: 0.693, acc: 50, gradNorm: 0.0 });
  const [lossHistory, setLossHistory] = useState<number[]>([]);

  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const isLight = document.documentElement.dataset.theme === "light";
    const accentHex = styles.getPropertyValue("--accent").trim() || "#67d8ef";
    const amberHex = styles.getPropertyValue("--core-amber").trim() || "#e6b267";
    const bgRgb: [number, number, number] = isLight ? [236, 242, 245] : [10, 16, 20];
    const [ar, ag, ab] = parseHexRgb(accentHex);
    const [br, bg, bb] = parseHexRgb(amberHex);

    // Draw low-res decision field and scale up smoothly
    const grid = 60;
    const off = document.createElement("canvas");
    off.width = grid;
    off.height = grid;
    const octx = off.getContext("2d");
    if (!octx) return;
    const img = octx.createImageData(grid, grid);
    const params = netRef.current.params;

    for (let gy = 0; gy < grid; gy++) {
      const y = 1 - (gy / (grid - 1)) * 2;
      for (let gx = 0; gx < grid; gx++) {
        const x = (gx / (grid - 1)) * 2 - 1;
        const prob = forwardSingle(params, x, y);
        const dist = (prob - 0.5) * 2; // -1..1
        const strength = Math.min(1, Math.abs(dist)) * (isLight ? 0.38 : 0.42);
        const tr = dist >= 0 ? ar : br;
        const tg = dist >= 0 ? ag : bg;
        const tb = dist >= 0 ? ab : bb;
        const idx = (gy * grid + gx) * 4;
        img.data[idx] = Math.round(bgRgb[0] * (1 - strength) + tr * strength);
        img.data[idx + 1] = Math.round(bgRgb[1] * (1 - strength) + tg * strength);
        img.data[idx + 2] = Math.round(bgRgb[2] * (1 - strength) + tb * strength);
        img.data[idx + 3] = 255;
      }
    }
    octx.putImageData(img, 0, 0);

    const w = canvas.width;
    const h = canvas.height;
    ctx.imageSmoothingEnabled = true;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(off, 0, 0, w, h);

    // Subtle crosshair axes
    ctx.strokeStyle = isLight ? "rgba(18,32,38,0.14)" : "rgba(226,237,240,0.1)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w / 2, 0);
    ctx.lineTo(w / 2, h);
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    // Draw dataset points
    const pts = dataRef.current;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const cx = ((p.x + 1) / 2) * w;
      const cy = ((1 - p.y) / 2) * h;
      ctx.beginPath();
      ctx.arc(cx, cy, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = p.label === 1 ? accentHex : amberHex;
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = isLight ? "#f1f5f7" : "#070a0c";
      ctx.stroke();
    }
  }, []);

  const resetLab = useCallback(
    (kind: DatasetKind = dataset, nextSeed?: number) => {
      seedRef.current = nextSeed ?? seedRef.current + 17;
      dataRef.current = makeDataset(kind);
      netRef.current = createNet(seedRef.current);
      lossHistoryRef.current = [];
      const init = trainEpoch(netRef.current, dataRef.current, 0, optimizer);
      netRef.current.step = 0;
      lossHistoryRef.current = [init.loss];
      setEpoch(0);
      setMetrics(init);
      setLossHistory([init.loss]);
      setRunning(false);
      renderCanvas();
    },
    [dataset, optimizer, renderCanvas],
  );

  const stepEpochs = useCallback(
    (count: number) => {
      let latest = { loss: 0.693, acc: 50, gradNorm: 0 };
      for (let i = 0; i < count; i++) {
        latest = trainEpoch(netRef.current, dataRef.current, lr, optimizer);
      }
      lossHistoryRef.current = [...lossHistoryRef.current.slice(-119), latest.loss];
      setEpoch(netRef.current.step);
      setMetrics(latest);
      setLossHistory(lossHistoryRef.current);
      renderCanvas();
    },
    [lr, optimizer, renderCanvas],
  );

  // Warm-start with a clean initial render and react to theme/accent switches
  useEffect(() => {
    const init = trainEpoch(netRef.current, dataRef.current, 0, "adam");
    netRef.current.step = 0;
    lossHistoryRef.current = [init.loss];
    setMetrics(init);
    setLossHistory([init.loss]);
    renderCanvas();

    const onThemeChange = () => window.requestAnimationFrame(renderCanvas);
    window.addEventListener("ag-accent-change", onThemeChange);
    const observer = new MutationObserver(onThemeChange);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-accent"],
    });
    return () => {
      window.removeEventListener("ag-accent-change", onThemeChange);
      observer.disconnect();
    };
  }, [renderCanvas]);

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let frame = 0;
    const loop = () => {
      frame += 1;
      if (frame % 2 === 0) {
        stepEpochs(2);
      }
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(raf);
  }, [running, stepEpochs]);

  function handleDatasetChange(next: DatasetKind) {
    setDataset(next);
    resetLab(next, next === "ring" ? 1337 : next === "xor" ? 2027 : 4099);
  }

  // Build SVG loss curve path
  const svgW = 280;
  const svgH = 78;
  const maxLoss = Math.max(0.75, ...lossHistory);
  const curvePath =
    lossHistory.length > 1
      ? lossHistory
          .map((val, idx) => {
            const x = (idx / (lossHistory.length - 1)) * svgW;
            const y = svgH - 6 - (Math.min(maxLoss, val) / maxLoss) * (svgH - 12);
            return `${idx === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
          })
          .join(" ")
      : `M0,${(svgH / 2).toFixed(1)} L${svgW},${(svgH / 2).toFixed(1)}`;

  return (
    <section className="section" id="training-lab">
      <div className="section-title">
        <span>02</span>
        <h2>Neural Training Lab — Live Backprop</h2>
        <i />
      </div>

      <div className="train-shell">
        <span className="corner-tick tl" aria-hidden="true" />
        <span className="corner-tick tr" aria-hidden="true" />
        <span className="corner-tick bl" aria-hidden="true" />
        <span className="corner-tick br" aria-hidden="true" />

        {/* Left: Live decision boundary canvas */}
        <div className="train-canvas-wrap">
          <div className="train-subhead">
            <span>DECISION BOUNDARY · 2→8→1 MLP</span>
            <span>{PARAM_COUNT} PARAMS · TANH</span>
          </div>
          <canvas
            ref={canvasRef}
            width={280}
            height={280}
            className="train-canvas"
            aria-label="Live neural network decision boundary"
          />
          <div className="train-legend">
            <span><i className="leg-dot leg-accent" />Class 1</span>
            <span><i className="leg-dot leg-amber" />Class 0</span>
            <span className="leg-note">100% browser-side backprop</span>
          </div>
        </div>

        {/* Right: Real loss curve, telemetry & controls */}
        <div className="train-side">
          <div className="train-metrics">
            <div>
              <span className="t-label">EPOCH</span>
              <strong className="t-val">{String(epoch).padStart(4, "0")}</strong>
            </div>
            <div>
              <span className="t-label">BCE LOSS</span>
              <strong className="t-val">{metrics.loss.toFixed(3)}</strong>
            </div>
            <div>
              <span className="t-label">ACCURACY</span>
              <strong className="t-val t-ok">{metrics.acc}%</strong>
            </div>
            <div>
              <span className="t-label">‖∇L‖ NORM</span>
              <strong className="t-val">{metrics.gradNorm.toFixed(3)}</strong>
            </div>
          </div>

          <div className="train-chart-box">
            <div className="train-subhead">
              <span>LOSS CURVE</span>
              <span>{optimizer.toUpperCase()} · LR {lr.toFixed(2)}</span>
            </div>
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="train-spark" role="img" aria-label="Training loss curve">
              <line x1="0" y1={svgH - 6} x2={svgW} y2={svgH - 6} stroke="var(--border)" strokeDasharray="3 4" />
              <line x1="0" y1={6} x2={svgW} y2={6} stroke="var(--border)" strokeDasharray="3 4" />
              <path d={curvePath} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="train-controls-grid">
            <div className="train-ctrl-row">
              <span className="t-label">DATASET</span>
              <div className="train-btn-group" role="group" aria-label="Training dataset">
                {(["ring", "xor", "spiral"] as DatasetKind[]).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    className="mode-btn"
                    aria-pressed={dataset === kind}
                    onClick={() => handleDatasetChange(kind)}
                  >
                    {kind.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="train-ctrl-row">
              <span className="t-label">OPTIMIZER</span>
              <div className="train-btn-group" role="group" aria-label="Optimizer">
                {(["sgd", "momentum", "adam"] as OptimizerKind[]).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className="mode-btn"
                    aria-pressed={optimizer === opt}
                    onClick={() => setOptimizer(opt)}
                  >
                    {opt.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="train-ctrl-row">
              <label htmlFor="lab-lr" className="t-label">
                LEARNING RATE
              </label>
              <div className="train-lr-wrap">
                <input
                  id="lab-lr"
                  type="range"
                  min={0.01}
                  max={0.3}
                  step={0.01}
                  value={lr}
                  onChange={(event) => setLr(Number(event.target.value))}
                />
                <span>{lr.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="train-actions">
            <button
              type="button"
              className="train-primary-btn"
              onClick={() => setRunning((prev) => !prev)}
            >
              {running ? "PAUSE" : "TRAIN"}
            </button>
            <button
              type="button"
              className="train-secondary-btn"
              onClick={() => stepEpochs(10)}
            >
              +10 EPOCHS
            </button>
            <button
              type="button"
              className="train-secondary-btn"
              onClick={() => resetLab(dataset)}
            >
              RESET
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
