/* ==========================================================================
   ACT 04 — TONE.JS POLYPHONIC SYNTH + THREE.JS GLSL 3D AUDIO TERRAIN + CYMATICS
   ========================================================================== */
import * as THREE from "three";
import * as Tone from "tone";
import { createSafeWebGLRenderer, registerScene, mapRange, clamp } from "../core/runtime.js";

export function setupAct04AudioToneThree() {
  const el = document.getElementById("act-04");
  const canvas3d = document.getElementById("canvas-audio-3d");
  const canvas2d = document.getElementById("canvas-audio-2d");
  const btnAudio = document.getElementById("audio-toggle");
  const btnText = document.getElementById("audio-toggle-text");
  const elMode = document.getElementById("audio-mode");
  const elFreq = document.getElementById("audio-freq");
  const elSrc = document.getElementById("audio-src");
  const pillsWrap = document.getElementById("audio-mode-pills");
  const pills = pillsWrap ? Array.from(pillsWrap.querySelectorAll("span")) : [];
  if (!el || !canvas3d || !canvas2d) return;

  // Real Tone.js Studio PolySynth + Reverb + FFT Analyser
  const toneState = {
    active: false,
    synth: null,
    analyser: null,
    loop: null,
    lastChordIdx: -1
  };
  const CHORDS = [
    { name: "Dmin9 · 146.8 Hz", notes: ["D3", "F3", "A3", "C4", "E4"] },
    { name: "BbMaj7 · 116.5 Hz", notes: ["Bb2", "F3", "A3", "D4"] },
    { name: "Amin11 · 110.0 Hz", notes: ["A2", "E3", "G3", "C4", "D4"] }
  ];

  if (btnAudio) {
    btnAudio.addEventListener("click", async () => {
      if (!toneState.active) {
        try {
          await Tone.start();
          if (!toneState.synth) {
            const reverb = new Tone.Reverb({ decay: 4.2, wet: 0.45 }).toDestination();
            const filter = new Tone.Filter(950, "lowpass").connect(reverb);
            toneState.analyser = new Tone.Analyser("fft", 64);
            filter.connect(toneState.analyser);

            toneState.synth = new Tone.PolySynth(Tone.Synth, {
              oscillator: { type: "fatsawtooth", count: 2, spread: 14 },
              envelope: { attack: 0.5, decay: 0.6, sustain: 0.55, release: 2.2 }
            }).connect(filter);
            toneState.synth.volume.value = -16;
          }
          toneState.active = true;
          toneState.lastChordIdx = -1;
          btnAudio.classList.add("is-on");
          if (btnText) btnText.textContent = "MUTE TONE.JS LIVE SYNTH";
          if (elSrc) elSrc.textContent = "TONE.JS FFT LIVE";
        } catch {
          // Audio blocked by browser policy
        }
      } else {
        toneState.active = false;
        toneState.synth?.releaseAll();
        btnAudio.classList.remove("is-on");
        if (btnText) btnText.textContent = "ENABLE TONE.JS LIVE SYNTH";
        if (elSrc) elSrc.textContent = "SYNTHETIC FFT";
      }
    });
  }

  registerScene({
    id: "act-04",
    el,
    canvas: canvas3d,
    useThree: true,
    init(s) {
      const ctx2d = canvas2d.getContext("2d");
      const renderer = createSafeWebGLRenderer(canvas3d, { maxDpr: 1.5 });

      let threePack = null;
      if (renderer) {
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x080807);

        const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 60);
        camera.position.set(0, 3.2, 6.4);
        camera.lookAt(0, 0, 0);

        // Custom GLSL Vertex-Displaced 3D Spectral Terrain Wireframe
        const terrainGeo = new THREE.PlaneGeometry(11, 11, 96, 64);
        terrainGeo.rotateX(-Math.PI * 0.5);

        const terrainMat = new THREE.ShaderMaterial({
          wireframe: true,
          transparent: true,
          uniforms: {
            uTime: { value: 0 },
            uEnergy: { value: 0.8 },
            uScroll: { value: 0 }
          },
          vertexShader: `
            uniform float uTime;
            uniform float uEnergy;
            uniform float uScroll;
            varying float vElev;
            varying float vDist;
            void main() {
              vec3 pos = position;
              float env = exp(-(pos.x * pos.x) * 0.095);
              float w1 = sin(pos.x * 1.45 + pos.z * 0.7 - uTime * 2.2 - uScroll * 8.0);
              float w2 = cos(pos.x * 2.9 - pos.z * 1.1 + uTime * 1.7) * 0.5;
              float w3 = sin((pos.x + pos.z) * 0.9 + uTime) * 0.4;
              float elev = max(0.0, (w1 + w2 + w3 + 0.9)) * env * 1.25 * uEnergy;
              pos.y += elev;
              vElev = elev;
              vDist = length(pos.xz);
              gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
            }
          `,
          fragmentShader: `
            varying float vElev;
            varying float vDist;
            void main() {
              float hi = smoothstep(0.65, 1.75, vElev);
              vec3 paper = vec3(0.94, 0.92, 0.88);
              vec3 vermilion = vec3(0.90, 0.22, 0.10);
              vec3 col = mix(paper * 0.55, vermilion, hi);
              float fade = 1.0 - smoothstep(4.2, 6.2, vDist);
              gl_FragColor = vec4(col, fade * (0.28 + hi * 0.72));
            }
          `
        });

        const terrain = new THREE.Mesh(terrainGeo, terrainMat);
        scene.add(terrain);
        threePack = { renderer, scene, camera, terrain, terrainMat };
      }

      const grains = Array.from({ length: 2200 }, () => ({
        x: Math.random() * 2 - 1,
        y: Math.random() * 2 - 1
      }));

      s.user = { ctx2d, threePack, grains };
    },
    resize(s, st) {
      const cw = Math.max(1, Math.floor(canvas2d.clientWidth * st.dpr));
      const ch = Math.max(1, Math.floor(canvas2d.clientHeight * st.dpr));
      if (canvas2d.width !== cw || canvas2d.height !== ch) {
        canvas2d.width = cw;
        canvas2d.height = ch;
      }
      if (s.user.threePack) {
        const aspect = s.width / Math.max(1, s.heightPx);
        s.user.threePack.aspect = aspect;
        s.user.threePack.renderer.setSize(s.width, s.heightPx, false);
        s.user.threePack.camera.aspect = aspect;
        s.user.threePack.camera.position.z = aspect < 1 ? 9.6 : 6.4;
        s.user.threePack.camera.updateProjectionMatrix();
      }
    },
    render(s, st) {
      const { ctx2d, threePack, grains } = s.user;
      const p = s.progress;
      const modeIdx = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
      pills.forEach((pl, i) => pl.classList.toggle("is-active", i === modeIdx));

      // Trigger harmonic chord changes on Tone.js when scrolling across modes!
      let energy = 0.75 + 0.28 * Math.sin(st.time * 2.8);
      if (toneState.active && toneState.synth) {
        if (toneState.lastChordIdx !== modeIdx) {
          toneState.lastChordIdx = modeIdx;
          toneState.synth.releaseAll();
          toneState.synth.triggerAttack(CHORDS[modeIdx].notes);
        }
        if (toneState.analyser) {
          const vals = toneState.analyser.getValue();
          let sum = 0;
          for (let i = 0; i < 16; i++) sum += Math.max(0, (vals[i] + 95) / 95);
          energy = clamp(0.45 + (sum / 16) * 1.4, 0.4, 1.8);
        }
      }

      if (elFreq) elFreq.textContent = CHORDS[modeIdx].name;

      const w = canvas2d.width, h = canvas2d.height;
      ctx2d.clearRect(0, 0, w, h);

      if (modeIdx === 2 && threePack) {
        // MODE III: REAL THREE.JS GLSL 3D SPECTRAL MOUNTAIN TERRAIN
        if (elMode) elMode.textContent = "03 / THREE.JS GLSL 3D TERRAIN";
        canvas3d.style.opacity = "1";
        const { renderer, scene, camera, terrain, terrainMat } = threePack;
        const localP = mapRange(p, 0.67, 1.0, 0, 1);
        terrainMat.uniforms.uTime.value = st.time;
        terrainMat.uniforms.uEnergy.value = energy;
        terrainMat.uniforms.uScroll.value = localP;
        terrain.rotation.y = (st.smoothPX - 0.5) * 0.5 + localP * 0.45;
        camera.position.y = 2.6 + (1 - st.smoothPY) * 1.4;
        camera.lookAt(0, 0.3, 0);
        renderer.render(scene, camera);
      } else {
        canvas3d.style.opacity = "0";
        ctx2d.fillStyle = "#080807";
        ctx2d.fillRect(0, 0, w, h);

        if (modeIdx === 0) {
          // MODE I: CRT PHOSPHOR LISSAJOUS OSCILLOSCOPE
          const localP = mapRange(p, 0, 0.34, 0, 1);
          const fx = 2 + Math.floor(localP * 3);
          const fy = 3 + Math.floor(localP * 4);
          const delta = st.time * 0.95 + localP * Math.PI * 3;
          if (elMode) elMode.textContent = "01 / LISSAJOUS CRT";

          const cx = w * 0.5, cy = h * 0.5, R = Math.min(w, h) * 0.31;
          ctx2d.strokeStyle = "rgba(239,234,224,0.08)";
          ctx2d.lineWidth = 1;
          ctx2d.strokeRect(cx - R * 1.25, cy - R * 1.15, R * 2.5, R * 2.3);
          ctx2d.beginPath();
          ctx2d.moveTo(cx - R * 1.25, cy); ctx2d.lineTo(cx + R * 1.25, cy);
          ctx2d.moveTo(cx, cy - R * 1.15); ctx2d.lineTo(cx, cy + R * 1.15);
          ctx2d.stroke();

          for (let pass = 0; pass < 2; pass++) {
            ctx2d.beginPath();
            for (let i = 0; i <= 420; i++) {
              const t = (i / 420) * Math.PI * 2;
              const x = cx + Math.sin(fx * t + delta) * R * 1.12 * clamp(0.82 + energy * 0.16, 0.8, 1.18);
              const y = cy + Math.sin(fy * t) * R * 0.95;
              if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
            }
            ctx2d.strokeStyle = pass === 0 ? "rgba(230,57,26,0.38)" : "#efeae0";
            ctx2d.lineWidth = pass === 0 ? 7 : 1.8;
            ctx2d.stroke();
          }
        } else {
          // MODE II: CHLADNI PLATE CYMATICS
          const localP = mapRange(p, 0.34, 0.67, 0, 1);
          const pairs = [[1, 3], [2, 5], [3, 4], [4, 7]];
          const [m, n] = pairs[Math.min(pairs.length - 1, Math.floor(localP * pairs.length))];
          if (elMode) elMode.textContent = `02 / CHLADNI (${m},${n})`;

          const cx = w * 0.5, cy = h * 0.5, half = Math.min(w, h) * 0.33;
          ctx2d.strokeStyle = "rgba(239,234,224,0.16)";
          ctx2d.strokeRect(cx - half, cy - half, half * 2, half * 2);

          const PI = Math.PI;
          const agitate = 0.032 * energy;
          ctx2d.beginPath();
          const hotX = [], hotY = [];
          for (let i = 0; i < grains.length; i++) {
            const g = grains[i];
            const val = Math.cos(n * PI * g.x) * Math.cos(m * PI * g.y) - Math.cos(m * PI * g.x) * Math.cos(n * PI * g.y);
            const mag = Math.abs(val);
            if (mag > 0.05) {
              g.x += (Math.random() - 0.5) * mag * agitate * 2.4;
              g.y += (Math.random() - 0.5) * mag * agitate * 2.4;
              if (g.x < -1 || g.x > 1) g.x = Math.random() * 2 - 1;
              if (g.y < -1 || g.y > 1) g.y = Math.random() * 2 - 1;
            }
            const sx = cx + g.x * half;
            const sy = cy + g.y * half;
            if (mag < 0.14) {
              ctx2d.rect(sx, sy, 2, 2);
            } else {
              hotX.push(sx); hotY.push(sy);
            }
          }
          ctx2d.fillStyle = "#efeae0";
          ctx2d.fill();

          ctx2d.beginPath();
          for (let i = 0; i < hotX.length; i++) ctx2d.rect(hotX[i], hotY[i], 2, 2);
          ctx2d.fillStyle = "rgba(230,57,26,0.58)";
          ctx2d.fill();
        }
      }
    }
  });
}
