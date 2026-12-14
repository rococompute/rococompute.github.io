// Shows the Projects map the 2D/3D segmented control asks for: EVA-UI's
// System Map for 2D, its Topographic Map for 3D. The topographic map and
// Three.js are a separate chunk, fetched the first time 3D is chosen.
import { lazy, StrictMode, Suspense, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import SystemMapView from "./SystemMapView";
import "./site.css";

const TopoView = lazy(() => import("./TopoView"));

const radios = () => [...document.querySelectorAll<HTMLInputElement>('input[name="project-view"]')];
const chosen = () => radios().find((r) => r.checked)?.value ?? "2d";

function ProjectMaps() {
  const [view, setView] = useState(chosen);
  useEffect(() => {
    const update = () => setView(chosen());
    radios().forEach((r) => r.addEventListener("change", update));
    return () => radios().forEach((r) => r.removeEventListener("change", update));
  }, []);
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
