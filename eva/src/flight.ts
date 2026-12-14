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
// 2D → 3D (flyTo3D) is the same played backwards: the rest of the 2D map
// fades out as the nodes become cards, which fly to where the 3D map puts
// its cards; the 3D map (its markers blue) fades in under them; the cards
// go, and the markers take back their own colours.
// The cards are copies in a layer over the page (.rc-flight), built from the
// project data (src/projects.ts, src/icons.ts) the 3D map's cards come from.
// src/site.css has the page's part: <html data-flight> names the step.
import { ICONS } from "./icons";
import { PROJECTS } from "./projects";

const BLUE_MS = 350; // markers blue, without the cards
const CARDS_MS = 650; // the cards on the 3D map
const OUT_MS = 350; // the 3D map fading away, or in
const FLY_MS = 850; // the cards on their way between the maps
const LAND_MS = 200; // a card giving way to its node, or taking its place
const FADE_MS = 450; // the rest of the 2D map fading in, or out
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
const frame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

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

/** A card back to its plain 3D look, at `box`. */
function plain(c: Card, box: Box) {
  const s = c.el.style;
  for (const p of ["width", "height", "background-color", "border-color", "border-width", "--rc-tone", "--rc-detail", "clip-path"]) s.removeProperty(p);
  c.body.style.removeProperty("transform");
  s.transform = `translate(${box.x}px, ${box.y}px)`;
}

function runner() {
  let stopped = false;
  let raf = 0;
  let layer: HTMLElement | null = null;
  const timers: number[] = [];
  const wait = (ms: number) =>
    new Promise<void>((r) => {
      timers.push(window.setTimeout(r, ms));
    });
  /** Every frame for `ms` (or until stopped), with the time 0..1 eased. */
  const animate = (ms: number, each: (e: number) => void) =>
    new Promise<void>((resolve) => {
      const t0 = performance.now();
      const tick = (now: number) => {
        if (stopped) return resolve();
        const t = Math.min(1, (now - t0) / ms);
        each(ease(t));
        if (t < 1) raf = requestAnimationFrame(tick);
        else resolve();
      };
      raf = requestAnimationFrame(tick);
    });
  /** The cards on their 3D places, following the markers, until the next step. */
  const follow = (cards: Card[]) => {
    const go = () => {
      places(cards).forEach((box, i) => box && plain(cards[i], box));
      raf = requestAnimationFrame(go);
    };
    go();
  };
  const stop = () => {
    stopped = true;
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    layer?.remove();
    step(null);
  };
  return {
    get stopped() {
      return stopped;
    },
    wait,
    animate,
    follow,
    stopFollowing: () => cancelAnimationFrame(raf),
    setLayer: (l: HTMLElement | null) => (layer = l),
    stop,
  };
}

/**
 * Runs the 3D → 2D move. `swap` shows the 2D map (main.tsx); `done` is
 * called once it is all in place. Returns a function that stops it midway
 * and clears it away (the reader chose 3D again).
 */
export function flyTo2D(swap: () => void, done: () => void): () => void {
  const run = runner();
  (async () => {
    step("blue");
    await run.wait(BLUE_MS);
    if (run.stopped) return;

    // 2. the cards, following their markers while the 3D map settles
    const { layer, cards } = build();
    run.setLayer(layer);
    run.follow(cards);
    step("cards");
    await run.wait(CARDS_MS);
    if (run.stopped) return;

    // 3. the 3D map fades; the 2D map comes in under it, still hidden
    run.stopFollowing();
    const from = places(cards);
    step("out");
    await run.wait(OUT_MS);
    if (run.stopped) return;
    swap();
    while (!run.stopped && !document.querySelector("#project-maps .eu-sm-slab")) await frame();
    await frame();
    if (run.stopped) return;
    step("fly");
    const l = looks(cards[0].el);
    await run.animate(FLY_MS, (e) => {
      cards.forEach((c, i) => {
        const to = node(c.page);
        const f = from[i];
        if (to && f) draw(c, e, f, to, l);
      });
    });
    if (run.stopped) return;

    // 4. the nodes show under the cards, which give way; the rest fades in
    step("land");
    layer.dataset.leaving = "";
    await run.wait(Math.max(LAND_MS, FADE_MS));
    if (run.stopped) return;
    run.setLayer(null);
    layer.remove();
    step(null);
    done();
  })();
  return run.stop;
}

/**
 * Runs the 2D → 3D move, flyTo2D backwards. `swap` shows the 3D map, its
 * markers blue; `colour` gives them back their colours; `done` is called
 * once it is all in place. Returns a function that stops it midway.
 */
export function flyTo3D(swap: () => void, colour: () => void, done: () => void): () => void {
  const run = runner();
  (async () => {
    // 4 backwards: the rest of the 2D map fades out as the cards take the
    // nodes' place
    const { layer, cards } = build();
    run.setLayer(layer);
    const l = looks(cards[0].el);
    const nodes = cards.map((c) => node(c.page));
    cards.forEach((c, i) => {
      const n = nodes[i];
      if (n) draw(c, 1, n.box, n, l);
    });
    layer.dataset.arriving = "";
    step("unland");
    await run.wait(Math.max(LAND_MS, FADE_MS));
    if (run.stopped) return;

    // 3 backwards: the 3D map comes in, hidden, its markers blue; once its
    // terrain is in, the cards fly to their places on it, and it fades in
    terrainIn = false;
    step("unfly");
    swap();
    const t0 = performance.now();
    while (
      !run.stopped &&
      !(terrainIn && document.querySelector("#project-maps .eu-tm-hotspot")) &&
      performance.now() - t0 < TERRAIN_WAIT_MS
    )
      await frame();
    await frame();
    await frame();
    if (run.stopped) return;
    await run.animate(FLY_MS, (e) => {
      const to = places(cards);
      cards.forEach((c, i) => {
        const n = nodes[i];
        const f = to[i];
        if (n && f) draw(c, 1 - e, f, n, l);
      });
    });
    if (run.stopped) return;
    step("in");
    delete layer.dataset.arriving;
    layer.dataset.arrived = "";
    run.follow(cards);
    await run.wait(OUT_MS);
    if (run.stopped) return;

    // 2 backwards: the cards on their markers, then gone
    step("cards");
    await run.wait(CARDS_MS);
    if (run.stopped) return;
    layer.dataset.leaving = "";
    await run.wait(LAND_MS);
    if (run.stopped) return;
    run.stopFollowing();
    run.setLayer(null);
    layer.remove();

    // 1 backwards: the markers blue a moment, then their own colours
    step("blue");
    await run.wait(BLUE_MS);
    if (run.stopped) return;
    colour();
    step(null);
    done();
  })();
  return run.stop;
}
