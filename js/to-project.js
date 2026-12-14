// The home page's way to and from the project pages (index.html; the
// project pages' side is js/project-page.js).
//
// To a project. Clicking a project (a 2D node, or a 3D marker's card), the
// page becomes the project page's title before it goes there:
//   1. everything but the project's icon and name fades away (the title,
//      "Rococompute", and the octocat stay: the project page has them in the
//      same place), the icon and name taking the project title's colour; the
//      info icon slides out of its place to the right;
//   2. the caret slides in after "Rococompute", left to right, as the icon
//      and name move to their place in the title after it, growing into the
//      title's lettering;
//   3. the page goes to the project's, whose title is the same, and the
//      rest of it unfurls under the title.
// The title's end (caret, icon, name) comes from the project page itself,
// fetched on the click, so it is the same as there (and the page is cached
// for the move).
//
// Back from a project, the same played backwards. Left by its title's
// "Rococompute", the project page rolls up into its title and says which
// project it was, and the title's end ("rc-to-home" in sessionStorage):
// this page opens with that title, and nothing else showing (no loading
// screen: index.html's scripts and html[data-returning]); once its map is up
// (the project's 2D node, or its 3D card, shown for the purpose):
//   1. the caret slides back out, right to left, as the icon and name move
//      from the title to the node's or card's, shrinking into its lettering;
//   2. everything else fades back in, the icon and name taking back their
//      colour, and the info icon slides back in from the right.
// Back to this page out of the back/forward cache after going to a project,
// it is left as the move left it: the same plays from there.
//
// Other links to this site's pages only slide the info icon out first.
// Coming back from them (or by the back button, the page loaded anew), the
// info icon slides back in: <head>'s script sets html[data-info-slide=
// "wait"], and it slides once the loading screen (js/hex-loader.js) starts
// to fade, or at once without it. With reduced motion, none of it plays.
(() => {
  const FADE = 350; // ms: the page fading, the icon and name recolouring
  const MOVE = 650; // ms: the icon and name moving between title and map
  const CARET = 400; // ms: the caret sliding
  const INFO_OUT = 250; // ms: the info icon sliding out (index.html's CSS)
  const FETCH_WAIT = 1500; // ms: longest wait for the project page's title
  const MAP_WAIT = 3000; // ms: longest wait, coming back, for the map
  const SETTLE = 300; // ms the 3D card is left to settle, the map stopping

  const root = document.documentElement;
  const toggle = document.querySelector(".info-toggle");
  const icon = toggle?.querySelector(".ph-info");
  const h1 = document.querySelector(".home-header h1");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const home = /^\/(index\.html)?$/;
  const MOVE_EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const frame = () => new Promise((r) => requestAnimationFrame(r));
  const rect = (e) => e.getBoundingClientRect();
  const textRect = (node) => {
    const range = document.createRange();
    range.selectNodeContents(node);
    return range.getBoundingClientRect();
  };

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

  /** A project's icon and name on the map: a 3D card's (HTML, its icon an
   *  inline SVG) or a 2D node's (SVG), from an element in either. */
  function source(e) {
    const card = e.closest(".eu-tm-callout");
    if (card) {
      const name = card.querySelector(".eu-tm-callout-name");
      return name ? { icon: card.querySelector(".eu-tm-callout-icon"), name, svg: false } : null;
    }
    const slab = e.closest(".eu-sm-slab");
    if (slab) {
      const name = slab.querySelector("text.eu-sm-slab-label");
      return name ? { icon: slab.querySelector(".eu-sm-slab-icon"), name, svg: true } : null;
    }
    return null;
  }

  /** Copies of the icon and name over themselves, in a layer over the page:
   *  the page can fade under them. Returns the layer, the copies with their
   *  own colours (to recolour), what moves (the copies, or the SVG holding
   *  them) with where each sits on the page, and the anchor the move takes
   *  them by (the icon's left, the name's middle) with the name's size. */
  function lift(src) {
    const layer = document.createElement("div");
    layer.className = "rc-fly";
    const parts = [];
    let movers;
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
        parts.push({ el: copy, prop: "fill", own: look.fill });
      }
      layer.append(svg);
      movers = [{ el: svg, x: 0, y: 0 }];
    } else {
      for (const e of [src.icon, src.name]) {
        if (!e) continue;
        const r = rect(e);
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
        parts.push({ el: copy, prop: "color", own: look.color });
      }
      movers = parts.map((p) => ({ el: p.el, x: parseFloat(p.el.style.left), y: parseFloat(p.el.style.top) }));
    }
    const name = rect(src.name);
    const at = { x: src.icon ? rect(src.icon).left : name.left, y: name.top + name.height / 2 };
    const fs = parseFloat(getComputedStyle(src.name).fontSize) * (src.svg ? src.name.parentNode.getScreenCTM().a : 1);
    document.body.append(layer);
    return { layer, parts, movers, at, fs };
  }

  /** Recolours the lifted copies, at once or over FADE. */
  const recolour = (lifted, colour, eased) => {
    for (const p of lifted.parts) {
      p.el.style.transition = eased ? `${p.prop} ${FADE}ms ease` : "none";
      p.el.style[p.prop] = colour ?? p.own;
    }
  };

  /** The title's end in the title, its icon and name in a span of their own
   *  (to hide while a copy moves); `nodes` are the end's nodes, in the title
   *  or not yet. Returns the caret, the span, the nodes the title gained,
   *  and the anchor the move takes the icon and name by, with their size. */
  function titled(nodes) {
    const caret = nodes.find((n) => n.nodeType === 1 && n.classList.contains("ph-caret-right"));
    const iconAt = nodes.findIndex((n) => n.nodeType === 1 && n.classList.contains("project-icon"));
    const dest = document.createElement("span");
    const rest = nodes.slice(0, iconAt < 0 ? nodes.length : iconAt);
    for (const n of nodes.slice(rest.length)) dest.append(n);
    h1.append(...rest, dest);
    const nameNode = [...dest.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
    const destIcon = dest.querySelector(".project-icon");
    const name = nameNode ? textRect(nameNode) : rect(dest);
    return {
      caret,
      dest,
      added: [...rest, dest],
      at: { x: destIcon ? rect(destIcon).left : name.left, y: name.top + name.height / 2 },
      fs: parseFloat(getComputedStyle(h1).fontSize),
    };
  }

  /** A copy of the title where the title is, showing only its end's icon and
   *  name (index.html's .rc-fly-title), in `layer`. */
  function titleCopy(layer, fs) {
    const h = rect(h1);
    const clone = h1.cloneNode(true);
    clone.classList.add("rc-fly-title");
    Object.assign(clone.style, { left: `${h.left}px`, top: `${h.top}px`, width: `${h.width}px`, fontSize: `${fs}px` });
    layer.append(clone);
    return { clone, x: h.left, y: h.top };
  }

  /** The move between the lifted icon and name (`lifted`, on the map) and
   *  the title's (`title`), both on one path by their anchors, one growing or
   *  shrinking into the other as it gives way to it; `toTitle` says which
   *  way. Resolves when done. */
  function move(lifted, title, copy, toTitle) {
    const from = lifted.at;
    const to = title.at;
    const k = title.fs / lifted.fs;
    const there = `translate(${to.x - from.x}px, ${to.y - from.y}px) scale(${k})`;
    const back = `translate(${from.x - to.x}px, ${from.y - to.y}px) scale(${1 / k})`;
    for (const m of lifted.movers) {
      m.el.style.transformOrigin = `${from.x - m.x}px ${from.y - m.y}px`;
      const frames = [
        { transform: "none", opacity: 1 },
        { opacity: 0, offset: 0.55 },
        { transform: there, opacity: 0 },
      ];
      m.el.animate(toTitle ? frames : framesBack(frames), { duration: MOVE, easing: MOVE_EASE, fill: "forwards" });
    }
    copy.clone.style.transformOrigin = `${to.x - copy.x}px ${to.y - copy.y}px`;
    const frames = [
      { transform: back, opacity: 0 },
      { opacity: 0, offset: 0.2 },
      { opacity: 1, offset: 0.65 },
      { transform: "none", opacity: 1 },
    ];
    const fly = copy.clone.animate(toTitle ? frames : framesBack(frames), {
      duration: MOVE,
      easing: MOVE_EASE,
      fill: "forwards",
    });
    // the caret slides in from the left edge of its place, or back out
    if (title.caret) {
      const caret = title.caret;
      caret.style.display = "inline-block";
      const frames = [
        { transform: "translateX(-100%)", clipPath: "inset(0 0 0 100%)" },
        { transform: "none", clipPath: "inset(0 0 0 0)" },
      ];
      caret
        .animate(toTitle ? frames : framesBack(frames), {
          duration: CARET,
          easing: toTitle ? "cubic-bezier(0.23, 1, 0.32, 1)" : "cubic-bezier(0.68, 0, 0.77, 0)",
          fill: toTitle ? "none" : "forwards",
        })
        .finished.then(() => toTitle && caret.style.removeProperty("display"), () => {});
    }
    return fly.finished.catch(() => {});
  }
  /** Keyframes played backwards (offsets mirrored). */
  const framesBack = (frames) =>
    frames
      .map((f) => ({ ...f, ...(f.offset !== undefined ? { offset: 1 - f.offset } : {}) }))
      .reverse();

  // ---- to a project ----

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
    const lifted = lift(src);
    const me = { page: new URL(url).pathname, lifted, added: [] };
    leaving = me;

    // 1. everything else fades; the icon and name take the title's colour
    lifted.layer.getBoundingClientRect();
    recolour(lifted, getComputedStyle(h1).color, true);
    root.dataset.leaving = "";
    const [nodes] = await Promise.all([Promise.race([end, sleep(FETCH_WAIT).then(() => null)]), sleep(FADE)]);
    if (leaving !== me) return;
    if (!nodes) {
      location.assign(url);
      return;
    }

    // 2. the title's end goes into the title, its icon and name unseen, as
    // a copy of the title flies in their place from the lifted ones
    const title = titled(nodes);
    title.dest.className = "rc-fly-dest";
    me.added = title.added;
    await move(lifted, title, titleCopy(lifted.layer, title.fs), true);
    if (leaving !== me) return;

    // 3. the title as the project page has it; then that page, which
    // unfurls under it (js/project-page.js)
    title.dest.className = "";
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
    if (root.dataset.infoSlide === "out" || root.hasAttribute("data-returning")) return;
    sessionStorage.setItem("rc-left-home", "");
    toProject(a, url.href);
  });

  // ---- back from a project ----

  /** The project's icon and name on the map once it is up: its 2D node, or
   *  its 3D card, shown for the purpose (the map holding still). Null if
   *  that doesn't come in time (or the 3D marker is out of sight). */
  async function landing(page) {
    const until = performance.now() + MAP_WAIT;
    while (performance.now() < until) {
      const view = document.body.dataset.view;
      if (view === "2d") {
        const slab = document.querySelector(`#project-maps a.eu-sm-slab[href="${page}"]`);
        if (slab) return source(slab);
      } else if (view === "3d" && window.rcShowCard && window.rcMarkers?.()) {
        const name = window.rcShowCard(page);
        const card = document.querySelector("#project-maps .eu-tm-callout");
        if (name && card?.style.opacity === "1" && card.querySelector(".eu-tm-callout-name")?.textContent === name) {
          await sleep(SETTLE);
          return source(card);
        }
      }
      await frame();
    }
    return null;
  }

  /** Plays the move back from `page`, the title holding its end (`nodes`,
   *  shown) and nothing else showing. */
  async function fromProject(page, nodes) {
    const title = titled(nodes);
    const src = await landing(page);
    const done = () => {
      for (const n of title.added) n.remove();
      root.dataset.returnFade = "";
      delete root.dataset.returning;
      slideIn();
      setTimeout(() => delete root.dataset.returnFade, FADE);
    };
    if (!src) {
      // no map to land on: the title's end goes, and the page comes back
      window.rcShowCard?.(null);
      done();
      return;
    }

    // 1. the caret slides out as a copy of the title's icon and name flies
    // to the map's, shrinking into it, lifted over the page in the title's
    // colour
    const lifted = lift(src);
    recolour(lifted, getComputedStyle(h1).color, false);
    title.dest.className = "rc-fly-dest";
    await move(lifted, title, titleCopy(lifted.layer, title.fs), false);

    // 2. the rest fades back in under them as they take back their colour
    done();
    recolour(lifted, null, true);
    await sleep(FADE);
    lifted.layer.remove();
    window.rcShowCard?.(null);
  }

  if (root.dataset.returning && h1) {
    const link = h1.querySelector("a");
    const nodes = [];
    for (let n = link?.nextSibling; n; n = n.nextSibling) nodes.push(n);
    fromProject(root.dataset.returning, nodes);
  } else if (root.dataset.infoSlide === "wait") {
    if (root.hasAttribute("data-loading")) addEventListener("rc-loaded", slideIn, { once: true });
    else slideIn();
  }

  // Back out of the back/forward cache after going to a project, the page
  // is as the move left it (the title, nothing else): the move back plays.
  // After other links, the info icon slides back in.
  addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    sessionStorage.removeItem("rc-left-home");
    const was = leaving;
    leaving = null;
    if (was && !reduce.matches) {
      was.lifted.layer.remove();
      root.dataset.returning = was.page;
      delete root.dataset.leaving;
      root.dataset.infoSlide = "wait";
      if (was.added.length) {
        const nodes = [];
        for (const n of was.added) {
          if (n.nodeType === 1 && n.tagName === "SPAN" && !n.className && n.querySelector(".project-icon")) {
            nodes.push(...n.childNodes);
            n.remove();
          } else nodes.push(n);
        }
        h1.append(...nodes);
        fromProject(was.page, nodes);
        return;
      }
      delete root.dataset.returning;
    }
    if (was) {
      was.lifted.layer.remove();
      for (const n of was.added) n.remove();
    }
    delete root.dataset.leaving;
    if (root.dataset.infoSlide === "out" || root.dataset.infoSlide === "wait") slideIn();
  });
})();
