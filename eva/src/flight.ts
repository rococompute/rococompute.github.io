// Switching the home page's map between 3D and 2D, the projects travel from
// one to the other. 3D → 2D (flyTo2D):
//   1. every 3D marker turns blue, the 2D map's node colour (TopoView's
//      `blue`, set by main.tsx before this starts);
//   2. all six marker cards show at once, where the 3D map would put each
//      one's card on hover, leader line and all;
//   3. the 3D map fades away as the cards, where they are, take the 2D map's
//      node form: its size, cut corner, blue fill, dark text, green
//      border, and its text (the icon and name growing into the node's,
//      centred, the detail line giving way to the node's note); then they
//      move to their nodes;
//   4. the nodes show in their place and the rest of the 2D map fades in.
// 2D → 3D runs the other way, also changing shape before moving: the rest
// of the 2D map fades out; the nodes, where they are, take a card's shape
// (still blue); the cards fly to where the 3D map puts its cards, taking a
// card's colours on the way, each its own marker's (src/projects.ts), the
// 3D map, its markers in their own colours, fading in under them as they
// arrive; the leader lines show, and the cards go.
// It is one timeline, from the 3D map (0) to the 2D map (END), that plays
// either way: switching back midway turns it round where it is. Only the
// cards' part differs by direction (`toNodes`, chosen at either end, where
// the cards are nodes or not shown), so that turning round retraces it. Both maps stay up (main.tsx) until it
// reaches an end.
// The cards are copies in a layer over the page (.rc-flight), built from the
// project data (src/projects.ts, src/icons.ts) the 3D map's cards come from.
// src/site.css has the page's part: <html data-flight> names the step.
import { ICONS } from "./icons";
import { PROJECTS } from "./projects";

// The timeline, in milliseconds from the 3D map
const CARDS_IN = 350; // markers blue, without the cards, until here (heading for 2D; heading for 3D, it ends here)
const CARDS_ON = 500; // the cards fully shown
const OUT = 1000; // the 3D map starts fading, the cards taking the nodes' form
const FLY = 1350; // the 3D map gone, the cards in the nodes' form; they set off
const LAND = 2200; // the cards on the nodes, which show; the cards give way
const GONE = 2400; // the cards gone
const END = 2650; // the rest of the 2D map in
// heading for 3D (the cards' part, read backwards):
const RESHAPE = 1850; // the nodes become cards from LAND to here, then fly
const LEADERS = 750; // the cards in their 3D places at OUT; the leaders in by here
const TOPO_UNSEEN = 0.004; // the 3D layer's least opacity, below what shows
const TERRAIN_WAIT_MS = 3000; // longest wait for the 3D map's terrain

type Rgba = [number, number, number, number];
type Box = { x: number; y: number; w: number; h: number };
/** A node's text, from its box's top left, as the card's text becomes it:
 *  its icon, its name (and the name's size in pixels), and its note's lines
 *  (copied into the card) and their bounds. */
type NodeText = {
  icon: Box | null;
  name: Box | null;
  nameFs: number;
  note: Box | null;
  notes: SVGTextElement[];
  ctm: DOMMatrix;
};
type Node = { box: Box; points: [number, number][]; stroke: number; text: NodeText };

interface Card {
  id: string;
  page: string;
  tone: string;
  /** its own marker's colours as a 3D card: border, and name */
  own: { border: Rgba; name: Rgba };
  el: HTMLElement;
  body: HTMLElement;
  leader: SVGPathElement;
  /** its size as a 3D card, and its text's */
  size: { w: number; h: number };
  text: { w: number; h: number; left: number; top: number };
  /** the parts of its text that become the node's, where they sit in the
   *  3D card (from its top left), and the name's size in pixels and width
   *  with the node's letter-spacing */
  parts: { icon: SVGSVGElement | null; name: HTMLElement; detail: HTMLElement };
  at: { icon: Box | null; name: Box; detail: Box };
  nameFs: number;
  nameW: number;
  /** the node's note, copied in as the card's detail gives way to it */
  note: SVGSVGElement;
  noteG: SVGGElement;
  noted: boolean;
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
  markerScreens.clear();
}

/** Where each 3D marker (by project id) projects on the 3D map's stage, in
 *  sight or not: the map fills it each frame (topo-map.tsx, markerScreens).
 *  Its hotspots only follow the markers in sight, so a card aimed at a
 *  marker out of view would aim at wherever its hotspot was left. */
export const markerScreens = new Map<string, { x: number; y: number; behind: boolean }>();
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
 *  Also draws the card's leader line, to the marker even out of view (the
 *  card then on the edge nearest it). */
