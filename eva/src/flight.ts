// Switching the home page's map between 3D and 2D, the projects travel from
// one to the other. 3D → 2D (flyTo2D):
//   1. every 3D marker turns blue, the 2D map's node colour (TopoView's
//      `blue`, set by main.tsx before this starts);
//   2. all six marker cards show at once, where the 3D map would put each
//      one's card on hover, leader line and all;
//   3. the 3D map fades away and the cards move to their nodes in the 2D map,
//      taking on the nodes' look on the way: blue fill, dark text, green
//      border, the cut corner;
//   4. the nodes show in their place and the rest of the 2D map fades in.
// 2D → 3D is the same played backwards: the rest of the 2D map fades out as
// the nodes become cards, which fly to where the 3D map puts its cards; the
// 3D map (its markers blue) fades in under them; the cards go, and the
// markers take back their own colours.
// It is one timeline, from the 3D map (0) to the 2D map (END), that plays
// either way: switching back midway turns it round where it is. Both maps
// stay up (main.tsx) until it reaches an end.
// The cards are copies in a layer over the page (.rc-flight), built from the
// project data (src/projects.ts, src/icons.ts) the 3D map's cards come from.
// src/site.css has the page's part: <html data-flight> names the step.
import { ICONS } from "./icons";
import { PROJECTS } from "./projects";

// The timeline, in milliseconds from the 3D map
const CARDS_IN = 350; // markers blue, without the cards, until here (525 ms heading for 3D)
const CARDS_ON = 500; // the cards fully shown
const OUT = 1000; // the 3D map starts fading
const FLY = 1350; // the 3D map gone; the cards set off
const LAND = 2200; // the cards on the nodes, which show; the cards give way
const GONE = 2400; // the cards gone
const END = 2650; // the rest of the 2D map in
const TERRAIN_WAIT_MS = 3000; // longest wait for the 3D map's terrain

type Rgba = [number, number, number, number];
type Box = { x: number; y: number; w: number; h: number };
type Node = { box: Box; points: [number, number][]; stroke: number };

interface Card {
  page: string;
  el: HTMLElement;
  body: HTMLElement;
  leader: SVGPathElement;
  /** its size as a 3D card, and its text's */
  size: { w: number; h: number };
  text: { w: number; h: number; left: number; top: number };
}

const root = document.documentElement;
const step = (name: string | null) => {
  if (name) root.dataset.flight = name;
  else delete root.dataset.flight;
};

// TopoView reports its terrain (src/TopoView.tsx), so that flyTo3D aims at
// markers standing on it, not on the flat stand-in before it comes.
let terrainIn = false;
let terrainAt = 0;
/** A 3D map is mounting: its terrain isn't in yet. */
export function terrainReset() {
  terrainIn = false;
}
export function terrainLoaded() {
  terrainIn = true;
  terrainAt = performance.now();
}
/** Whether the 3D map's terrain came at least `ms` ago (its markers stand
 *  on it by then). */
export const terrainSettled = (ms: number) => terrainIn && performance.now() - terrainAt >= ms;

function rgba(css: string): Rgba {
  const m = css.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0, 1];
  return [m[0] ?? 0, m[1] ?? 0, m[2] ?? 0, m[3] ?? 1];
}
const mix = (a: Rgba, b: Rgba, t: number) =>
  `rgba(${a.map((v, i) => (i < 3 ? Math.round(v + (b[i] - v) * t) : +(v + (b[i] - v) * t).toFixed(3))).join(",")})`;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** Where the 3D map puts a marker's card (topo-map.tsx, the hover card):
 *  beside the marker, flipped left past 56% of the width, kept on screen.
 *  Also draws the card's leader line. */
