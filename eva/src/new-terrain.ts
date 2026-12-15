// "Rococompute" on the home page (its own link) reloads the page, the
// loading screen and all, and the 3D map comes back on a terrain made up
// for the visit: EVA-UI's procedural terrain from a random seed, with a
// handful of landforms (calderas, ridges, peaks, basins, plateaus) placed
// at random, in place of one of src/TopoView.tsx's four. The click leaves a
// mark in sessionStorage for the page it loads; that page takes it at once.
import type { TopoSurface, TopoTerrainFeature, TopoTerrainFeatureKind } from "./components/evangelion/topo-map";

const KEY = "rc-new-terrain";

let asked = false;
try {
  asked = sessionStorage.getItem(KEY) !== null;
  sessionStorage.removeItem(KEY);
} catch {
  // no sessionStorage: the usual terrains
}

document.querySelector<HTMLAnchorElement>(".home-header h1 a")?.addEventListener("click", (e) => {
  // a new tab or window is just the page
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  try {
    sessionStorage.setItem(KEY, "");
  } catch {
    // the page reloads as usual
  }
});

const between = (lo: number, hi: number) => lo + Math.random() * (hi - lo);
const KINDS: TopoTerrainFeatureKind[] = ["caldera", "ridge", "peak", "basin", "plateau"];

function madeUp(): TopoSurface {
  const features: TopoTerrainFeature[] = [];
  const count = 3 + Math.floor(Math.random() * 4);
  for (let i = 0; i < count; i++) {
    features.push({
      kind: KINDS[Math.floor(Math.random() * KINDS.length)],
      x: between(-0.75, 0.75),
      z: between(-0.75, 0.75),
      // heights as a share of the range (EVA-UI reads <= 1.5 so)
      height: between(0.35, 0.8),
      radius: between(0.22, 0.46),
      angle: between(-90, 90),
      aspect: between(1.8, 3.4),
      rim: between(0.22, 0.4),
    });
  }
  return {
    type: "custom",
    seed: 1 + Math.floor(Math.random() * 1_000_000),
    radiusKm: Math.round(between(8, 14)),
    range: [0, Math.round(between(1400, 2600))],
    roughness: between(0.4, 0.66),
    octaves: 5,
    features,
  };
}

// made once: React may ask twice for the same mount (StrictMode in
// development); later mounts (switching back to 3D) get the usual terrains
let surface = asked ? madeUp() : null;

/** The made-up terrain, if this visit came from the click and the 3D map
 *  hasn't had it yet; otherwise null. */
export function takeNewTerrain(): TopoSurface | null {
  const s = surface;
  if (s) setTimeout(() => (surface = null));
  return s;
}
