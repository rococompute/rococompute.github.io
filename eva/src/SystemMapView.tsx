import { useEffect, useState } from "react";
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
  { id: "hub", label: "PROJECTS", kind: "hub", meta: ["CLICK ON A NODE TO LEARN MORE"] },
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
    note: p.tagline,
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

// What the clicked node shows, as page headings over the top of the map
// (src/site.css hides the map's own SVG file block): its name as an h2 with
// a project's Phosphor icon after it, and a project's link, or the centre's
// description as an h3. A project's description is in its node instead.
const INFO: Record<string, { title: string; description?: string; href?: string; icon?: string }> = {
  hub: { title: "PROJECTS", description: "Click on a node to learn more" },
  ...Object.fromEntries(PROJECTS.map((p) => [p.id, { title: p.name, href: p.page, icon: ICONS[p.id] }])),
};

// 500 px and narrower: a tall rectangle in two columns instead of the
// hexagon, so the map fits a phone's width without scrolling sideways.
// Browser and Agora are the top corners, Soma on the left above the centre,
// Kykeon on the right below it, and solo5-mac and Pantheon the bottom
// corners. Each point is a group's centre in drawing units, the PROJECTS
// plate at 0,0. Soma and Kykeon sit a little further out than the corners
// so the bars from the centre to Browser and Pantheon pass beside them, not
// through them.
// The nodes there are narrower (PHONE_NOTE_WIDTH), their descriptions on
// up to three lines.
const PHONE_NOTE_WIDTH = 160;
const CORNER = 88;
const SIDE = 127;
const TALL: Record<string, { x: number; y: number }> = {
  browser: { x: -CORNER, y: -300 },
  agora: { x: CORNER, y: -300 },
  soma: { x: -SIDE, y: -120 },
  kykeon: { x: SIDE, y: 120 },
  solo5: { x: -CORNER, y: 300 },
  pantheon: { x: CORNER, y: 300 },
};
const phone = window.matchMedia("(max-width: 500px)");

export default function SystemMapView() {
  const [selected, setSelected] = useState<string | null>(null);
  const [isPhone, setPhone] = useState(phone.matches);
  useEffect(() => {
    const update = () => setPhone(phone.matches);
    phone.addEventListener("change", update);
    return () => phone.removeEventListener("change", update);
  }, []);
  const info = selected ? INFO[selected] : undefined;
  return (
    <div className="rc-sysmap">
      <EvaSystemMap
        {...system}
        groupAt={isPhone ? TALL : undefined}
        noteWidth={isPhone ? PHONE_NOTE_WIDTH : 215}
        onSelect={(node) => setSelected(node?.id ?? null)}
        aria-label="Rococompute projects as a system map"
      />
      {info ? (
        <div className="rc-sysmap-info" aria-live="polite">
          <h2>
            {info.title}
            {info.icon ? (
              <svg className="rc-sysmap-icon" viewBox="0 0 256 256" aria-hidden="true">
                <path d={info.icon} />
              </svg>
            ) : null}
          </h2>
          {info.description ? <h3>{info.description}</h3> : null}
          {info.href ? <a href={info.href}>Click here to learn more</a> : null}
        </div>
      ) : null}
    </div>
  );
}