function place(card: Card, hotspot: HTMLElement | undefined, stage: DOMRect): Box | null {
  const r = hotspot?.getBoundingClientRect();
  if (!r) return null;
  const { w: cw, h: ch } = card.size;
  const sx = r.left + r.width / 2 - stage.left;
  const sy = r.top + r.height / 2 - stage.top;
  const { width: w, height: h } = stage;
  const fitsRight = sx + 48 + cw <= w - 14;
  const fitsLeft = sx - 48 - cw >= 14;
  const flipLeft = !fitsRight && fitsLeft ? true : sx > w * 0.56;
  const dx = flipLeft ? -52 : 52;
  const topPad = flipLeft ? 14 : 50; // the view buttons' corner, when they sit over the map
  const dy = sy < topPad + 72 ? 36 : -40;
  const bx = Math.max(14, Math.min(Math.max(14, w - cw - 14), flipLeft ? sx + dx - cw : sx + dx));
  const by = Math.max(topPad, Math.min(h - ch - 14, sy + dy - ch * 0.5));
  const attachX = flipLeft ? bx + cw : bx;
  const attachY = by + ch * 0.5;
  const elbowX = flipLeft ? attachX + 16 : attachX - 16;
  card.leader.setAttribute(
    "d",
    `M ${stage.left + sx} ${stage.top + sy} L ${stage.left + elbowX} ${stage.top + attachY} L ${stage.left + attachX} ${stage.top + attachY}`,
  );
  return { x: stage.left + bx, y: stage.top + by, w: cw, h: ch };
}

/** Each card's 3D place, from the 3D map's hotspots (in PROJECTS's order,
 *  as its markers are). */
function places(cards: Card[]): (Box | null)[] {
  const stage = document.querySelector<HTMLElement>("#project-maps .eu-tm-stage")?.getBoundingClientRect();
  const hotspots = [...document.querySelectorAll<HTMLElement>("#project-maps .eu-tm-hotspot")];
  return cards.map((c, i) => (stage ? place(c, hotspots[i], stage) : null));
}

/** A 2D node's box on screen, its border included, and its outline as
 *  points within that box (0..1), for the card's cut corner. */
function node(page: string): Node | null {
  const shape = document.querySelector<SVGPolygonElement>(`#project-maps a.eu-sm-slab[href="${page}"] .eu-sm-slab-shape`);
  const ctm = shape?.getScreenCTM();
  if (!shape || !ctm) return null;
  const stroke = (parseFloat(getComputedStyle(shape).strokeWidth) || 0) * ctm.a;
  const r = shape.getBoundingClientRect();
  const box = { x: r.left - stroke / 2, y: r.top - stroke / 2, w: r.width + stroke, h: r.height + stroke };
  const points: [number, number][] = [];
  for (let i = 0; i < shape.points.numberOfItems; i++) {
    const p = shape.points.getItem(i).matrixTransform(ctm);
    points.push([(p.x - box.x) / box.w, (p.y - box.y) / box.h]);
  }
  return { box, points, stroke };
}

/** The cards, as 3D cards (blue), measured and not yet shown. */
function build(): { layer: HTMLElement; cards: Card[] } {
  const layer = document.createElement("div");
  layer.className = "rc-maps rc-flight";
  layer.setAttribute("aria-hidden", "true");
  const tm = document.createElement("div");
  tm.className = "eu-tm";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "eu-tm-leader-svg");
  tm.append(svg);
  layer.append(tm);
  const els = PROJECTS.map((p) => {
    const el = document.createElement("div");
    el.className = "eu-tm-callout rc-flight-card";
    el.dataset.tone = "blue";
    el.innerHTML = `<div class="rc-flight-body"><div class="eu-tm-callout-head"><span class="eu-tm-callout-title">${
      ICONS[p.id]
        ? `<svg class="eu-tm-callout-icon" viewBox="0 0 256 256" aria-hidden="true"><path d="${ICONS[p.id]}" fill="currentColor"/></svg>`
        : ""
    }<span class="eu-tm-callout-name"></span></span></div><div class="eu-tm-callout-detail"></div></div>`;
    el.querySelector(".eu-tm-callout-name")!.textContent = p.name;
    el.querySelector(".eu-tm-callout-detail")!.textContent = p.tagline.toUpperCase();
    tm.append(el);
    return el;
  });
  document.body.append(layer);
  const cards = PROJECTS.map((p, i) => {
    const el = els[i];
    const body = el.querySelector<HTMLElement>(".rc-flight-body")!;
    const r = body.getBoundingClientRect();
    // the text keeps this size (whole pixels, rounded up, or it rewraps) as
    // the card changes shape
    const text = { w: Math.ceil(r.width) + 1, h: r.height, left: body.offsetLeft, top: body.offsetTop };
    const leader = document.createElementNS("http://www.w3.org/2000/svg", "path");
    leader.setAttribute("class", "eu-tm-leader-path");
    svg.append(leader);
    return { page: p.page, el, body, leader, size: { w: el.offsetWidth, h: el.offsetHeight }, text };
  });
  for (const c of cards) c.body.style.width = `${c.text.w}px`;
  return { layer, cards };
}

