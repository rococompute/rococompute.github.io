// The Pantheon page's offset strips (built into ../js/eva/eva-strips.js by
// vite.pages.config.ts): EVA-UI's EvaOffsetStrips with its docs demo's
// three channels and 30° limit, without its caption, scale note, channel
// labels or state tags, cycling on its own instead of by buttons.
// It starts LOCKED; once every stream has been in lock (green) for 0.5 s
// it switches to LOST; once at least two of the three streams have been out
// of phase (red, not orange drift) for 1 s it switches back to LOCKED; and
// so on. With reduced motion
// the model draws still frames, so it stays LOCKED.
import { StrictMode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { EvaOffsetStrips } from "./components/evangelion/sync/offset-strips";
import { syncPreset, useSyncModel, type SyncScenario } from "./components/evangelion/sync/model";
import "./strips.css";

// the demo's channels: the "critical" preset's first three
const CHANNELS = syncPreset("critical").channels.slice(0, 3);
const GREEN_HOLD_MS = 500;
const RED_HOLD_MS = 1000;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function PantheonStrips() {
  const [scenario, setScenario] = useState<SyncScenario>("locked");
  const model = useSyncModel(CHANNELS, {
    scenario,
    threshold: 30,
    duration: scenario === "lost" ? 3000 : 4000,
  });
  const states = Object.values(model.reading.states);
  const allGreen = states.length > 0 && states.every((s) => s === "lock");
  const red = states.filter((s) => s === "out").length;

  useEffect(() => {
    if (reduceMotion.matches) return;
    if (scenario === "lost" && red >= 2) {
      const t = window.setTimeout(() => setScenario("locked"), RED_HOLD_MS);
      return () => clearTimeout(t);
    }
    if (scenario === "locked" && allGreen) {
      const t = window.setTimeout(() => setScenario("lost"), GREEN_HOLD_MS);
      return () => clearTimeout(t);
    }
  }, [scenario, red, allGreen]);

  // the drawing stretches to the box src/strips.css shapes, and its text is
  // scaled back to its own proportions; again whenever it redraws (its
  // layout changes on narrow screens) or the box resizes
  const box = useRef<HTMLDivElement>(null);
  const unsquash = () => {
    const el = box.current;
    const svg = el?.querySelector("svg");
    const vb = svg?.viewBox.baseVal;
    if (!el || !svg || !vb?.width || !vb.height) return;
    svg.setAttribute("preserveAspectRatio", "none");
    const { width, height } = el.getBoundingClientRect();
    if (!width || !height) return;
    el.style.setProperty("--rc-unsquash", String(width / vb.width / (height / vb.height)));
  };
  useLayoutEffect(unsquash);
  useEffect(() => {
    const ro = new ResizeObserver(unsquash);
    if (box.current) ro.observe(box.current);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} style={{ height: "100%" }}>
      <EvaOffsetStrips
        model={model}
        caption={null}
        unit={null}
        showLabels={false}
        showTags={false}
        ariaLabel="Three streams' offsets over the last 12 seconds, cycling between locked and lost"
      />
    </div>
  );
}

const root = document.getElementById("offset-strips");
if (root)
  createRoot(root).render(
    <StrictMode>
      <PantheonStrips />
    </StrictMode>,
  );
