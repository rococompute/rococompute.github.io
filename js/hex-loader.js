// A loading screen: a hexagonal field that spreads from a seed until it
// covers the page, then fades away. The spread is ported from EVA-UI's Hex
// Field ("spread" mode, https://www.ff.bio/ui/evangelion/components/hex-field,
// MIT License) to plain JavaScript, in this site's colours.
//
// Caution bands run above and below the field, and a plate near the bottom
// carries the label, its last line counting the share of the page covered.
//
// When the page opens on the 3D map (the home page), the field then waits for the map's
// markers (window.rcMarkers, from eva/src/main.tsx): the cell nearest each
// marker that can be seen takes the marker's colour, and as the field fades
// those cells glide and shrink into their markers.
//
// Every page has it (styles.css styles it). The script makes its own
// overlay, so the page shows as usual without JavaScript or with reduced
// motion. Load it at the top of <body>, without defer, so the field is up
// before the page draws. A click or key skips it.
//
// While it covers the page, <html data-loading> is set; when it starts to
// fade, that goes and an "rc-loaded" event fires on window, for anything
// that would wait for it.
(() => {
  const DURATION = 1; // seconds for the front to cover the page
  const HOLD = 0.4; // seconds the covered field stays before fading
  const FADE = 500; // milliseconds of fade, as in .hex-loader
  const WAIT = 3; // longest wait, after the hold, for the 3D map's markers
  const SHOW = 0.45; // seconds the markers' cells show before the fade
  const LABEL = { title: "SWARMING", subtitle: "PROGRESS" };
  // "exponential": slow start, then the front runs away
  const curve = (t) => (Math.pow(2, 6 * t) - 1) / 63;

  // The site's palette (styles.css): the page background, the accent blue
  // for the field, the code-block outline grey for the mesh
  const skin = {
    bg: "#333c43",
    wire: "rgba(122, 132, 120, 0.5)",
    cells: ["rgba(127, 187, 179, 0.95)", "rgba(127, 187, 179, 0.62)", "rgba(127, 187, 179, 0.32)"],
    scanlines: 0.1,
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // the moves between the home page and a project page's title play
  // instead: back home (js/to-project.js, html[data-returning]), or into
  // the project page (js/project-page.js, html[data-arriving])
  const root = document.documentElement;
  if (root.hasAttribute("data-returning") || root.hasAttribute("data-arriving")) return;

  const element = (tag, className, text) => {
    const e = document.createElement(tag);
    e.className = className;
    if (text) e.textContent = text;
    return e;
  };
  const overlay = element("div", "hex-loader");
  overlay.setAttribute("aria-hidden", "true");
  const stage = element("div", "hex-loader-stage");
  const canvas = element("canvas", "hex-loader-canvas");
  const plate = element("div", "hex-loader-plate");
  const inner = element("div", "hex-loader-plate-inner");
  const coverage = element("div", "hex-loader-subtitle");
  inner.append(
    element("div", "hex-loader-title", LABEL.title),
    coverage,
  );
  plate.append(inner);
  stage.append(canvas, plate);
  overlay.append(element("div", "hex-loader-band"), stage, element("div", "hex-loader-band"));
  document.body.prepend(overlay);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    overlay.remove();
    return;
  }
  document.documentElement.dataset.loading = "";

  // value noise for the front's edge: hashed lattice, smoothstep blend
  const hash2 = (x, y) => {
    let h = (x * 374761393 + y * 668265263) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  };
  const vnoise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  const fbm = (x, y) =>
    0.55 * vnoise(x, y) + 0.3 * vnoise(x * 2.1 + 7.3, y * 2.1 - 3.1) + 0.15 * vnoise(x * 4.3 - 1.7, y * 4.3 + 5.9);

  const hexPath = (cx, cy, r) => {
    for (let i = 0; i < 6; i++) {
      // pointy-top hexagon
      const a = (Math.PI / 3) * i - Math.PI / 2;
      const px = cx + r * Math.cos(a), py = cy + r * Math.sin(a);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  };

  const seedX = 0.62, seedY = 0.34;
  // Each cell is taken once the reach passes its threshold: its distance from
  // the seed, roughened by fixed noise. Sorting the on-screen thresholds turns
  // reach into the share of cells covered, so the front never stalls in the
  // far corners.
  let table = null;
  const thresholds = (w, h, dx, dy) => {
    const key = `${w}x${h}`;
    if (table && table.key === key) return table.sorted;
    const th = [];
    for (let row = 0; row * dy <= h; row++) {
      const xOff = row % 2 === 0 ? 0 : dx * 0.5;
      for (let col = 0; col * dx + xOff <= w; col++) {
        const nx = (col * dx + xOff) / w, ny = (row * dy) / h;
        th.push(Math.hypot((nx - seedX) * 1.2, (ny - seedY) * 0.9) * 1.35 - (fbm(nx * 5, ny * 4) - 0.5) * 0.9);
      }
    }
    table = { key, sorted: Float32Array.from(th).sort() };
    return table.sorted;
  };

  let geom = null; // the last frame's grid, for placing the markers' cells
  const draw = (age, reach01, pegs) => {
    const w = Math.max(200, stage.clientWidth), h = Math.max(180, stage.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = skin.bg;
    ctx.fillRect(0, 0, w, h);

    const cols = Math.max(26, Math.min(64, Math.round(w / 10)));
    const dx = w / cols, r = dx / Math.sqrt(3), dy = r * 1.5;
    const rows = Math.ceil(h / dy) + 2;
    geom = { w, h, dx, r, dy, cols, rows };
    const sorted = thresholds(w, h, dx, dy);
    // a small cluster is lit at 0; at 1 the whole body deepens to full heat
    const cover = 0.006 + 0.994 * reach01;
    const reach = sorted[Math.min(sorted.length - 1, Math.floor(cover * (sorted.length - 1)))] + 1e-4 + 0.3 * reach01 ** 4;

    for (let row = -1; row <= rows; row++) {
      const y = row * dy;
      const xOff = row % 2 === 0 ? 0 : dx * 0.5;
      for (let col = -1; col <= cols + 1; col++) {
        const x = col * dx + xOff;
        const nx = x / w, ny = y / h;
        const e = reach - Math.hypot((nx - seedX) * 1.2, (ny - seedY) * 0.9) * 1.35 + (fbm(nx * 5, ny * 4) - 0.5) * 0.9;
        if (e > 0) {
          ctx.beginPath();
          hexPath(x, y, r * 0.9);
          // cells flicker by their own hash, so the body boils without the field blinking
          const boil = Math.floor(age * 9 + hash2(col + 99, row + 7) * 5) % 7 === 0;
          ctx.fillStyle = e > 0.22 && !boil ? skin.cells[0] : e > 0.08 ? skin.cells[1] : skin.cells[2];
          ctx.fill();
        }
      }
    }
    // the cells standing for the 3D map's markers, in their colours
    for (const p of pegs || []) {
      ctx.beginPath();
      hexPath(p.x, p.y, r * 0.9);
      ctx.fillStyle = p.color;
      ctx.fill();
    }
    // the mesh on top
    ctx.lineWidth = 1;
    ctx.strokeStyle = skin.wire;
    ctx.beginPath();
    for (let row = -1; row <= rows; row++) {
      const y = row * dy;
      const xOff = row % 2 === 0 ? 0 : dx * 0.5;
      for (let col = -1; col <= cols + 1; col++) hexPath(col * dx + xOff, y, r);
    }
    ctx.stroke();
    ctx.fillStyle = `rgba(0, 0, 0, ${skin.scanlines})`;
    for (let yy = 0; yy < h; yy += 3) ctx.fillRect(0, yy, w, 1);
    coverage.textContent = `${LABEL.subtitle} ${String(Math.round(reach01 * 100)).padStart(3, "0")}%`;
  };

  // Whether the page opens on the 3D map (eva/src/main.tsx shows it when the
  // 3D radio is checked, the window is tablet-wide and WebGL works).
  const want3d = () =>
    !document.documentElement.hasAttribute("data-no3d") &&
    !matchMedia("(max-width: 767px)").matches &&
    Boolean(document.querySelector('input[name="project-view"][value="3d"]')?.checked);

  // The cell nearest each marker, in the stage's coordinates.
  const placePegs = (marks) => {
    const sr = stage.getBoundingClientRect();
    const { dx, dy, cols, rows } = geom;
    return marks.map((m) => {
      const px = m.x - sr.left, py = m.y - sr.top;
      let best = null;
      const row0 = Math.round(py / dy);
      for (let row = Math.max(-1, row0 - 1); row <= Math.min(rows, row0 + 1); row++) {
        const xOff = row % 2 === 0 ? 0 : dx * 0.5;
        const col = Math.max(-1, Math.min(cols + 1, Math.round((px - xOff) / dx)));
        const x = col * dx + xOff, y = row * dy;
        const d = Math.hypot(x - px, y - py);
        if (!best || d < best.d) best = { d, x, y };
      }
      return { id: m.id, x: best.x, y: best.y, mx: m.x, my: m.y, color: m.color };
    });
  };

  // The fade, with the markers' cells on a layer of their own above it,
  // each gliding to its marker (as it stands now; the map turns), shrinking
  // to the marker's size and fading into it.
  const fadeInto = (pegs) => {
    const sr = stage.getBoundingClientRect();
    const r = geom.r;
    const layer = document.createElement("canvas");
    layer.setAttribute("aria-hidden", "true");
    layer.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:1001;pointer-events:none";
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    layer.width = innerWidth * dpr;
    layer.height = innerHeight * dpr;
    document.body.append(layer);
    const lc = layer.getContext("2d");
    if (!lc) return layer.remove();
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
    const t0 = performance.now();
    const frame = (now) => {
      const t = Math.min(1, (now - t0) / FADE);
      const e = ease(t);
      const live = (window.rcMarkers && window.rcMarkers()) || [];
      lc.setTransform(dpr, 0, 0, dpr, 0, 0);
      lc.clearRect(0, 0, innerWidth, innerHeight);
      lc.globalAlpha = t < 0.4 ? 1 : 1 - (t - 0.4) / 0.6;
      for (const p of pegs) {
        const m = live.find((l) => l.id === p.id) || { x: p.mx, y: p.my };
        const x0 = sr.left + p.x, y0 = sr.top + p.y;
        const x = x0 + (m.x - x0) * e, y = y0 + (m.y - y0) * e;
        const rr = r * (0.9 - 0.45 * e);
        lc.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI / 3) * i - Math.PI / 2;
          const px = x + rr * Math.cos(a), py = y + rr * Math.sin(a);
          if (i === 0) lc.moveTo(px, py);
          else lc.lineTo(px, py);
        }
        lc.closePath();
        lc.fillStyle = p.color;
        lc.fill();
      }
      if (t < 1) requestAnimationFrame(frame);
      else layer.remove();
    };
    requestAnimationFrame(frame);
  };

  let raf = 0, start = 0, last = 0, clock = 0, held = 0, waited = 0, shown = 0, done = false;
  let pegs = null;
  const finish = () => {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    removeEventListener("pointerdown", finish);
    removeEventListener("keydown", finish);
    overlay.classList.add("hex-loader-done");
    setTimeout(() => overlay.remove(), FADE);
    delete document.documentElement.dataset.loading;
    dispatchEvent(new Event("rc-loaded"));
  };
  const tick = (now) => {
    if (!start) start = last = now;
    // a hidden tab doesn't advance the front: it resumes where it stopped
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const age = (now - start) / 1000;
    if (clock < 1) clock = Math.min(1, clock + dt / DURATION);
    else if (held < HOLD) held += dt;
    else if (!pegs) {
      // covered and held: on the 3D map, wait for its markers
      const marks = want3d() ? window.rcMarkers && window.rcMarkers() : [];
      if (marks && !marks.length) return finish();
      if (marks) pegs = placePegs(marks);
      else if ((waited += dt) >= WAIT) return finish();
    } else if ((shown += dt) >= SHOW) {
      draw(age, 1, null); // the field fades without them
      finish();
      return fadeInto(pegs);
    }
    draw(age, Math.max(0, Math.min(1, curve(clock))), pegs);
    raf = requestAnimationFrame(tick);
  };
  addEventListener("pointerdown", finish);
  addEventListener("keydown", finish);
  draw(0, 0);
  raf = requestAnimationFrame(tick);
})();
