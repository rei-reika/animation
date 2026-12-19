/* ==========================================================================
   ACT 01 — THREE.JS REAL 3D EXTRUDED KINETIC TYPOGRAPHY + 48-BLADE SPIRAL
   ========================================================================== */
import * as THREE from "three";
import { createSafeWebGLRenderer, registerScene, smoothstep, mapRange, lerp } from "../core/runtime.js";

const GLYPHS = {
  F: [[-0.36,-0.58,0.18,1.16], [-0.36,-0.58,0.72,0.17], [-0.36,-0.07,0.56,0.16]],
  O: [[-0.38,-0.58,0.18,1.16], [0.20,-0.58,0.18,1.16], [-0.38,-0.58,0.76,0.17], [-0.38,0.41,0.76,0.17]],
  R: [[-0.38,-0.58,0.18,1.16], [-0.38,-0.58,0.72,0.17], [0.16,-0.58,0.18,0.62], [-0.38,-0.08,0.72,0.16], [-0.04,0.04,0.18,0.54], [0.14,0.24,0.20,0.34]],
  M: [[-0.42,-0.58,0.17,1.16], [0.25,-0.58,0.17,1.16], [-0.25,-0.58,0.16,0.48], [0.09,-0.58,0.16,0.48], [-0.09,-0.22,0.18,0.36]],
  D: [[-0.38,-0.58,0.18,1.16], [-0.38,-0.58,0.62,0.17], [-0.38,0.41,0.62,0.17], [0.18,-0.44,0.18,0.88]],
  E: [[-0.36,-0.58,0.18,1.16], [-0.36,-0.58,0.72,0.17], [-0.36,-0.08,0.58,0.16], [-0.36,0.41,0.72,0.17]],
  P: [[-0.36,-0.58,0.18,1.16], [-0.36,-0.58,0.70,0.17], [0.16,-0.58,0.18,0.62], [-0.36,-0.08,0.70,0.16]],
  T: [[-0.40,-0.58,0.80,0.17], [-0.09,-0.58,0.18,1.16]],
  H: [[-0.38,-0.58,0.18,1.16], [0.20,-0.58,0.18,1.16], [-0.38,-0.08,0.76,0.16]]
};

function buildWordGroup(word, highlightIdx, depth, matHero, matAccent, matGhost) {
  const root = new THREE.Group();
  const letters = [];
  const chars = word.split("");
  const tracking = 1.08;
  const totalW = (chars.length - 1) * tracking;

  chars.forEach((ch, ci) => {
    const letterGrp = new THREE.Group();
    const baseX = ci * tracking - totalW * 0.5;
    letterGrp.position.set(baseX, 0, 0);
    letterGrp.userData.baseX = baseX;
    letterGrp.userData.idx = ci;

    const bars = GLYPHS[ch] || [];
    const mat = ci === highlightIdx ? matAccent : matHero;
    for (const [bx, by, bw, bh] of bars) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, depth), mat);
      // Flip Y because glyph definitions are Y-down
      mesh.position.set(bx + bw * 0.5, -(by + bh * 0.5), 0);
      letterGrp.add(mesh);

      if (matGhost) {
        const echo = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, depth * 0.3), matGhost);
        echo.position.set(bx + bw * 0.5, -(by + bh * 0.5), -0.95);
        letterGrp.add(echo);
      }
    }
    root.add(letterGrp);
    letters.push(letterGrp);
  });

  root.userData.letters = letters;
  return root;
}

