// The Soma page's scope (built into ../js/eva/eva-scope.js by
// vite.pages.config.ts): EVA-UI's EvaScope with three channels and a 30°
// limit, without its caption, unit, phase scale or OUT OF PHASE plate,
// cycling on its own instead of by buttons: 1 s LOCKED, 2 s DRIFTING, 3 s
// LOST, then back to LOCKED, and again. Drifting and lost ease in over half
// their phase so the state is reached and held; the return from lost to
// locked takes the whole locked second, twice as long, so it settles rather
// than snaps. With reduced motion the model draws still frames, so it stays
// LOCKED.
import { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { EvaScope } from "./components/evangelion/sync/scope";
import { syncPreset, type SyncScenario } from "./components/evangelion/sync/model";
import "./scope.css";

// the "contact" preset's first three channels: unlike the docs demo's
// "critical" ones, they stay inside the limit while drifting, so only LOST
// goes out of phase
const CHANNELS = syncPreset("contact").channels.slice(0, 3);
const PHASES: { scenario: SyncScenario; ms: number; ease: number }[] = [
  { scenario: "locked", ms: 1000, ease: 1000 },
  { scenario: "drifting", ms: 2000, ease: 1000 },
  { scenario: "lost", ms: 3000, ease: 1500 },
];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function SomaScope() {
  const [step, setStep] = useState(0);
  // half EVA-UI's height at full width: src/scope.css sets the box's
  // proportions, and the drawing stretches to fill it rather than letterbox
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    box.current?.querySelector("svg")?.setAttribute("preserveAspectRatio", "none");
  }, []);
  useEffect(() => {
    if (reduceMotion.matches) return;
    const t = window.setTimeout(() => setStep((s) => (s + 1) % PHASES.length), PHASES[step].ms);
    return () => clearTimeout(t);
  }, [step]);
  const { scenario, ease } = PHASES[step];
  return (
    <div ref={box}>
      <EvaScope
        channels={CHANNELS}
        threshold={30}
        scenario={scenario}
        duration={ease}
        caption={null}
        unit={null}
        alarm={null}
        showScale={false}
        ariaLabel="Three waves against a reference, cycling between locked, drifting and lost"
      />
    </div>
  );
}

const root = document.getElementById("scope");
if (root)
  createRoot(root).render(
    <StrictMode>
      <SomaScope />
    </StrictMode>,
  );