/** The two looks a card moves between: a 3D card's and a 2D node's. */
function looks(card: HTMLElement) {
  const look = getComputedStyle(card);
  const name = card.querySelector(".eu-tm-callout-name");
  const detail = card.querySelector(".eu-tm-callout-detail");
  return {
    bg: rgba(look.backgroundColor),
    border: rgba(look.borderTopColor),
    borderW: parseFloat(look.borderTopWidth) || 1,
    name: rgba(name ? getComputedStyle(name).color : "rgb(38,139,210)"),
    detail: rgba(detail ? getComputedStyle(detail).color : "rgb(131,148,150)"),
    // the 2D map's node colours (src/site.css, .rc-maps .eu-sysmap)
    nodeBg: rgba("rgb(38,139,210)"),
    nodeBorder: rgba("rgb(133,153,0)"),
    nodeText: rgba("rgb(36,39,45)"),
  };
}
type Looks = ReturnType<typeof looks>;

/** Draws a card `u` of the way from its 3D card (0) to its 2D node (1). */
function draw(c: Card, u: number, from: Box, to: Node, l: Looks) {
  const b = { x: lerp(from.x, to.box.x, u), y: lerp(from.y, to.box.y, u), w: lerp(from.w, to.box.w, u), h: lerp(from.h, to.box.h, u) };
  const s = c.el.style;
  s.transform = `translate(${b.x}px, ${b.y}px)`;
  s.width = `${b.w}px`;
  s.height = `${b.h}px`;
  s.backgroundColor = mix(l.bg, l.nodeBg, u);
  s.borderColor = mix(l.border, l.nodeBorder, u);
  s.borderWidth = `${lerp(l.borderW, to.stroke, u)}px`;
  s.setProperty("--rc-tone", mix(l.name, l.nodeText, u));
  s.setProperty("--rc-detail", mix(l.detail, l.nodeText, u));
  // the node's outline, from the card's square corners (each point at its
  // nearest corner) to its own
  s.clipPath = `polygon(${to.points
    .map(([px, py]) => `${(lerp(Math.round(px), px, u) * 100).toFixed(2)}% ${(lerp(Math.round(py), py, u) * 100).toFixed(2)}%`)
    .join(",")})`;
  // the text drifts to the middle, where the node's text is
  const t = c.text;
  c.body.style.transform = `translate(${(u * ((b.w - t.w) / 2 - t.left)).toFixed(1)}px, ${(u * ((b.h - t.h) / 2 - t.top)).toFixed(1)}px)`;
}

/** A card in its plain 3D look, at `box`. */
function plain(c: Card, box: Box) {
  const s = c.el.style;
  for (const p of ["width", "height", "background-color", "border-color", "border-width", "--rc-tone", "--rc-detail", "clip-path"]) s.removeProperty(p);
  c.body.style.removeProperty("transform");
  s.transform = `translate(${box.x}px, ${box.y}px)`;
}

const clamp = (v: number) => Math.max(0, Math.min(1, v));

export type View = "2d" | "3d";
export interface Flight {
  /** Head for this map from wherever the move is. */
  toward(view: View): void;
  /** Stop and clear away, wherever it is. */
  stop(): void;
}