function place(card: Card, stage: DOMRect): Box | null {
  const at = markerScreens.get(card.id);
  if (!at) return null;
  const { width: w, height: h } = stage;
  let sx = at.x;
  let sy = at.y;
  if (at.behind) {
    // behind the camera, its projection points away from it: turned round,
    // well past the stage's edge that way
    const dx = w / 2 - sx;
    const dy = h / 2 - sy;
    const far = (2 * Math.max(w, h)) / Math.max(1, Math.hypot(dx, dy));
    sx = w / 2 + dx * far;
    sy = h / 2 + dy * far;
  }
  const { w: cw, h: ch } = card.size;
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

/** Each card's 3D place, from where the 3D map's markers project. */
function places(cards: Card[]): (Box | null)[] {
  const stage = document.querySelector<HTMLElement>("#project-maps .eu-tm-stage")?.getBoundingClientRect();
  return cards.map((c) => (stage ? place(c, stage) : null));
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
  return { box, points, stroke, text: nodeText(shape, ctm, box) };
}

function nodeText(shape: SVGPolygonElement, ctm: DOMMatrix, box: Box): NodeText {
  const slab = shape.parentElement!;
  const rel = (r: DOMRect): Box => ({ x: r.left - box.x, y: r.top - box.y, w: r.width, h: r.height });
  const label = slab.querySelector<SVGTextElement>("text.eu-sm-slab-label");
  // the icon's own square (system-map.tsx: translate, then scale from 256),
  // not its glyph's bounds, to match the card's icon box
  const iconPath = slab.querySelector<SVGGraphicsElement>(".eu-sm-slab-icon");
  let icon: Box | null = null;
  const m = iconPath?.transform.baseVal.consolidate()?.matrix;
  if (m) {
    const o = new DOMPoint(m.e, m.f).matrixTransform(ctm);
    const size = m.a * 256 * ctm.a;
    icon = { x: o.x - box.x, y: o.y - box.y, w: size, h: size };
  }
  const notes = [...slab.querySelectorAll<SVGTextElement>("text.eu-sm-slab-note")];
  let note: Box | null = null;
  for (const n of notes) {
    const r = rel(n.getBoundingClientRect());
    note = note
      ? (() => {
          const x = Math.min(note.x, r.x);
          const y = Math.min(note.y, r.y);
          return { x, y, w: Math.max(note.x + note.w, r.x + r.w) - x, h: Math.max(note.y + note.h, r.y + r.h) - y };
        })()
      : r;
  }
  return {
    icon,
    name: label ? rel(label.getBoundingClientRect()) : null,
    nameFs: label ? (parseFloat(getComputedStyle(label).fontSize) || 0) * ctm.a : 0,
    note,
    notes,
    ctm,
  };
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
    const note = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    note.setAttribute("class", "rc-flight-note");
    const noteG = document.createElementNS("http://www.w3.org/2000/svg", "g");
    note.append(noteG);
    el.append(note);
    const parts = {
      icon: el.querySelector<SVGSVGElement>(".eu-tm-callout-icon"),
      name: el.querySelector<HTMLElement>(".eu-tm-callout-name")!,
      detail: el.querySelector<HTMLElement>(".eu-tm-callout-detail")!,
    };
    el.dataset.tone = p.tone;
    const name = el.querySelector(".eu-tm-callout-name");
    const own = { border: rgba(getComputedStyle(el).borderTopColor), name: rgba(name ? getComputedStyle(name).color : "rgb(127,187,179)") };
    el.dataset.tone = "blue";
    const zero = { x: 0, y: 0, w: 0, h: 0 };
    return {
      id: p.id,
      page: p.page,
      tone: p.tone,
      own,
      el,
      body,
      leader,
      size: { w: el.offsetWidth, h: el.offsetHeight },
      text,
      parts,
      at: { icon: null, name: zero, detail: zero },
      nameFs: 12,
      nameW: 0,
      note,
      noteG,
      noted: false,
    };
  });
  for (const c of cards) c.body.style.width = `${c.text.w}px`;
  for (const c of cards) {
    const r = c.el.getBoundingClientRect();
    const at = (e: Element): Box => {
      const q = e.getBoundingClientRect();
      return { x: q.left - r.left, y: q.top - r.top, w: q.width, h: q.height };
    };
    const { icon, name, detail } = c.parts;
    c.at = { icon: icon ? at(icon) : null, name: at(name), detail: at(detail) };
    c.nameFs = parseFloat(getComputedStyle(name).fontSize) || 12;
    // its width with the node's letter-spacing (system-map: 0.04em)
    name.style.letterSpacing = "0.04em";
    c.nameW = name.getBoundingClientRect().width;
    name.style.removeProperty("letter-spacing");
  }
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
    name: rgba(name ? getComputedStyle(name).color : "rgb(127,187,179)"),
    detail: rgba(detail ? getComputedStyle(detail).color : "rgb(157,169,160)"),
    // the 2D map's node colours (src/site.css, .rc-maps .eu-sysmap)
    nodeBg: rgba("rgb(127,187,179)"),
    nodeBorder: rgba("rgb(167,192,128)"),
    nodeText: rgba("rgb(51,60,67)"),
  };
}
type Looks = ReturnType<typeof looks>;

