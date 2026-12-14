// The solo5-mac page's level bars (built into ../js/eva/eva-levels.js by
// vite.levels.config.ts): EVA-UI's EvaLevelBars as its docs' "fully
// dressed" example draws them (five disks and a threshold line), across
// the page's width and without its box, heading, threshold label or disk
// labels (those stay as the disks' accessible names), except the threshold
// moves: each second it goes to F(8 + N) mod 100 percent, N the whole
// seconds since the page loaded (21, 34, 55, 89, 44, ...), and the disks
// below it turn the site's green (EVA-UI's red there); the line is the
// page's text colour. src/levels.css sets the colours and slides the line
// between levels.
import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { EvaLevelBars } from "./components/evangelion/level-bars";
import "./levels.css";

// the example's five disks
const DISKS = [86, 34, 44, 72, 92];
// the sequence starts at F(8) = 21, then 34, 55, 89, 144 (44), ...
const FIRST = 8;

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

  const k = FIRST + n;
  const level = fibMod100(k);
  return (
    <EvaLevelBars
      columns={DISKS.map((value, i) => ({ key: String(i), label: `DISK ${i + 1}`, value }))}
      threshold={level}
      labels={false}
      aria-label={`Disk levels against a threshold of ${level}%, Fibonacci number ${k} mod 100`}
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
