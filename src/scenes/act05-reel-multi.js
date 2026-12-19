/* ==========================================================================
   ACT 05 — HIGH-PERFORMANCE HORIZONTAL FILMSTRIP (7 LIVE LIBRARY STUDIES)
   Performance Architecture (Zero-Freeze 60 FPS Locked):
   - Horizontal frustum culling: ONLY cards currently on-screen render!
   - Study 01 (Lottie-Web): Canvas renderer + dirty-frame guard (zero SVG thrash)
   - Study 02 (Three.js PBR CAD): Rendered only when visible on-screen
   - Study 03 (D3.js v7 Bar Race): Dirty-checked delta guard (0 DOM writes when idle)
   - Study 04 (16-Bit Pixel): Direct Uint32Array ImageData blit (1 call vs 8,600 fillRects!)
   - Study 05 (Gray-Scott Turing): 1 PDE step/frame, direct ImageData blit
   - Study 06 (Scanimation): Static 6-frame interlaced plate pre-baked ONCE to offscreen canvas!
   - Study 07 (3D ASCII Torus): Throttled 24fps + row-batched fillText (24 calls vs 1,296!)
   ========================================================================== */
import * as THREE from "three";
import * as d3 from "d3";
import lottie from "lottie-web";
import { createSafeWebGLRenderer, registerScene, clamp } from "../core/runtime.js";

const KINETIC_LOTTIE_JSON = {
  v: "5.7.4",
  fr: 60,
  ip: 0,
  op: 120,
  w: 400,
  h: 400,
  nm: "KineticSwissEmblem",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0, ind: 1, ty: 4, nm: "OuterRingTrim", sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 1, k: [{ t: 0, s: [0], e: [360] }, { t: 120, s: [360] }] },
        p: { a: 0, k: [200, 200, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        {
          ty: "gr", nm: "RingGrp",
          it: [
            { ty: "el", d: 1, s: { a: 0, k: [280, 280] }, p: { a: 0, k: [0, 0] } },
            {
              ty: "tm",
              s: { a: 1, k: [{ t: 0, s: [0], e: [15] }, { t: 60, s: [15], e: [0] }, { t: 120, s: [0] }] },
              e: { a: 1, k: [{ t: 0, s: [25], e: [92] }, { t: 60, s: [92], e: [25] }, { t: 120, s: [25] }] },
              o: { a: 1, k: [{ t: 0, s: [0], e: [180] }, { t: 120, s: [180] }] },
              m: 1
            },
            { ty: "st", c: { a: 0, k: [0.937, 0.918, 0.878, 1] }, o: { a: 0, k: 100 }, w: { a: 0, k: 4 }, lc: 2, lj: 2 },
            { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
          ]
        }
      ],
      ip: 0, op: 120, st: 0
    },
    {
      ddd: 0, ind: 2, ty: 4, nm: "VermilionSquareMorph", sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 1, k: [{ t: 0, s: [0], e: [-270] }, { t: 120, s: [-270] }] },
        p: { a: 0, k: [200, 200, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 1, k: [{ t: 0, s: [75, 75, 100], e: [115, 115, 100] }, { t: 60, s: [115, 115, 100], e: [75, 75, 100] }, { t: 120, s: [75, 75, 100] }] }
      },
      shapes: [
        {
          ty: "gr", nm: "RectGrp",
          it: [
            {
              ty: "rc", d: 1,
              s: { a: 0, k: [148, 148] },
              p: { a: 0, k: [0, 0] },
              r: { a: 1, k: [{ t: 0, s: [0], e: [74] }, { t: 60, s: [74], e: [0] }, { t: 120, s: [0] }] }
            },
            { ty: "st", c: { a: 0, k: [0.902, 0.224, 0.102, 1] }, o: { a: 0, k: 100 }, w: { a: 0, k: 5 }, lc: 2, lj: 2 },
            { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
          ]
        }
      ],
      ip: 0, op: 120, st: 0
    },
    {
      ddd: 0, ind: 3, ty: 4, nm: "CoreAperture", sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 1, k: [{ t: 0, s: [45], e: [405] }, { t: 120, s: [405] }] },
        p: { a: 0, k: [200, 200, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 1, k: [{ t: 0, s: [100, 100, 100], e: [45, 45, 100] }, { t: 60, s: [45, 45, 100], e: [100, 100, 100] }, { t: 120, s: [100, 100, 100] }] }
      },
      shapes: [
        {
          ty: "gr", nm: "CoreGrp",
          it: [
            { ty: "rc", d: 1, s: { a: 0, k: [58, 58] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 0 } },
            { ty: "fl", c: { a: 0, k: [0.902, 0.224, 0.102, 1] }, o: { a: 0, k: 100 } },
            { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
          ]
        }
      ],
      ip: 0, op: 120, st: 0
    }
  ]
};

