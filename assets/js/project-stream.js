/* Home page project stream: the project cards float up a convex 3D ring.
   Built from the approved prototype (project-stream-test.html, Dec 2026).

   - The existing cards in .project-grid stay in the page (visually hidden) as the source of
     truth: their order decides the stream's order, a card commented out in index.html is left
     out here too, and clicking a tile clicks its card, which opens the project overlay
     (project-overlay.js). Without JavaScript the plain grid shows as before.
   - Mouse/trackpad: the cursor steers (edges set speed and direction, sideways turns the ring),
     the wheel scrolls the stream with inertia, hold to pause, drag to scrub, hover reveals
     colour and plays the frames.
   - Touch: the section is taller than the screen and the stream is pinned while the page
     scrolls past, so a finger drag moves the stream and the page never gets stuck. A finger on
     a tile (press and hold, or dragging) works like hover. Frames also autoplay one tile after
     another, like the old list did on phones. */
(function () {
  "use strict";

  var STREAM = [
 {
  "id": "control-performance-trust-installation",
  "meta": "Interaction Design, Media Art",
  "frames": [
   "assets/img/control-installation/control-installation-01.jpg",
   "assets/img/control-installation/control-installation-03.jpg",
   "assets/img/control-installation/control-installation-04.jpg",
   "assets/img/control-installation/control-installation-05.jpg",
   "assets/img/control-installation/control-installation-06.jpg"
  ],
  "overlay": "assets/frames/control-performance-trust-installation/control-performance-trust-installation-title.svg",
  "title": "Untitled (Mirror)",
  "places": [
   [
    22.688,
    -6.0,
    54.987,
    106.0,
    5.66,
    4.946,
    0.0,
    4.286
   ],
   [
    25.013,
    -0.0,
    49.975,
    100.0,
    0.0,
    0.064,
    0.0,
    0.064
   ],
   [
    25.035,
    0.0,
    49.93,
    100.0,
    -0.0,
    0.02,
    0.0,
    0.02
   ],
   [
    25.022,
    -0.0,
    49.955,
    100.0,
    0.0,
    0.045,
    0.0,
    0.045
   ],
   [
    25.013,
    -0.0,
    49.975,
    100.0,
    0.0,
    0.064,
    0.0,
    0.064
   ]
  ]
 },
 {
  "id": "control-performance-trust-publication",
  "meta": "Design Research, Surveillance Studies",
  "frames": [
   "assets/img/control-publication/control-publication-01.jpg",
   "assets/img/control-publication/control-publication-02.jpg",
   "assets/img/control-publication/control-publication-03.jpg"
  ],
  "overlay": "assets/frames/control-performance-trust-publication/control-performance-trust-publication-title.svg",
  "title": "Control, Performance & Trust",
  "places": [
   [
    25.013,
    -0.0,
    49.975,
    100.0,
    0.0,
    0.064,
    0.0,
    0.064
   ],
   [
    25.045,
    -17.03,
    49.91,
    134.059,
    12.703,
    0.0,
    12.703,
    0.0
   ],
   [
    25.045,
    -22.357,
    49.91,
    144.714,
    15.449,
    0.0,
    15.449,
    0.0
   ]
  ]
 },
 {
  "id": "quantum-abacus",
  "meta": "Interaction Design, Science Communication",
  "frames": [
   "assets/img/quantum-abacus/quantum-abacus-03.jpg",
   "assets/img/quantum-abacus/quantum-abacus-02.jpg",
   "assets/img/quantum-abacus/quantum-abacus-01.jpg",
   "assets/img/quantum-abacus/quantum-abacus-08.jpg",
   "assets/img/quantum-abacus/quantum-abacus-07.jpg",
   "assets/img/quantum-abacus/quantum-abacus-06.jpg"
  ],
  "overlay": "assets/frames/quantum-abacus/quantum-abacus-title.svg",
  "title": "Quantum Abacus",
  "places": [
   [
    20.397,
    -0.0,
    59.206,
    100.0,
    0.0,
    7.85,
    0.0,
    7.85
   ],
   [
    20.397,
    -0.0,
    59.206,
    100.0,
    0.0,
    7.85,
    0.0,
    7.85
   ],
   [
    25.045,
    -6.825,
    68.087,
    115.0,
    5.935,
    26.696,
    7.109,
    0.0
   ],
   [
    25.013,
    -0.0,
    49.975,
    100.0,
    0.0,
    0.064,
    0.0,
    0.064
   ],
   [
    25.013,
    -0.0,
    49.975,
    100.0,
    0.0,
    0.064,
    0.0,
    0.064
   ],
   [
    25.013,
    -0.0,
    49.975,
    100.0,
    0.0,
    0.064,
    0.0,
    0.064
   ]
  ]
 },
 {
  "id": "unwinding",
  "meta": "Exhibition Design, Pavilion Concept",
  "frames": [
   "assets/img/unwinding/unwinding-09.jpg",
   "assets/img/unwinding/unwinding-00.jpg",
   "assets/img/unwinding/unwinding-01.jpg",
   "assets/img/unwinding/unwinding-10.jpg",
   "assets/img/unwinding/unwinding-02.jpg",
   "assets/img/unwinding/unwinding-07.jpg",
   "assets/img/unwinding/unwinding-08.jpg"
  ],
  "overlay": "assets/frames/unwinding/unwinding-title.svg",
  "title": "Unwinding",
  "places": [
   [
    25.045,
    -21.641,
    49.91,
    121.641,
    17.791,
    0.0,
    0.0,
    0.0
   ],
   [
    25.022,
    -0.0,
    49.955,
    100.0,
    0.0,
    0.045,
    0.0,
    0.045
   ],
   [
    25.042,
    -0.0,
    49.916,
    100.0,
    0.0,
    0.006,
    0.0,
    0.006
   ],
   [
    33.348,
    -35.714,
    33.304,
    171.429,
    6.289,
    0.0,
    6.289,
    0.0,
    0,
    -90
   ],
   [
    25.042,
    -0.0,
    49.916,
    100.0,
    0.0,
    0.006,
    0.0,
    0.006,
    1
   ],
   [
    25.022,
    -0.0,
    49.955,
    100.0,
    0.0,
    0.045,
    0.0,
    0.045
   ],
   [
    25.022,
    -0.0,
    49.955,
    100.0,
    0.0,
    0.045,
    0.0,
    0.045
   ]
  ]
 },
 {
  "id": "tidal-exposures",
  "meta": "Photographic Experiments",
  "frames": [
   "assets/img/tidal-exposures/tidal-exposures-01.jpg",
   "assets/img/tidal-exposures/tidal-exposures-03.jpg",
   "assets/img/tidal-exposures/tidal-exposures-05.jpg",
   "assets/img/tidal-exposures/tidal-exposures-04.jpg"
  ],
  "overlay": "assets/frames/tidal-exposures/tidal-exposures-title.svg",
  "title": "Tidal Exposures",
  "places": [
   [
    25.013,
    -0.0,
    49.975,
    100.0,
    0.0,
    0.064,
    0.0,
    0.064
   ],
   [
    25.013,
    -0.0,
    49.975,
    100.0,
    0.0,
    0.064,
    0.0,
    0.064
   ],
   [
    24.596,
    -0.0,
    50.809,
    100.0,
    0.0,
    0.884,
    0.0,
    0.884
   ],
   [
    24.323,
    -0.0,
    51.113,
    100.0,
    0.0,
    0.941,
    0.0,
    1.412
   ]
  ]
 },
 {
  "id": "typecase",
  "meta": "Interface Design, macOS Development",
  "frames": [
   "assets/img/typecase/typecase-01.jpg",
   "assets/img/typecase/typecase-02.jpg",
   "assets/img/typecase/typecase-03.jpg",
   "assets/img/typecase/typecase-04.jpg"
  ],
  "overlay": "assets/frames/typecase/typecase-title.svg",
  "title": "Typecase",
  "places": [
   [
    25.045,
    -7.371,
    49.91,
    115.42,
    6.386,
    0.0,
    6.974,
    0.0
   ],
   [
    25.045,
    -7.371,
    49.91,
    115.42,
    6.386,
    0.0,
    6.974,
    0.0
   ],
   [
    25.045,
    -7.371,
    49.91,
    115.42,
    6.386,
    0.0,
    6.974,
    0.0
   ],
   [
    25.045,
    -7.371,
    49.91,
    115.42,
    6.386,
    0.0,
    6.974,
    0.0
   ]
  ]
 },
 {
  "id": "un-identikit",
  "meta": "Speculative Design, Fashion, Storytelling",
  "frames": [
   "assets/img/un-identikit/un-identikit-01.jpg",
   "assets/frames/un-identikit/Un-Identikit_mask_1.jpg",
   "assets/frames/un-identikit/Un-Identikit_mask_2.jpg",
   "assets/frames/un-identikit/Un-Identikit_mask_3.jpg"
  ],
  "overlay": "assets/frames/un-identikit/un-identikit-title.svg",
  "title": "Un-Identikit",
  "places": [
   [
    25.045,
    -17.434,
    49.91,
    117.434,
    14.846,
    0.0,
    0.0,
    0.0
   ],
   [
    0,
    0,
    100,
    100,
    0,
    25.045,
    0,
    25.045
   ],
   [
    0,
    0,
    100,
    100,
    0,
    25.045,
    0,
    25.045
   ],
   [
    0,
    0,
    100,
    100,
    0,
    25.045,
    0,
    25.045
   ]
  ]
 },
 {
  "id": "happy-new-music-visuals",
  "meta": "Motion",
  "frames": [
   "assets/img/happy-new-music-visuals/happy-new-music-visuals-01.jpg",
   "assets/img/happy-new-music-visuals/happy-new-music-visuals-07.webp",
   "assets/img/happy-new-music-visuals/happy-new-music-visuals-03.jpg",
   "assets/img/happy-new-music-visuals/happy-new-music-visuals-09.webp",
   "assets/img/happy-new-music-visuals/happy-new-music-visuals-06.jpg"
  ],
  "overlay": "assets/frames/happy-new-music-visuals/happy-new-music-visuals-title.svg",
  "title": "Happy New Music Visuals",
  "places": [
   [
    25.013,
    -0.0,
    49.975,
    100.0,
    0.0,
    0.064,
    0.0,
    0.064
   ],
   [
    24.822,
    -0.0,
    59.206,
    100.0,
    0.0,
    15.324,
    0.0,
    0.377
   ],
   [
    25.013,
    -0.0,
    49.975,
    100.0,
    0.0,
    0.064,
    0.0,
    0.064
   ],
   [
    20.397,
    -0.0,
    59.206,
    100.0,
    0.0,
    7.85,
    0.0,
    7.85
   ],
   [
    25.045,
    -0.023,
    49.91,
    100.045,
    0.023,
    0.0,
    0.023,
    0.0
   ]
  ]
 },
 {
  "id": "happy-birthday-widget",
  "meta": "iOS App, Earlier Work",
  "frames": [
   "assets/frames/happy-birthday-widget/frame1.jpg",
   "assets/frames/happy-birthday-widget/frame2.jpg",
   "assets/frames/happy-birthday-widget/frame3.jpg"
  ],
  "overlay": "assets/frames/happy-birthday-widget/happy-birthday-widget-title.svg",
  "title": "Happy Birthday Widget",
  "places": [
   [
    0,
    0,
    100,
    100,
    0,
    25.045,
    0,
    25.045
   ],
   [
    0,
    0,
    100,
    100,
    0,
    25.045,
    0,
    25.045
   ],
   [
    0,
    0,
    100,
    100,
    0,
    25.045,
    0,
    25.045
   ]
  ]
 }
];

  var TILE_COUNT = 18;                       // tile instances on the ring (projects repeat)
  var CAM_Z = 1800;                          // perspective distance (matches the CSS)
  var MAX_CARD_TURN = 35 * Math.PI / 180;    // largest turn of a card away from facing the viewer
  var ARC = 70 * Math.PI / 180;              // tiles only sit on the front of the ring
  var CENTER_DRIFT = 18.5;                   // px/s, slow upward drift
  var EDGE_SPEED = 422;                      // px/s at the very top or bottom edge
  var HOVER_SLOW = 0.55;                     // stream speed while a tile is hovered
  var AUTOPLAY_GAP_MS = 3000;                // touch: time between autoplaying tiles

  var section = document.getElementById("projects");
  var grid = section && section.querySelector(".project-grid");
  if (!section || !grid || !window.requestAnimationFrame) { return; }

  var byId = {};
  STREAM.forEach(function (p) { byId[p.id] = p; });

  // Projects in the order of the cards in the page; each keeps a link to its card.
  var projects = [];
  Array.prototype.forEach.call(grid.querySelectorAll(".project-card[data-project-id]"), function (card) {
    var p = byId[card.getAttribute("data-project-id")];
    if (p) { projects.push({ data: p, card: card }); }
  });
  if (!projects.length) { return; }

  var touchMq = window.matchMedia ? window.matchMedia("(hover: none), (pointer: coarse)") : { matches: false };
  var reduceMq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
  var desktopMq = window.matchMedia ? window.matchMedia("(min-width: 901px)") : { matches: true };
  // Phones: the stream fills the screen behind the bio card, which scrolls up over it with the
  // page. A finger drag on the stream moves the stream, not the page.
  var phoneMq = window.matchMedia ? window.matchMedia("(max-width: 900px)") : { matches: false };
  var introCard = document.querySelector(".intro");
  // 800-900px: the card sits at the left (see project-stream.css), so the caption stays in
  // the window's bottom right corner as on desktop instead of riding above the card.
  var sideCardMq = window.matchMedia ? window.matchMedia("(min-width: 800px)") : { matches: false };
  var burgerEl = document.querySelector(".header-burger-btn");
  // Phones: the stream is moved down with the scroll (see project-stream.css) by a
  // scroll-driven animation over the page's scroll range; without that support it is
  // moved here on scroll.
  var scrollTimeline = !!(window.CSS && CSS.supports && CSS.supports("animation-timeline", "scroll()"));
  function syncPin() {
    var de = document.documentElement;
    var max = Math.max(0, de.scrollHeight - de.clientHeight);
    de.style.setProperty("--ps-max-scroll", max + "px");
    if (!scrollTimeline && root) {
      var shift = phone ? "translateY(" + Math.min(max, Math.max(0, window.scrollY)) + "px)" : "";
      root.style.transform = shift;
      var burgerBox = document.querySelector(".header-burger");
      if (burgerBox) {
        var menuOpen = document.body.classList.contains("header--menu-open");
        burgerBox.style.transform = phone && !menuOpen ? shift : "";
      }
    }
  }
  window.addEventListener("scroll", function () { if (!scrollTimeline && phone) { syncPin(); } }, { passive: true });
  window.addEventListener("load", function () { syncPin(); });
  if (window.ResizeObserver) { new ResizeObserver(function () { syncPin(); }).observe(document.body); }
  // ---- DOM ----
  var root = document.createElement("div");
  root.className = "ps";
  root.setAttribute("aria-hidden", "true");   // the hidden grid stays the accessible version
  root.innerHTML =
    '<div class="ps-edge ps-edge--top"></div><div class="ps-edge ps-edge--bottom"></div>' +
    '<div class="ps-stage"><div class="ps-spin"></div>' +
      '<p class="ps-caption"><span class="ps-caption-default">Projects</span><span class="ps-caption-project">&nbsp;<em>&nbsp;</em></span></p>' +
    '</div>';
  section.insertBefore(root, grid);
  section.classList.add("has-stream");
  document.documentElement.classList.add("has-project-stream");
  document.documentElement.classList.remove("ps-pending");

  var stage = root.querySelector(".ps-stage");
  var spin = root.querySelector(".ps-spin");
  var caption = root.querySelector(".ps-caption");
  var captionProject = root.querySelector(".ps-caption-project");
  var edgeTop = root.querySelector(".ps-edge--top");
  var edgeBot = root.querySelector(".ps-edge--bottom");   // always on; strengthens near the edge

  var touchMode = false, phone = false;
  var touchY = 0, touchX = 0, touchT = 0, touchDownX = 0, touchDownY = 0, fingerVel = 0;
  var W = 0, H = 0, R = 400, FIELD_H = 1200, TILE_W = 300, X_MAX = 1e9;
  // A narrow ring (tiles can't sit side by side, e.g. on phones) zigzags in two loose
  // columns; every card then turns further towards its side, the outer ones most, so the
  // stream doesn't look flat.
  var narrowRing = false;
  var NARROW_EXTRA_TURN = 22 * Math.PI / 180;
  var tiles = [];
  var flow = 0, vel = CENTER_DRIFT, speedMul = 1, holding = false, holdAmt = 1, hoverAmt = 1;
  var scrollVel = 0, rot = 0, dragRot = 0, tilt = 0, cx = 0, cy = 0;
  var dragging = false, lastX = 0, lastY = 0, downX = 0, downY = 0, moved = false;
  var frameBox = null;
  var hotTile = null, lastPX = -1, lastPY = -1;
  var paused = false, rafId = 0, last = 0;
  var startPlaced = false;

  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function smoothstep(a, b, v) { var t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  // Same as the live cards: "macOS" and "iOS" keep their case in the capitalised meta line.
  function metaHtml(s) { return esc(s).replace(/\b(macOS|iOS)\b/g, '<span class="keep-case">$1</span>'); }

  // ---- Hover zones ----
  // A card only reacts where it shows something: over its picture, over the letters of its
  // title (not the empty parts of the 2234x744 title artwork) and over the text of its
  // subtitle. Each card carries invisible zones (in % of the card) and its subtitle text takes
  // the pointer; the browser hit-tests them in 3D (see updateHot). All of it is worked out
  // from a project's frames, places, title artwork and meta, so new projects need nothing.
  function zoneHtml(z) {
    return '<span class="ps-hit" style="left:' + z[0].toFixed(3) + "%;top:" + z[1].toFixed(3) +
      "%;width:" + z[2].toFixed(3) + "%;height:" + z[3].toFixed(3) + '%"></span>';
  }
  // The picture: everything any of the frames shows (after its clip, mirroring and turn),
  // within the card. Worked out in card pixels (2234x744), as a turn needs square units.
  function pictureZone(p) {
    if (!p.places || !p.places.length) { return [0, 0, 100, 100]; }
    var CW = 2234, CH = 744, l = CW, t = CH, r = 0, b = 0;
    p.places.forEach(function (pl) {
      var c = pl.length > 4 ? [pl[4], pl[5], pl[6], pl[7]] : [0, 0, 0, 0];   // top right bottom left
      if (pl[8] === 1) { c = [c[0], c[3], c[2], c[1]]; }                       // mirrored frame
      var w = pl[2] * CW / 100, h = pl[3] * CH / 100;
      var mx = pl[0] * CW / 100 + w / 2, my = pl[1] * CH / 100 + h / 2;
      var x0 = -w / 2 + w * c[3] / 100, x1 = w / 2 - w * c[1] / 100;
      var y0 = -h / 2 + h * c[0] / 100, y1 = h / 2 - h * c[2] / 100;
      var a = (pl[9] || 0) * Math.PI / 180, co = Math.cos(a), si = Math.sin(a);
      [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].forEach(function (q) {
        var px = mx + q[0] * co - q[1] * si, py = my + q[0] * si + q[1] * co;
        l = Math.min(l, px); r = Math.max(r, px); t = Math.min(t, py); b = Math.max(b, py);
      });
    });
    l = Math.max(0, l); t = Math.max(0, t); r = Math.min(CW, r); b = Math.min(CH, b);
    return [l / CW * 100, t / CH * 100, (r - l) / CW * 100, (b - t) / CH * 100];
  }
  // The title: the artwork is drawn small once per title, and its letters are grouped into
  // word-sized boxes (gaps between letters are bridged, gaps between words mostly not).
  var titleZoneCache = {};
  function addTitleZones(box, url) {
    var c = titleZoneCache[url];
    if (!c) {
      c = titleZoneCache[url] = { boxes: [], zones: null };
      var im = new Image();
      im.onload = function () {
        try { c.zones = titleZones(im); } catch (err) { c.zones = []; }
        c.boxes.forEach(function (bx) { bx.insertAdjacentHTML("beforeend", c.zones.map(zoneHtml).join("")); });
      };
      im.src = url;
    }
    if (c.zones) { box.insertAdjacentHTML("beforeend", c.zones.map(zoneHtml).join("")); }
    else { c.boxes.push(box); }
  }
  function titleZones(im) {
    var w = 559, h = 186, GX = 5, GY = 3, PAD = 1;   // 1/4 of the card; bridges in px
    var cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    var g = cv.getContext("2d");
    g.drawImage(im, 0, 0, w, h);
    var a = g.getImageData(0, 0, w, h).data;
    var ink = new Uint8Array(w * h);
    for (var i = 0; i < w * h; i++) { ink[i] = a[i * 4 + 3] > 40 ? 1 : 0; }
    // Bridge small gaps: grow the letters sideways by GX and up/down by GY.
    var grown = new Uint8Array(w * h), x, y, k;
    for (y = 0; y < h; y++) {
      for (x = 0; x < w; x++) {
        if (!ink[y * w + x]) { continue; }
        for (var yy = Math.max(0, y - GY); yy <= Math.min(h - 1, y + GY); yy++) {
          for (var xx = Math.max(0, x - GX); xx <= Math.min(w - 1, x + GX); xx++) { grown[yy * w + xx] = 1; }
        }
      }
    }
    // Each connected group becomes one box, shrunk back to the letters it holds.
    var seen = new Uint8Array(w * h), out = [], stack = [];
    for (k = 0; k < w * h; k++) {
      if (!grown[k] || seen[k]) { continue; }
      var l = w, t = h, r = -1, b = -1;
      seen[k] = 1; stack.push(k);
      while (stack.length) {
        var q = stack.pop(), qx = q % w, qy = (q - qx) / w;
        if (ink[q]) { l = Math.min(l, qx); r = Math.max(r, qx); t = Math.min(t, qy); b = Math.max(b, qy); }
        if (qx > 0 && grown[q - 1] && !seen[q - 1]) { seen[q - 1] = 1; stack.push(q - 1); }
        if (qx < w - 1 && grown[q + 1] && !seen[q + 1]) { seen[q + 1] = 1; stack.push(q + 1); }
        if (qy > 0 && grown[q - w] && !seen[q - w]) { seen[q - w] = 1; stack.push(q - w); }
        if (qy < h - 1 && grown[q + w] && !seen[q + w]) { seen[q + w] = 1; stack.push(q + w); }
      }
      if (r < 0) { continue; }
      l = Math.max(0, l - PAD); t = Math.max(0, t - PAD); r = Math.min(w - 1, r + PAD); b = Math.min(h - 1, b + PAD);
      out.push([l / w * 100, t / h * 100, (r - l + 1) / w * 100, (b - t + 1) / h * 100]);
    }
    return out;
  }

  // ---- Build tiles ----
  function build() {
    for (var k = 0; k < TILE_COUNT; k++) {
      var entry = projects[k % projects.length];
      var p = entry.data;
      var el = document.createElement("div");
      el.className = "ps-tile";

      var frames = p.frames.map(function (src, i) {
        // pl = [left, top, width, height] of the whole picture in % of the 2234x744 card, then
        // the clip to the centred 1115x744 picture box as [top, right, bottom, left] in % of the
        // picture; a ninth value of 1 mirrors it and a tenth turns it by that many degrees (the
        // box is then given unturned, the clip too). Image files are never altered.
        var pl = p.places && p.places[i];
        var extra = pl && pl.length > 4 ? ";clip-path:inset(" + pl[4] + "% " + pl[5] + "% " + pl[6] + "% " + pl[7] + "%)" : "";
        var turn = [];
        if (pl && pl[8] === 1) { turn.push("scaleX(-1)"); }
        if (pl && pl[9]) { turn.push("rotate(" + pl[9] + "deg)"); }
        if (turn.length) { extra += ";transform:" + turn.join(" "); }
        var style = pl ? ' style="left:' + pl[0] + "%;top:" + pl[1] + "%;width:" + pl[2] + "%;height:" + pl[3] + "%" + extra + '"' : "";
        return "<img" + ' src="' + esc(src) + '" alt="" decoding="sync" draggable="false"' + style + ">";
      }).join("");
      var overlay = p.overlay ? '<img class="ps-title" src="' + esc(p.overlay) + '" alt="" draggable="false">' : "";

      el.innerHTML =
        '<div class="ps-media"><div class="ps-frames">' + frames + "</div>" + overlay +
        '<div class="ps-hits">' + zoneHtml(pictureZone(p)) + "</div></div>" +
        '<p class="ps-meta"><span class="ps-hit-text">' + metaHtml(p.meta) + "</span></p>";
      spin.appendChild(el);
      if (p.overlay) { addTitleZones(el.querySelector(".ps-hits"), p.overlay); }

      var imgs = Array.prototype.slice.call(el.querySelectorAll(".ps-frames img"));
      // Decode every frame up front so a frame change never shows a gap.
      imgs.forEach(function (im) { if (im.decode) { im.decode().catch(function () {}); } });

      var tile = { el: el, imgs: imgs, p: p, card: entry.card, a: 0, y0: 0, idx: 0, acc: 0, op: -1,
                   intro: true, playing: false, stopReq: false, occ: 1, tgt: 1, want: 1 };
      el._psTile = tile;
      tiles.push(tile);
      el.addEventListener("click", (function (t) {
        return function (e) {
          if (moved) { e.preventDefault(); return; }
          t.card.click();   // project-overlay.js opens the project from its card
        };
      })(tile));
    }
  }

  // ---- Layout ----
  function layout() {
    touchMode = touchMq.matches;
    root.classList.toggle("is-touch", touchMode);
    phone = phoneMq.matches;
    section.classList.toggle("has-stream--touch", touchMode);
    section.classList.toggle("has-stream--phone", phone);
    root.classList.toggle("is-phone", phone);
    document.documentElement.classList.toggle("has-project-stream--phone", phone);

    // Desktop: the project column starts at the very top of the page, so the pinned stream
    // fills the window from top to bottom (the section is pulled up by its offset).
    section.style.marginTop = "";
    section.style.marginBottom = "";
    if (phone) {
      // Phones: the stream starts at the very top of the screen, behind the menu button; the
      // card's offset below it is set from the same measure (--ps-row-top, see the CSS).
      var ownMargin = parseFloat(window.getComputedStyle(section).marginTop) || 0;
      var rowTop = section.getBoundingClientRect().top + window.scrollY - ownMargin;
      document.documentElement.style.setProperty("--ps-row-top", rowTop + "px");
      section.style.marginTop = (-rowTop) + "px";
    }
    if (desktopMq.matches) {
      var top = section.getBoundingClientRect().top + window.scrollY;
      section.style.marginTop = (-top) + "px";
      // ...and reaches down to the green footer band, so at the end of the page the stream's
      // bottom edge sits flush on the band (it would otherwise stop at the page's padding).
      var footer = document.querySelector(".footer");
      if (footer) {
        var gap = footer.getBoundingClientRect().top - section.getBoundingClientRect().bottom;
        if (gap > 0) { section.style.marginBottom = (-gap) + "px"; }
      }
    }

    var winW = window.innerWidth;
    // The edge glow reaches out past the project column to the window's right edge and on
    // the left to the side rail (it stops at the rail, so it never lies over the wordmark
    // and its hover animations), so it isn't cut off where the column ends.
    var sr = root.getBoundingClientRect();
    var docW = document.documentElement.clientWidth;
    var rail = document.querySelector(".side-rail");
    var railR = 0;
    if (rail && rail.offsetWidth) { railR = rail.getBoundingClientRect().right; }
    root.style.setProperty("--ps-gap-right", Math.max(0, docW - sr.right) + "px");
    root.style.setProperty("--ps-gap-left", Math.max(0, sr.left - railR) + "px");

    W = stage.clientWidth;
    H = stage.clientHeight;
    // Never smaller than 311px (10% above their size at a 1300px window), so tiles stay
    // readable on tablets and phones.
    TILE_W = clamp(winW * 0.2178, 311, 396);
    root.style.setProperty("--ps-w", TILE_W + "px");
    // Desktop keeps the approved proportions (relative to the window); narrower screens size
    // the ring to the column so the tiles still zigzag apart.
    R = desktopMq.matches ? Math.max(winW * 0.1674, 98) : Math.max(W * 0.3, 98);
    // Keep every tile, title included, inside the column (only matters on narrow screens).
    X_MAX = Math.max(0, W / 2 - TILE_W * 0.46);
    var cardH = TILE_W * 744 / 2234;
    FIELD_H = Math.max(H * 1.8, 900, (TILE_COUNT / 2) * (cardH + 36) * 1.6);
    // If the ring is too narrow for two tiles side by side, space them out vertically instead.
    var needX = TILE_W * 0.88, needY = (cardH + 46) * 1.08;
    narrowRing = 2 * halfSpan() < needX;
    if (narrowRing) { FIELD_H = Math.max(FIELD_H, TILE_COUNT * needY * 1.05); }
    for (var k = 0; k < tiles.length; k++) { tiles[k].y0 = (k / tiles.length) * FIELD_H; }
    placeSlots();
    measureFrame();
    if (!startPlaced) { flow = -FIELD_H / 2; startPlaced = true; }   // first project starts centred
    syncPin();
  }

  function halfSpan() { return Math.min(R * Math.sin(ARC), X_MAX); }

  // Give each tile a horizontal slot so tiles at similar heights are at least one tile apart;
  // positions only move together afterwards, so tiles never overlap.
  function placeSlots() {
    var X = halfSpan();
    var cardH = TILE_W * 744 / 2234;
    var needX = TILE_W * 0.88, needY = (cardH + 46) * 1.08;
    var n = tiles.length, conf = [], k, j;
    for (k = 0; k < n; k++) {
      conf[k] = [];
      for (j = 0; j < n; j++) {
        if (j === k) { continue; }
        var dy = Math.abs(tiles[k].y0 - tiles[j].y0); dy = Math.min(dy, FIELD_H - dy);
        if (dy < needY) { conf[k].push(j); }
      }
      tiles[k].a = ((k * 0.6180339887) % 1) * 2 - 1;
    }
    for (var pass = 0; pass < 40; pass++) {
      var changed = false;
      for (k = 0; k < n; k++) {
        var home = ((k * 0.6180339887) % 1) * 2 - 1, best = tiles[k].a, bestScore = -Infinity;
        for (var c = 0; c <= 80; c++) {
          var f = c / 40 - 1, gap = Infinity;
          for (var q = 0; q < conf[k].length; q++) { gap = Math.min(gap, Math.abs(f - tiles[conf[k][q]].a) * X); }
          var score = (gap >= needX ? 1e6 : gap * 1000) - Math.abs(f - home);
          if (score > bestScore) { bestScore = score; best = f; }
        }
        if (best !== tiles[k].a) { tiles[k].a = best; changed = true; }
      }
      if (!changed) { break; }
    }
  }

  // The area the stream covers (stage coordinates); the cursor only steers inside it.
  function measureFrame() {
    var zMax = 0.25 * R, sMax = CAM_Z / (CAM_Z - zMax);
    var halfW = (R + TILE_W / 2) * sMax;
    var halfH = (FIELD_H / 2 + (TILE_W * 744 / 2234 + 30) / 2) * sMax;
    frameBox = { l: W / 2 - halfW, r: W / 2 + halfW, t: H / 2 - halfH, b: H / 2 + halfH };
  }
  function insideFrame(x, y) {
    return !!frameBox && x >= frameBox.l && x <= frameBox.r && y >= frameBox.t && y <= frameBox.b;
  }

  // ---- Frame playback (same timing as the old list) ----
  // First pass: frame 1 flashes for 40 ms, then 300 ms per frame. Later passes hold frame 1 for
  // 1.5 s, then 300 ms per frame. When a tile is let go, the pass finishes on frame 1.
  function frameHold(t) {
    if (t.intro) { return t.idx === 0 ? 40 : 300; }
    return t.idx === 0 ? 1500 : 300;
  }
  function playTile(t) {
    t.stopReq = false;
    if (t.playing) { return; }
    t.playing = true; t.intro = true; t.idx = 0; t.acc = 0;
  }
  function stopTile(t) { if (t.playing) { t.stopReq = true; } }
  function stepFrames(t, dt) {
    var n = t.imgs.length;
    if (n < 2 || !t.playing) { return; }
    t.acc += dt;
    var hold = frameHold(t);
    while (t.acc >= hold) {
      t.acc -= hold;
      t.imgs[t.idx].style.opacity = 0;
      t.idx = (t.idx + 1) % n;
      if (t.idx === 0) {
        t.intro = false;
        if (t.stopReq) {
          t.playing = false; t.stopReq = false; t.acc = 0;
          t.imgs[0].style.opacity = 1;
          return;
        }
      }
      t.imgs[t.idx].style.opacity = 1;
      hold = frameHold(t);
    }
  }

  // ---- Hover (mouse) and finger-down (touch) ----
  // The browser finds the zone under the pointer (it hit-tests the 3D cards exactly); the
  // frontmost zone of a visible card wins.
  function updateHot() {
    if (lastPX < 0) { if (hotTile) { releaseHot(); } return; }
    var best = null, sr = stage.getBoundingClientRect();
    var hits = document.elementsFromPoint(sr.left + lastPX, sr.top + lastPY);
    for (var k = 0; k < hits.length; k++) {
      var cl = hits[k].classList;
      if (!cl.contains("ps-hit") && !cl.contains("ps-hit-text")) { continue; }
      var card = hits[k].closest(".ps-tile"), t = card && card._psTile;
      if (t && t.want >= 0.3) { best = t; break; }
    }
    if (best === hotTile) { return; }
    if (hotTile) { releaseHot(); }
    if (best) {
      hotTile = best;
      best.el.classList.add("is-hot");
      playTile(best);
      showCaption(best.p);
    }
    refreshCursor();
  }
  function releaseHot() {
    stopTile(hotTile);
    hotTile.el.classList.remove("is-hot");
    hotTile = null;
    hideCaption();
    refreshCursor();
  }
  function showCaption(p) {
    captionProject.innerHTML = esc(p.title) + "<em>" + esc(p.meta) + "</em>";
    caption.classList.add("is-on");
  }
  function hideCaption() { caption.classList.remove("is-on"); }

  // Touch: tiles play one after another, like the old list on phones.
  var autoplayNext = 0, autoplayTimer = 0;
  function autoplayStep() {
    autoplayTimer = 0;
    if (!touchMode || paused || reduceMq.matches) { return; }
    for (var i = 0; i < tiles.length; i++) {
      var t = tiles[(autoplayNext + i) % tiles.length];
      if (t !== hotTile && !t.playing && t.want > 0.6 && t.sy > 0 && t.sy < H) {
        playTile(t);
        stopTile(t);   // one pass, then rest on frame 1
        autoplayNext = (tiles.indexOf(t) + 1) % tiles.length;
        break;
      }
    }
    autoplayTimer = window.setTimeout(autoplayStep, AUTOPLAY_GAP_MS);
  }

  // ---- Animation ----
  function tick(now) {
    rafId = 0;
    if (paused) { return; }
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    var reduce = reduceMq.matches;

    holdAmt += ((holding ? 0 : 1) - holdAmt) * Math.min(1, dt * 5);
    hoverAmt += ((hotTile ? HOVER_SLOW : 1) - hoverAmt) * Math.min(1, dt * 4);
    var e = smoothstep(0.56, 1, Math.abs(cy));
    var edgeDir = cy < 0 ? -1 : 1;   // top edge streams down, bottom edge streams up
    var target = edgeDir * EDGE_SPEED * e + CENTER_DRIFT * (1 - e);
    var velTarget = target * speedMul * holdAmt * hoverAmt * (reduce ? 0.2 : 1);
    vel += (velTarget - vel) * Math.min(1, dt * 3);
    flow += vel * dt;
    flow += scrollVel * dt;
    scrollVel *= Math.exp(-dt * 3);
    edgeTop.style.opacity = (cy < 0 ? e : 0).toFixed(3);
    edgeBot.style.setProperty("--ps-boost", (cy > 0 ? e : 0).toFixed(3));

    // A sideways drag turns the ring; once let go it eases back to centre, so repeated drags
    // (above all with a finger, whose drags are never perfectly vertical) don't add up into
    // a lasting drift to one side.
    if (!holding) { dragRot *= Math.exp(-dt * 1.5); }
    var rotGoal = cx * 0.55 + dragRot;
    rot += (rotGoal - rot) * Math.min(1, dt * 4);
    tilt += ((cy * -8) - tilt) * Math.min(1, dt * 4);
    spin.style.transform = "rotateX(" + tilt.toFixed(3) + "deg) rotateY(" + rot.toFixed(4) + "rad)";

    var X = halfSpan(), cardH = TILE_W * 744 / 2234;
    for (var k = 0; k < tiles.length; k++) {
      var t = tiles[k];
      var y = ((t.y0 - flow) % FIELD_H + FIELD_H) % FIELD_H - FIELD_H / 2;
      var fade = 1 - smoothstep(0.6, 1, Math.abs(y) / (FIELD_H / 2));
      var uu = t.a * X;
      var ang = Math.asin(clamp(uu / R, -1, 1));
      var x = uu;
      var z = 0.55 * R * (1 - Math.cos(ang)) - 0.3 * R;   // convex: the sides come forward

      var th = rot;
      var wx = x * Math.cos(th) + z * Math.sin(th);
      var wz = -x * Math.sin(th) + z * Math.cos(th);
      var faceYaw = Math.atan2(-wx, CAM_Z - wz);
      var dev = (((th - ang) - faceYaw + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
      var cardTurn = faceYaw + clamp(dev, -MAX_CARD_TURN, MAX_CARD_TURN) - th;
      if (narrowRing) {
        // Every card turns (towards its side of the zigzag), the outer ones most.
        var side = t.a >= 0 ? 1 : -1;
        var reach = X > 0 ? Math.min(1, Math.abs(uu) / X) : 0;
        cardTurn -= side * (0.55 + 0.45 * reach) * NARROW_EXTRA_TURN;
      }
      t.el.style.transform =
        "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px," + z.toFixed(1) + "px) " +
        "rotateY(" + cardTurn.toFixed(4) + "rad) translate(-50%, -50%)";

      var sc = CAM_Z / (CAM_Z - wz);
      t.sx = W / 2 + wx * sc;
      t.sy = H * 0.46 + y * sc;
      t.sw = TILE_W * sc;
      t.sh = (cardH + 30) * sc;
      t.wz = wz;
      t.want = fade;
      t.tgt = 1;
      stepFrames(t, dt * 1000);
    }

    // Safety net: if two tiles ever overlap on screen, the farther one fades back.
    for (var i = 0; i < tiles.length; i++) {
      for (var j = i + 1; j < tiles.length; j++) {
        var A = tiles[i], B = tiles[j];
        if (A.want < 0.3 || B.want < 0.3) { continue; }
        if (Math.abs(A.sx - B.sx) < (A.sw + B.sw) / 4 && Math.abs(A.sy - B.sy) < (A.sh + B.sh) / 4) {
          (A.wz < B.wz ? A : B).tgt = 0.12;
        }
      }
    }
    for (var m = 0; m < tiles.length; m++) {
      var q = tiles[m];
      q.occ += (q.tgt - q.occ) * Math.min(1, dt * 8);
      var shown = q.want * q.occ;
      if (Math.abs(shown - q.op) > 0.01) { q.op = shown; q.el.style.opacity = shown.toFixed(3); }
    }

    updateHot();
    // Keep the caption in the visible part of the stage (its bottom can be below the window
    // while the page is scrolled to the top).
    var stageBottom = stage.getBoundingClientRect().bottom;
    if (phone && introCard && !sideCardMq.matches) {
      // Phones: the caption rides just above the card's top as the card scrolls up, until it
      // reaches the menu button; there it stays, and the card scrolls on over it.
      var cr = caption.getBoundingClientRect();
      var curMargin = parseFloat(caption.style.marginBottom) || 0;
      var want = introCard.getBoundingClientRect().top - 12;
      var minBottom = (burgerEl ? burgerEl.getBoundingClientRect().bottom : 48) + 10 + cr.height;
      want = Math.max(want, minBottom);
      caption.style.marginBottom = Math.max(0, curMargin + (cr.bottom - want)).toFixed(0) + "px";
      // Right-aligned with the card, which is centred and at most 360px wide on wider screens.
      var curRight = parseFloat(caption.style.marginRight) || 0;
      var cardRight = introCard.getBoundingClientRect().right - 16;
      caption.style.marginRight = Math.max(0, curRight + (cr.right - cardRight)).toFixed(0) + "px";
    } else {
      var below = Math.max(0, stageBottom - window.innerHeight);
      caption.style.marginBottom = below.toFixed(0) + "px";
      caption.style.marginRight = "";
    }
    rafId = window.requestAnimationFrame(tick);
  }

  function start() {
    if (rafId || paused) { return; }
    last = performance.now();
    rafId = window.requestAnimationFrame(tick);
    if (touchMode && !autoplayTimer) { autoplayTimer = window.setTimeout(autoplayStep, 1200); }
  }
  function stop() {
    if (rafId) { window.cancelAnimationFrame(rafId); rafId = 0; }
    if (autoplayTimer) { window.clearTimeout(autoplayTimer); autoplayTimer = 0; }
  }

  // ---- Input ----
  function local(e) {
    var r = stage.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  // The pointing hand over a card, the regular arrow elsewhere.
  function refreshCursor() {
    stage.classList.toggle("is-over-tile", !!hotTile);
  }

  // A cursor that already rests over the stream when the page loads doesn't count: browsers
  // send pointer events for it without any movement. Hover only starts once the cursor has
  // really moved (a few pixels from where it was first seen).
  var cursorMoved = false, firstX = null, firstY = null;
  stage.addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch") { return; }   // touch is handled with touch events below
    if (!cursorMoved) {
      if (firstX === null) { firstX = e.clientX; firstY = e.clientY; return; }
      if (Math.abs(e.clientX - firstX) + Math.abs(e.clientY - firstY) < 3) { return; }
      cursorMoved = true;
    }
    var p = local(e);
    lastPX = p.x; lastPY = p.y;
    var inside = insideFrame(p.x, p.y);
    stage.classList.toggle("is-in-frame", inside);
    if (!inside) { cx = 0; cy = 0; return; }
    cx = (p.x / W) * 2 - 1;
    cy = (p.y / H) * 2 - 1;
    if (dragging) {
      dragRot += (e.clientX - lastX) * 0.0045;
      flow -= (e.clientY - lastY) * 1.2;   // grab and scrub the stream
      lastX = e.clientX; lastY = e.clientY;
      if (Math.abs(e.clientX - downX) + Math.abs(e.clientY - downY) > 6) { moved = true; }
    }
  });
  stage.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "touch" || e.button !== 0) { return; }
    var p = local(e);
    if (!insideFrame(p.x, p.y)) { return; }
    dragging = true; holding = true; moved = false;
    lastX = downX = e.clientX; lastY = downY = e.clientY;
    stage.classList.add("is-held");
  });
  function release() {
    dragging = false; holding = false;
    stage.classList.remove("is-held");
    window.setTimeout(function () { moved = false; }, 0);   // after the click has fired
  }
  window.addEventListener("pointerup", function (e) { if (e.pointerType !== "touch" && dragging) { release(); } });
  stage.addEventListener("pointercancel", function (e) { if (e.pointerType !== "touch") { release(); } });
  stage.addEventListener("pointerleave", function (e) {
    if (e.pointerType === "touch") { return; }
    cx = 0; cy = 0; lastPX = -1;
    stage.classList.remove("is-in-frame");
  });

  stage.addEventListener("wheel", function (e) {
    var p = local(e);
    if (touchMode || !insideFrame(p.x, p.y)) { return; }
    e.preventDefault();
    var d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    flow += d * 0.5;       // follows the wheel directly...
    scrollVel += d * 2;    // ...and glides on after it stops
  }, { passive: false });

  // Touch: the tile under the finger lights up while the finger is down (press and hold, or
  // dragging the page). Touch events keep arriving during the page scroll; pointer events don't.
  function fingerAt(e) {
    var touch = e.touches && e.touches[0];
    if (!touch) { lastPX = -1; return; }
    var p = local(touch);
    lastPX = p.x; lastPY = p.y;
  }
  // Phones: the finger scrubs the stream (the stage takes no page scroll, see the CSS) and
  // it glides on after the finger lifts. Holding still pauses it, as with a mouse.
  stage.addEventListener("touchstart", function (e) {
    fingerAt(e);
    var touch = e.touches && e.touches[0];
    if (!touchMode || !touch) { return; }
    touchX = touchDownX = touch.clientX; touchY = touchDownY = touch.clientY;
    touchT = performance.now(); fingerVel = 0;
    holding = true; moved = false; scrollVel = 0;
  }, { passive: true });
  stage.addEventListener("touchmove", function (e) {
    fingerAt(e);
    var touch = e.touches && e.touches[0];
    if (!touchMode || !touch) { return; }
    var now = performance.now(), dt = Math.max(1, now - touchT) / 1000;
    var dy = touch.clientY - touchY, dx = touch.clientX - touchX;
    flow -= dy * 1.2;
    dragRot += dx * 0.0045;
    fingerVel = fingerVel * 0.6 + (-dy * 1.2 / dt) * 0.4;
    touchX = touch.clientX; touchY = touch.clientY; touchT = now;
    if (Math.abs(touch.clientX - touchDownX) + Math.abs(touch.clientY - touchDownY) > 6) { moved = true; }
  }, { passive: true });
  function fingerUp() {
    lastPX = -1;
    if (!touchMode) { return; }
    holding = false;
    if (performance.now() - touchT < 120) { scrollVel = fingerVel * 0.35; }
    window.setTimeout(function () { moved = false; }, 0);   // after the click has fired
  }
  stage.addEventListener("touchend", fingerUp, { passive: true });
  stage.addEventListener("touchcancel", fingerUp, { passive: true });
  stage.addEventListener("contextmenu", function (e) { if (touchMode) { e.preventDefault(); } });

  window.addEventListener("keydown", function (e) {
    if (paused || e.metaKey || e.ctrlKey || e.altKey) { return; }
    if (e.key === "ArrowUp") { speedMul = clamp(speedMul + 0.2, -3, 4); }
    if (e.key === "ArrowDown") { speedMul = clamp(speedMul - 0.2, -3, 4); }
  });

  // Pause while a project is open or the tab is hidden.
  document.addEventListener("project-overlay:open", function () {
    paused = true; stop();
    lastPX = -1; if (hotTile) { releaseHot(); }
  });
  document.addEventListener("project-overlay:close", function () { paused = false; start(); });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { stop(); } else if (!paused) { start(); }
  });

  var resizeRaf = 0;
  window.addEventListener("resize", function () {
    if (resizeRaf) { return; }
    resizeRaf = window.requestAnimationFrame(function () {
      resizeRaf = 0;
      var wasTouch = touchMode;
      layout();
      if (touchMode !== wasTouch) { stop(); start(); }
    });
  });

  build();
  layout();
  start();
})();
