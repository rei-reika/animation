/* ==========================================================================
   ACT 03 — REAL MATTER.JS RIGID BODY PHYSICS + 2-BONE IK + VERLET CLOTH
   - Interactive drag & throw of Swiss architectural typography blocks
   - Scroll tilts the world gravity vector; buttons spawn blocks & pulse Zero-G
   - Overhead 2-Bone IK runner vaults with trailing Verlet cloth scarf
   ========================================================================== */
import Matter from "matter-js";
import { registerScene, clamp } from "../core/runtime.js";

function solve2BoneIK(rx, ry, tx, ty, l1, l2, bendDir) {
  const dx = tx - rx, dy = ty - ry;
  let dist = Math.hypot(dx, dy);
  dist = clamp(dist, Math.abs(l1 - l2) + 0.001, l1 + l2 - 0.001);
  const baseA = Math.atan2(dy, dx);
  const cosA = clamp((l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist), -1, 1);
  const jA = baseA + bendDir * Math.acos(cosA);
  const jx = rx + Math.cos(jA) * l1;
  const jy = ry + Math.sin(jA) * l1;
  const norm = Math.hypot(dx, dy) || 1;
  return { jx, jy, ex: rx + (dx / norm) * dist, ey: ry + (dy / norm) * dist };
}

const BLOCK_WORDS = ["THREE", "GSAP", "LENIS", "MATTER", "GLSL", "D3", "LOTTIE", "TONE", "IK", "SDF", "60FPS", "VFX"];

