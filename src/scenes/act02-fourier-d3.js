/* ==========================================================================
   ACT 02 — D3.JS v7 DELAUNAY/VORONOI + DISCRETE FOURIER EPICYCLES (PAPER)
   ========================================================================== */
import { Delaunay } from "d3";
import { registerScene } from "../core/runtime.js";

function buildContour(M) {
  const pts = [];
  for (let i = 0; i < M; i++) {
    const t = (i / M) * Math.PI * 2;
    const r = 0.62 + 0.24 * Math.cos(4 * t) + 0.11 * Math.sin(8 * t) - 0.07 * Math.cos(12 * t);
    pts.push({
      re: r * Math.cos(t) + 0.12 * Math.cos(3 * t),
      im: r * Math.sin(t) - 0.12 * Math.sin(3 * t)
    });
  }
  return pts;
}

function computeDFT(samples) {
  const N = samples.length;
  const coeffs = [];
  for (let k = 0; k < N; k++) {
    const freq = k <= N / 2 ? k : k - N;
    let re = 0, im = 0;
    for (let n = 0; n < N; n++) {
      const phi = (2 * Math.PI * freq * n) / N;
      const c = Math.cos(phi), s = Math.sin(phi);
      re += samples[n].re * c + samples[n].im * s;
      im += -samples[n].re * s + samples[n].im * c;
    }
    re /= N;
    im /= N;
    coeffs.push({ freq, amp: Math.hypot(re, im), phase: Math.atan2(im, re) });
  }
  coeffs.sort((a, b) => b.amp - a.amp);
  return coeffs;
}

export function setupAct02FourierD3() {
  const canvas = document.getElementById("canvas-fourier");
  const el = document.getElementById("act-02");
  const elN = document.getElementById("fourier-n");
  const elCells = document.getElementById("fourier-cells");
  const elConv = document.getElementById("fourier-conv");
  if (!canvas || !el) return;

  registerScene({
    id: "act-02",
    el,
    canvas,
    init(s) {
      s.user.ctx = canvas.getContext("2d");
      s.user.coeffs = computeDFT(buildContour(144));
      // 48 Voronoi seed points in normalized [0, 1] space
      s.user.seeds = Array.from({ length: 48 }, (_, i) => {
        const a = i * 2.3999632; // Golden angle distribution
        const r = Math.sqrt((i + 0.5) / 48) * 0.44;
        return {
          bx: 0.5 + Math.cos(a) * r,
          by: 0.5 + Math.sin(a) * r,
          phase: i * 0.71,
          rad: 0.025 + (i % 5) * 0.008
        };
      });
    },
    render(s, st) {
      const ctx = s.user.ctx;
      const w = s.width, h = s.heightPx;
      const p = s.progress;
      const { coeffs, seeds } = s.user;

      ctx.fillStyle = "#e5dfd3";
      ctx.fillRect(0, 0, w, h);

      // 1. REAL D3.DELAUNAY VORONOI CELLULAR MESH REACTING TO SCROLL & POINTER
      const pts = [];
      for (let i = 0; i < seeds.length; i++) {
        const sd = seeds[i];
        const ang = st.time * 0.45 + p * 4.2 + sd.phase;
        const x = (sd.bx + Math.cos(ang) * sd.rad) * w;
        const y = (sd.by + Math.sin(ang) * sd.rad) * h;
        pts.push([x, y]);
      }
      if (st.pointerActive) {
        pts[0] = [st.smoothPX * w, st.smoothPY * h];
      }
      const delaunay = Delaunay.from(pts);
      const voronoi = delaunay.voronoi([0, 0, w, h]);

      ctx.beginPath();
      voronoi.render(ctx);
      ctx.strokeStyle = "rgba(8,8,7,0.11)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Highlight pointer cell in soft vermilion wash
      if (st.pointerActive) {
        ctx.beginPath();
        voronoi.renderCell(0, ctx);
        ctx.fillStyle = "rgba(230,57,26,0.09)";
        ctx.fill();
      }

      // Principal axes
      const cx = w * 0.5, cy = h * 0.5;
      const scale = Math.min(w, h) * 0.36;
      ctx.strokeStyle = "rgba(8,8,7,0.22)";
      ctx.beginPath();
      ctx.moveTo(0, cy); ctx.lineTo(w, cy);
      ctx.moveTo(cx, 0); ctx.lineTo(cx, h);
      ctx.stroke();

      // 2. DISCRETE FOURIER EPICYCLES (N = 1 -> 40)
      const maxTerms = 40;
      const activeN = Math.max(1, Math.round(1 + p * (maxTerms - 1)));
      const theta = p * Math.PI * 4.2 + st.time * 0.55;

      if (elN) elN.textContent = String(activeN).padStart(2, "0");
      if (elCells) elCells.textContent = String(seeds.length);
      if (elConv) elConv.textContent = `${Math.round((activeN / maxTerms) * 100)}%`;

      // Full closed target harmonic contour
      ctx.beginPath();
      const traceSteps = 200;
      for (let i = 0; i <= traceSteps; i++) {
        const ang = (i / traceSteps) * Math.PI * 2;
        let tx = 0, ty = 0;
        for (let k = 0; k < activeN; k++) {
          const c = coeffs[k];
          const a = c.freq * ang + c.phase;
          tx += c.amp * Math.cos(a);
          ty += c.amp * Math.sin(a);
        }
        const sx = cx + tx * scale, sy = cy + ty * scale;
        if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = "rgba(8,8,7,0.18)";
      ctx.lineWidth = Math.max(1.2, w * 0.0016);
      ctx.stroke();

      // Active ink sweep
      ctx.beginPath();
      for (let i = 0; i <= 140; i++) {
        const f = i / 140;
        const ang = theta - (1 - f) * Math.PI * 1.45;
        let tx = 0, ty = 0;
        for (let k = 0; k < activeN; k++) {
          const c = coeffs[k];
          const a = c.freq * ang + c.phase;
          tx += c.amp * Math.cos(a);
          ty += c.amp * Math.sin(a);
        }
        const sx = cx + tx * scale, sy = cy + ty * scale;
        if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = "#080807";
      ctx.lineWidth = Math.max(2.4, w * 0.003);
      ctx.stroke();

      // Epicycle Circles & Phasor Arms
      let x = cx, y = cy;
      for (let k = 0; k < activeN; k++) {
        const c = coeffs[k];
        const r = c.amp * scale;
        const a = c.freq * theta + c.phase;
        const nx = x + r * Math.cos(a);
        const ny = y + r * Math.sin(a);
        if (r > 2) {
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.strokeStyle = k < 4 ? "rgba(230,57,26,0.38)" : "rgba(8,8,7,0.14)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(x, y); ctx.lineTo(nx, ny);
        ctx.strokeStyle = k === 0 ? "#e6391a" : "rgba(8,8,7,0.52)";
        ctx.lineWidth = k < 3 ? 1.6 : 1;
        ctx.stroke();
        x = nx; y = ny;
      }

      ctx.fillStyle = "#e6391a";
      ctx.beginPath();
      ctx.arc(x, y, Math.max(5, w * 0.006), 0, Math.PI * 2);
      ctx.fill();
    }
  });
}
