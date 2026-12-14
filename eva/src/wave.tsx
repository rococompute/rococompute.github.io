// The Kykeon page's waveform (built into ../js/eva/eva-wave.js by
// vite.pages.config.ts): EVA-UI's EvaWaveform, bare (no title, readout or
// legend), full width, with phase 0 so the offset tube runs on the signal.
// src/wave.css gives it the site's palette. It pauses offscreen, in hidden
// tabs and under reduced motion.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { EvaWaveform } from "./components/evangelion/waveform";
import "./wave.css";

const root = document.getElementById("waveform");
if (root)
  createRoot(root).render(
    <StrictMode>
      <EvaWaveform phase={0} ariaLabel="A live waveform at phase 0" />
    </StrictMode>,
  );