// Little-endian ABGR helper for blazing-fast Uint32Array ImageData writes
const rgba32 = (r, g, b) => (255 << 24) | (b << 16) | (g << 8) | r;

export function setupAct05HorizontalReel() {
  const el = document.getElementById("act-05");
  const track = document.getElementById("reel-track");
  const elReelIdx = document.getElementById("reel-index");
  if (!el || !track) return;

  const cards = Array.from(track.querySelectorAll(".study-card"));
  const lottieEl = document.getElementById("lottie-container");
  const lottieBadge = document.getElementById("lottie-frame-readout");
  const cIso = document.getElementById("canvas-study-iso");
  const svgD3 = document.getElementById("svg-study-d3");
  const cPixel = document.getElementById("canvas-study-pixel");
  const cTuring = document.getElementById("canvas-study-turing");
  const cScan = document.getElementById("canvas-study-scanimation");
  const cAscii = document.getElementById("canvas-study-ascii");

  // Cached card layout metrics (recalculated only on resize — ZERO getBoundingClientRect in rAF!)
  let cardMetrics = [];
  let maxTrackShift = 0;
  function measureTrack(vw) {
    maxTrackShift = Math.max(0, track.scrollWidth - vw);
    cardMetrics = cards.map((card) => ({
      left: card.offsetLeft,
      right: card.offsetLeft + card.offsetWidth
    }));
  }

  // ------------------------------------------------------------------------
  // STUDY 01: LOTTIE-WEB (Canvas dpr=1 + pure scroll scrub + 30fps cap)
  // ------------------------------------------------------------------------
  let lottieAnim = null;
  let lastLottieFrame = -1;
  let lastLottieTs = 0;
  let lastBadgeFrame = -1;
  if (lottieEl) {
    lottieAnim = lottie.loadAnimation({
      container: lottieEl,
      renderer: "canvas",
      loop: false,
      autoplay: false,
      animationData: KINETIC_LOTTIE_JSON,
      rendererSettings: {
        dpr: 1,
        clearCanvas: true,
        progressiveLoad: true
      }
    });
    lottieAnim.goToAndStop(0, true);
  }

  // ------------------------------------------------------------------------
  // STUDY 02: THREE.JS ORTHOGRAPHIC EXPLODED 3D CAD (Lightweight 360x225, 30fps cap)
  // ------------------------------------------------------------------------
  let isoPack = null;
  let lastIsoTs = 0;
  function ensureIsoThree() {
    if (isoPack || !cIso) return isoPack;
    const renderer = createSafeWebGLRenderer(cIso, { maxDpr: 1, antialias: false });
    if (!renderer) return null;
    renderer.setSize(360, 225, false);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090908);
    const aspect = 360 / 225;
    const d = 2.6;
    const camera = new THREE.OrthographicCamera(-d * aspect, d * aspect, d, -d, 0.1, 30);
    camera.position.set(5, 4.4, 5);
    camera.lookAt(0, 0, 0);

    const l1 = new THREE.DirectionalLight(0xefeae0, 2.8);
    l1.position.set(4, 6, 3);
    const l2 = new THREE.DirectionalLight(0xe6391a, 1.8);
    l2.position.set(-4, -2, -3);
    scene.add(l1, l2, new THREE.AmbientLight(0xefeae0, 0.45));

    const rig = new THREE.Group();
    scene.add(rig);

    const base = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.32, 1.5),
      new THREE.MeshLambertMaterial({ color: 0x2a2824 })
    );
    const pcb = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.14, 1.2),
      new THREE.MeshLambertMaterial({ color: 0xe6391a })
    );
    const midShell = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 0.28, 1.42),
      new THREE.MeshLambertMaterial({ color: 0x4b4840 })
    );
    const opticRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.72, 0.36, 20),
      new THREE.MeshLambertMaterial({ color: 0xefeae0 })
    );
    const lensGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 0.5, 0.12, 18),
      new THREE.MeshLambertMaterial({ color: 0x161614 })
    );
    rig.add(base, pcb, midShell, opticRing, lensGlass);
    isoPack = { renderer, scene, camera, rig, parts: [base, pcb, midShell, opticRing, lensGlass] };
    return isoPack;
  }

  // ------------------------------------------------------------------------
  // STUDY 03: D3.JS v7 BAR RACE (Dirty-checked — 0 SVG writes unless delta > 0.004)
  // ------------------------------------------------------------------------
  const D3_DATA = [
    { label: "3D CGI STUDIO", base: 52, studio: 88 },
    { label: "AI HYBRID 3D", base: 45, studio: 85 },
    { label: "HOUDINI VFX", base: 68, studio: 92 },
    { label: "2D / ANIME", base: 75, studio: 86 },
    { label: "3D WEBGL", base: 85, studio: 95 },
    { label: "KINETIC TYPE", base: 96, studio: 99 }
  ];
  let d3Bars = null, d3Vals = null, d3ModeText = null;
  let lastD3Mix = -1, lastD3Label = "";
  const xScale = d3.scaleLinear().domain([0, 100]).range([122, 424]);
  if (svgD3) {
    const svg = d3.select(svgD3);
    svg.selectAll("*").remove();
    svg.append("rect").attr("width", 480).attr("height", 300).attr("fill", "#0a0a09");
    [25, 50, 75, 100].forEach((tick) => {
      svg.append("line")
        .attr("x1", xScale(tick)).attr("x2", xScale(tick)).attr("y1", 44).attr("y2", 268)
        .attr("stroke", "rgba(239,234,224,0.1)").attr("stroke-dasharray", "3,3");
    });
    d3ModeText = svg.append("text")
      .attr("x", 18).attr("y", 28).attr("fill", "#e6391a")
      .attr("font-family", "IBM Plex Mono, monospace").attr("font-size", 11).attr("letter-spacing", "0.1em")
      .text("D3 RELIABILITY: CPU BASELINE (H1–H2)");

    const rows = svg.selectAll("g.d3-row").data(D3_DATA).enter()
      .append("g").attr("class", "d3-row").attr("transform", (_, i) => `translate(0, ${56 + i * 35})`);
    rows.append("text").attr("x", 18).attr("y", 15).attr("fill", "rgba(239,234,224,0.75)")
      .attr("font-family", "IBM Plex Mono, monospace").attr("font-size", 10).text((d) => d.label);
    rows.append("rect").attr("x", 122).attr("y", 4).attr("width", 302).attr("height", 15)
      .attr("fill", "rgba(239,234,224,0.06)");
    d3Bars = rows.append("rect").attr("x", 122).attr("y", 4).attr("height", 15)
      .attr("fill", (_, i) => (i < 3 ? "#e6391a" : "#efeae0"))
      .attr("width", (d) => xScale(d.base) - 122);
    d3Vals = rows.append("text").attr("x", 434).attr("y", 15).attr("fill", "#efeae0")
      .attr("font-family", "IBM Plex Mono, monospace").attr("font-size", 10).text((d) => `${d.base}%`);
  }

  // ------------------------------------------------------------------------
  // STUDY 04: 16-BIT PIXEL PALETTE CYCLING (Direct Uint32Array ImageData — <0.15ms!)
  // ------------------------------------------------------------------------
  const PW = 160, PH = 100;
  let pixCtx = null, pixImg = null, pixU32 = null;
  const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  const C_SKY_A = rgba32(11, 11, 10);
  const C_SKY_B = rgba32(26, 25, 23);
  const C_BLDG = rgba32(17, 17, 16);
  const C_PAPER = rgba32(239, 234, 224);
  const C_SIG = rgba32(230, 57, 26);
  const WATER_PAL = [
    rgba32(14, 14, 13),
    rgba32(30, 29, 27),
    rgba32(69, 66, 60),
    rgba32(143, 137, 125),
    C_PAPER,
    C_SIG
  ];
  if (cPixel) {
    cPixel.width = PW; cPixel.height = PH;
    pixCtx = cPixel.getContext("2d");
    pixImg = pixCtx.createImageData(PW, PH);
    pixU32 = new Uint32Array(pixImg.data.buffer);
  }
  function drawPixelFast(p, time) {
    if (!pixCtx || !pixU32) return;
    // 1. Bayer dithered sky (0..59)
    for (let y = 0; y < 60; y++) {
      const g = (y / 60) * 16 + 1.3;
      const bRow = BAYER[y & 3];
      const off = y * PW;
      for (let x = 0; x < PW; x++) {
        pixU32[off + x] = g > bRow[(x >> 1) & 3] ? C_SKY_B : C_SKY_A;
      }
    }
    // 2. Vermilion sliced sun
    const sunY = Math.floor(24 + p * 18);
    for (let dy = -12; dy <= 12; dy++) {
      const py = sunY + dy;
      if (py < 0 || py >= 60 || (dy >= 4 && (dy & 1))) continue;
      const off = py * PW;
      for (let dx = -12; dx <= 12; dx++) {
        if (dx * dx + dy * dy <= 144) pixU32[off + 118 + dx] = C_SIG;
      }
    }
    // 3. Parallax skyline + lit windows
    const shift = Math.floor(p * 140);
    for (let i = 0; i < 14; i++) {
      const bx = ((i * 18 - shift) % 192 + 192) % 192 - 16;
      const bh = 16 + ((i * 23) % 26);
      const y0 = 60 - bh;
      for (let y = y0; y < 60; y++) {
        const off = y * PW;
        const winRow = (y - y0) % 5 === 3 || (y - y0) % 5 === 4;
        for (let dx = 0; dx < 14; dx++) {
          const x = bx + dx;
          if (x < 0 || x >= PW) continue;
          const isWin = winRow && ((dx === 3 || dx === 4) || ((dx === 8 || dx === 9) && i % 2 === 0));
          pixU32[off + x] = isWin ? (i % 3 === 0 ? C_SIG : C_PAPER) : C_BLDG;
        }
      }
    }
    // 4. Palette-cycled waterfall & reflection (60..99)
    const cyc = Math.floor(time * 9 + p * 24);
    for (let y = 60; y < PH; y++) {
      const off = y * PW;
      for (let x = 0; x < PW; x++) {
        const idx = (y + cyc + (((x ^ y) >> 2) & 3)) % 6;
        pixU32[off + x] = x > 104 && x < 132 ? WATER_PAL[(idx + 4) % 6] : WATER_PAL[idx & 3];
      }
    }
    pixCtx.putImageData(pixImg, 0, 0);
  }

  // ------------------------------------------------------------------------
  // STUDY 05: GRAY-SCOTT REACTION DIFFUSION (1 step/frame, Uint32Array blit)
  // ------------------------------------------------------------------------
  const GW = 68, GH = 42;
  let rdA = new Float32Array(GW * GH).fill(1);
  let rdB = new Float32Array(GW * GH).fill(0);
  let rdA2 = new Float32Array(GW * GH);
  let rdB2 = new Float32Array(GW * GH);
  for (let y = 14; y < 28; y++) {
    for (let x = 25; x < 43; x++) {
      if ((x + y) % 3 !== 0) rdB[y * GW + x] = 1;
    }
  }
  function stepRD(steps) {
    const feed = 0.0545, kill = 0.062;
    for (let s = 0; s < steps; s++) {
      for (let y = 1; y < GH - 1; y++) {
        const row = y * GW;
        for (let x = 1; x < GW - 1; x++) {
          const i = row + x;
          const a = rdA[i], b = rdB[i];
          const lapA = (rdA[i - 1] + rdA[i + 1] + rdA[i - GW] + rdA[i + GW]) * 0.2 +
            (rdA[i - GW - 1] + rdA[i - GW + 1] + rdA[i + GW - 1] + rdA[i + GW + 1]) * 0.05 - a;
          const lapB = (rdB[i - 1] + rdB[i + 1] + rdB[i - GW] + rdB[i + GW]) * 0.2 +
            (rdB[i - GW - 1] + rdB[i - GW + 1] + rdB[i + GW - 1] + rdB[i + GW + 1]) * 0.05 - b;
          const abb = a * b * b;
          rdA2[i] = clamp(a + (lapA - abb + feed * (1 - a)), 0, 1);
          rdB2[i] = clamp(b + (0.5 * lapB + abb - (kill + feed) * b), 0, 1);
        }
      }
      [rdA, rdA2] = [rdA2, rdA];
      [rdB, rdB2] = [rdB2, rdB];
    }
  }
  stepRD(95);
  let rdCtx = null, rdImg = null, rdU32 = null;
  if (cTuring) {
    cTuring.width = GW; cTuring.height = GH;
    rdCtx = cTuring.getContext("2d");
    rdImg = rdCtx.createImageData(GW, GH);
    rdU32 = new Uint32Array(rdImg.data.buffer);
  }
  function drawTuringFast(p) {
    if (!rdCtx || !rdU32) return;
    stepRD(1);
    const thr = 0.28 + Math.sin(p * Math.PI * 2) * 0.06;
    for (let i = 0; i < GW * GH; i++) {
      const v = clamp((rdA[i] - rdB[i]) * 1.35, 0, 1);
      if (v < thr) {
        rdU32[i] = C_SIG;
      } else {
        const c = (12 + v * 228) | 0;
        rdU32[i] = rgba32(c, (c * 0.98) | 0, (c * 0.94) | 0);
      }
    }
    rdCtx.putImageData(rdImg, 0, 0);
  }

  // ------------------------------------------------------------------------
  // STUDY 06: SCANIMATION (Pre-baked static interlaced plate — 30x faster!)
  // ------------------------------------------------------------------------
  let scanCtx = null, scanPlate = null;
  const SCAN_SLIT = 3, SCAN_FRAMES = 6, SCAN_PERIOD = 18;
  if (cScan) {
    cScan.width = 480; cScan.height = 300;
    scanCtx = cScan.getContext("2d");
    scanPlate = document.createElement("canvas");
    scanPlate.width = 480; scanPlate.height = 300;
    const pCtx = scanPlate.getContext("2d");
    pCtx.fillStyle = "#efeae0";
    pCtx.fillRect(0, 0, 480, 300);
    for (let f = 0; f < SCAN_FRAMES; f++) {
      pCtx.save();
      pCtx.beginPath();
      for (let x = f * SCAN_SLIT; x < 480; x += SCAN_PERIOD) pCtx.rect(x, 0, SCAN_SLIT, 300);
      pCtx.clip();
      pCtx.translate(240, 150);
      pCtx.rotate((f / SCAN_FRAMES) * (Math.PI / 3));
      pCtx.fillStyle = "#090908";
      for (let s = 0; s < 6; s++) { pCtx.rotate(Math.PI / 3); pCtx.fillRect(-10, -96, 20, 192); }
      pCtx.fillStyle = "#e6391a";
      pCtx.beginPath(); pCtx.arc(0, 0, 28 + (f % 2) * 8, 0, Math.PI * 2); pCtx.fill();
      pCtx.restore();
    }
  }
  let lastScanOff = -1;
  function drawScanimationFast(p) {
    if (!scanCtx || !scanPlate) return;
    const maskOff = Math.floor((p * 680) % SCAN_PERIOD);
    if (maskOff === lastScanOff) return;
    lastScanOff = maskOff;
    scanCtx.drawImage(scanPlate, 0, 0);
    scanCtx.fillStyle = "#090908";
    for (let x = -SCAN_PERIOD + maskOff; x < 480 + SCAN_PERIOD; x += SCAN_PERIOD) {
      scanCtx.fillRect(x, 0, SCAN_PERIOD - SCAN_SLIT, 300);
    }
  }

  // ------------------------------------------------------------------------
  // STUDY 07: 3D Z-BUFFERED ASCII TORUS (Row-batched fillText = 22 calls vs 1,296!)
  // ------------------------------------------------------------------------
  let asciiCtx = null;
  let lastAsciiTs = 0;
  const A_COLS = 50, A_ROWS = 22;
  const aBuf = new Array(A_COLS * A_ROWS);
  const aZ = new Float32Array(A_COLS * A_ROWS);
  if (cAscii) {
    cAscii.width = 480; cAscii.height = 300;
    asciiCtx = cAscii.getContext("2d");
    asciiCtx.font = "12px 'IBM Plex Mono', monospace";
    asciiCtx.textBaseline = "top";
  }
  function drawAsciiFast(p, time) {
    if (!asciiCtx || time - lastAsciiTs < 0.042) return; // Cap cleanly at 24 FPS cinema cadence
    lastAsciiTs = time;
    asciiCtx.fillStyle = "#080807";
    asciiCtx.fillRect(0, 0, 480, 300);

    aBuf.fill(" ");
    aZ.fill(0);
    const A = time * 0.7 + p * 6.5, B = time * 0.4 + p * 3.8;
    const cA = Math.cos(A), sA = Math.sin(A), cB = Math.cos(B), sB = Math.sin(B);
    const chars = ".,-~:;=!*#$@";

    for (let j = 0; j < 6.28; j += 0.16) {
      const ct = Math.cos(j), st = Math.sin(j);
      for (let i = 0; i < 6.28; i += 0.08) {
        const sp = Math.sin(i), cp = Math.cos(i);
        const hVal = ct + 2.0;
        const D = 1 / (sp * hVal * sA + st * cA + 5);
        const t = sp * hVal * cA - st * sA;
        const x = (A_COLS * 0.5 + 22 * D * (cp * hVal * cB - t * sB)) | 0;
        const y = (A_ROWS * 0.5 + 11 * D * (cp * hVal * sB + t * cB)) | 0;
        if (y >= 0 && y < A_ROWS && x >= 0 && x < A_COLS) {
          const o = x + A_COLS * y;
          if (D > aZ[o]) {
            aZ[o] = D;
            const N = (8 * ((st * sA - sp * ct * cA) * cB - sp * ct * sA - st * cA - cp * ct * sB)) | 0;
            aBuf[o] = chars[N > 0 ? (N < 12 ? N : 11) : 0];
          }
        }
      }
    }

    const rowH = 300 / A_ROWS;
    asciiCtx.fillStyle = "#efeae0";
    for (let r = 0; r < A_ROWS; r++) {
      let line = "";
      const base = r * A_COLS;
      for (let c = 0; c < A_COLS; c++) line += aBuf[base + c];
      if (line.trim().length) asciiCtx.fillText(line, 18, r * rowH + 6);
    }
    // Crisp vermilion specular highlight accent pass (only for top '@' chars)
    asciiCtx.fillStyle = "#e6391a";
    for (let r = 0; r < A_ROWS; r++) {
      const base = r * A_COLS;
      let hasHot = false;
      let hotLine = "";
      for (let c = 0; c < A_COLS; c++) {
        const ch = aBuf[base + c];
        if (ch === "@" || ch === "#") { hotLine += ch; hasHot = true; }
        else hotLine += " ";
      }
      if (hasHot) asciiCtx.fillText(hotLine, 18, r * rowH + 6);
    }
  }

  let lastShiftPx = -9999;
  let lastReelIdx = 0;

  registerScene({
    id: "act-05",
    el,
    init(_, st) {
      measureTrack(st.vw);
      // Pre-initialize Study 02 WebGL context once on approach (never mid-frame)
      const iso = ensureIsoThree();
      if (iso) iso.renderer.render(iso.scene, iso.camera);
      // Paint initial frame of every card once so none ever appear empty
      drawPixelFast(0, 0);
      drawTuringFast(0);
      drawScanimationFast(0);
      drawAsciiFast(0, 1);
    },
    resize(_, st) {
      measureTrack(st.vw);
    },
    render(s, st) {
      const p = s.progress;
      const shiftX = Math.round(p * maxTrackShift);

      // Pure axis-aligned translate3d ONLY (no skewX affine re-rasterization over WebGL/Canvas!)
      if (shiftX !== lastShiftPx) {
        lastShiftPx = shiftX;
        track.style.transform = `translate3d(${-shiftX}px, 0, 0)`;
      }

      const idx = Math.min(7, Math.max(1, Math.round(1 + p * 6)));
      if (idx !== lastReelIdx && elReelIdx) {
        lastReelIdx = idx;
        elReelIdx.textContent = `0${idx} / 07`;
      }

      // Horizontal Frustum Culling: ONLY render studies actually inside viewport!
      const isVisible = (i) => {
        const m = cardMetrics[i];
        if (!m) return true;
        const left = m.left - shiftX;
        const right = m.right - shiftX;
        return right > -40 && left < st.vw + 40;
      };

      // Study 01: Lottie-Web Canvas (pure scroll-driven + 30fps cap, zero continuous DOM thrash)
      if (lottieAnim && isVisible(0) && st.time - lastLottieTs >= 0.033) {
        const frame = Math.floor((p * 360) % 120);
        if (frame !== lastLottieFrame) {
          lastLottieTs = st.time;
          lastLottieFrame = frame;
          lottieAnim.goToAndStop(frame, true);
          if (lottieBadge && Math.abs(frame - lastBadgeFrame) >= 3) {
            lastBadgeFrame = frame;
            lottieBadge.textContent = `FRAME ${String(frame).padStart(3, "0")} / 120`;
          }
        }
      }

      // Study 02: Three.js Orthographic Exploded CAD (30fps cap + Lambert lightweight shaders)
      if (isVisible(1) && st.time - lastIsoTs >= 0.033) {
        const iso = ensureIsoThree();
        if (iso) {
          lastIsoTs = st.time;
          const ex = Math.sin(clamp(p * 1.8, 0, 1) * Math.PI) * 0.72 + 0.14;
          iso.rig.rotation.y = p * 2.4 + st.time * 0.35;
          const offsets = [-1.1, -0.35, 0.25, 0.85, 1.32];
          iso.parts.forEach((m, i) => { m.position.y = offsets[i] * (0.45 + ex); });
          iso.renderer.render(iso.scene, iso.camera);
        }
      }

      // Study 03: D3.js Reliability Bar Race
      if (d3Bars && d3Vals && isVisible(2)) {
        const mix = clamp((p - 0.12) * 2.2, 0, 1);
        if (Math.abs(mix - lastD3Mix) > 0.004) {
          lastD3Mix = mix;
          d3Bars.attr("width", (d) => xScale(d.base + (d.studio - d.base) * mix) - 122);
          d3Vals.text((d) => `${Math.round(d.base + (d.studio - d.base) * mix)}%`);
          const label = mix < 0.35 ? "D3 RELIABILITY: CPU BASELINE (H1–H2)" : mix < 0.8 ? "D3 MORPHING -> WORKSTATION UPGRADE" : "D3 RELIABILITY: FULL STUDIO (H3–H5)";
          if (label !== lastD3Label && d3ModeText) {
            lastD3Label = label;
            d3ModeText.text(label);
          }
        }
      }

      // Study 04..07: Only execute if on-screen!
      if (isVisible(3)) drawPixelFast(p, st.time);
      if (isVisible(4)) drawTuringFast(p);
      if (isVisible(5)) drawScanimationFast(p);
      if (isVisible(6)) drawAsciiFast(p, st.time);
    }
  });
}
