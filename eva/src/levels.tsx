// The solo5-mac page's level bars (built into ../js/eva/eva-levels.js by
// vite.levels.config.ts): EVA-UI's EvaLevelBars, its columns the last few
// seconds of the Fibonacci sequence mod 100, where N is the number of
// whole seconds since the page loaded. Each second a new column, F(N) mod
// 100, comes in on the right and the oldest leaves on the left.
import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { EvaLevelBars } from "./components/evangelion/level-bars";
import "./levels.css";

const COLUMNS = 10;

/** F(n) mod 100. The sequence mod 100 repeats every 300 terms (its Pisano
 *  period), so this never needs more than 300 steps or big numbers. */
function fibMod100(n: number): number {
  let a = 0;
  let b = 1;
  for (let i = 0; i < n % 300; i++) [a, b] = [b, (a + b) % 100];
  return a;
}

function FibLevels() {
  const [start] = useState(() => performance.now());
  const [n, setN] = useState(0);
  useEffect(() => {
    let timer = 0;
    const tick = () => {
      const elapsed = performance.now() - start;
      setN(Math.floor(elapsed / 1000));
      // wake on the next whole second
      timer = window.setTimeout(tick, 1000 - (elapsed % 1000) + 5);
    };
    tick();
    return () => clearTimeout(timer);
  }, [start]);

  const columns = Array.from({ length: COLUMNS }, (_, i) => {
    const k = n - (COLUMNS - 1) + i;
    const value = k < 0 ? 0 : fibMod100(k);
    return { key: String(i), label: k < 0 ? "" : String(value), value };
  });
  return (
    <EvaLevelBars
      columns={columns}
      segments={10}
      max={100}
      label={`FIBONACCI MOD 100 · N = ${n}`}
      aria-label="Fibonacci numbers mod 100, one per second since the page loaded"
    />
  );
}

const root = document.getElementById("fib-levels");
if (root)
  createRoot(root).render(
    <StrictMode>
      <FibLevels />
    </StrictMode>,
  );
