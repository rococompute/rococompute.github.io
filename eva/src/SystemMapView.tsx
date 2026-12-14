import { EvaSystemMap, type EvaSystemMapData, type SystemMapLink, type SystemMapNode } from "./components/evangelion/system-map";
import { ICONS } from "./icons";
import { project } from "./projects";

// The projects laid out like EVA-UI's Fleet example (systemMapFleet): a hub
// in the centre and six regions round it, one per project, each project its
// region's relay.
const ROLES: Record<string, string> = {
  agora: "RUNTIME",
  kykeon: "AGENTS",
  pantheon: "MARKET",
  soma: "LANGUAGE",
  solo5: "MIRAGEOS",
  browser: "UNGOOGLED CHROMIUM",
};

// Clockwise from the upper right.
const ORDER = ["agora", "kykeon", "pantheon", "solo5", "soma", "browser"];
const PROJECTS = ORDER.map((id) => project(id)!);

const nodes: SystemMapNode[] = [
  { id: "hub", label: "SOFTWARE", kind: "hub", meta: ["CLICK ON A PROJECT TO LEARN MORE!"] },
];
const links: SystemMapLink[] = [];
PROJECTS.forEach((p) => {
  nodes.push({
    id: p.id,
    label: p.name,
    kind: "project",
    group: p.id,
    hub: true,
    status: "ok",
    meta: [p.tagline.toUpperCase()],
    href: p.page,
    icon: ICONS[p.id],
  });
  links.push({ from: "hub", to: p.id, weight: 3 });
});

const system: EvaSystemMapData = {
  layout: "clusters",
  center: "hub",
  nodes,
  links,
  groups: PROJECTS.map((p) => ({ id: p.id, label: ROLES[p.id] })),
};

export default function SystemMapView() {
  return <EvaSystemMap {...system} aria-label="Rococompute projects as a system map" />;
}
