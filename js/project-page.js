// A project page's side of the way to and from the home page (the home
// page's is js/to-project.js).
//
// Reached from the home page's move into its title, the title is already in
// place, and the page below it unfurls, fading in from the top down.
// Leaving by the title's "Rococompute", it plays that backwards: the page
// below the title rolls up into it, and the home page, told the title (in
// sessionStorage, "rc-to-home"), takes it from there.
//
// Load it in <head>, without defer: it marks <html data-arriving> before the
// page draws, and styles.css keeps everything under the title unseen until
// the page is laid out. Then a soft edge sweeps down the window from the
// title, the page fading in above it, and the mask goes once the edge is
// past the window's bottom. With reduced motion, neither plays.
(() => {
  const SWEEP = 900; // ms for the edge to cross the window
  const EDGE = 180; // px of fade at the edge

  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  let arriving = false;
  try {
    arriving = sessionStorage.getItem("rc-to-project") !== null;
    sessionStorage.removeItem("rc-to-project");
  } catch {}
  if (arriving && !reduce.matches) root.dataset.arriving = "";

  /** Sweeps #content's soft edge from `a` to `b` (px from the top of
   *  #content: everything above the edge shows), easing as given. */
  const sweep = (content, a, b, ease) =>
    new Promise((done) => {
      const mask = (y) =>
        `linear-gradient(to bottom, #000 0, #000 ${y.toFixed(1)}px, transparent ${(y + EDGE).toFixed(1)}px)`;
      const set = (v) => (content.style.maskImage = content.style.webkitMaskImage = v);
      set(mask(a));
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / SWEEP);
        set(mask(a + (b - a) * ease(t)));
        if (t < 1) requestAnimationFrame(step);
        else done();
      };
      requestAnimationFrame(step);
    });

  /** The edge's ends, in #content's coordinates: just above the page under
   *  the title, and just past the window's bottom. */
  const ends = (content, header) => {
    const top = content.getBoundingClientRect().top;
    const h1 = header.querySelector("h1");
    const under = header.getBoundingClientRect().bottom + (h1 ? parseFloat(getComputedStyle(h1).marginBottom) || 0 : 0) - top;
    return { hidden: Math.max(under, -top) - EDGE, shown: innerHeight - top };
  };

  const ready = () => {
    const content = document.getElementById("content");
    const header = content?.querySelector(".page-header");
    if (!content || !header) return void delete root.dataset.arriving;
    const unmask = () => (content.style.maskImage = content.style.webkitMaskImage = "");

    if (root.hasAttribute("data-arriving")) {
      const { hidden, shown } = ends(content, header);
      delete root.dataset.arriving;
      sweep(content, hidden, shown, (t) => 1 - (1 - t) ** 3).then(unmask);
    }

    // "Rococompute" in the title: the page rolls up into the title, then
    // the home page plays the rest
    const home = header.querySelector("h1 > a[href='/']");
    let leaving = false;
    home?.addEventListener("click", async (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduce.matches) return;
      e.preventDefault();
      if (leaving) return;
      leaving = true;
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
      unmask();
    });
  };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", ready, { once: true });
  else ready();
})();
