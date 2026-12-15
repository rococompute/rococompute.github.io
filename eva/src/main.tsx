// Shows the Projects map the 2D/3D segmented control asks for: EVA-UI's
// System Map for 2D, its Topographic Map for 3D. The topographic map and
// Three.js are a separate chunk, fetched the first time 3D is chosen.
// Narrower than a tablet, or without WebGL, the map is always 2D and
// index.html hides the control; the control's choice applies again if the
// window widens. The view shown is mirrored on <body data-view>, which
// index.html uses to spread the 3D map across the whole window.
import { lazy, StrictMode, Suspense, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { type Flight, startFlight, terrainSettled } from "./flight";
import "./new-terrain";
import { PROJECTS } from "./projects";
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
/** Choosing 3D again midway through the move to 2D: the buttons, still
 *  there, slide back in where the copy was sliding out. */
function slideViewsBack() {
  document.querySelector("#map-views > .rc-views-leaving")?.remove();
  const live = document.querySelector<HTMLElement>("#map-views > .eu-tm-floating-views");
  // shown again, its slide-in (src/site.css) runs again
  if (live?.style.display === "none") live.style.removeProperty("display");
}

// Switching between the maps, the projects travel from one to the other
// (src/flight.ts). Both maps are up while they do (the 3D map's markers
// blue while the cards are the 2D map's, heading there; their own colours
// heading for 3D), and switching back midway turns the move round where it
// is; once it reaches an end, the other map goes.
function ProjectMaps() {
  const [picked, setPicked] = useState(chosen);
  const [isNarrow, setNarrow] = useState(narrow.matches);
  const [flying, setFlying] = useState(false);
  const [blue, setBlue] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  useEffect(() => {
    window.rcShowCard = (page) => {
      const p = page ? PROJECTS.find((q) => q.page === page) : undefined;
      setPreview(p?.id ?? null);
      return p?.name ?? null;
    };
    return () => {
      delete window.rcShowCard;
    };
  }, []);
  const flight = useRef<Flight | null>(null);
  useEffect(() => {
    const update = () => {
      document.documentElement.dataset.mapSwitched = "";
      const next = chosen();
      if (next === "2d") slideViewsOut();
      else slideViewsBack();
      setPicked(next);
      if (flight.current) {
        flight.current.toward(next);
        return;
      }
      const from = next === "2d" ? "#project-maps .eu-tm-hotspot" : "#project-maps .eu-sm-slab";
      if (reduceMotion.matches || narrow.matches || !hasWebGL || !document.querySelector(from)) return;
      setFlying(true);
      setBlue(next === "2d");
      // the map left behind goes now, before the move clears its styles
      flight.current = startFlight(
        next,
        () => {
          flight.current = null;
          flushSync(() => setFlying(false));
        },
        setBlue,
      );
    };
    const resize = () => {
      // narrower than a tablet, the map is 2D at once
      if (narrow.matches && flight.current) {
        const stopping = flight.current;
        flight.current = null;
        flushSync(() => setFlying(false));
        stopping.stop();
      }
      setNarrow(narrow.matches);
    };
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
  return (
    <>
      {view === "3d" || flying ? (
        <div className="rc-topo-layer">
          <Suspense fallback={<div className="rc-maps-loading">LOADING TERRAIN…</div>}>
            <TopoView flying={flying} blue={flying && blue} preview={preview} />
          </Suspense>
        </div>
      ) : null}
      {view === "2d" || flying ? <SystemMapView /> : null}
    </>
  );
}

// For the loading screen (js/hex-loader.js): where the 3D map's markers that
// can be seen stand on screen, each with its colour (TOPO_SKIN.original's
// tones), once its terrain is in; null until then, or when 3D isn't showing.
const TONES: Record<string, string> = {
  blue: "#268bd2",
  mint: "#2aa198",
  yellow: "#b58900",
  orange: "#cb4b16",
  violet: "#6c71c4",
  magenta: "#d33682",
};
declare global {
  interface Window {
    rcMarkers?: () => { id: number; x: number; y: number; color: string }[] | null;
    /** Shows a project's 3D card (by its page) as if its marker were
     *  hovered, the map holding still; null lets it go. Returns the
     *  project's name. For js/to-project.js, coming back from its page. */
    rcShowCard?: (page: string | null) => string | null;
  }
}
window.rcMarkers = () => {
  if (document.body.dataset.view !== "3d" || !terrainSettled(150)) return null;
  const spots = [...document.querySelectorAll<HTMLElement>("#project-maps .eu-tm-hotspot")];
  if (!spots.length) return null;
  return spots.flatMap((s, id) => {
    const r = s.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const seen = s.style.opacity !== "0" && x >= 0 && y >= 0 && x <= innerWidth && y <= innerHeight;
    return seen ? [{ id, x, y, color: TONES[s.dataset.tone ?? ""] ?? TONES.blue }] : [];
  });
};

const host = document.getElementById("project-maps");
if (host) {
  createRoot(host).render(
    <StrictMode>
      <ProjectMaps />
    </StrictMode>,
  );
}
