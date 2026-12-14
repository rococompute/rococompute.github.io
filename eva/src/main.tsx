// Shows the Projects map the 2D/3D segmented control asks for: EVA-UI's
// System Map for 2D, its Topographic Map for 3D. The topographic map and
// Three.js are a separate chunk, fetched the first time 3D is chosen.
// Narrower than a tablet the map is always 2D (index.html hides the control
// there); the control's choice applies again if the window widens.
import { lazy, StrictMode, Suspense, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import SystemMapView from "./SystemMapView";
import "./site.css";

const TopoView = lazy(() => import("./TopoView"));

const radios = () => [...document.querySelectorAll<HTMLInputElement>('input[name="project-view"]')];
const chosen = () => radios().find((r) => r.checked)?.value ?? "2d";
// Keep in step with index.html's (max-width: 767px) rule.
const narrow = window.matchMedia("(max-width: 767px)");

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
  const view = isNarrow ? "2d" : picked;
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
