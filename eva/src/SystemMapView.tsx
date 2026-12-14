import { EvaSystemMap, type EvaSystemMapData, type SystemMapLink, type SystemMapNode } from "./components/evangelion/system-map";
import { project } from "./projects";

// The projects laid out like EVA-UI's Fleet example (systemMapFleet): a hub
// in the centre and six regions round it, one per project, each project its
// region's relay.
const ROLES: Record<string, string> = {
  agora: "RUNTIME",
  kykeon: "AGENTS",
  pantheon: "MARKET",
  soma: "LANGUAGE",
  solo5: "HVF",
  browser: "BROWSERS",
};

// Clockwise from the upper right. The lower-left slot takes the shortest
// region label: its bar comes in under the label's end.
const ORDER = ["agora", "kykeon", "pantheon", "solo5", "soma", "browser"];
const PROJECTS = ORDER.map((id) => project(id)!);

const nodes: SystemMapNode[] = [
  { id: "hub", label: "ROCOCOMPUTE", kind: "hub", meta: ["SITE : ROCOCOMPUTE.GITHUB.IO"] },
];
const links: SystemMapLink[] = [];
PROJECTS.forEach((p, i) => {
  nodes.push({
    id: p.id,
    label: p.name,
    code: String(i + 1),
    kind: "project",
    group: p.id,
    hub: true,
    status: "ok",
    meta: [p.tagline.toUpperCase()],
  });
  links.push({ from: "hub", to: p.id, weight: 3 });
});

const system: EvaSystemMapData = {
  layout: "clusters",
  center: "hub",
  nodes,
  links,
  groups: PROJECTS.map((p, i) => ({ id: p.id, label: ROLES[p.id], code: `R${i + 1}` })),
  plate: { code: "RC-06", lines: ["SITE : ROCOCOMPUTE", `PROJECTS : ${PROJECTS.length}`] },
};

export default function SystemMapView() {
  return <EvaSystemMap {...system} aria-label="Rococompute projects as a system map" />;
}