export function setupAct01Type3D() {
  const canvas = document.getElementById("canvas-type3d");
  const el = document.getElementById("act-01");
  const phaseLabel = document.getElementById("type3d-phase");
  const progBar = document.getElementById("prog-act-01");
  const pctLabel = document.getElementById("pct-act-01");
  if (!canvas || !el) return;

  registerScene({
    id: "act-01",
    el,
    canvas,
    useThree: true,
    init(s) {
      const renderer = createSafeWebGLRenderer(canvas, { maxDpr: 1.75 });
      if (!renderer) return;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x080807);
      scene.fog = new THREE.Fog(0x080807, 4.5, 16);

      const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 40);
      camera.position.set(0, 0, 6.2);

      const key = new THREE.DirectionalLight(0xefeae0, 2.8);
      key.position.set(3, 5, 6);
      scene.add(key);

      const rim = new THREE.DirectionalLight(0xe6391a, 2.2);
      rim.position.set(-5, -2, -4);
      scene.add(rim);

      const accentPoint = new THREE.PointLight(0xe6391a, 16, 16, 1.4);
      accentPoint.position.set(2.5, 1.5, 3.5);
      scene.add(accentPoint);

      scene.add(new THREE.AmbientLight(0xefeae0, 0.38));

      const matHero = new THREE.MeshStandardMaterial({ color: 0xefeae0, roughness: 0.32, metalness: 0.25 });
      const matAccent = new THREE.MeshStandardMaterial({
        color: 0xe6391a,
        emissive: 0x3a0c04,
        roughness: 0.28,
        metalness: 0.45
      });
      const matGhost = new THREE.MeshBasicMaterial({ color: 0x3b3833, wireframe: true });

      const wForm = buildWordGroup("FORM", 1, 0.28, matHero, matAccent, matGhost);
      const wDepth = buildWordGroup("DEPTH", 2, 0.26, matHero, matAccent, matGhost);
      const wDepthCross = buildWordGroup("DEPTH", -1, 0.08, matGhost, matGhost, null);
      wDepthCross.rotation.x = Math.PI * 0.45;
      wDepth.add(wDepthCross);
      const wTempo = buildWordGroup("TEMPO", 0, 0.26, matHero, matAccent, null);

      scene.add(wForm, wDepth, wTempo);

      // 48-Blade 3D Logarithmic Pinwheel Spiral
      const spiral = new THREE.Group();
      const blades = 48;
      for (let i = 0; i < blades; i++) {
        const f = i / blades;
        const ang = f * Math.PI * 6.0;
        const r = 0.35 + f * 3.1;
        const blade = new THREE.Mesh(
          new THREE.BoxGeometry(0.06 + f * 0.1, 0.45 + f * 0.72, 0.08),
          i % 8 === 0 ? matAccent : matHero
        );
        blade.position.set(Math.cos(ang) * r, Math.sin(ang) * r, (f - 0.5) * 4.5);
        blade.rotation.set(0.2 * Math.sin(ang), 0.3 * Math.cos(ang), ang);
        spiral.add(blade);
      }
      scene.add(spiral);

      // Subtle spatial grid floor
      const grid = new THREE.GridHelper(18, 24, 0x33302b, 0x191816);
      grid.position.y = -2.2;
      scene.add(grid);

      s.user = { renderer, scene, camera, wForm, wDepth, wTempo, spiral, grid, accentPoint, aspect: 1.6 };
    },
    resize(s) {
      if (!s.user.renderer) return;
      const aspect = s.width / Math.max(1, s.heightPx);
      s.user.aspect = aspect;
      s.user.renderer.setSize(s.width, s.heightPx, false);
      s.user.camera.aspect = aspect;
      s.user.camera.updateProjectionMatrix();
    },
    render(s, st) {
      if (!s.user.renderer) return;
      const { renderer, scene, camera, wForm, wDepth, wTempo, spiral, grid, accentPoint } = s.user;
      const p = s.progress;
      const aspect = s.user.aspect || 1.6;
      const aspectZoom = aspect < 1 ? Math.min(2.05, 0.94 / Math.max(0.44, aspect)) : 1;

      if (progBar) progBar.style.transform = `scaleX(${p.toFixed(4)})`;
      if (pctLabel) pctLabel.textContent = `${String(Math.round(p * 100)).padStart(2, "0")}%`;
      if (phaseLabel) {
        if (p < 0.28) phaseLabel.textContent = "01 / FORM EXTRUDED";
        else if (p < 0.56) phaseLabel.textContent = "02 / DEPTH INTERSECT";
        else if (p < 0.80) phaseLabel.textContent = "03 / TEMPO ORBIT";
        else phaseLabel.textContent = "04 / PINWHEEL VORTEX";
      }

      // 6-DOF Portrait-Aware Camera Choreography
      camera.position.x = Math.sin(p * Math.PI * 2.2) * (aspect < 1 ? 0.65 : 1.15) + (st.smoothPX - 0.5) * 1.2;
      camera.position.y = Math.cos(p * Math.PI * 1.4) * 0.42 + (0.5 - st.smoothPY) * 0.75;
      camera.position.z = lerp(6.8, 5.1, Math.sin(p * Math.PI)) * aspectZoom;
      camera.lookAt(0, 0, 0);

      if (accentPoint) {
        accentPoint.position.set(Math.cos(p * 6 + st.time) * 3.5, Math.sin(p * 4) * 1.8, 3.6);
      }

      grid.position.z = (p * 6) % 1.5;

      // Phase 1: FORM
      const fVis = p < 0.36;
      wForm.visible = fVis;
      if (fVis) {
        const t1 = smoothstep(0, 0.32, p);
        wForm.position.z = lerp(-3.5, 2.6, t1);
        wForm.rotation.y = lerp(-0.68, 0.72, t1);
        wForm.rotation.x = Math.sin(t1 * Math.PI) * 0.22;
      }

      // Phase 2: DEPTH
      const dVis = p > 0.22 && p < 0.66;
      wDepth.visible = dVis;
      if (dVis) {
        const t2 = mapRange(p, 0.22, 0.66, 0, 1);
        wDepth.position.z = lerp(-5.0, 2.8, t2);
        wDepth.rotation.y = lerp(0.85, -0.78, t2);
        wDepth.rotation.z = Math.sin(t2 * Math.PI) * 0.16;
      }

      // Phase 3: TEMPO fracture orbit
      const tmVis = p > 0.50 && p < 0.88;
      wTempo.visible = tmVis;
      if (tmVis) {
        const t3 = mapRange(p, 0.50, 0.88, 0, 1);
        const scatter = smoothstep(0.25, 0.95, t3);
        wTempo.position.z = lerp(-3.6, 1.4, t3);
        wTempo.rotation.y = lerp(-0.5, 1.1, t3);
        for (const lg of wTempo.userData.letters) {
          const i = lg.userData.idx;
          const a = t3 * 5.0 + i * 1.25 + st.time * 0.4;
          lg.position.x = lg.userData.baseX * (1 + t3 * 0.28) + scatter * Math.cos(a) * 1.6;
          lg.position.y = scatter * Math.sin(a * 1.3) * 1.1;
          lg.position.z = scatter * Math.sin(a) * 1.8;
          lg.rotation.y = scatter * (i - 2) * 1.2;
        }
      }

      // Phase 4: Pinwheel Spiral
      const spVis = p > 0.70;
      spiral.visible = spVis;
      if (spVis) {
        const t4 = mapRange(p, 0.70, 1.0, 0, 1);
        spiral.rotation.z = -t4 * Math.PI * 3.5 - st.time * 0.45;
        spiral.position.z = lerp(-4.8, 1.6, t4);
        spiral.scale.setScalar(0.4 + t4 * 0.85);
      }

      renderer.render(scene, camera);
    }
  });
}
