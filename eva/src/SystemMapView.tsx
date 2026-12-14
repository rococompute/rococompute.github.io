import { useEffect, useMemo, useRef, useState } from "react";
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

// 500 px and narrower: a tall rectangle in two columns instead of the
// hexagon, so the map fits a phone's width without scrolling sideways.
// Browser and Agora are the top corners, Soma on the left above the centre,
// Kykeon on the right below it, and solo5-mac and Pantheon the bottom
// corners. Each point is a group's centre in drawing units, the PROJECTS
// plate at 0,0. Soma and Kykeon sit a little further out than the corners
// so the bars from the centre to Browser and Pantheon pass beside them, not
// through them.
// The nodes there are narrower (PHONE_NOTE_WIDTH), their descriptions on
// up to three lines. The rectangle stretches to the height under the page
// header: `reach` (how far the corners sit above and below the centre)
// grows from 300 until the drawing's shape matches the space's, up to
// MAX_REACH, so the map fills the width and the height together.
const PHONE_NOTE_WIDTH = 160;
const CORNER = 88;
const SIDE = 127;
const MIN_REACH = 300;
const MAX_REACH = 560;
const tall = (reach: number): Record<string, { x: number; y: number }> => ({
  browser: { x: -CORNER, y: -reach },
  agora: { x: CORNER, y: -reach },
  soma: { x: -SIDE, y: -reach * 0.4 },
  kykeon: { x: SIDE, y: reach * 0.4 },
  solo5: { x: -CORNER, y: reach },
  pantheon: { x: CORNER, y: reach },
});
const phone = window.matchMedia("(max-width: 500px)");

export default function SystemMapView() {
  const [isPhone, setPhone] = useState(phone.matches);
  useEffect(() => {
    const update = () => setPhone(phone.matches);
    phone.addEventListener("change", update);
    return () => phone.removeEventListener("change", update);
  }, []);

  // the drawing's height grows by twice what reach grows, its width not at
  // all, so one step from the drawn viewBox lands on the space's shape
  const box = useRef<HTMLDivElement>(null);
  const [reach, setReach] = useState(MIN_REACH);
  useEffect(() => {
    const el = box.current;
    if (!el || !isPhone) return;
    const fit = () => {
      const vb = el.querySelector("svg")?.viewBox.baseVal;
      const { width, height } = el.getBoundingClientRect();
      if (!vb?.width || !width || !height) return;
      setReach((r) => {
        const next = Math.min(MAX_REACH, Math.max(MIN_REACH, r + ((height / width) * vb.width - vb.height) / 2));
        return Math.abs(next - r) < 1 ? r : Math.round(next);
      });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isPhone, reach]);

  const groupAt = useMemo(() => (isPhone ? tall(reach) : undefined), [isPhone, reach]);

  return (
    <div className="rc-sysmap" ref={box}>
      <EvaSystemMap
        {...system}
        groupAt={groupAt}
        noteWidth={isPhone ? PHONE_NOTE_WIDTH : 215}
        linkNodes
        headerBand={false}
        aria-label="Rococompute projects as a system map"
      />
    </div>
  );
}
