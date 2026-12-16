// A project page's side of the way to and from the home page (the home
// page's is js/to-project.js).
//
// Reached from the home page's move into its title, the title is already in
// place, and the page below it unfurls, fading in from the top down.
// Leaving by the title's "Rococompute", it plays that backwards: the page
// below the title rolls up into it, and the home page, told the title (in
// sessionStorage, "rc-to-home"), takes it from there.
//
// From one project page to another by the stack at the top (eva/src/
// stack.tsx), the page changes under the title and stack: the clicked part
// fills, rippling, as this page's part empties; the title's icon and name
// slide back into its caret and the page under the stack rolls up into it;
// then the other page, the stack as this one left it (its drawing and its
// clock, in sessionStorage, "rc-stack-snap"; no loading screen), slides
// its icon and name out of the caret as its page unfurls under the stack.
//
// The stack is put away until the header's map icon (.stack-toggle) opens it:
// <html data-stack-open>, which styles.css animates. A page starts with it
// put away, but for one reached by the stack, which keeps it open.
//
// Load it in <head>, without defer: it marks <html data-arriving> before the
// page draws, and styles.css keeps everything under the title unseen until
// the page is laid out (under the stack too, coming by the stack:
// html[data-switching]). Then a soft edge sweeps down the window from the
// title, the page fading in above it, and the mask goes once the edge is
// past the window's bottom. With reduced motion, none of it plays. Each
// page calls window.rcSwitchArrive() just after its stack, so that one
// coming by the stack has its stack drawn and its title's end hidden
// before it draws.
(() => {
  const SWEEP = 900; // ms for the edge to cross the window
  const EDGE = 180; // px of fade at the edge
  const SWITCH_OUT = 600; // ms: the page rolling up, by the stack
  const SLIDE = 300; // ms: the title's icon and name sliding in or out

  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  let arriving = false;
  try {
    arriving = sessionStorage.getItem("rc-to-project") !== null;
    sessionStorage.removeItem("rc-to-project");
  } catch {}
  let switching = false;
  try {
    switching = sessionStorage.getItem("rc-switch") !== null;
    sessionStorage.removeItem("rc-switch");
  } catch {}
  if ((arriving || switching) && !reduce.matches) root.dataset.arriving = "";
  if (switching && !reduce.matches) root.dataset.switching = "";
  if (switching) root.dataset.stackOpen = "";

  /** The title's icon and name in a span of their own that slides, clipped
   *  at the caret (or, on a narrow screen, where they have a line to
   *  themselves and the caret is hidden, at their left edge):
   *  { inner, away } (away: px to slide it out of sight), or null. undo()
   *  puts them back as they were. */
  const slot = (h1) => {
    const caret = h1?.querySelector(".ph-caret-right");
    let n = caret?.nextSibling;
    if (n && n.nodeType === 3 && !n.textContent.trim()) n = n.nextSibling;
    if (!n) return null;
    const outer = document.createElement("span");
    const inner = document.createElement("span");
    outer.className = "rc-title-slot";
    inner.className = "rc-title-slot-in";
    while (n) {
      const next = n.nextSibling;
      inner.append(n);
      n = next;
    }
    outer.append(inner);
    h1.append(outer);
    const at = caret.getBoundingClientRect();
    const gap = at.width ? outer.getBoundingClientRect().left - at.right : 0;
    outer.style.clipPath = `inset(-0.5em -0.5em -0.5em ${-gap}px)`;
    const undo = () => {
      outer.replaceWith(...inner.childNodes);
    };
    return { inner, away: inner.getBoundingClientRect().width + gap, undo };
  };
  const slide = (s, from, to, easing) =>
    s.inner.animate([{ transform: from }, { transform: to }], { duration: SLIDE, easing, fill: "forwards" }).finished;

  // Coming by the stack: its drawing as the last page left it (eva/src/
  // stack.tsx draws over it, keeping its clock), and the title's icon and
  // name out of sight, to slide in once the page is ready.
  let arrivingSlot = null;
  window.rcSwitchArrive = () => {
    if (!root.hasAttribute("data-switching")) return;
    try {
      const snap = JSON.parse(sessionStorage.getItem("rc-stack-snap") ?? "null");
      sessionStorage.removeItem("rc-stack-snap");
      const stack = document.getElementById("stack");
      if (snap && stack && !stack.childElementCount) {
        stack.innerHTML = snap.html;
        if (snap.here) stack.dataset.here = snap.here;
        window.rcStackClock = { t: snap.t, at: snap.at };
      }
    } catch {}
    arrivingSlot = slot(document.querySelector(".page-header h1"));
    if (arrivingSlot) arrivingSlot.inner.style.transform = `translateX(${-arrivingSlot.away}px)`;
  };

  /** Sweeps #content's soft edge from `a` to `b` (px from the top of
   *  #content: everything above the edge shows), easing as given; all above
   *  `keep` px (the stack) shows throughout. */
  const sweep = (content, a, b, ease, duration = SWEEP, keep = 0) =>
    new Promise((done) => {
      const held = keep > 0 ? `, linear-gradient(to bottom, #000 ${keep.toFixed(1)}px, transparent ${keep.toFixed(1)}px)` : "";
      const mask = (y) =>
        `linear-gradient(to bottom, #000 0, #000 ${y.toFixed(1)}px, transparent ${(y + EDGE).toFixed(1)}px)${held}`;
      const set = (v) => (content.style.maskImage = content.style.webkitMaskImage = v);
      set(mask(a));
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        set(mask(a + (b - a) * ease(t)));
        if (t < 1) requestAnimationFrame(step);
        else done();
      };
      requestAnimationFrame(step);
    });

  /** The edge's ends, in #content's coordinates: just above the page under
   *  the title (or under `above`, the stack), and just past the window's
   *  bottom. */
  const ends = (content, header, above) => {
    const top = content.getBoundingClientRect().top;
    let under;
    if (above) under = above.getBoundingClientRect().bottom + (parseFloat(getComputedStyle(above).marginBottom) || 0) - top;
    else {
      const h1 = header.querySelector("h1");
      under = header.getBoundingClientRect().bottom + (h1 ? parseFloat(getComputedStyle(h1).marginBottom) || 0 : 0) - top;
    }
    return { hidden: Math.max(under, -top) - EDGE, shown: innerHeight - top, under };
  };

  const ready = () => {
    const content = document.getElementById("content");
    const header = content?.querySelector(".page-header");
    if (!content || !header) return void delete root.dataset.arriving;
    const unmask = () => (content.style.maskImage = content.style.webkitMaskImage = "");

    const stack = document.getElementById("stack");
    const toggle = header.querySelector(".stack-toggle");
    const told = () => toggle?.setAttribute("aria-expanded", String(root.hasAttribute("data-stack-open")));
    told();
    toggle?.addEventListener("click", () => {
      root.toggleAttribute("data-stack-open");
      told();
    });
    // with reduced motion the stack's links go as usual (eva/src/stack.tsx):
    // the next page still opens with its stack out
    stack?.addEventListener("click", (e) => {
      if (!reduce.matches || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!e.target.closest("a[href]")) return;
      try {
        sessionStorage.setItem("rc-switch", "");
      } catch {}
    });

    if (root.hasAttribute("data-arriving")) {
      const by = root.hasAttribute("data-switching") ? stack : null;
      const { hidden, shown, under } = ends(content, header, by);
      delete root.dataset.arriving;
      delete root.dataset.switching;
      sweep(content, hidden, shown, (t) => 1 - (1 - t) ** 3, SWEEP, by ? under : 0).then(unmask);
      const s = arrivingSlot;
      if (s) slide(s, `translateX(${-s.away}px)`, "none", "cubic-bezier(0.23, 1, 0.32, 1)").then(s.undo, s.undo);
    }

    // Another project's part of the stack: this page's part empties as that
    // one fills (eva/src/stack.tsx), the title's icon and name slide into
    // the caret, the page under the stack rolls up into it, and then the
    // other page, told the stack's state, slides its own out
    const h1 = header.querySelector("h1");
    let leaving = false;
    let leavingSlot = null;
    window.rcSwitchTo = async (href) => {
      if (leaving) return;
      leaving = true;
      const { hidden, shown, under } = ends(content, header, stack);
      leavingSlot = slot(h1);
      await Promise.all([
        sweep(content, shown, hidden, (t) => t ** 3, SWITCH_OUT, under),
        leavingSlot && slide(leavingSlot, "none", `translateX(${-leavingSlot.away}px)`, "cubic-bezier(0.55, 0, 1, 0.45)"),
      ]);
      window.rcStackSave?.();
      try {
        sessionStorage.setItem("rc-switch", "");
      } catch {}
      location.assign(href);
    };

    // "Rococompute" in the title: the page rolls up into the title, then
    // the home page plays the rest
    const home = header.querySelector("h1 > a[href='/']");
    home?.addEventListener("click", async (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduce.matches) return;
      e.preventDefault();
      if (leaving) return;
      leaving = true;
      root.dataset.homeward = "";
      const { hidden, shown } = ends(content, header);
      await sweep(content, shown, hidden, (t) => t ** 3);
      const rest = document.createElement("div");
      for (let n = home.nextSibling; n; n = n.nextSibling) rest.append(n.cloneNode(true));
      try {
        sessionStorage.setItem("rc-to-home", JSON.stringify({ page: location.pathname, title: rest.innerHTML }));
      } catch {}
      location.assign(home.href);
    });
    // back here out of the back/forward cache after rolling up: shown again
    addEventListener("pageshow", (e) => {
      if (!e.persisted || !leaving) return;
      leaving = false;
      delete root.dataset.homeward;
      unmask();
      leavingSlot?.undo();
      leavingSlot = null;
    });
  };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", ready, { once: true });
  else ready();
})();
