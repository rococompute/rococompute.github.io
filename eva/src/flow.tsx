// The Agora page's logic flow (built into ../js/eva/eva-flow.js by
// vite.pages.config.ts): EVA-UI's EvaFlow on its sample graph, with the
// intrusion its docs demo plays on INTRUDE (from the KR stack, the main
// stack holding, seed 4) running on its own in a loop: the intrusion at the
// demo's pace, a half-second hold, the same flips undone in reverse order
// at twice that pace, so in half the time (the packets on the links run
// backwards too), another half-second hold, then the intrusion again. A
// still picture: no pan, zoom or clicks. With reduced motion it stays
// untouched.
import { StrictMode, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  EVA_FLOW_SAMPLE,
  EvaFlow,
  planEvaFlowIntrusion,
  type EvaFlowGraph,
} from "./components/evangelion/flow";
import "./flow.css";

// EVA-UI's sample, with the red trace panel on the right whole in the
// frame rather than cropped at its edges: moved clear of Q-prog (whose box,
// 650 + 360 wide in DepartureMono, ran 20 units into the panel at 990) by
// the 30 unit gap between KRsys and Q-prog; its top level with DMAsys's,
// and 80 lines instead of 96 so it ends above Q-prog's foot.
const BASE: EvaFlowGraph = {
  ...EVA_FLOW_SAMPLE,
  nodes: EVA_FLOW_SAMPLE.nodes.map((n) =>
    n.id === "trace" && n.type === "listing" ? { ...n, position: { x: 1040, y: -34 }, lines: 80 } : n,
  ),
};
// The frame fits every node whole, MAIN included (EVA-UI's fit crops MAIN
// and the panel at its edges), and the nodes spread sideways to fill the
// frame's width: their left edges move apart by `k` from the leftmost's,
// each keeping its size, so the graph takes the frame's shape rather than
// sitting in the middle of it. Never closer together than EVA-UI has them.
/** the margin round the graph inside the frame (px) */
const PAD = 8;
const FIT = { padding: `${PAD}px` as const };
const LEFT = Math.min(...BASE.nodes.map((n) => n.position.x));
// The trace panel isn't pinned fallen, as EVA-UI draws it: it falls with
// Q-prog. A listing falls when one of its ports does, so the panel takes
// Q-prog's ports as its own (no links reach them, and src/flow.css hides
// their marks). Drawing only: the intrusion is planned on BASE, where the
// ports are Q-prog's alone.
const QPROG_PORTS = BASE.nodes.flatMap((n) => (n.id === "qprog" && n.type === "listing" ? (n.ports ?? []) : []));
const spread = (k: number): EvaFlowGraph => ({
  ...BASE,
  nodes: BASE.nodes.map((n) => ({
    ...n,
    position: { ...n.position, x: LEFT + (n.position.x - LEFT) * k },
    ...(n.id === "trace" ? { state: undefined, ports: QPROG_PORTS } : {}),
  })),
});
type Size = { id: string; w: number; h: number };
// the k at which the graph's width over its height matches the frame's
function fitSpread(sizes: Size[], frameW: number, frameH: number) {
  const at = new Map(BASE.nodes.map((n) => [n.id, n.position]));
  const top = Math.min(...sizes.map((s) => at.get(s.id)!.y));
  const bottom = Math.max(...sizes.map((s) => at.get(s.id)!.y + s.h));
  const want = ((bottom - top) * frameW) / frameH;
  const width = (k: number) => Math.max(...sizes.map((s) => (at.get(s.id)!.x - LEFT) * k + s.w));
  if (width(1) >= want) return 1;
  let lo = 1;
  let hi = 4;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    if (width(mid) < want) lo = mid;
    else hi = mid;
  }
  return Math.round(lo * 100) / 100;
}

const PLAN = planEvaFlowIntrusion(BASE, { origin: "kr", protect: ["main"], seed: 4 });
/** the intrusion's length, to its last flip (ms) */
const INTRUDE_MS = PLAN.times[PLAN.times.length - 1];
/** the undo runs this many times faster */
const UNDO_SPEED = 2;
const UNDO_MS = INTRUDE_MS / UNDO_SPEED;
/** the hold once fully intruded, and again once fully purged (ms) */
const HOLD_MS = 500;
const CYCLE_MS = INTRUDE_MS + HOLD_MS + UNDO_MS + HOLD_MS;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/** how many of the plan's steps have fallen at a time t into the intrusion */
const fallenAt = (t: number) => {
  let n = 0;
  while (n < PLAN.times.length && PLAN.times[n] <= t) n++;
  return n;
};

function AgoraFlow() {
  const [state, setState] = useState({ fallen: 0, undo: false });
  useEffect(() => {
    if (reduceMotion.matches) return;
    const t0 = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const e = (now - t0) % CYCLE_MS;
      const undoAt = INTRUDE_MS + HOLD_MS;
      const undo = e >= undoAt && e < undoAt + UNDO_MS;
      // undoing, the clock runs back from the intrusion's end; held, it
      // stays at the end, then at the start
      const fallen =
        e < INTRUDE_MS ? fallenAt(e) : e < undoAt ? PLAN.steps.length : undo ? fallenAt(INTRUDE_MS - (e - undoAt) * UNDO_SPEED) : 0;
      setState((s) => (s.fallen === fallen && s.undo === undo ? s : { fallen, undo }));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  const breached = useMemo(() => PLAN.steps.slice(0, state.fallen).flat(), [state.fallen]);

  // the nodes' sizes, measured once they're drawn (they don't change with
  // the spread), then the spread for the frame's shape, again on resizes;
  // a new spread draws the flow afresh so it fits again
  const frame = useRef<HTMLDivElement>(null);
  const sizes = useRef<Size[] | null>(null);
  const [k, setK] = useState<number | null>(null);
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    let raf = 0;
    const fit = () => {
      if (!sizes.current) {
        const nodes = [...el.querySelectorAll<HTMLElement>(".react-flow__node")];
        if (nodes.length < BASE.nodes.length || nodes.some((n) => !n.offsetHeight)) {
          raf = requestAnimationFrame(fit);
          return;
        }
        sizes.current = nodes.map((n) => ({ id: n.dataset.id!, w: n.offsetWidth, h: n.offsetHeight }));
      }
      const { width, height } = el.getBoundingClientRect();
      if (width && height) setK(fitSpread(sizes.current, width - 2 * PAD, height - 2 * PAD));
    };
    fit();
    const ro = new ResizeObserver(() => sizes.current && fit());
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);
  const graph = useMemo(() => spread(k ?? 1), [k]);

  return (
    <div
      ref={frame}
      className="rc-flow-frame"
      data-undo={state.undo ? "" : undefined}
      data-measuring={k === null ? "" : undefined}
    >
      <EvaFlow
        key={k ?? 0}
        graph={graph}
        breached={breached}
        fitViewOptions={FIT}
        interactive={false}
        phoneFit={false}
        // on a phone the whole graph needs about 0.1 of its size, below
        // EvaFlow's 0.2 floor
        minZoom={0.05}
        height="100%"
        proOptions={{ hideAttribution: true }}
      />
    </div>
  );
}

const root = document.getElementById("logic-flow");
if (root)
  createRoot(root).render(
    <StrictMode>
      <AgoraFlow />
    </StrictMode>,
  );
