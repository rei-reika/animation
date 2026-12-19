/* ==========================================================================
   ACT 00 — THREE.JS WEBGL2 PBR OBSIDIAN-CHROME SCULPTURE + PRECISION ORBIT RINGS
   Clean Swiss Cinema Composition: Zero cluttered flying bars over typography.
   ========================================================================== */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createSafeWebGLRenderer, registerScene, lerp, clamp } from "../core/runtime.js";

export function setupAct00Hero() {
  const canvas = document.getElementById("canvas-hero");
  const el = document.getElementById("act-00");
  const badge = document.getElementById("hero-engine-badge");
  if (!canvas || !el) return;

  registerScene({
    id: "act-00",
    el,
    canvas,
    useThree: true,
    init(s) {
      const renderer = createSafeWebGLRenderer(canvas, { maxDpr: 1.75, exposure: 1.2 });
      if (!renderer) {
        if (badge) badge.textContent = "CANVAS 2D FALLBACK";
        return;
      }

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x080807);
      scene.fog = new THREE.FogExp2(0x080807, 0.055);

      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
      camera.position.set(-0.6, 0.12, 6.6);

      // Studio PBR Environment Reflections via PMREM RoomEnvironment
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;

      // Three-Point Editorial Cinema Lighting
      const keyLight = new THREE.DirectionalLight(0xefeae0, 3.0);
      keyLight.position.set(5, 6, 4);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xe6391a, 24, 18, 1.5);
      rimLight.position.set(-3.2, -1.6, 2.0);
      scene.add(rimLight);

      const topFill = new THREE.PointLight(0xefeae0, 9, 20, 1.5);
      topFill.position.set(2.5, 4.5, -3.5);
      scene.add(topFill);

      // Root Sculpture Rig — positioned cleanly on right-center away from left typography
      const rig = new THREE.Group();
      rig.position.set(1.1, 0.04, -0.35);
      scene.add(rig);

      // 1. Sculpted Iridescent Obsidian-Chrome Torus Knot (PBR Physical)
      const knotGeo = new THREE.TorusKnotGeometry(1.12, 0.32, 200, 36, 2, 3);
      const knotMat = new THREE.MeshPhysicalMaterial({
        color: 0x151513,
        metalness: 0.94,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        iridescence: 0.68,
        iridescenceIOR: 1.45,
        envMapIntensity: 1.75
      });
      const knot = new THREE.Mesh(knotGeo, knotMat);
      rig.add(knot);

      // 2. Subtle Custom GLSL Fresnel Vermilion Halo (restrained editorial glow)
      const haloMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uScroll: { value: 0 }
        },
        vertexShader: `
          uniform float uTime;
          uniform float uScroll;
          varying vec3 vNormal;
          varying vec3 vViewPos;
          void main() {
            vec3 pos = position;
            float wave = sin(pos.y * 3.5 + uTime * 1.8 + uScroll * 5.0) * (0.025 + uScroll * 0.06);
            pos += normal * wave;
            vec4 mv = modelViewMatrix * vec4(pos, 1.0);
            vNormal = normalize(normalMatrix * normal);
            vViewPos = -mv.xyz;
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          varying vec3 vNormal;
          varying vec3 vViewPos;
          void main() {
            float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPos))), 3.4);
            vec3 col = mix(vec3(0.94, 0.92, 0.88), vec3(0.90, 0.22, 0.10), fresnel);
            gl_FragColor = vec4(col, fresnel * 0.34);
          }
        `
      });
      const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.72, 3), haloMat);
      rig.add(shell);

      // 3. Two Ultra-Thin Precision Orbital Rings (replaces messy flying sticks!)
      const ringA = new THREE.Mesh(
        new THREE.TorusGeometry(2.08, 0.008, 10, 128),
        new THREE.MeshStandardMaterial({ color: 0xe6391a, emissive: 0x3b0c04, roughness: 0.25, metalness: 0.6 })
      );
      ringA.rotation.set(Math.PI * 0.36, Math.PI * 0.12, 0);
      rig.add(ringA);

      const ringB = new THREE.Mesh(
        new THREE.TorusGeometry(2.42, 0.006, 10, 128),
        new THREE.MeshStandardMaterial({ color: 0xefeae0, roughness: 0.35, metalness: 0.85, transparent: true, opacity: 0.45 })
      );
      ringB.rotation.set(-Math.PI * 0.28, -Math.PI * 0.22, Math.PI * 0.15);
      rig.add(ringB);

      // Single small vermilion orbital satellite bead tracking Ring A
      const bead = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 16, 16),
        new THREE.MeshStandardMaterial({ color: 0xe6391a, emissive: 0x6e1808, roughness: 0.2, metalness: 0.5 })
      );
      ringA.add(bead);

      // 4. Restrained Deep-Background Architectural Dust Field (tiny, far behind text)
      const dustCount = 120;
      const dustPos = new Float32Array(dustCount * 3);
      for (let i = 0; i < dustCount; i++) {
        dustPos[i * 3] = (Math.random() - 0.5) * 14;
        dustPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
        dustPos[i * 3 + 2] = -3.2 - Math.random() * 5.0; // Strictly behind sculpture
      }
      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
      const dust = new THREE.Points(
        dustGeo,
        new THREE.PointsMaterial({ color: 0xefeae0, size: 0.028, transparent: true, opacity: 0.28 })
      );
      scene.add(dust);

      s.user = { renderer, scene, camera, rig, knot, shell, haloMat, ringA, ringB, bead, dust };
    },
    resize(s) {
      if (!s.user.renderer) return;
      const aspect = s.width / Math.max(1, s.heightPx);
      s.user.aspect = aspect;
      s.user.renderer.setSize(s.width, s.heightPx, false);
      s.user.camera.aspect = aspect;
      s.user.camera.updateProjectionMatrix();
      if (aspect < 0.85) {
        s.user.rig.position.set(0, 0.22, -0.4);
      } else {
        s.user.rig.position.set(s.width > 900 ? 1.05 : 0.35, 0.04, -0.35);
      }
    },
    render(s, st) {
      if (!s.user.renderer) return;
      const { renderer, scene, camera, rig, knot, shell, haloMat, ringA, ringB, bead, dust } = s.user;
      const p = s.progress;
      const t = st.time;
      const isPortrait = (s.user.aspect || 1.6) < 0.85;

      haloMat.uniforms.uTime.value = t;
      haloMat.uniforms.uScroll.value = p;

      const zStart = isPortrait ? 8.3 : 6.6;
      const zEnd = isPortrait ? 4.9 : 3.6;
      camera.position.z = lerp(zStart, zEnd, p);
      camera.position.x = lerp(isPortrait ? 0 : (s.width > 900 ? -0.55 : -0.15), isPortrait ? 0 : 0.25, p) + (st.smoothPX - 0.5) * (isPortrait ? 0.35 : 0.65);
      camera.position.y = (0.5 - st.smoothPY) * 0.45 + p * 0.25;
      camera.lookAt(rig.position.x * (1 - p * 0.55), rig.position.y, -0.35);

      const velBoost = clamp(st.smoothVel * 0.035, -1.0, 1.0);
      knot.rotation.x = t * 0.24 + p * 2.6;
      knot.rotation.y = t * 0.36 + p * 3.8 + velBoost;
      shell.rotation.y = -t * 0.18 - p * 1.8;
      shell.scale.setScalar(1 + p * 0.22);

      ringA.rotation.z = t * 0.25 + p * 2.2;
      ringA.rotation.x = Math.PI * 0.36 + p * 0.55;
      const bAng = t * 0.85 + p * 4.5;
      bead.position.set(Math.cos(bAng) * 2.08, Math.sin(bAng) * 2.08, 0);

      ringB.rotation.z = -t * 0.16 - p * 1.6;
      ringB.rotation.y = -Math.PI * 0.22 + p * 0.8;

      dust.rotation.y = t * 0.02 + p * 0.15;

      renderer.render(scene, camera);
    }
  });
}
