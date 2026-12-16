// The project pages' stack, at the top of each (built into
// ../js/eva/eva-stack.js by vite.pages.config.ts): EVA-UI's EvaAreaChart,
// stacked and expanded (each layer's share of the height at every x), drawn
// as the solo5-mac page's diagram of virtual machines, containers and
// unikernels draws a stack: four layers
// of blocks, one on another, in each project's colour and labelled in the
// middle. From the bottom: solo5-mac, Soma, then Browser, Kykeon and
// Market side by side (a third of the width each), and Agora on top.
// Each layer's thickness swells and thins along it, slowly moving, so the
// stack breathes (held still with reduced motion).
//
// On each project's page, its own part of the stack is filled; the others
// are only outlined, in their colours, and are links to their projects'
// pages, filling half way while the pointer is on them. Clicked, the part
// ripples as it fills and the page's own part empties, while the page
// (js/project-page.js, window.rcSwitchTo) rolls up under the stack and goes
// to the other: the stack hands it its drawing and clock (window.rcStackSave),
// so it carries on there as it was (window.rcStackClock).
//
// The page keeps it put away until its header's map icon opens it
// (js/project-page.js, styles.css's .stack-drawer); it isn't redrawn while
// out of sight, its clock running on.
//
// The middle layer is three series, each its layer's thickness over its
// own third and nothing elsewhere; the chart's lines, in the page's
// background colour, are the gaps between layers. The chart fills only the
// page's own part (src/stack.css). Over it lie the parts' outlines, links
// and labels, and the bars between the thirds, from the same thicknesses
// and on the chart's curve (linePath), each part drawn just inside the gaps
// around it. src/stack.css sets the colours and strips the chart's card,
// axes and tooltip.
import { StrictMode, useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { createRoot } from "react-dom/client";
import { EvaAreaChart, linePath, type AreaDatum, type Pt } from "./components/evangelion/area-chart";
import { PROJECTS } from "./projects";
import "./stack.css";

// the shared shape of the pages' animations (src/flow.css)
const SHAPE = 260 / 1070;
// the chart's padding around its plot, without axes (area-chart.tsx); the
// plot is set out over it so that its plot fills the box (src/stack.css)
const PAD = { top: 10, bottom: 26 };
// px between samples, at most: the step from one third's series to the
// next spans one, under the bar between them, so it stands upright
const STEP = 1;
// px between the outlines' samples, at most (the curves are gentle)
const OUTLINE_STEP = 4;
// px from a part's edge to its outline's middle: the outline (2 px) runs
// from 1 to 3 px in, inside the chart's gaps (src/stack.css)
const INSET = 2;
// the project whose page this is, if one is
const HERE = PROJECTS.find((p) => p.page === location.pathname)?.id ?? null;
const reduce = matchMedia("(prefers-reduced-motion: reduce)");

declare global {
  interface Window {
    /** js/project-page.js: plays the page's way to another project's */
    rcSwitchTo?: (href: string) => void;
    /** saves the stack for the page it goes to (js/project-page.js) */
    rcStackSave?: () => void;
    /** the stack's clock as the last page left it: t (s) at Date.now() `at` */
    rcStackClock?: { t: number; at: number };
  }
}

/** The layers, bottom to top; the middle one in thirds. */
const LAYERS: { key: string; label: string }[][] = [
  [{ key: "solo5", label: "solo5-mac" }],
  [{ key: "soma", label: "soma" }],
  [
    { key: "browser", label: "browser" },
    { key: "kykeon", label: "kykeon" },
    { key: "market", label: "market" },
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

/** A label as drawn: its first letter a capital ("Solo5-mac", "Kykeon"). */
const capital = (label: string) => label.charAt(0).toUpperCase() + label.slice(1);

/** Which third of the width a sample is in, out of n (n a multiple of 3). */
const third = (i: number, n: number) => Math.min(2, Math.floor((3 * i) / n));

/** The clock to carry on from: the last page's, moved on by the time since. */
const clock0 = () => {
  const c = window.rcStackClock;
  return c ? c.t + Math.max(0, Date.now() - c.at) / 1000 : 0;
};

function Stack() {
  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [width, setWidth] = useState(0);
  const [t, setT] = useState(clock0);
  const [here, setHere] = useState(HERE);
  const [ripple, setRipple] = useState<{ key: string; x: number; y: number; r: number } | null>(null);
  const now = useRef({ t, here });
  now.current = { t, here };

  // measured before the first paint, so a stack drawn by the last page
  // (js/project-page.js) gives way to this one at once
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    setWidth(Math.round(el.getBoundingClientRect().width));
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (root) {
      if (here) root.dataset.here = here;
      else delete root.dataset.here;
    }
  }, [here]);

  useEffect(() => {
    window.rcStackSave = () => {
      if (!root) return;
      const copy = root.cloneNode(true) as HTMLElement;
      copy.querySelectorAll(".rc-stack-ripple, clipPath").forEach((e) => e.remove());
      try {
        sessionStorage.setItem(
          "rc-stack-snap",
          JSON.stringify({ html: copy.innerHTML, here: now.current.here, t: now.current.t, at: Date.now() }),
        );
      } catch {}
    };
    // back here out of the back/forward cache after leaving by the stack
    const back = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      setHere(HERE);
      setRipple(null);
    };
    addEventListener("pageshow", back);
    return () => removeEventListener("pageshow", back);
  }, []);

  useEffect(() => {
    if (reduce.matches) return;
    let raf = 0;
    const start = performance.now() - clock0() * 1000;
    const frame = (now: number) => {
      // put away (styles.css's .stack-drawer), there is nothing to redraw
      if (root?.checkVisibility?.({ visibilityProperty: true }) !== false) setT((now - start) / 1000);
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
  // the bars between the thirds, half way between their last and first samples
  const splits = [n / 3, (2 * n) / 3].map((i) => (i - 0.5) / (n - 1));

  const height = Math.round(width * SHAPE);
  const y = (share: number) => height * (1 - share);
  /** Layer k's part from xa to xb (shares of the width), just inside its
   *  edges, as a closed path on the chart's curve. */
  const outline = (k: number, xa: number, xb: number) => {
    const a = xa * width + INSET;
    const b = xb * width - INSET;
    const m = Math.max(2, Math.ceil((b - a) / OUTLINE_STEP) + 1);
    const top: Pt[] = [];
    const base: Pt[] = [];
    for (let i = 0; i < m; i++) {
      const px = a + ((b - a) * i) / (m - 1);
      const s = span(k, px / width);
      top.push([px, y(s.top) + INSET]);
      base.push([px, y(s.bottom) - INSET]);
    }
    return `${linePath(top, "natural")}${linePath(base.reverse(), "natural").replace(/^M/, "L")}Z`;
  };
  const edges = [0, ...splits, 1];

  /** Another project's part: it fills, rippling from the pointer, as this
   *  page's part empties, and the page goes there (js/project-page.js). */
  const pick = (e: MouseEvent<SVGAElement>, key: string, href: string) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduce.matches) return;
    e.preventDefault();
    if (ripple || here !== HERE) return;
    const box = svg.current?.getBoundingClientRect();
    const label = e.currentTarget.querySelector("text")?.getBoundingClientRect();
    // from the pointer, or the label's middle without one (a key)
    const px = e.detail && box ? e.clientX - box.left : label && box ? label.left + label.width / 2 - box.left : 0;
    const py = e.detail && box ? e.clientY - box.top : label && box ? label.top + label.height / 2 - box.top : 0;
    const part = e.currentTarget.getBBox();
    const r = Math.hypot(Math.max(px - part.x, part.x + part.width - px), Math.max(py - part.y, part.y + part.height - py));
    setRipple({ key, x: px, y: py, r });
    setHere(key);
    if (window.rcSwitchTo) window.rcSwitchTo(href);
    else location.assign(href);
  };

  return (
    <div className="rc-stack-box" ref={box}>
      {width > 0 && (
        <div className="rc-stack-chart" aria-hidden="true">
          <EvaAreaChart
            data={data}
            xKey="x"
            series={SERIES}
            stacked
            expanded
            height={height + PAD.top + PAD.bottom}
            formatX={() => ""}
          />
        </div>
      )}
      {width > 0 && (
        <svg ref={svg} className="rc-stack-over" width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          {splits.map((x, i) => {
            const s = span(2, x);
            return <rect key={i} className="rc-stack-split" x={x * width - 1.5} width={3} y={y(s.top)} height={y(s.bottom) - y(s.top)} />;
          })}
          {LAYERS.map((layer, k) =>
            layer.map((part, j) => {
              const [xa, xb] = layer.length === 1 ? [0, 1] : [edges[j], edges[j + 1]];
              const mid = (xa + xb) / 2;
              const s = span(k, mid);
              const d = outline(k, xa, xb);
              const page = PROJECTS.find((p) => p.id === part.key)?.page;
              const rip = ripple?.key === part.key ? ripple : null;
              // a link but on this page's own part (one element either way,
              // so its fill and label fade between the two)
              const link = part.key !== HERE && page;
              return (
                <a
                  key={part.key}
                  className="rc-stack-part"
                  data-key={part.key}
                  data-here={part.key === here ? "" : undefined}
                  href={link ? page : undefined}
                  onClick={link ? (e) => pick(e, part.key, page) : undefined}
                >
                  <path className="rc-stack-shape" d={d} />
                  {rip && (
                    <>
                      <clipPath id={`rc-ripple-${part.key}`}>
                        <path d={d} />
                      </clipPath>
                      <g clipPath={`url(#rc-ripple-${part.key})`}>
                        <circle className="rc-stack-ripple" cx={rip.x} cy={rip.y} r={rip.r} />
                      </g>
                    </>
                  )}
                  <text className="rc-stack-label" x={mid * width} y={y((s.top + s.bottom) / 2)}>
                    {capital(part.label)}
                  </text>
                </a>
              );
            }),
          )}
        </svg>
      )}
    </div>
  );
}

const root = document.getElementById("stack");
if (root) {
  root.setAttribute("role", "group");
  root.setAttribute(
    "aria-label",
    "The stack: solo5-mac at the bottom, Soma on it, Browser, Kykeon and Market side by side on Soma, and Agora on top",
  );
  createRoot(root).render(
    <StrictMode>
      <Stack />
    </StrictMode>,
  );
}
