import { EvaTopoMap, type EvaTopoMarker, type TopoTerrainFeature } from "./components/evangelion/topo-map";
import { ICONS } from "./icons";
import { PROJECTS } from "./projects";

// Each project is a peak in one procedural landscape, with its marker on top:
// hover for its one-line description, click to pin it, then click the pinned
// card to open the project's page.
const SITES: Record<string, { x: number; z: number; height: number; tone: EvaTopoMarker["tone"] }> = {
  agora: { x: -0.42, z: -0.38, height: 0.62, tone: "blue" },
  pantheon: { x: -0.7, z: 0.18, height: 0.42, tone: "blue" },
  kykeon: { x: 0.12, z: -0.05, height: 0.9, tone: "mint" },
  browser: { x: 0.55, z: -0.5, height: 0.5, tone: "mint" },
  solo5: { x: 0.48, z: 0.48, height: 0.7, tone: "yellow" },
  soma: { x: -0.12, z: 0.62, height: 0.55, tone: "yellow" },
};

const features: TopoTerrainFeature[] = PROJECTS.map((p) => ({
  kind: "peak",
  x: SITES[p.id].x,
  z: SITES[p.id].z,
  height: SITES[p.id].height,
  radius: 0.32,
}));

const markers: EvaTopoMarker[] = PROJECTS.map((p) => ({
  id: p.id,
  label: p.name,
  detail: p.tagline.toUpperCase(),
  x: SITES[p.id].x,
  z: SITES[p.id].z,
  tone: SITES[p.id].tone,
  icon: ICONS[p.id],
  href: p.page,
}));

// Contours at the largest step the map honours: it draws span / step bands,
// clamped to 4..64, so on this 0-1600 m range a step of 400 m gives the
// fewest bands (4); anything larger draws the same.
const RANGE: [number, number] = [0, 1600];
const MAX_STEP = (RANGE[1] - RANGE[0]) / 4;

const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function TopoView() {
  return (
    <EvaTopoMap
      surface={{ type: "custom", seed: 7, roughness: 0.16, octaves: 3, range: RANGE, features }}
      step={MAX_STEP}
      markers={markers}
      controls
      fullscreen={false}
      autoRotate={still ? false : 3}
      height="auto"
      wheelZoom
      controlsPortal={document.getElementById("map-views")}
      ariaLabel="Rococompute projects as peaks on a topographic map"
    />
  );
}
