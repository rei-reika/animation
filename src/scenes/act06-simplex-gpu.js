/* ==========================================================================
   ACT 06 — THREE.JS GPU 3,600-PARTICLE 3D SIMPLEX CURL -> SWISS CUBE LATTICE
   ========================================================================== */
import * as THREE from "three";
import { createNoise3D } from "simplex-noise";
import { createSafeWebGLRenderer, registerScene, smoothstep, lerp } from "../core/runtime.js";

export function setupAct06SimplexGPU() {
  const canvas = document.getElementById("canvas-flow");
  const el = document.getElementById("act-06");
  const elState = document.getElementById("flow-state");
  const progBar = document.getElementById("prog-act-06");
  const pctLabel = document.getElementById("pct-act-06");
  if (!canvas || !el) return;

  registerScene({
    id: "act-06",
    el,
    canvas,
    useThree: true,
    init(s) {
      const renderer = createSafeWebGLRenderer(canvas, { maxDpr: 1.75 });
      if (!renderer) return;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x080807);

      const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 40);
      camera.position.set(0, 0, 7.2);

      const noise3D = createNoise3D();
      const side = 13; // 13x13x13 = 2,197 crisp 3D GPU lattice points (fast on all devices)
      const count = side * side * side;

      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const sizes = new Float32Array(count);
      const basePos = new Float32Array(count * 3);
      const helixPos = new Float32Array(count * 3);
      const gridPos = new Float32Array(count * 3);

      for (let i = 0; i < count; i++) {
        // Chaotic cloud
        const r = 1.6 + Math.random() * 2.4;
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        basePos[i * 3] = r * Math.sin(ph) * Math.cos(th);
        basePos[i * 3 + 1] = r * Math.cos(ph);
        basePos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);

        // Golden-angle double helix
        const f = i / count;
        const strand = i % 2 === 0 ? 0 : Math.PI;
        const ha = f * Math.PI * 14 + strand;
        const hr = 1.35 + (i % 7) * 0.08;
        helixPos[i * 3] = Math.cos(ha) * hr;
        helixPos[i * 3 + 1] = (f - 0.5) * 4.8;
        helixPos[i * 3 + 2] = Math.sin(ha) * hr;

        // 3D Swiss Architectural Cube Lattice (13 x 13 x 13)
        const gx = i % side;
        const gy = Math.floor(i / side) % side;
        const gz = Math.floor(i / (side * side));
        gridPos[i * 3] = (gx / (side - 1) - 0.5) * 3.8;
        gridPos[i * 3 + 1] = (gy / (side - 1) - 0.5) * 3.8;
        gridPos[i * 3 + 2] = (gz / (side - 1) - 0.5) * 3.8;

        positions[i * 3] = basePos[i * 3];
        positions[i * 3 + 1] = basePos[i * 3 + 1];
        positions[i * 3 + 2] = basePos[i * 3 + 2];

        const isAccent = i % 17 === 0;
        colors[i * 3] = isAccent ? 0.902 : 0.937;
        colors[i * 3 + 1] = isAccent ? 0.224 : 0.918;
        colors[i * 3 + 2] = isAccent ? 0.102 : 0.878;
        sizes[i] = isAccent ? 4.4 : 2.3;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        vertexColors: true,
        uniforms: { uDpr: { value: Math.min(window.devicePixelRatio || 1, 2) } },
        vertexShader: `
          attribute float aSize;
          uniform float uDpr;
          varying vec3 vColor;
          varying float vDepth;
          void main() {
            vColor = color;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vDepth = -mv.z;
            gl_PointSize = aSize * uDpr * (6.2 / max(1.2, -mv.z));
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vDepth;
          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;
            float alpha = smoothstep(0.5, 0.15, d) * smoothstep(13.0, 2.2, vDepth);
            gl_FragColor = vec4(vColor, alpha * 0.92);
          }
        `
      });

      const points = new THREE.Points(geo, mat);
      scene.add(points);

      s.user = { renderer, scene, camera, points, geo, noise3D, basePos, helixPos, gridPos, count };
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
      const { renderer, scene, camera, points, geo, noise3D, basePos, helixPos, gridPos, count } = s.user;
      const p = s.progress;
      const t = st.time * 0.35;

      if (progBar) progBar.style.transform = `scaleX(${p.toFixed(4)})`;
      if (pctLabel) pctLabel.textContent = `${String(Math.round(p * 100)).padStart(2, "0")}%`;
      if (elState) {
        elState.textContent = p < 0.35 ? "3D SIMPLEX CURL" : p < 0.72 ? "GOLDEN DOUBLE HELIX" : "3D SWISS CUBE LATTICE";
      }

      const helixMix = smoothstep(0.18, 0.54, p);
      const gridMix = smoothstep(0.56, 0.94, p);
      const turb = (1 - gridMix) * 0.65;

      const posAttr = geo.attributes.position;
      const arr = posAttr.array;
      for (let i = 0; i < count; i++) {
        const ix = i * 3;
        const bx = basePos[ix], by = basePos[ix + 1], bz = basePos[ix + 2];
        // Genuine 3D Simplex Noise displacement
        const nx = turb > 0.02 ? noise3D(bx * 0.45 + t, by * 0.45, bz * 0.45) * turb : 0;
        const ny = turb > 0.02 ? noise3D(bx * 0.45, by * 0.45 + t, bz * 0.45 + 11.3) * turb : 0;
        const nz = turb > 0.02 ? noise3D(bx * 0.45 + 23.1, by * 0.45, bz * 0.45 + t) * turb : 0;

        let x = lerp(bx + nx, helixPos[ix] + nx * 0.4, helixMix);
        let y = lerp(by + ny, helixPos[ix + 1] + ny * 0.4, helixMix);
        let z = lerp(bz + nz, helixPos[ix + 2] + nz * 0.4, helixMix);

        x = lerp(x, gridPos[ix], gridMix);
        y = lerp(y, gridPos[ix + 1], gridMix);
        z = lerp(z, gridPos[ix + 2], gridMix);

        arr[ix] = x;
        arr[ix + 1] = y;
        arr[ix + 2] = z;
      }
      posAttr.needsUpdate = true;

      points.rotation.y = t * 0.45 + p * 1.9 + (st.smoothPX - 0.5) * 0.85;
      points.rotation.x = Math.sin(t * 0.5) * 0.18 + (st.smoothPY - 0.5) * 0.65;
      const zScale = (s.user.aspect || 1.6) < 1 ? 1.38 : 1.0;
      camera.position.z = lerp(7.4, 6.2, gridMix) * zScale;
      renderer.render(scene, camera);
    }
  });
}