/** Draws a card in a 3D card's shape (`k` 0) or a 2D node's (1), in a 3D
 *  card's colours (`col` 0: blue, or its marker's if `own`) or a node's (1),
 *  and `u` of the way from its 3D card's place (0) to its node's (1), by
 *  their middles. */
function draw(c: Card, k: number, col: number, own: boolean, u: number, from: Box, to: Node, l: Looks) {
  const w = lerp(from.w, to.box.w, k);
  const h = lerp(from.h, to.box.h, k);
  const b = {
    x: lerp(from.x + from.w / 2, to.box.x + to.box.w / 2, u) - w / 2,
    y: lerp(from.y + from.h / 2, to.box.y + to.box.h / 2, u) - h / 2,
    w,
    h,
  };
  const s = c.el.style;
  s.transform = `translate(${b.x}px, ${b.y}px)`;
  s.width = `${b.w}px`;
  s.height = `${b.h}px`;
  s.backgroundColor = mix(l.bg, l.nodeBg, col);
  s.borderColor = mix(own ? c.own.border : l.border, l.nodeBorder, col);
  s.borderWidth = `${lerp(l.borderW, to.stroke, col)}px`;
  s.setProperty("--rc-tone", mix(own ? c.own.name : l.name, l.nodeText, col));
  s.setProperty("--rc-detail", mix(l.detail, l.nodeText, col));
  // the node's outline, from the card's square corners (each point at its
  // nearest corner) to its own
  s.clipPath = `polygon(${to.points
    .map(([px, py]) => `${(lerp(Math.round(px), px, k) * 100).toFixed(2)}% ${(lerp(Math.round(py), py, k) * 100).toFixed(2)}%`)
    .join(",")})`;
  text(c, k, b, to, lerp(l.borderW, to.stroke, col));
}

/** A card in its plain 3D look, blue or its marker's colour, at `box`. */
function plain(c: Card, box: Box, own: boolean) {
  c.el.dataset.tone = own ? c.tone : "blue";
  const s = c.el.style;
  for (const p of ["width", "height", "background-color", "border-color", "border-width", "--rc-tone", "--rc-detail", "clip-path"]) s.removeProperty(p);
  s.transform = `translate(${box.x}px, ${box.y}px)`;
  text(c, 0);
}

/** The card's text `k` of the way from a 3D card's (0) to its node's (1),
 *  in the card's box `b` (border `bw`): the icon and name move and grow to
 *  the node's, centred, and the detail line gives way to the node's note. */
function text(c: Card, k: number, b?: Box, to?: Node, bw = 0) {
  const { icon, name, detail } = c.parts;
  const T = to?.text;
  if (k === 0 || !b || !T) {
    for (const e of [icon, name, detail]) e?.style.removeProperty("transform");
    name.style.removeProperty("letter-spacing");
    detail.style.removeProperty("opacity");
    c.note.style.opacity = "0";
    return;
  }
  const box = to.box;
  // the node's text sits in its box as the card's (now `b`) will, middle
  // to middle
  const dx = (b.w - box.w) / 2;
  const dy = (b.h - box.h) / 2;
  const move = (e: HTMLElement | SVGSVGElement, from: Box, goal: Box, scale: number, w1 = from.w) => {
    const s = lerp(1, scale, k);
    const w = lerp(from.w, w1, k) * s;
    const h = from.h * s;
    const cx = lerp(from.x + from.w / 2, goal.x + dx + goal.w / 2, k);
    const cy = lerp(from.y + from.h / 2, goal.y + dy + goal.h / 2, k);
    e.style.transform = `translate(${(cx - w / 2 - from.x).toFixed(2)}px, ${(cy - h / 2 - from.y).toFixed(2)}px) scale(${s.toFixed(4)})`;
  };
  if (icon && c.at.icon && T.icon) move(icon, c.at.icon, T.icon, T.icon.h / c.at.icon.h);
  if (T.name && T.nameFs) {
    const scale = T.nameFs / c.nameFs;
    name.style.letterSpacing = `${lerp(0.08, 0.04, k).toFixed(4)}em`;
    move(name, c.at.name, T.name, scale, c.nameW);
  }
  if (T.note) move(detail, c.at.detail, T.note, 1);
  detail.style.opacity = String(1 - k);
  // the note, copied once, placed as the node's is in its box
  if (!c.noted && T.notes.length) {
    c.noted = true;
    for (const n of T.notes) {
      const copy = n.cloneNode(true) as SVGTextElement;
      const look = getComputedStyle(n);
      copy.removeAttribute("class");
      copy.style.font = look.font;
      copy.style.letterSpacing = look.letterSpacing;
      copy.style.fill = "var(--rc-detail)";
      c.noteG.append(copy);
    }
  }
  const m = T.ctm;
  c.note.style.left = c.note.style.top = `${-bw}px`;
  c.noteG.setAttribute("transform", `matrix(${m.a} ${m.b} ${m.c} ${m.d} ${m.e - box.x + dx} ${m.f - box.y + dy})`);
  c.note.style.opacity = String(0.8 * k);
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
 * the next frame), as the move's styles are cleared right after. `blue` is
 * told whether the 3D map's markers are to be blue (as the cards are, as
 * they head for the 2D map's nodes) or in their own colours (as the cards
 * become, heading for 3D), whenever that changes.
 */