export function setupAct03PhysicsMatter() {
  const canvas = document.getElementById("canvas-physics");
  const el = document.getElementById("act-03");
  const elGrav = document.getElementById("phys-grav");
  const elCount = document.getElementById("phys-count");
  const progBar = document.getElementById("prog-act-03");
  const pctLabel = document.getElementById("pct-act-03");
  const btnDrop = document.getElementById("physics-drop-btn");
  const btnZero = document.getElementById("physics-zero-btn");
  if (!canvas || !el) return;

  registerScene({
    id: "act-03",
    el,
    canvas,
    init(s, st) {
      const ctx = canvas.getContext("2d");
      const engine = Matter.Engine.create({ gravity: { x: 0, y: 1.0 } });
      const world = engine.world;

      const W = Math.max(320, canvas.clientWidth || 1280);
      const H = Math.max(360, canvas.clientHeight || 800);
      const mobileScale = clamp(W / 960, 0.56, 1.0);
      const isTouch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

      // Arena bounding walls (rebuilt on resize)
      const walls = [];
      function rebuildWalls(wCss, hCss) {
        for (const wl of walls) Matter.World.remove(world, wl);
        walls.length = 0;
        const thick = 80;
        const opts = { isStatic: true, restitution: 0.6, friction: 0.4 };
        walls.push(
          Matter.Bodies.rectangle(wCss * 0.5, hCss + thick * 0.5 - 24, wCss + 200, thick, opts),
          Matter.Bodies.rectangle(wCss * 0.5, -thick * 0.5 + 58, wCss + 200, thick, opts),
          Matter.Bodies.rectangle(-thick * 0.5, hCss * 0.5, thick, hCss + 200, opts),
          Matter.Bodies.rectangle(wCss + thick * 0.5, hCss * 0.5, thick, hCss + 200, opts)
        );
        Matter.World.add(world, walls);
      }
      rebuildWalls(W, H);

      const dynBodies = [];
      let wordIdx = 0;

      function spawnPiece(x, y, isSphere) {
        if (dynBodies.length > (W < 640 ? 24 : 42)) {
          const old = dynBodies.shift();
          Matter.World.remove(world, old);
        }
        let body;
        if (isSphere) {
          const r = Math.round((20 + (wordIdx % 3) * 8) * mobileScale);
          body = Matter.Bodies.circle(x, y, r, {
            restitution: 0.72,
            friction: 0.15,
            density: 0.004
          });
          body.renderMeta = { kind: "sphere", r, accent: wordIdx % 2 === 0 };
        } else {
          const bw = Math.round((96 + (wordIdx % 3) * 28) * mobileScale);
          const bh = Math.round((42 + (wordIdx % 2) * 10) * mobileScale);
          body = Matter.Bodies.rectangle(x, y, bw, bh, {
            restitution: 0.45,
            friction: 0.3,
            chamfer: { radius: 2 }
          });
          body.renderMeta = {
            kind: "block",
            w: bw,
            h: bh,
            label: BLOCK_WORDS[wordIdx % BLOCK_WORDS.length],
            accent: wordIdx % 5 === 0
          };
        }
        wordIdx++;
        dynBodies.push(body);
        Matter.World.add(world, body);
      }

      // Seed initial architectural blocks + vermilion spheres (scaled for mobile)
      const seedCount = W < 640 ? 12 : 18;
      for (let i = 0; i < seedCount; i++) {
        const cols = W < 640 ? 4 : 6;
        const px = W * (0.18 + (i % cols) * (0.64 / Math.max(1, cols - 1)));
        const py = H * (0.34 + Math.floor(i / cols) * 0.12);
        spawnPiece(px, py, i % 3 === 0);
      }

      // Hanging constrained architectural chain pendulum on right side
      const anchorX = W * (W < 640 ? 0.78 : 0.74), anchorY = H * 0.18;
      const chainNodes = [];
      const linkLen = Math.round(40 * mobileScale);
      for (let i = 0; i < 5; i++) {
        const rad = Math.round((i === 4 ? 26 : 9) * mobileScale);
        const c = Matter.Bodies.circle(anchorX + i * linkLen * 0.6, anchorY + i * linkLen * 0.75, rad, {
          restitution: 0.85,
          density: i === 4 ? 0.012 : 0.002
        });
        c.renderMeta = { kind: "pendulum", r: rad, bob: i === 4 };
        chainNodes.push(c);
        Matter.World.add(world, c);
        const prev = i === 0 ? null : chainNodes[i - 1];
        Matter.World.add(
          world,
          Matter.Constraint.create({
            pointA: i === 0 ? { x: anchorX, y: anchorY } : undefined,
            bodyA: prev || undefined,
            bodyB: c,
            length: linkLen,
            stiffness: 0.85
          })
        );
      }

      // Pointer MouseConstraint on desktop only (prevents touch-scroll hijack on phones!)
      if (!isTouch) {
        const mouse = Matter.Mouse.create(canvas);
        mouse.pixelRatio = 1;
        mouse.element.removeEventListener("wheel", mouse.mousewheel);
        mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel);

        const mouseConstraint = Matter.MouseConstraint.create(engine, {
          mouse,
          constraint: { stiffness: 0.22, render: { visible: false } }
        });
        Matter.World.add(world, mouseConstraint);
      }

      // Interactive stage buttons
      let zeroGPulse = 0;
      if (btnDrop) {
        btnDrop.addEventListener("click", () => {
          const cw = canvas.clientWidth || W;
          spawnPiece(cw * (0.3 + Math.random() * 0.4), 110, Math.random() > 0.65);
          spawnPiece(cw * (0.3 + Math.random() * 0.4), 130, Math.random() > 0.65);
        });
      }
      if (btnZero) {
        btnZero.addEventListener("click", () => {
          zeroGPulse = 1.6;
          for (const b of dynBodies) {
            Matter.Body.applyForce(b, b.position, {
              x: (Math.random() - 0.5) * 0.08,
              y: -0.09 - Math.random() * 0.06
            });
          }
        });
      }

      // 14-node Verlet scarf for overhead IK acrobat
      const scarf = Array.from({ length: 14 }, (_, i) => ({ x: 240 - i * 12, y: 180, ox: 240 - i * 12, oy: 180 }));

      s.user = {
        ctx,
        engine,
        world,
        dynBodies,
        chainNodes,
        anchor: { x: anchorX, y: anchorY },
        rebuildWalls,
        scarf,
        getZeroPulse: () => zeroGPulse,
        decZeroPulse: (dt) => { zeroGPulse = Math.max(0, zeroGPulse - dt); },
        cssW: W,
        cssH: H
      };
    },
    resize(s) {
      if (!s.user.rebuildWalls) return;
      const cw = Math.max(320, canvas.clientWidth || 1280);
      const ch = Math.max(320, canvas.clientHeight || 800);
      s.user.cssW = cw;
      s.user.cssH = ch;
      s.user.rebuildWalls(cw, ch);
    },
    render(s, st) {
      const { ctx, engine, dynBodies, chainNodes, anchor, scarf } = s.user;
      const p = s.progress;
      const dpr = st.dpr;
      const cw = s.user.cssW;
      const ch = s.user.cssH;

      if (progBar) progBar.style.transform = `scaleX(${p.toFixed(4)})`;
      if (pctLabel) pctLabel.textContent = `${String(Math.round(p * 100)).padStart(2, "0")}%`;

      // Scroll smoothly tilts gravity vector & scroll velocity applies gentle kinetic impulse
      s.user.decZeroPulse(st.dt);
      const zp = s.user.getZeroPulse();
      const gx = zp > 0 ? 0 : Math.sin((p - 0.5) * Math.PI * 1.35) * 0.92;
      const gy = zp > 0 ? -0.15 : Math.cos((p - 0.5) * Math.PI * 0.7) * 1.05;
      engine.gravity.x = gx;
      engine.gravity.y = gy;

      if (elGrav) elGrav.textContent = zp > 0 ? "ZERO-G PULSE" : `(${gx >= 0 ? "+" : ""}${gx.toFixed(2)}, ${gy >= 0 ? "+" : ""}${gy.toFixed(2)})g`;
      if (elCount) elCount.textContent = `${dynBodies.length + chainNodes.length} ACTIVE`;

      Matter.Engine.update(engine, Math.min(st.dt * 1000, 20));

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = "#080807";
      ctx.fillRect(0, 0, cw, ch);

      // Architectural structural grid
      ctx.strokeStyle = "rgba(239,234,224,0.06)";
      ctx.lineWidth = 1;
      for (let x = 0; x < cw; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, ch); ctx.stroke(); }
      for (let y = 0; y < ch; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(cw, y); ctx.stroke(); }

      // Draw Pendulum Chain Constraints
      ctx.strokeStyle = "rgba(239,234,224,0.35)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(anchor.x, anchor.y);
      for (const n of chainNodes) ctx.lineTo(n.position.x, n.position.y);
      ctx.stroke();

      for (const n of chainNodes) {
        ctx.fillStyle = n.renderMeta.bob ? "#e6391a" : "#efeae0";
        ctx.beginPath();
        ctx.arc(n.position.x, n.position.y, n.renderMeta.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw Matter.js Rigid Bodies (Swiss Typography Blocks & Steel Spheres)
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const b of dynBodies) {
        const meta = b.renderMeta;
        ctx.save();
        ctx.translate(b.position.x, b.position.y);
        ctx.rotate(b.angle);

        if (meta.kind === "sphere") {
          ctx.fillStyle = meta.accent ? "#e6391a" : "#1c1b19";
          ctx.strokeStyle = meta.accent ? "#efeae0" : "rgba(239,234,224,0.52)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(0, 0, meta.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          // Orientation hairline
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(meta.r, 0);
          ctx.stroke();
        } else {
          ctx.fillStyle = meta.accent ? "#e6391a" : "#151513";
          ctx.strokeStyle = meta.accent ? "#efeae0" : "rgba(239,234,224,0.42)";
          ctx.lineWidth = 1.25;
          ctx.fillRect(-meta.w * 0.5, -meta.h * 0.5, meta.w, meta.h);
          ctx.strokeRect(-meta.w * 0.5, -meta.h * 0.5, meta.w, meta.h);
          ctx.fillStyle = "#efeae0";
          ctx.font = "600 12px 'IBM Plex Mono', monospace";
          ctx.fillText(meta.label, 0, 1);
        }
        ctx.restore();
      }

      // Overhead Beam + Scroll-Driven 2-Bone IK Acrobat + Verlet Scarf
      const beamY = ch * 0.36;
      ctx.strokeStyle = "rgba(239,234,224,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, beamY);
      ctx.lineTo(cw, beamY);
      ctx.stroke();

      const unit = Math.min(cw, ch) * 0.068;
      const cycle = p * Math.PI * 14 + st.time * 0.9;
      const rx = cw * (0.22 + p * 0.56);
      const vault = p > 0.4 && p < 0.62 ? Math.sin(((p - 0.4) / 0.22) * Math.PI) : 0;
      const hipY = beamY - unit * 1.45 - vault * unit * 1.2 + Math.abs(Math.sin(cycle)) * unit * 0.14;
      const lean = 0.32;
      const shX = rx + Math.sin(lean) * unit * 0.9;
      const shY = hipY - Math.cos(lean) * unit * 0.9;

      const fL = [rx + Math.cos(cycle) * unit * 0.9, Math.min(beamY, hipY + unit * 1.45 - Math.max(0, -Math.sin(cycle)) * unit * 0.5)];
      const fR = [rx + Math.cos(cycle + Math.PI) * unit * 0.9, Math.min(beamY, hipY + unit * 1.45 - Math.max(0, -Math.sin(cycle + Math.PI)) * unit * 0.5)];
      const legL = solve2BoneIK(rx, hipY, fL[0], fL[1], unit * 0.8, unit * 0.8, -1);
      const legR = solve2BoneIK(rx, hipY, fR[0], fR[1], unit * 0.8, unit * 0.8, -1);

      // Update Verlet Scarf
      const wind = -1.8 - clamp(st.smoothVel * 0.12, -4, 6);
      scarf[0].x = shX; scarf[0].y = shY;
      for (let i = 1; i < scarf.length; i++) {
        const n = scarf[i];
        const vx = (n.x - n.ox) * 0.9 + wind;
        const vy = (n.y - n.oy) * 0.9 + 0.24 + Math.sin(st.time * 6 + i) * 0.2;
        n.ox = n.x; n.oy = n.y;
        n.x += vx; n.y += vy;
      }
      for (let k = 0; k < 4; k++) {
        scarf[0].x = shX; scarf[0].y = shY;
        for (let i = 1; i < scarf.length; i++) {
          const a = scarf[i - 1], b = scarf[i];
          const dx = b.x - a.x, dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 1;
          const diff = (d - unit * 0.25) / d;
          b.x -= dx * diff; b.y -= dy * diff;
        }
      }

      ctx.beginPath();
      ctx.moveTo(scarf[0].x, scarf[0].y);
      for (let i = 1; i < scarf.length; i++) ctx.lineTo(scarf[i].x, scarf[i].y);
      ctx.strokeStyle = "#e6391a";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.stroke();

      const drawLimb = (x0, y0, ik, col) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(x0, y0); ctx.lineTo(ik.jx, ik.jy); ctx.lineTo(ik.ex, ik.ey);
        ctx.stroke();
      };
      drawLimb(rx, hipY, legR, "#6f6b62");
      ctx.strokeStyle = "#efeae0"; ctx.lineWidth = 5.5;
      ctx.beginPath(); ctx.moveTo(rx, hipY); ctx.lineTo(shX, shY); ctx.stroke();
      ctx.fillStyle = "#efeae0";
      ctx.beginPath(); ctx.arc(shX + 4, shY - unit * 0.34, unit * 0.21, 0, Math.PI * 2); ctx.fill();
      drawLimb(rx, hipY, legL, "#efeae0");

      ctx.restore();
    }
  });
}
