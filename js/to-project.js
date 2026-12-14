// The home page's way to and from the content pages (index.html).
//
// Clicking a project (a 2D node, or a 3D marker's card), the page becomes
// the project page's title before it goes there:
//   1. everything but the project's icon and name fades away (the title,
//      "Rococompute", and the octocat stay: the project page has them in the
//      same place), the icon and name taking the project title's colour; the
//      info icon slides out of its place to the right;
//   2. the caret slides in after "Rococompute", left to right, as the icon
//      and name move to their place in the title after it, growing into the
//      title's lettering;
//   3. the page goes to the project's, whose title is the same, and the
//      rest of it unfurls under the title (js/arrive.js).
// The title's end (caret, icon, name) comes from the project page itself,
// fetched on the click, so it is the same as there (and the page is cached
// for the move).
//
// Other links to this site's pages only slide the info icon out first.
// Coming back (a link from a content page, or the back button), the info
// icon slides back in: <head>'s script sets html[data-info-slide="wait"],
// and it slides once the loading screen (js/hex-loader.js) starts to fade,
// or at once without it. With reduced motion, links just go.
(() => {
  const FADE = 350; // ms: the page fading, the icon and name recolouring
  const MOVE = 650; // ms: the icon and name moving into the title
  const CARET = 400; // ms: the caret sliding in
  const INFO_OUT = 250; // ms: the info icon sliding out (index.html's CSS)
  const FETCH_WAIT = 1500; // ms: longest wait for the project page's title

  const root = document.documentElement;
  const toggle = document.querySelector(".info-toggle");
  const icon = toggle?.querySelector(".ph-info");
  const h1 = document.querySelector(".home-header h1");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const home = /^\/(index\.html)?$/;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  const slideIn = () => {
    root.dataset.infoSlide = "in";
    icon?.addEventListener(
      "animationend",
      () => {
        if (root.dataset.infoSlide === "in") delete root.dataset.infoSlide;
      },
      { once: true },
    );
  };
  if (root.dataset.infoSlide === "wait") {
    if (root.hasAttribute("data-loading")) addEventListener("rc-loaded", slideIn, { once: true });
    else slideIn();
  }

  /** The project page's title after "Rococompute" (caret, icon, name), as
   *  nodes of this page, or null. */
  async function titleEnd(url) {
    try {
      const r = await fetch(url);
      if (!r.ok) return null;
      const doc = new DOMParser().parseFromString(await r.text(), "text/html");
      const link = doc.querySelector("h1 > a");
      if (!link) return null;
      const nodes = [];
      for (let n = link.nextSibling; n; n = n.nextSibling) nodes.push(document.importNode(n, true));
      return nodes.length ? nodes : null;
    } catch {
      return null;
    }
  }

  /** The project's icon and name where the click was: a 3D card's (HTML,
   *  its icon an inline SVG) or a 2D node's (SVG). */
  function source(a) {
    const card = a.closest(".eu-tm-callout");
    if (card) {
      const name = card.querySelector(".eu-tm-callout-name");
      return name ? { icon: card.querySelector(".eu-tm-callout-icon"), name, svg: false } : null;
    }
    if (a.matches(".eu-sm-slab")) {
      const name = a.querySelector("text.eu-sm-slab-label");
      return name ? { icon: a.querySelector(".eu-sm-slab-icon"), name, svg: true } : null;
    }
    return null;
  }

  /** Copies of the icon and name over themselves, in a layer over the page:
   *  the page can fade under them. Returns the layer, the copies (to
   *  recolour), and what moves (the copies, or the SVG holding them) with
   *  where each sits on the page. */
  function lift(src) {
    const layer = document.createElement("div");
    layer.className = "rc-fly";
    const parts = [];
    if (src.svg) {
      // the node's icon and name in an SVG over the page, under the node's
      // own transform
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      const m = src.name.parentNode.getScreenCTM();
      g.setAttribute("transform", `matrix(${m.a} ${m.b} ${m.c} ${m.d} ${m.e} ${m.f})`);
      svg.append(g);
      for (const e of [src.icon, src.name]) {
        if (!e) continue;
        const look = getComputedStyle(e);
        const copy = e.cloneNode(true);
        copy.removeAttribute("class");
        copy.style.font = look.font;
        copy.style.letterSpacing = look.letterSpacing;
        copy.style.fill = look.fill;
        g.append(copy);
        parts.push(copy);
      }
      layer.append(svg);
      document.body.append(layer);
      return { layer, parts, movers: [{ el: svg, x: 0, y: 0 }] };
    }
    {
      for (const e of [src.icon, src.name]) {
        if (!e) continue;
        const r = e.getBoundingClientRect();
        const look = getComputedStyle(e);
        const copy = e.cloneNode(true);
        Object.assign(copy.style, {
          position: "fixed",
          left: `${r.left}px`,
          top: `${r.top}px`,
          width: `${r.width}px`,
          height: `${r.height}px`,
          margin: "0",
          font: look.font,
          letterSpacing: look.letterSpacing,
          textTransform: look.textTransform,
          whiteSpace: "nowrap",
          color: look.color,
        });
        layer.append(copy);
        parts.push(copy);
      }
    }
    document.body.append(layer);
    return { layer, parts, movers: parts.map((el) => ({ el, x: parseFloat(el.style.left), y: parseFloat(el.style.top) })) };
  }

  const rect = (e) => e.getBoundingClientRect();
  const textRect = (node) => {
    const range = document.createRange();
    range.selectNodeContents(node);
    return range.getBoundingClientRect();
  };

  let leaving = null;

  async function toProject(a, url) {
    const src = source(a);
    const end = titleEnd(url);
    root.dataset.infoSlide = "out";
    if (!src || !h1) {
      await sleep(INFO_OUT);
      location.assign(url);
      return;
    }
    document.getElementById("about")?.hidePopover?.();
    const srcName = rect(src.name);
    const srcIcon = src.icon ? rect(src.icon) : srcName;
    const srcFs = parseFloat(getComputedStyle(src.name).fontSize) * (src.svg ? src.name.parentNode.getScreenCTM().a : 1);
    const lifted = lift(src);
    leaving = { lifted, added: [], clone: null };

    // 1. everything else fades; the icon and name take the title's colour
    const colour = getComputedStyle(h1).color;
    lifted.layer.getBoundingClientRect();
    for (const p of lifted.parts) {
      p.style.transition = `color ${FADE}ms ease, fill ${FADE}ms ease`;
      if (src.svg) p.style.fill = colour;
      else p.style.color = colour;
    }
    root.dataset.leaving = "";
    const [nodes] = await Promise.all([Promise.race([end, sleep(FETCH_WAIT).then(() => null)]), sleep(FADE)]);
    if (!nodes || leaving?.lifted !== lifted) {
      location.assign(url);
      return;
    }

    // 2. the title's end goes into the title, its icon and name unseen, for
    // a copy of the title to fly in their place from the lifted ones
    const caret = nodes.find((n) => n.nodeType === 1 && n.classList.contains("ph-caret-right"));
    const iconAt = nodes.findIndex((n) => n.nodeType === 1 && n.classList.contains("project-icon"));
    const dest = document.createElement("span");
    dest.className = "rc-fly-dest";
    for (const n of nodes.splice(iconAt < 0 ? nodes.length : iconAt)) dest.append(n);
    h1.append(...nodes, dest);
    leaving.added = [...nodes, dest];
    const nameNode = [...dest.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
    const destIcon = dest.querySelector(".project-icon");
    const destName = nameNode ? textRect(nameNode) : rect(dest);
    const destLeft = destIcon ? rect(destIcon).left : destName.left;
    const destFs = parseFloat(getComputedStyle(h1).fontSize);

    // the copy of the title, where the title is, showing only the icon and
    // name
    const h = rect(h1);
    const clone = h1.cloneNode(true);
    clone.classList.add("rc-fly-title");
    Object.assign(clone.style, {
      left: `${h.left}px`,
      top: `${h.top}px`,
      width: `${h.width}px`,
      fontSize: `${destFs}px`,
    });
    lifted.layer.append(clone);
    leaving.clone = clone;

    // both move on one path, from the lifted icon's left and name's middle
    // to the title's, the lifted ones growing to the title's size and the
    // title's from the lifted ones' size, one giving way to the other
    const from = { x: srcIcon.left, y: srcName.top + srcName.height / 2 };
    const to = { x: destLeft, y: destName.top + destName.height / 2 };
    const k = destFs / srcFs;
    const easing = "cubic-bezier(0.65, 0, 0.35, 1)";
    for (const m of lifted.movers) {
      m.el.style.transformOrigin = `${from.x - m.x}px ${from.y - m.y}px`;
      m.el.animate(
        [
          { transform: "none", opacity: 1 },
          { opacity: 0, offset: 0.55 },
          { transform: `translate(${to.x - from.x}px, ${to.y - from.y}px) scale(${k})`, opacity: 0 },
        ],
        { duration: MOVE, easing, fill: "forwards" },
      );
    }
    clone.style.transformOrigin = `${to.x - h.left}px ${to.y - h.top}px`;
    const fly = clone.animate(
      [
        { transform: `translate(${from.x - to.x}px, ${from.y - to.y}px) scale(${1 / k})`, opacity: 0 },
        { opacity: 0, offset: 0.2 },
        { opacity: 1, offset: 0.65 },
        { transform: "none", opacity: 1 },
      ],
      { duration: MOVE, easing, fill: "forwards" },
    );
    if (caret) {
      caret.style.display = "inline-block";
      caret
        .animate(
          [
            { transform: "translateX(-100%)", clipPath: "inset(0 0 0 100%)" },
            { transform: "none", clipPath: "inset(0 0 0 0)" },
          ],
          { duration: CARET, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
        )
        .finished.then(() => caret.style.removeProperty("display"), () => {});
    }
    await fly.finished.catch(() => {});
    if (leaving?.clone !== clone) return;

    // 3. the title as the project page has it; then that page, which
    // unfurls under it (js/arrive.js)
    dest.classList.remove("rc-fly-dest");
    lifted.layer.remove();
    sessionStorage.setItem("rc-to-project", "");
    location.assign(url);
  }

  addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
    if (!a || (a.getAttribute("target") ?? "_self") !== "_self" || a.hasAttribute("download")) return;
    const url = new URL(a.getAttribute("href"), location.href);
    if (url.origin !== location.origin || home.test(url.pathname) || reduce.matches) return;
    e.preventDefault();
    if (root.dataset.infoSlide === "out") return;
    sessionStorage.setItem("rc-left-home", "");
    toProject(a, url.href);
  });

  // Back out of the back/forward cache, the page is as it was left: it is
  // put back, and the info icon slides back in.
  addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    if (leaving) {
      leaving.lifted.layer.remove();
      for (const n of leaving.added) n.remove();
      leaving = null;
    }
    delete root.dataset.leaving;
    if (root.dataset.infoSlide !== "out") return;
    sessionStorage.removeItem("rc-left-home");
    slideIn();
  });
})();