export function startFlight(target: View, done: (view: View) => void, blue: (on: boolean) => void): Flight {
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

  const ready3d = () => terrainSettled(150) && markerScreens.size > 0;
  const ready2d = () => Boolean(document.querySelector("#project-maps .eu-sm-slab"));

  // the cards' part as heading for 2D (reshaping and recolouring at their
  // 3D places, blue, then flying) or for 3D (reshaping at the nodes, then
  // flying as they take their markers' colours); it turns to the way it
  // heads only at either end, where the two agree or the cards aren't
  // shown, so turning round midway retraces it
  let toNodes = target === "2d";
  const span = (a: number, b: number) => (t <= a ? 0 : t >= b ? 1 : ease((t - a) / (b - a)));

  const apply = () => {
    if ((t <= CARDS_IN || t >= LAND) && toNodes !== dir > 0) {
      toNodes = dir > 0;
      blue(toNodes);
    }
    const cardsOp = clamp((t - CARDS_IN) / (CARDS_ON - CARDS_IN)) * (1 - clamp((t - LAND) / (GONE - LAND)));
    const leadersOp =
      clamp((t - CARDS_IN) / (CARDS_ON - CARDS_IN)) *
      (1 - (toNodes ? clamp((t - OUT) / (FLY - OUT)) : clamp((t - LEADERS) / (OUT - LEADERS))));
    layer.style.setProperty("--rc-cards", String(cardsOp));
    layer.style.setProperty("--rc-leaders", String(leadersOp));
    // never quite 0: the browser doesn't paint a layer it can't see, and
    // painting the whole 3D layer the frame it first shows stalls the
    // fade-in (~100 ms); at 0.4% it is painted from the start, unseen
    maps?.style.setProperty("--rc-topo", String(Math.max(TOPO_UNSEEN, 1 - clamp((t - OUT) / (FLY - OUT)))));
    maps?.style.setProperty("--rc-nodes", t >= LAND ? "1" : "0");
    maps?.style.setProperty("--rc-rest", String(clamp((t - LAND) / (END - LAND))));
    const k = toNodes ? span(OUT, FLY) : span(RESHAPE, LAND);
    const u = toNodes ? span(FLY, LAND) : span(OUT, RESHAPE);
    const now = places(cards);
    cards.forEach((c, i) => {
      const n = node(c.page) ?? lastNodes[i];
      lastNodes[i] = n;
      const p = now[i] ?? lastPlaces[i];
      lastPlaces[i] = p;
      if (k === 0 && u === 0 && p) plain(c, p, !toNodes);
      else if (n) draw(c, k, toNodes ? k : u, !toNodes, u, p ?? { ...c.size, x: n.box.x + (n.box.w - c.size.w) / 2, y: n.box.y + (n.box.h - c.size.h) / 2 }, n, l);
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
    let next = t + dir * dt;
    // the cards fly only to a map that is up: the 2D map's nodes (before
    // taking on their look, which needs them), or the 3D map's markers on
    // their terrain (waiting for it, up to a point)
    if (dir > 0 && t <= OUT && next > OUT && !ready2d()) next = OUT;
    if (dir < 0 && t >= LAND && next < LAND && !ready3d() && (waited += dt) < TERRAIN_WAIT_MS) next = LAND;
    t = Math.max(0, Math.min(END, next));
    apply();
    if (dir > 0 && t >= END) return finish("2d");
    // heading for 3D, it ends with the cards gone, the markers in their own
    // colours
    if (dir < 0 && t <= CARDS_IN) return finish("3d");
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
