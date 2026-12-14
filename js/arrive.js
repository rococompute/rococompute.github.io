// A project page reached from the home page's move into its title
// (js/to-project.js): the title is already in place, and the page below it
// unfurls, fading in from the top down.
//
// Load it in <head>, without defer: it marks <html data-arriving> before the
// page draws, and styles.css keeps everything under the title unseen until
// the page is laid out. Then a soft edge sweeps down the window from the
// title, the page fading in above it, and the mask goes once the edge is
// past the window's bottom.
(() => {
  const SWEEP = 900; // ms for the edge to cross the window
  const EDGE = 180; // px of fade at the edge

  let arriving = false;
  try {
    arriving = sessionStorage.getItem("rc-to-project") !== null;
    sessionStorage.removeItem("rc-to-project");
  } catch {}
  if (!arriving || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const root = document.documentElement;
  root.dataset.arriving = "";

  const unfurl = () => {
    const content = document.getElementById("content");
    const header = content?.querySelector(".page-header");
    if (!content || !header) return void delete root.dataset.arriving;
    const top = content.getBoundingClientRect().top;
    // from the title's bottom (margin included) to past the window's bottom,
    // in #content's own coordinates, where its mask is drawn
    const h1 = header.querySelector("h1");
    const from = header.getBoundingClientRect().bottom + (h1 ? parseFloat(getComputedStyle(h1).marginBottom) || 0 : 0) - top;
    const to = innerHeight - top + EDGE;
    const mask = (y) =>
      `linear-gradient(to bottom, #000 0, #000 ${y.toFixed(1)}px, transparent ${(y + EDGE).toFixed(1)}px)`;
    content.style.maskImage = content.style.webkitMaskImage = mask(from - EDGE);
    delete root.dataset.arriving;
    const ease = (t) => 1 - (1 - t) ** 3;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / SWEEP);
      content.style.maskImage = content.style.webkitMaskImage = mask(from - EDGE + (to - from + EDGE) * ease(t));
      if (t < 1) requestAnimationFrame(step);
      else content.style.maskImage = content.style.webkitMaskImage = "";
    };
    requestAnimationFrame(step);
  };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", unfurl, { once: true });
  else unfurl();
})();
