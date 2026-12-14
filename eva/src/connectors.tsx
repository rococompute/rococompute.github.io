// The browser page's connector wall (built into ../js/eva/eva-connectors.js
// by vite.pages.config.ts): EVA-UI's EvaConnectors on its docs demo's ALL
// SEATED setting, its sweep replaying in a loop: every connector starts
// severed and the columns seat one after another from left to right, the
// wall rests fully seated for a moment, and the sweep starts again. Not
// clickable, and without its text: no labels, BORDER-LINE plate or red
// ABSOLUTE-LINE leads, only the bars and the yellow wiring.
// src/connectors.css shows a band of it about half EVA-UI's height; the
// connectors that band would cut are hidden (hideCut), so every one shown
// is whole. With reduced motion the sweep doesn't play and the wall stays
// seated.
import { StrictMode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { CONNECTORS_SWEEP_MS, EvaConnectors, connectorsPreset } from "./components/evangelion/connectors";
import "./connectors.css";

const ALL_SEATED = connectorsPreset("standby");
const REST_MS = 1200;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Hides every connector the band in src/connectors.css cuts, then every
// yellow trace left as a phantom: one that ran to a hidden connector, or
// that now ends in nothing (it ran to a hidden trace, or to text the page
// doesn't show), repeated until every trace left ends on a connector,
// another trace or the band's edge; then the nodes left on no trace. The
// wall is drawn in units of its own width, so what's hidden doesn't depend
// on the screen: it's worked out once and hidden by a style rule (the wall
// redraws its bars on every sweep, so a rule outlasts them). Bars are
// matched by their code, traces and nodes by their place in the wiring,
// which never changes.
type Box = { top: number; bottom: number; left: number; right: number };
type Pt = [number, number];
// a bar as drawn: a slab x0..x0+w wide and h tall from y0, sheared so a
// point x along it moves down by (x - x0) * slope; with its whole box
type Slab = { x0: number; y0: number; w: number; h: number; slope: number; box: Box };

// how far p lies outside the slab (0 inside), near enough for small gaps
function offSlab(b: Slab, [x, y]: Pt) {
  const dx = Math.max(b.x0 - x, 0, x - b.x0 - b.w);
  const ly = y - b.y0 - (Math.min(Math.max(x, b.x0), b.x0 + b.w) - b.x0) * b.slope;
  const dy = Math.max(-ly, 0, ly - b.h);
  return Math.hypot(dx, dy);
}

// a trace's runs as point lists, from the M/H/V/L path the wall draws
function runsOf(d: string): Pt[][] {
  const runs: Pt[][] = [];
  let at: Pt = [0, 0];
  for (const [, cmd, args] of d.matchAll(/([MHVL])([^MHVL]*)/g)) {
    const n = args.trim().split(/[\s,]+/).map(Number);
    if (cmd === "M") runs.push([(at = [n[0], n[1]])]);
    else {
      at = cmd === "H" ? [n[0], at[1]] : cmd === "V" ? [at[0], n[0]] : [n[0], n[1]];
      runs[runs.length - 1].push(at);
    }
  }
  return runs;
}

// how far p lies from the runs
function offRuns(runs: Pt[][], [x, y]: Pt) {
  let best = Infinity;
  for (const run of runs)
    for (let i = 1; i < run.length; i++) {
      const [[x1, y1], [x2, y2]] = [run[i - 1], run[i]];
      const len2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
      const t = len2 ? Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / len2)) : 0;
      best = Math.min(best, Math.hypot(x - x1 - t * (x2 - x1), y - y1 - t * (y2 - y1)));
    }
  return best;
}

/** how close a trace end must come to a connector or trace to count as joined (units) */
const JOIN = 10;

