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

// The 3D map's view and zoom buttons (in #map-views, beside the 2D/3D
// control) slide in from the left when 3D is chosen and back out to the
// left when 2D is (src/site.css). Coming in is CSS on their mount, once the
// reader has switched (not on the page's first 3D view); going out, they
// are already gone from the page when the 2D map mounts, so a copy stands
// in and slides away in their place.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
function slideViewsOut() {
  const live = document.querySelector<HTMLElement>("#map-views > .eu-tm-floating-views:not(.rc-views-leaving)");
  if (!live || reduceMotion.matches) return;
  const ghost = live.cloneNode(true) as HTMLElement;
  ghost.classList.add("rc-views-leaving");
  ghost.setAttribute("aria-hidden", "true");
  ghost.inert = true;
  ghost.addEventListener("animationend", () => ghost.remove(), { once: true });
  live.style.display = "none";
  live.after(ghost);
}

function ProjectMaps() {
  const [picked, setPicked] = useState(chosen);
  const [isNarrow, setNarrow] = useState(narrow.matches);
  useEffect(() => {
    const update = () => {
      document.documentElement.dataset.mapSwitched = "";
      if (chosen() === "2d") slideViewsOut();
      setPicked(chosen());
    };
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
