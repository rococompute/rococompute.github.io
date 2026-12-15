import { useState } from "react";
import { markerScreens, terrainLoaded, terrainReset } from "./flight";
import { EvaTopoMap, type EvaTopoMarker, type TopoSurface, type TopoTerrainFeature } from "./components/evangelion/topo-map";
import { ICONS } from "./icons";
import { takeNewTerrain } from "./new-terrain";
import { PROJECTS } from "./projects";

// The terrain is one of four EVA-UI's Topographic Map docs preview offers
// (all but its flat plane), chosen at random each time the map mounts (each
// page load, and each switch back to 3D). Himalayas, Hakone and Mt. Fuji are
// real elevation, fetched as Terrarium tiles from AWS's open elevation
// dataset; Tokyo-3 is the docs' procedural caldera. Come from the home
// page's own "Rococompute" link, it's one made up for the visit instead
// (src/new-terrain.ts).
const TOKYO3_FEATURES: TopoTerrainFeature[] = [
  { kind: "caldera", x: 0.02, z: 0.04, height: 1120, radius: 0.44, rim: 0.3 },
  { kind: "ridge", x: -0.1, z: -0.68, height: 1240, radius: 0.42, angle: 14, aspect: 3 },
  { kind: "peak", x: 0.62, z: -0.22, height: 1360, radius: 0.36 },
  { kind: "basin", x: -0.54, z: 0.44, height: 680, radius: 0.36 },
  { kind: "ridge", x: 0.48, z: 0.58, height: 980, radius: 0.34, angle: -26, aspect: 2.5 },
];

const TERRAINS: Record<string, TopoSurface> = {
  himalayas: { type: "geo", lat: 27.9881, lng: 86.925, radiusKm: 14 },
  tokyo3: { type: "custom", seed: 3, radiusKm: 10, range: [0, 1850], roughness: 0.56, octaves: 5, features: TOKYO3_FEATURES },
  hakone: { type: "geo", lat: 35.2324, lng: 139.0246, radiusKm: 9 },
  fuji: { type: "geo", lat: 35.3606, lng: 138.7274, radiusKm: 12 },
};

// The projects' markers, the same on every terrain: hover for the one-line
// description, click to pin it, then click the pinned card to open the
// project's page. Their colours are in src/projects.ts.
const SITES: Record<string, { x: number; z: number }> = {
  agora: { x: -0.42, z: -0.38 },
  market: { x: -0.7, z: 0.18 },
  kykeon: { x: 0.12, z: -0.05 },
  browser: { x: 0.55, z: -0.5 },
  solo5: { x: 0.48, z: 0.48 },
  soma: { x: -0.12, z: 0.62 },
};

const markers: EvaTopoMarker[] = PROJECTS.map((p) => ({
  id: p.id,
  label: p.name,
  detail: p.tagline.toUpperCase(),
  x: SITES[p.id].x,
  z: SITES[p.id].z,
  tone: p.tone,
  icon: ICONS[p.id],
  href: p.page,
}));

const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** `flying`: the page is moving between the maps (src/flight.ts), and the
 *  map doesn't turn; `blue`: every marker is blue (heading for 2D);
 *  `preview`: this project's card shows as if hovered, the map holding
 *  still (coming back from its page, js/to-project.js). */
export default function TopoView({
  flying = false,
  blue = false,
  preview = null,
}: {
  flying?: boolean;
  blue?: boolean;
  preview?: string | null;
}) {
  const [terrain] = useState(() => {
    terrainReset();
    const made = takeNewTerrain();
    if (made) return { id: "made-up", surface: made };
    const ids = Object.keys(TERRAINS);
    const id = ids[Math.floor(Math.random() * ids.length)];
    return { id, surface: TERRAINS[id] };
  });
  return (
    <EvaTopoMap
      key={terrain.id}
      surface={terrain.surface}
      // 80% of the largest contour step on any terrain. The largest is the
      // range / 4 (the fewest bands the map draws); 80% of that is range / 5.
      contourLevels={5}
      markers={markers}
      controls
      fullscreen={false}
      autoRotate={still || flying || preview ? false : 3}
      previewMarkerId={preview}
      markerTone={blue ? "blue" : undefined}
      onSurfaceLoad={terrainLoaded}
      markerScreens={markerScreens}
      height="auto"
      wheelZoom
      // a marker's card stays a second after the pointer leaves, so the
      // pointer can get onto it, and stays while the pointer is on it
      tooltipLinger={1000}
      controlsPortal={document.getElementById("map-views")}
      ariaLabel="Rococompute projects as markers on a topographic map"
    />
  );
}
