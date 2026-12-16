# EVA-UI maps for the home page

The Projects section of `index.html` shows EVA-UI's System Map when its
2D/3D control is on 2D and its Topographic Map on 3D. This folder builds
them into `../js/eva/`, which the page loads and GitHub Pages serves:
`eva-maps.js` and `eva-maps.css`, plus chunks fetched on demand (the
topographic map with Three.js, only once 3D is chosen).

    npm install
    npm run build      # rewrites ../js/eva; commit it with the source change

- `src/main.tsx` mounts into `#project-maps` and follows the
  `project-view` radio buttons.
- `src/projects.ts` lists the projects; `src/SystemMapView.tsx` and
  `src/TopoView.tsx` lay them out; the 3D map picks one of four
  terrains EVA-UI's docs preview offers (not its flat plane) at random
  each time it mounts.
- `src/SystemMapView.tsx` makes each project node on the 2D map a link
  to the project's page (`system-map.tsx`'s `linkNodes`, below);
  `src/site.css` hides the map's own SVG file block, so the file-block
  changes to `system-map.tsx` below are currently unseen.
- `src/levels.tsx` is the solo5-mac page's level bars: EVA-UI's
  `level-bars.tsx` (with `progress.tsx` and `evangelion-meter.css`, which
  it uses, both unchanged) drawn as EVA-UI's docs example (five disks and
  a threshold line, full width, no box, heading or labels), the threshold
  moving each second to F(8 + N) mod 100 percent (21, 34, 55, ...), N the
  seconds since the page loaded. `src/levels.css` gives it the site's
  palette and the few base EVA-UI rules it needs.
- `src/stack.tsx` is the project pages' stack, at the top of each (their
  own widgets are at the bottom): EVA-UI's `area-chart.tsx` (with
  `evangelion-area-chart.css`, both unchanged) stacked and expanded, drawn
  as the solo5-mac page's diagram of VMs, containers and unikernels draws
  a stack:
  solo5-mac, then Soma, then Browser, Kykeon and Market in thirds, then
  Agora, each in its project's colour and labelled, their thicknesses
  swelling and thinning as they drift. On each page its own project's
  part is filled and the others are outlined links to their pages,
  filling half way under the pointer. Clicked, a part ripples as it fills
  and the page's own part empties, while `../js/project-page.js`
  (`window.rcSwitchTo`) rolls the page up under the stack and slides the
  title's name into its caret; the next page gets the stack's drawing and
  clock (`window.rcStackSave`, `window.rcStackClock`), so the stack
  carries on through the load with no loading screen, and its name slides
  out of the caret as its page unfurls. The middle layer is three series,
  each nonzero over its own third, sampled every pixel so the step between
  them stands upright under a bar. The chart fills only the page's part;
  the outlines, links, labels and bars lie over it, on the chart's curve
  (its exported `linePath`). `src/stack.css` gives it the site's palette,
  the chart's lines in the page background as the gaps, without its card,
  grid, ticks or tooltip. `area-chart.tsx` measures its width before its
  first paint (a layout effect) rather than only after it, so it never
  shows a frame at the 560 px it starts at (on the next page, coming by
  the stack, that frame showed as a shortened copy of the filled part).
- `src/strips.tsx` is the Market page's offset strips: EVA-UI's
  `sync/offset-strips.tsx` and `sync/model.ts` (with
  `evangelion-sync.css`, all unchanged) with the docs demo's three
  channels (no caption, scale note, channel labels or state tags),
  cycling on their own: LOCKED until all three have been green
  for 0.5 s, then LOST until at least two have been red for 1 s, and
  again. `src/strips.css` and `src/sync.css` give it the site's palette.
- `src/scope.tsx` is the Soma page's scope: EVA-UI's `sync/scope.tsx`
  (unchanged, on the same model) with three channels of the "contact"
  preset (inside the limit while drifting), cycling
  1 s LOCKED, 2 s DRIFTING, 3 s LOST, and again; stretched to the shared
  shape (below), with no caption, unit, phase scale, alarm
  plate or frame.
- `src/connectors.tsx` is the browser page's connector wall: EVA-UI's
  `connectors.tsx` (with `evangelion-connectors.css`, both unchanged) on
  its docs demo's ALL SEATED setting, the seating sweep replaying in a
  loop, with no labels, BORDER-LINE plate or red leads; `src/connectors.css`
  gives it the site's palette and shows only the lower half of the wall,
  fitted to the content width, with the connectors its edges would cut
  hidden, and the traces and nodes that then lead nowhere.
- `src/wave.tsx` is the Kykeon page's waveform: EVA-UI's `waveform.tsx`
  (with `evangelion-waveform.css`, both unchanged) bare, full width, at
  phase 0. `src/wave.css` gives it the site's palette.
- `src/flow.tsx` is the Agora page's logic flow: EVA-UI's `flow.tsx`
  (with `evangelion-flow.css`, both unchanged; it runs on React Flow,
  `@xyflow/react`, MIT License) on its sample graph, playing its docs
  demo's intrusion in a loop: the intrusion at the demo's pace, a 0.5 s
  hold, undone in reverse at twice the pace, packets running
  backwards, and another 0.5 s hold. The trace panel on the right is
  moved clear of Q-prog and shortened, and falls and recovers with
  Q-prog instead of always showing fallen; every node is framed whole,
  spread sideways to fill the frame's width. Only bordered text shows (no
  names, banner, title, notes or cell labels), and that as skeleton bars:
  `src/skeleton.woff`, built by `scripts/skeleton-font.py`.
  `src/flow.css` gives it the site's palette, cells falling to the
  solo5-mac page's green rather than red.
