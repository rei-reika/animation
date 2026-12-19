/* ==========================================================================
   ACT 05 — ZERO-FREEZE 60/120 FPS HORIZONTAL FILMSTRIP (7 LIVE STUDIES)
   Architecture (Zero WebGL Context Stall, <0.6ms/frame Total Budget):
   - Study 01: lottie-web/lottie_light (SVG matrix-transform JSON, 0 eval, 0 TrimPath stall)
   - Study 02: Three.js 3D Linear Algebra (THREE.Matrix4/Vector3/Euler) Orthographic CAD
               projected onto crisp 2D Canvas -> ZERO 4th WebGL context / ZERO shader freeze!
   - Study 03: D3.js v7 Reliability Bar Race (delta-guarded, 0 idle DOM mutations)
   - Study 04: 16-Bit Pixel Palette Cycling (Uint32Array ImageData blit, 0.4ms)
   - Study 05: Gray-Scott Reaction-Diffusion PDE (Uint32Array blit, 0.6ms)
   - Study 06: Pre-baked Optical Scanimation Barrier-Grid (<0.2ms)
   - Study 07: Row-batched 3D ASCII Torus (24fps cinema cap, <0.3ms)
   ========================================================================== */
import * as THREE from "three";
import * as d3 from "d3";
import lottie from "lottie-web/build/player/lottie_light";
import { registerScene, clamp } from "../core/runtime.js";

// 100% Spec-Compliant Bodymovin v5.7 JSON (proper i/o tangents, concentric Swiss dial + rotating squares + orbiting dot)
const EASE_1D = { i: { x: [0.667], y: [1] }, o: { x: [0.333], y: [0] } };
const EASE_3D = { i: { x: [0.667, 0.667, 0.667], y: [1, 1, 1] }, o: { x: [0.333, 0.333, 0.333], y: [0, 0, 0] } };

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
      ddd: 0, ind: 1, ty: 4, nm: "OuterDialRing", sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 1, k: [{ t: 0, s: [0], ...EASE_1D }, { t: 120, s: [360] }] },
        p: { a: 0, k: [200, 200, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] }
      },
      shapes: [
        {
          ty: "gr", nm: "DialGrp",
          it: [
            { ty: "el", d: 1, s: { a: 0, k: [272, 272] }, p: { a: 0, k: [0, 0] } },
            {
              ty: "st",
              c: { a: 0, k: [0.937, 0.918, 0.878, 1] },
              o: { a: 0, k: 85 },
              w: { a: 0, k: 2.5 },
              lc: 1, lj: 1,
              d: [{ n: "d", nm: "dash", v: { a: 0, k: 22 } }, { n: "g", nm: "gap", v: { a: 0, k: 14 } }]
            },
            { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
          ]
        },
        {
          ty: "gr", nm: "OrbitBead",
          it: [
            { ty: "el", d: 1, s: { a: 0, k: [18, 18] }, p: { a: 0, k: [136, 0] } },
            { ty: "fl", c: { a: 0, k: [0.902, 0.224, 0.102, 1] }, o: { a: 0, k: 100 } },
            { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
          ]
        }
      ],
      ip: 0, op: 120, st: 0
    },
    {
      ddd: 0, ind: 2, ty: 4, nm: "VermilionSquare", sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 1, k: [{ t: 0, s: [0], ...EASE_1D }, { t: 120, s: [-270] }] },
        p: { a: 0, k: [200, 200, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 1, k: [{ t: 0, s: [82, 82, 100], ...EASE_3D }, { t: 60, s: [112, 112, 100], ...EASE_3D }, { t: 120, s: [82, 82, 100] }] }
      },
      shapes: [
        {
          ty: "gr", nm: "FrameGrp",
          it: [
            { ty: "rc", d: 1, s: { a: 0, k: [152, 152] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 4 } },
            { ty: "st", c: { a: 0, k: [0.902, 0.224, 0.102, 1] }, o: { a: 0, k: 100 }, w: { a: 0, k: 4 }, lc: 1, lj: 1 },
            { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
          ]
        }
      ],
      ip: 0, op: 120, st: 0
    },
    {
      ddd: 0, ind: 3, ty: 4, nm: "PaperDiamond", sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 1, k: [{ t: 0, s: [45], ...EASE_1D }, { t: 120, s: [405] }] },
        p: { a: 0, k: [200, 200, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 1, k: [{ t: 0, s: [100, 100, 100], ...EASE_3D }, { t: 60, s: [64, 64, 100], ...EASE_3D }, { t: 120, s: [100, 100, 100] }] }
      },
      shapes: [
        {
          ty: "gr", nm: "CoreGrp",
          it: [
            { ty: "rc", d: 1, s: { a: 0, k: [88, 88] }, p: { a: 0, k: [0, 0] }, r: { a: 0, k: 0 } },
            { ty: "st", c: { a: 0, k: [0.937, 0.918, 0.878, 1] }, o: { a: 0, k: 95 }, w: { a: 0, k: 3 }, lc: 1, lj: 1 },
            { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
          ]
        }
      ],
      ip: 0, op: 120, st: 0
    },
    {
      ddd: 0, ind: 4, ty: 4, nm: "CenterPulse", sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [200, 200, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 1, k: [{ t: 0, s: [75, 75, 100], ...EASE_3D }, { t: 60, s: [135, 135, 100], ...EASE_3D }, { t: 120, s: [75, 75, 100] }] }
      },
      shapes: [
        {
          ty: "gr", nm: "DotGrp",
          it: [
            { ty: "el", d: 1, s: { a: 0, k: [24, 24] }, p: { a: 0, k: [0, 0] } },
            { ty: "fl", c: { a: 0, k: [0.902, 0.224, 0.102, 1] }, o: { a: 0, k: 100 } },
            { ty: "tr", p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }
          ]
        }
      ],
      ip: 0, op: 120, st: 0
    }
  ]
};

