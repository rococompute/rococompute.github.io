// The project pages' stack, at the top of each (built into
// ../js/eva/eva-stack.js by vite.pages.config.ts): EVA-UI's EvaAreaChart,
// stacked and expanded (each layer's share of the height at every x), drawn
// as the solo5-mac page's diagram of virtual machines, containers and
// unikernels draws a stack: four layers
// of blocks, one on another, in each project's colour and labelled in the
// middle. From the bottom: solo5-mac, Soma, then Browser, Kykeon and
// Pantheon side by side (a third of the width each), and Agora on top.
// Each layer's thickness swells and thins along it, slowly moving, so the
// stack breathes (held still with reduced motion).
//
// The middle layer is three series, each its layer's thickness over its
// own third and nothing elsewhere; the chart's lines, in the page's
// background colour, are the gaps between layers. The labels and the bars
// between the thirds are laid over the chart, from the same thicknesses.
// src/stack.css sets the colours and strips the chart's card, axes and
// tooltip.
import { StrictMode, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { EvaAreaChart, type AreaDatum } from "./components/evangelion/area-chart";
import "./stack.css";

// the shared shape of the pages' animations (src/flow.css)
const SHAPE = 260 / 1070;
// the chart's padding around its plot, without axes (area-chart.tsx); the
// plot is set out over it so that its plot fills the box (src/stack.css)
const PAD = { top: 10, bottom: 26 };
// px between samples, at most: the step from one third's series to the
// next spans one, under the bar between them, so it stands upright
const STEP = 1;

/** The layers, bottom to top; the middle one in thirds. */
const LAYERS: { key: string; label: string }[][] = [
  [{ key: "solo5", label: "solo5-mac" }],
  [{ key: "soma", label: "soma" }],
  [
    { key: "browser", label: "browser" },
    { key: "kykeon", label: "kykeon" },
    { key: "pantheon", label: "pantheon" },
  ],
  [{ key: "agora", label: "agora" }],
];
const SERIES = LAYERS.flat().map((s) => ({ key: s.key, label: s.label }));

/** Layer k's thickness at x (0 to 1 across) and time t (s): even on the
 *  whole, swelling and thinning by up to about a third, the swells drifting
 *  along at their own paces. */
function thickness(k: number, x: number, t: number): number {
  const a = 2 * Math.PI * (x * (0.8 + 0.25 * k) + t * (0.06 + 0.025 * k) + k * 0.37);
  const b = 2 * Math.PI * (x * (1.7 - 0.2 * k) - t * (0.045 + 0.02 * k) + k * 0.61);
  return 1 + 0.22 * Math.sin(a) + 0.12 * Math.sin(b);
}

/** Which third of the width a sample is in, out of n (n a multiple of 3). */
const third = (i: number, n: number) => Math.min(2, Math.floor((3 * i) / n));

function Stack() {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [t, setT] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const start = performance.now();
    const frame = (now: number) => {
      setT((now - start) / 1000);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  // samples: a multiple of 3, so each third has as many, at most STEP apart
  const n = Math.max(3, 3 * Math.ceil(width / STEP / 3));
  const data = useMemo(() => {
    const rows: AreaDatum[] = [];
    for (let i = 0; i < n; i++) {
      const x = i / (n - 1);
      const row: AreaDatum = { x: i };
      LAYERS.forEach((layer, k) => {
        const v = thickness(k, x, t);
        if (layer.length === 1) row[layer[0].key] = v;
        else layer.forEach((s, j) => (row[s.key] = j === third(i, n) ? v : 0));
      });
      rows.push(row);
    }
    return rows;
  }, [n, t]);

  // where a layer sits at x: its bottom and top, as shares of the height up
  const span = (k: number, x: number) => {
    const th = LAYERS.map((_, j) => thickness(j, x, t));
    const total = th.reduce((a, b) => a + b, 0);
    const below = th.slice(0, k).reduce((a, b) => a + b, 0);
    return { bottom: below / total, top: (below + th[k]) / total };
  };
  const at = (x: number, s: { bottom: number; top: number }) => ({
    left: `${x * 100}%`,
    bottom: `${s.bottom * 100}%`,
    height: `${(s.top - s.bottom) * 100}%`,
  });
  // the bars between the thirds, half way between their last and first samples
  const splits = [n / 3, (2 * n) / 3].map((i) => (i - 0.5) / (n - 1));

  const height = Math.round(width * SHAPE);
  return (
    <div className="rc-stack-box" ref={box}>
      {width > 0 && (
        <EvaAreaChart
          data={data}
          xKey="x"
          series={SERIES}
          stacked
          expanded
          height={height + PAD.top + PAD.bottom}
          formatX={() => ""}
        />
      )}
      <div className="rc-stack-over" aria-hidden="true">
        {splits.map((x, i) => (
          <i key={i} className="rc-stack-split" style={at(x, span(2, x))} />
        ))}
        {LAYERS.map((layer, k) =>
          layer.map((s, j) => {
            const x = layer.length === 1 ? 0.5 : (2 * j + 1) / 6;
            return (
              <span key={s.key} className="rc-stack-label" style={at(x, span(k, x))}>
                {s.label}
              </span>
            );
          }),
        )}
      </div>
    </div>
  );
}

const root = document.getElementById("stack");
if (root) {
  root.setAttribute("role", "img");
  root.setAttribute(
    "aria-label",
    "The stack: solo5-mac at the bottom, Soma on it, Browser, Kykeon and Pantheon side by side on Soma, and Agora on top",
  );
  createRoot(root).render(
    <StrictMode>
      <Stack />
    </StrictMode>,
  );
}