function hideCut(root: HTMLElement) {
  // the band's top and bottom are the viewport's; its sides are the wrapper's,
  // which holds the whole 1060 unit wall
  const view = root.querySelector(".eu-cb")?.getBoundingClientRect();
  const wrap = root.querySelector(".eu-cb-wrap")?.getBoundingClientRect();
  const wall = root.querySelector(".eu-cb-wall")?.getBoundingClientRect();
  if (!view?.width || !wrap || !wall) return;
  const unit = view.width / 1000;
  // everything below is in wall units, the wiring's own coordinates
  const toWall = (r: Box): Box => ({
    top: (r.top - wall.top) / unit,
    bottom: (r.bottom - wall.top) / unit,
    left: (r.left - wall.left) / unit,
    right: (r.right - wall.left) / unit,
  });
  const band = toWall({ top: view.top, bottom: view.bottom, left: wrap.left, right: wrap.right });

  const cut: string[] = [];
  const shown: Slab[] = [];
  const gone: Slab[] = [];
  for (const bar of root.querySelectorAll<HTMLElement>(".eu-cb-bar")) {
    const r = [bar, ...bar.querySelectorAll<HTMLElement>(".eu-cb-tab")].map((el) => toWall(el.getBoundingClientRect()));
    const box: Box = {
      top: Math.min(...r.map((x) => x.top)),
      bottom: Math.max(...r.map((x) => x.bottom)),
      left: Math.min(...r.map((x) => x.left)),
      right: Math.max(...r.map((x) => x.right)),
    };
    const deg = Number(/skewY\(([-\d.]+)deg\)/.exec(bar.style.transform)?.[1] ?? 0);
    const slab: Slab = {
      x0: bar.offsetLeft / unit,
      y0: bar.offsetTop / unit,
      w: bar.offsetWidth / unit,
      h: bar.offsetHeight / unit,
      slope: Math.tan((deg * Math.PI) / 180),
      box,
    };
    const whole = box.top >= band.top - 0.5 && box.bottom <= band.bottom + 0.5 && box.left >= band.left - 0.5 && box.right <= band.right + 0.5;
    if (whole) shown.push(slab);
    else {
      gone.push(slab);
      cut.push(bar.getAttribute("aria-label")!.split(" ")[0]);
    }
  }

  const traces = [...root.querySelectorAll<SVGPathElement>(".eu-cb-trace")].map((el) => runsOf(el.getAttribute("d") ?? ""));
  const hidden = new Set<number>();
  const joined = (p: Pt, n: number, run: Pt[]) => {
    if (shown.some((b) => offSlab(b, p) <= 2)) return true;
    if (gone.some((b) => offSlab(b, p) <= 2)) return false;
    if (p[1] <= band.top || p[1] >= band.bottom) return true; // runs off the band
    if (shown.some((b) => offSlab(b, p) <= JOIN)) return true;
    return traces.some((runs, m) => !hidden.has(m) && offRuns(m === n ? runs.filter((r) => r !== run) : runs, p) <= JOIN);
  };
  for (let changed = true; changed; ) {
    changed = false;
    traces.forEach((runs, n) => {
      if (hidden.has(n)) return;
      if (runs.every((run) => joined(run[0], n, run) && joined(run[run.length - 1], n, run))) return;
      hidden.add(n);
      changed = true;
    });
  }
  const loose = [...root.querySelectorAll<SVGRectElement>(".eu-cb-node")].flatMap((el, n) => {
    const p: Pt = [Number(el.getAttribute("x")) + 2.5, Number(el.getAttribute("y")) + 2.5];
    return traces.some((runs, m) => !hidden.has(m) && offRuns(runs, p) <= 1.5) ? [] : [n];
  });

  const rules = [
    ...cut.map((code) => `.rc-connectors .eu-cb-bar[aria-label^="${code} "]`),
    ...[...hidden].map((n) => `.rc-connectors .eu-cb-trace:nth-of-type(${n + 1})`),
    ...loose.map((n) => `.rc-connectors .eu-cb-node:nth-of-type(${n + 1})`),
  ];
  if (!rules.length) return;
  const style = document.createElement("style");
  style.textContent = rules.join(",\n") + " { display: none; }";
  document.head.append(style);
}

function BrowserConnectors() {
  const [sweep, setSweep] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (root.current) hideCut(root.current);
  }, []);
  useEffect(() => {
    if (reduceMotion.matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setSweep((n) => n + 1);
    }, CONNECTORS_SWEEP_MS + REST_MS);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div ref={root}>
      <EvaConnectors
        value={ALL_SEATED}
        sweepKey={sweep}
        sweepOnMount={!reduceMotion.matches}
        interactive={false}
        labels="none"
        borderLine={false}
        absoluteLines={false}
      />
    </div>
  );
}

const root = document.getElementById("connectors");
if (root)
  createRoot(root).render(
    <StrictMode>
      <BrowserConnectors />
    </StrictMode>,
  );