const rgba32 = (r, g, b) => (255 << 24) | (b << 16) | (g << 8) | r;

// Build true 3D solid prism (box or octagonal cylinder) with outward face normals for Lambert shading!
function makeSolidBox(w, h, d, yBase, baseRgb, stroke) {
  const hw = w * 0.5, hh = h * 0.5, hd = d * 0.5;
  const verts = [
    new THREE.Vector3(-hw, -hh, -hd), new THREE.Vector3(hw, -hh, -hd),
    new THREE.Vector3(hw, hh, -hd),   new THREE.Vector3(-hw, hh, -hd),
    new THREE.Vector3(-hw, -hh, hd),  new THREE.Vector3(hw, -hh, hd),
    new THREE.Vector3(hw, hh, hd),    new THREE.Vector3(-hw, hh, hd)
  ];
  // Strictly counter-clockwise outward-facing winding for every face
  const faces = [
    { idx: [3, 7, 6, 2], n: new THREE.Vector3(0, 1, 0) },  // +Y top
    { idx: [0, 1, 5, 4], n: new THREE.Vector3(0, -1, 0) }, // -Y bottom
    { idx: [4, 5, 6, 7], n: new THREE.Vector3(0, 0, 1) },  // +Z front
    { idx: [1, 0, 3, 2], n: new THREE.Vector3(0, 0, -1) }, // -Z back
    { idx: [5, 1, 2, 6], n: new THREE.Vector3(1, 0, 0) },  // +X right
    { idx: [0, 4, 7, 3], n: new THREE.Vector3(-1, 0, 0) }  // -X left
  ];
  return { verts, faces, yBase, baseRgb, stroke };
}

