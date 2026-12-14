// Shows the Projects map the 2D/3D segmented control asks for: EVA-UI's
// System Map for 2D, its Topographic Map for 3D. The topographic map and
// Three.js are a separate chunk, fetched the first time 3D is chosen.
// Narrower than a tablet, or without WebGL, the map is always 2D and
// index.html hides the control; the control's choice applies again if the
// window widens. The view shown is mirrored on <body data-view>, which
// index.html uses to spread the 3D map across the whole window.
import { lazy, StrictMode, Suspense, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import SystemMapView from "./SystemMapView";
import "./site.css";

const TopoView = lazy(() => import("./TopoView"));

const radios = () => [...document.querySelectorAll<HTMLInputElement>('input[name="project-view"]')];
const chosen = () => radios().find((r) => r.checked)?.value ?? "2d";
// Keep in step with index.html's (max-width: 767px) rule.
const narrow = window.matchMedia("(max-width: 767px)");
const hasWebGL = (() => {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
})();
if (!hasWebGL) document.documentElement.dataset.no3d = "";

function ProjectMaps() {
  const [picked, setPicked] = useState(chosen);
  const [isNarrow, setNarrow] = useState(narrow.matches);
  useEffect(() => {
    const update = () => setPicked(chosen());
    const resize = () => setNarrow(narrow.matches);
    radios().forEach((r) => r.addEventListener("change", update));
    narrow.addEventListener("change", resize);
    return () => {
      radios().forEach((r) => r.removeEventListener("change", update));
      narrow.removeEventListener("change", resize);
    };
  }, []);
  const view = isNarrow || !hasWebGL ? "2d" : picked;
  useEffect(() => {
    document.body.dataset.view = view;
  }, [view]);
  return view === "3d" ? (
    <Suspense fallback={<div className="rc-maps-loading">LOADING TERRAIN…</div>}>
      <TopoView />
    </Suspense>
  ) : (
    <SystemMapView />
  );
}

const host = document.getElementById("project-maps");
if (host) {
  createRoot(host).render(
    <StrictMode>
      <ProjectMaps />
    </StrictMode>,
  );
}