/**
 * Starts the move to `target` from the map now showing. `done` is called
 * with the map it ends on, and must let the other one go at once (before
 * the next frame), as the move's styles are cleared right after.
 */
export function startFlight(target: View, done: (view: View) => void): Flight {
  let t = target === "2d" ? 0 : END;
  let dir = target === "2d" ? 1 : -1;
  let last = performance.now();
  let waited = 0;
  let raf = 0;
  const { layer, cards } = build();
  const l = looks(cards[0].el);
  const maps = document.getElementById("project-maps");
  let lastPlaces: (Box | null)[] = cards.map(() => null);
  let lastNodes: (Node | null)[] = cards.map(() => null);
  if (target === "3d") terrainReset();
  step("on");

  const ready3d = () => terrainSettled(150) && Boolean(document.querySelector("#project-maps .eu-tm-hotspot"));
  const ready2d = () => Boolean(document.querySelector("#project-maps .eu-sm-slab"));

  const apply = () => {
    const cardsOp = clamp((t - CARDS_IN) / (CARDS_ON - CARDS_IN)) * (1 - clamp((t - LAND) / (GONE - LAND)));
    const leadersOp = clamp((t - CARDS_IN) / (CARDS_ON - CARDS_IN)) * (1 - clamp((t - OUT) / (FLY - OUT)));
    layer.style.setProperty("--rc-cards", String(cardsOp));
    layer.style.setProperty("--rc-leaders", String(leadersOp));
    maps?.style.setProperty("--rc-topo", String(1 - clamp((t - OUT) / (FLY - OUT))));
    maps?.style.setProperty("--rc-nodes", t >= LAND ? "1" : "0");
    maps?.style.setProperty("--rc-rest", String(clamp((t - LAND) / (END - LAND))));
    const u = t <= FLY ? 0 : t >= LAND ? 1 : ease((t - FLY) / (LAND - FLY));
    const now = places(cards);
    cards.forEach((c, i) => {
      const n = node(c.page) ?? lastNodes[i];
      lastNodes[i] = n;
      const p = now[i] ?? lastPlaces[i];
      lastPlaces[i] = p;
      if (u === 0 && p) plain(c, p);
      else if (n) draw(c, u, p ?? n.box, n, l);
    });
  };

  // The map left behind goes first (main.tsx, synchronously), then the
  // move's styles: cleared first, they would show that map again, whole,
  // over the new one for a frame.
  const finish = (view: View) => {
    cancelAnimationFrame(raf);
    done(view);
    clear();
  };
  const clear = () => {
    layer.remove();
    maps?.style.removeProperty("--rc-nodes");
    maps?.style.removeProperty("--rc-rest");
    maps?.style.removeProperty("--rc-topo");
    step(null);
  };

  const tick = (now: number) => {
    const dt = Math.min(100, now - last);
    last = now;
    // heading for 3D, the markers stay blue (cards gone) half as long again
    // before their colours come back
    const rate = dir < 0 && t <= CARDS_IN ? 1 / 1.5 : 1;
    let next = t + dir * dt * rate;
    // the cards fly only to a map that is up: the 2D map's nodes, or the
    // 3D map's markers on their terrain (waiting for it, up to a point)
    if (dir > 0 && t <= FLY && next > FLY && !ready2d()) next = FLY;
    if (dir < 0 && t >= LAND && next < LAND && !ready3d() && (waited += dt) < TERRAIN_WAIT_MS) next = LAND;
    t = Math.max(0, Math.min(END, next));
    apply();
    if (dir > 0 && t >= END) return finish("2d");
    if (dir < 0 && t <= 0) return finish("3d");
    raf = requestAnimationFrame(tick);
  };
  apply();
  raf = requestAnimationFrame(tick);

  return {
    toward(view) {
      dir = view === "2d" ? 1 : -1;
      waited = 0;
    },
    stop() {
      cancelAnimationFrame(raf);
      clear();
    },
  };
}