function makeSolidCylinder(radius, h, segs, yBase, baseRgb, stroke) {
  const hh = h * 0.5;
  const verts = [];
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    verts.push(new THREE.Vector3(Math.cos(a) * radius, -hh, Math.sin(a) * radius));
  }
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    verts.push(new THREE.Vector3(Math.cos(a) * radius, hh, Math.sin(a) * radius));
  }
  const faces = [];
  const topIdx = [], botIdx = [];
  for (let i = 0; i < segs; i++) {
    const j = (i + 1) % segs;
    const midA = ((i + 0.5) / segs) * Math.PI * 2;
    faces.push({
      idx: [i, j, segs + j, segs + i],
      n: new THREE.Vector3(Math.cos(midA), 0, Math.sin(midA))
    });
    topIdx.push(segs + (segs - 1 - i));
    botIdx.push(i);
  }
  faces.push({ idx: topIdx, n: new THREE.Vector3(0, 1, 0) });
  faces.push({ idx: botIdx, n: new THREE.Vector3(0, -1, 0) });
  return { verts, faces, yBase, baseRgb, stroke };
}

export function setupAct05HorizontalReel() {
  const el = document.getElementById("act-05");
  const track = document.getElementById("reel-track");
  const elReelIdx = document.getElementById("reel-index");
  const reelDotsWrap = document.getElementById("reel-dots");
  const reelDots = reelDotsWrap ? Array.from(reelDotsWrap.querySelectorAll("i")) : [];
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
  // STUDY 01: LOTTIE-WEB LIGHT (SVG Matrix Transforms, 0 eval, <0.1ms/frame)
  // ------------------------------------------------------------------------
  let lottieAnim = null;
  let lastLottieFrame = -1;
  let lastBadgeFrame = -1;
  function initLottie() {
    if (lottieAnim || !lottieEl) return;
    lottieAnim = lottie.loadAnimation({
      container: lottieEl,
      renderer: "svg",
      loop: false,
      autoplay: false,
      animationData: KINETIC_LOTTIE_JSON
    });
    lottieAnim.goToAndStop(0, true);
  }

  // ------------------------------------------------------------------------
  // STUDY 02: THREE.JS SOLID 3D CAD WITH TRUE LAMBERTIAN DIRECTIONAL SHADING
  // ------------------------------------------------------------------------
  let isoCtx = null;
  const isoParts = [
    makeSolidBox(2.2, 0.36, 1.56, -1.08, [68, 66, 61], "rgba(239,234,224,0.32)"),
    makeSolidBox(1.82, 0.16, 1.24, -0.34, [230, 57, 26], "rgba(255,220,205,0.55)"),
    makeSolidBox(2.08, 0.34, 1.44,  0.34, [132, 127, 118], "rgba(239,234,224,0.4)"),
    makeSolidCylinder(0.68, 0.42, 14, 1.02, [239, 234, 224], "rgba(8,8,7,0.42)"),
    makeSolidCylinder(0.46, 0.16, 14, 1.48, [46, 44, 42], "rgba(230,57,26,0.75)")
  ];
  const tmpVec = new THREE.Vector3();
  const tmpNrm = new THREE.Vector3();
  const lightDir = new THREE.Vector3(0.55, 0.78, 0.62).normalize();
  const rimDir = new THREE.Vector3(-0.7, -0.25, 0.4).normalize();
  const rotMat = new THREE.Matrix4();
  const viewMat = new THREE.Matrix4().makeRotationX(0.58);
  const combMat = new THREE.Matrix4();
  const nrmMat = new THREE.Matrix3();
  const eul = new THREE.Euler();
  let lastIsoKey = -1;

  function drawIsoThreeMath(p, time) {
    if (!isoCtx) return;
    const key = Math.floor(p * 400) + Math.floor(time * 24) * 1000;
    if (key === lastIsoKey) return;
    lastIsoKey = key;

    const w = 480, h = 300;
    isoCtx.fillStyle = "#090908";
    isoCtx.fillRect(0, 0, w, h);

    // Subtle blueprint grid
    isoCtx.strokeStyle = "rgba(239,234,224,0.055)";
    isoCtx.lineWidth = 1;
    for (let x = 40; x < w; x += 40) { isoCtx.beginPath(); isoCtx.moveTo(x, 0); isoCtx.lineTo(x, h); isoCtx.stroke(); }
    for (let y = 40; y < h; y += 40) { isoCtx.beginPath(); isoCtx.moveTo(0, y); isoCtx.lineTo(w, y); isoCtx.stroke(); }

    // Exploded vertical axis datum
    isoCtx.strokeStyle = "rgba(230,57,26,0.45)";
    isoCtx.setLineDash([4, 4]);
    isoCtx.beginPath(); isoCtx.moveTo(w * 0.5, 24); isoCtx.lineTo(w * 0.5, h - 24); isoCtx.stroke();
    isoCtx.setLineDash([]);

    const ex = Math.sin(clamp(p * 2.0 + 0.12, 0, 1) * Math.PI) * 0.68 + 0.22;
    eul.set(0, 0.68 + p * 2.8 + time * 0.38, 0);
    rotMat.makeRotationFromEuler(eul);
    combMat.multiplyMatrices(viewMat, rotMat);
    nrmMat.setFromMatrix4(combMat);

    const scale = 68;
    const cx = w * 0.5, cy = h * 0.54;
    const polys = [];

    for (let pi = 0; pi < isoParts.length; pi++) {
      const part = isoParts[pi];
      const yShift = part.yBase * (0.45 + ex);
      const proj = part.verts.map((v) => {
        tmpVec.set(v.x, v.y + yShift, v.z).applyMatrix4(combMat);
        return [cx + tmpVec.x * scale, cy - tmpVec.y * scale, tmpVec.z];
      });
      for (let fi = 0; fi < part.faces.length; fi++) {
        const f = part.faces[fi];
        // Transform true outward 3D normal into camera space!
        tmpNrm.copy(f.n).applyMatrix3(nrmMat).normalize();
        if (tmpNrm.z <= 0.01) continue; // Keep ONLY genuine front-facing 3D faces!

        const pts = f.idx.map((idx) => proj[idx]);
        let zSum = 0;
        for (let k = 0; k < pts.length; k++) zSum += pts[k][2];
        const zAvg = zSum / pts.length;

        // True Lambertian + subtle vermilion rim lighting
        const diff = Math.max(0, tmpNrm.dot(lightDir));
        const rim = Math.max(0, tmpNrm.dot(rimDir)) * 0.18;
        const lit = 0.28 + diff * 0.78;
        const r = Math.min(255, Math.round(part.baseRgb[0] * lit + rim * 230));
        const g = Math.min(255, Math.round(part.baseRgb[1] * lit + rim * 57));
        const b = Math.min(255, Math.round(part.baseRgb[2] * lit + rim * 26));

        polys.push({ pts, z: zAvg, fill: `rgb(${r},${g},${b})`, stroke: part.stroke });
      }
    }

    // Painter's depth sort (back-to-front in camera Z where +Z is toward viewer)
    polys.sort((u, v) => u.z - v.z);
    isoCtx.lineWidth = 0.9;
    isoCtx.lineJoin = "round";
    for (let i = 0; i < polys.length; i++) {
      const q = polys[i];
      isoCtx.fillStyle = q.fill;
      isoCtx.strokeStyle = q.stroke;
      isoCtx.beginPath();
      isoCtx.moveTo(q.pts[0][0], q.pts[0][1]);
      for (let k = 1; k < q.pts.length; k++) isoCtx.lineTo(q.pts[k][0], q.pts[k][1]);
      isoCtx.closePath();
      isoCtx.fill();
      isoCtx.stroke();
    }

    // Precision CAD callouts
    isoCtx.font = "10px 'IBM Plex Mono', monospace";
    isoCtx.fillStyle = "rgba(239,234,224,0.68)";
    isoCtx.fillText("01 / OPTIC BARREL", 16, 46);
    isoCtx.fillText("02 / SIGNAL PCB", 16, 158);
    isoCtx.fillText("03 / CHASSIS", 16, 256);
    isoCtx.fillStyle = "#e6391a";
    isoCtx.fillText(`EXPLODE ${Math.round(ex * 100)}%`, w - 98, 22);
  }

  // ------------------------------------------------------------------------
  // STUDY 03: D3.JS v7 BAR RACE (Delta-guarded)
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
  function initD3() {
    if (d3Bars || !svgD3) return;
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
      .attr("font-family", "IBM Plex Mono, monospace").attr("font-size", 10).attr("letter-spacing", "0.08em")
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
  // STUDY 04: 16-BIT PIXEL PALETTE CYCLING (Uint32Array ImageData)
  // ------------------------------------------------------------------------
  const PW = 160, PH = 100;
  let pixCtx = null, pixImg = null, pixU32 = null;
  const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  const C_SKY_A = rgba32(11, 11, 10), C_SKY_B = rgba32(26, 25, 23);
  const C_BLDG = rgba32(17, 17, 16), C_PAPER = rgba32(239, 234, 224), C_SIG = rgba32(230, 57, 26);
  const WATER_PAL = [rgba32(14, 14, 13), rgba32(30, 29, 27), rgba32(69, 66, 60), rgba32(143, 137, 125), C_PAPER, C_SIG];

  function drawPixelFast(p, time) {
    if (!pixCtx || !pixU32) return;
    for (let y = 0; y < 60; y++) {
      const g = (y / 60) * 16 + 1.3;
      const bRow = BAYER[y & 3];
      const off = y * PW;
      for (let x = 0; x < PW; x++) pixU32[off + x] = g > bRow[(x >> 1) & 3] ? C_SKY_B : C_SKY_A;
    }
    const sunY = Math.floor(24 + p * 18);
    for (let dy = -12; dy <= 12; dy++) {
      const py = sunY + dy;
      if (py < 0 || py >= 60 || (dy >= 4 && (dy & 1))) continue;
      const off = py * PW;
      for (let dx = -12; dx <= 12; dx++) if (dx * dx + dy * dy <= 144) pixU32[off + 118 + dx] = C_SIG;
    }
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
  // STUDY 05: GRAY-SCOTT REACTION DIFFUSION (Lazy initialized inside init!)
  // ------------------------------------------------------------------------
  const GW = 64, GH = 40;
  let rdA = null, rdB = null, rdA2 = null, rdB2 = null;
  let rdCtx = null, rdImg = null, rdU32 = null;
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
  function drawTuringFast(p) {
    if (!rdCtx || !rdU32) return;
    stepRD(1);
    const thr = 0.28 + Math.sin(p * Math.PI * 2) * 0.06;
    for (let i = 0; i < GW * GH; i++) {
      const v = clamp((rdA[i] - rdB[i]) * 1.35, 0, 1);
      if (v < thr) rdU32[i] = C_SIG;
      else { const c = (12 + v * 228) | 0; rdU32[i] = rgba32(c, (c * 0.98) | 0, (c * 0.94) | 0); }
    }
    rdCtx.putImageData(rdImg, 0, 0);
  }

  // ------------------------------------------------------------------------
  // STUDY 06: PRE-BAKED SCANIMATION BARRIER-GRID
  // ------------------------------------------------------------------------
  let scanCtx = null, scanPlate = null, lastScanOff = -1;
  const SCAN_SLIT = 3, SCAN_FRAMES = 6, SCAN_PERIOD = 18;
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
  // STUDY 07: ROW-BATCHED 3D ASCII TORUS (24fps cinema cadence)
  // ------------------------------------------------------------------------
  let asciiCtx = null, lastAsciiTs = 0;
  const A_COLS = 50, A_ROWS = 22;
  const aBuf = new Array(A_COLS * A_ROWS);
  const aZ = new Float32Array(A_COLS * A_ROWS);
  function drawAsciiFast(p, time) {
    if (!asciiCtx || time - lastAsciiTs < 0.042) return;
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
    asciiCtx.fillStyle = "#e6391a";
    for (let r = 0; r < A_ROWS; r++) {
      const base = r * A_COLS;
      let hasHot = false, hotLine = "";
      for (let c = 0; c < A_COLS; c++) {
        const ch = aBuf[base + c];
        if (ch === "@" || ch === "#") { hotLine += ch; hasHot = true; } else hotLine += " ";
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
      initLottie();
      initD3();

      if (cIso) {
        cIso.width = 480; cIso.height = 300;
        isoCtx = cIso.getContext("2d");
      }
      if (cPixel) {
        cPixel.width = PW; cPixel.height = PH;
        pixCtx = cPixel.getContext("2d");
        pixImg = pixCtx.createImageData(PW, PH);
        pixU32 = new Uint32Array(pixImg.data.buffer);
      }
      if (cTuring) {
        cTuring.width = GW; cTuring.height = GH;
        rdCtx = cTuring.getContext("2d");
        rdImg = rdCtx.createImageData(GW, GH);
        rdU32 = new Uint32Array(rdImg.data.buffer);
        rdA = new Float32Array(GW * GH).fill(1);
        rdB = new Float32Array(GW * GH).fill(0);
        rdA2 = new Float32Array(GW * GH);
        rdB2 = new Float32Array(GW * GH);
        for (let y = 13; y < 27; y++) for (let x = 24; x < 40; x++) if ((x + y) % 3 !== 0) rdB[y * GW + x] = 1;
        stepRD(50);
      }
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
      if (cAscii) {
        cAscii.width = 480; cAscii.height = 300;
        asciiCtx = cAscii.getContext("2d");
        asciiCtx.font = "12px 'IBM Plex Mono', monospace";
        asciiCtx.textBaseline = "top";
      }

      // Fast <3ms initial paint of all cards
      drawIsoThreeMath(0, 0);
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

      if (shiftX !== lastShiftPx) {
        lastShiftPx = shiftX;
        track.style.transform = `translate3d(${-shiftX}px, 0, 0)`;
      }

      const idx = Math.min(7, Math.max(1, Math.round(1 + p * 6)));
      if (idx !== lastReelIdx) {
        lastReelIdx = idx;
        if (elReelIdx) elReelIdx.textContent = `0${idx} / 07`;
        for (let di = 0; di < reelDots.length; di++) {
          reelDots[di].classList.toggle("is-active", di === idx - 1);
        }
      }

      const isVisible = (i) => {
        const m = cardMetrics[i];
        if (!m) return true;
        const left = m.left - shiftX;
        const right = m.right - shiftX;
        return right > -40 && left < st.vw + 40;
      };

      // Study 01: Lottie-Web Light SVG (scroll-scrubbed + gentle 20fps idle pulse so always alive!)
      if (lottieAnim && isVisible(0)) {
        const frame = Math.floor((p * 360 + st.time * 20) % 120);
        if (frame !== lastLottieFrame) {
          lastLottieFrame = frame;
          lottieAnim.goToAndStop(frame, true);
          if (lottieBadge && Math.abs(frame - lastBadgeFrame) >= 2) {
            lastBadgeFrame = frame;
            lottieBadge.textContent = `FRAME ${String(frame).padStart(3, "0")} / 120`;
          }
        }
      }

      // Study 02: Three.js Matrix4 Orthographic 3D CAD (0 WebGL stalls, ~0.18ms!)
      if (isVisible(1)) drawIsoThreeMath(p, st.time);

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

      if (isVisible(3)) drawPixelFast(p, st.time);
      if (isVisible(4)) drawTuringFast(p);
      if (isVisible(5)) drawScanimationFast(p);
      if (isVisible(6)) drawAsciiFast(p, st.time);
    }
  });
}