- Every page's animation has the browser page's connector wall's shape:
  full content width, 1070 x 260 (`aspect-ratio` in each page's CSS). The
  level bars' segments share the height; the strips, like the scope,
  stretch their drawing to it, lines keeping their width and the strips'
  text scaled back (`src/strips.tsx`); the logic flow spreads to it.
- `vite.pages.config.ts` builds those seven apart from the maps, into
  `../js/eva/eva-levels.*`, `eva-stack.*`, `eva-strips.*`, `eva-wave.*`,
  `eva-scope.*`, `eva-connectors.*` and `eva-flow.*` with a shared React chunk (`eva-pages-*`), so those pages don't load the maps.
- `src/site.css` sets EVA-UI's colour and font variables to the site's
  palette and DepartureMono, but for the header's view and zoom buttons
  (`#map-views`) and the projects' descriptions on both maps, in Ioskeley
  Mono. The stack keeps DepartureMono too; the widgets
  at the foot of the project pages are in Ioskeley Mono, like the text above
  them (`../styles.css`).
- `src/components/evangelion/` is EVA-UI's source as its shadcn registry
  ships it (https://www.ff.bio/ui/evangelion, MIT License), with two
  changes: `TOPO_SKIN.original` in `topo-map.tsx` carries the site's
  palette, as the canvas can't read CSS variables; and `system-map.tsx`'s
  corner block reads a clicked node as its name alone, without "NODE : "
  or the KIND and STATUS lines, and links a node's optional `href` under
  it as CLICK HERE TO LEARN MORE, the block set on the svg's left edge
  (in line with the page) rather than the drawing's; a node's optional `icon` (SVG path
  data) is drawn left of its label. `topo-map.tsx`'s markers take the
  same optional `icon`, shown left of the name in their card, and an
  optional `href`: once pinned, the card links there and its PINNED tag
  becomes Phosphor's arrow-up-right; and `wheelZoom`, which zooms on a
  plain scroll rather than only with Ctrl/⌘ or a pinch (its zoom buttons'
  tooltips then say "scroll"), and `controlsPortal`, an element to render
  the view and zoom buttons into instead of over the map (the page puts
  them in its header). Its tones add orange, violet and magenta, so each
  project's marker has its own colour (`src/site.css` colours their
  leader lines, brackets and cards). Its `tooltipLinger` keeps a marker's hover card up
  that long after the pointer leaves the marker, and while the pointer is
  on the card (the page uses 1 s); with the pointer on a card, its marker
  shows as pinned (marker, card and link), so the card highlights and a
  click follows its link without the marker clicked first. A marker grows
  into its pinned look (and back) over 250 ms, the two footprints
  cross-fading, rather than at once; the card takes the pointer only once
  it has settled where it belongs (80 ms), and reads its own
  pointerenter/pointerleave. `previewMarkerId` shows a marker's card as
  if hovered (the home page, coming back from a project's page, flies the
  project's name onto it: `window.rcShowCard` in `src/main.tsx`, which
  also holds the map still meanwhile). `markerScreens` is filled each
  frame with where every marker projects, in sight or not (the move from
  2D to 3D aims its cards by it, `src/flight.ts`). A marker out of
  sight (behind the camera, off the stage, or behind the terrain, found
  by marching the sight line over the heightfield) takes no hover or
  click. Its `markerTone` draws every marker in
  one tone without rebuilding the terrain: switching to 2D, the markers
  turn blue and `src/flight.ts` gives their cards the 2D map's node
  form where they are (the icon and name growing into the node's,
  the detail line giving way to the node's wrapped note), then moves them onto its nodes before the rest of
  it fades in; switching to 3D runs that the other way, the nodes
  taking a card's shape where they are, then moving as they take their
  markers' colours (`src/projects.ts` has each project's tone) over the
  3D map fading in, its markers in those colours throughout (the map's
  `onSurfaceLoad` tells it when the terrain the cards aim for is in). It is one timeline that plays either way, with
  both maps up until it ends (the 3D layer never fully transparent, so
  the browser paints it before it fades in rather than as it does), so switching back midway turns it round
  where it is. `src/main.tsx` also gives the loading screen
  (`js/hex-loader.js`) `window.rcMarkers()`, where the 3D markers in view
  stand on screen and their colours, so the screen's last frame can colour
  the cell nearest each and glide it into its marker as it fades. The 3D view button reads HIGH, and there is no TOP
  button.
- `system-map.tsx` takes `linkNodes`: a node with an `href` is drawn as
  an SVG link to it instead of a selectable button, and any other node
  (the centre) as plain drawing that can't be clicked.
- `system-map.tsx` takes `headerBand`: false leaves out the empty band
  above the drawing for the file block and title, which the 2D map
  doesn't show, so the drawing fills the space under the page header.
- `system-map.tsx` nodes take an optional `note`, a line wrapped under
  the label (the 2D map puts each project's description there); in the
  clusters layout group hubs then grow to fit it, `noteWidth` wide.
- `system-map.tsx` also takes `groupAt`: fixed centres for the clusters
  layout's groups, which the 2D map uses at 500 px and narrower to stand
  the projects in a tall two-column rectangle instead of a hexagon,
  stretched to the height under the page header.
  `src/icons.ts` holds each project's
  Phosphor icon (MIT License) as path data.
