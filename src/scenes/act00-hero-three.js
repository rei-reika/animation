/* ==========================================================================
   ACT 00 — THREE.JS WEBGL2 PBR CHROME SCULPTURE + CUSTOM GLSL + INSTANCED MONOLITHS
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
      const renderer = createSafeWebGLRenderer(canvas, { maxDpr: 1.75, exposure: 1.25 });
      if (!renderer) {
        if (badge) badge.textContent = "CANVAS 2D FALLBACK";
        s.user.ctx2d = canvas.getContext("2d");
        return;
      }

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x080807);
      scene.fog = new THREE.FogExp2(0x080807, 0.065);

      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
      camera.position.set(-0.9, 0.15, 6.2);

      // Studio PBR Environment Reflections via PMREM RoomEnvironment
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;

      // Three-Point Editorial Cinema Lighting
      const keyLight = new THREE.DirectionalLight(0xefeae0, 3.2);
      keyLight.position.set(5, 6, 4);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xe6391a, 28, 18, 1.5);
      rimLight.position.set(-3.2, -1.5, 2.2);
      scene.add(rimLight);

      const topFill = new THREE.PointLight(0xefeae0, 10, 20, 1.5);
      topFill.position.set(2.5, 4.5, -3.5);
      scene.add(topFill);

      // Root Kinetic Rig
      const rig = new THREE.Group();
      rig.position.set(0.95, 0, 0);
      scene.add(rig);

      // 1. Central Sculpted Iridescent Obsidian-Chrome Torus Knot (PBR Physical)
      const knotGeo = new THREE.TorusKnotGeometry(1.18, 0.34, 220, 40, 2, 3);
      const knotMat = new THREE.MeshPhysicalMaterial({
        color: 0x161614,
        metalness: 0.94,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        iridescence: 0.72,
        iridescenceIOR: 1.45,
        envMapIntensity: 1.8
      });
      const knot = new THREE.Mesh(knotGeo, knotMat);
      rig.add(knot);

      // 2. Custom GLSL Fresnel Vermilion Energy Cage (ShaderMaterial)
      const cageMat = new THREE.ShaderMaterial({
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
            float wave = sin(pos.y * 4.0 + uTime * 2.2 + uScroll * 6.0) * (0.04 + uScroll * 0.09);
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
            float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPos))), 2.6);
            vec3 col = mix(vec3(0.94, 0.92, 0.88), vec3(0.90, 0.22, 0.10), fresnel);
            gl_FragColor = vec4(col, fresnel * 0.65);
          }
        `
      });
      const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.78, 3), cageMat);
      rig.add(shell);

      // 3. Precision Architectural Vermilion Wireframe Cube
      const wireEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(2.85, 2.85, 2.85));
      const wireFrame = new THREE.LineSegments(
        wireEdges,
        new THREE.LineBasicMaterial({ color: 0xe6391a, transparent: true, opacity: 0.72 })
      );
      rig.add(wireFrame);

      // 4. 200 Orbiting Instanced 3D Steel Monolith Blades
      const count = 200;
      const monoGeo = new THREE.BoxGeometry(0.045, 0.36, 0.045);
      const monoMat = new THREE.MeshStandardMaterial({
        color: 0xefeae0,
        metalness: 0.8,
        roughness: 0.25
      });
      const instanced = new THREE.InstancedMesh(monoGeo, monoMat, count);
      const seeds = [];
      for (let i = 0; i < count; i++) {
        const theta = (i / count) * Math.PI * 2;
        const phi = Math.acos(1 - 2 * ((i + 0.5) / count));
        seeds.push({
          theta,
          phi,
          r: 2.35 + (i % 7) * 0.24,
          speed: 0.15 + (i % 5) * 0.07,
          scaleY: 0.5 + (i % 4) * 0.45
        });
      }
      rig.add(instanced);

      s.user = {
        renderer,
        scene,
        camera,
        rig,
        knot,
        shell,
        cageMat,
        wireFrame,
        instanced,
        seeds,
        dummy: new THREE.Object3D()
      };
    },
    resize(s) {
      if (!s.user.renderer) return;
      s.user.renderer.setSize(s.width, s.heightPx, false);
      s.user.camera.aspect = s.width / Math.max(1, s.heightPx);
      s.user.camera.updateProjectionMatrix();
      s.user.rig.position.x = s.width > 900 ? 0.95 : 0;
    },
    render(s, st) {
      if (!s.user.renderer) return;
      const { renderer, scene, camera, rig, knot, shell, cageMat, wireFrame, instanced, seeds, dummy } = s.user;
      const p = s.progress;
      const t = st.time;

      cageMat.uniforms.uTime.value = t;
      cageMat.uniforms.uScroll.value = p;

      // Scroll-scrubbed dramatic camera dolly + twist
      camera.position.z = lerp(6.2, 3.35, p);
      camera.position.x = lerp(s.width > 900 ? -0.75 : 0, 0.2, p) + (st.smoothPX - 0.5) * 0.85;
      camera.position.y = (0.5 - st.smoothPY) * 0.65 + p * 0.35;
      camera.lookAt(rig.position.x * (1 - p * 0.6), 0, 0);

      const velBoost = clamp(st.smoothVel * 0.04, -1.2, 1.2);
      knot.rotation.x = t * 0.28 + p * 2.8;
      knot.rotation.y = t * 0.42 + p * 4.2 + velBoost;
      shell.rotation.y = -t * 0.22 - p * 2.1;
      shell.scale.setScalar(1 + p * 0.26);

      wireFrame.rotation.x = -t * 0.14 + p * 1.6;
      wireFrame.rotation.z = t * 0.18 + p * 2.4;
      wireFrame.scale.setScalar(1 + p * 0.42);

      // Update 200 instanced 3D steel monoliths expanding outward on scroll
      const expand = 1 + p * 0.85;
      for (let i = 0; i < seeds.length; i++) {
        const sd = seeds[i];
        const a = sd.theta + t * sd.speed + p * 2.6;
        const r = sd.r * expand;
        dummy.position.set(
          Math.sin(sd.phi) * Math.cos(a) * r,
          Math.cos(sd.phi) * r * 0.78,
          Math.sin(sd.phi) * Math.sin(a) * r
        );
        dummy.lookAt(0, 0, 0);
        dummy.scale.set(1, sd.scaleY * (1 + p * 0.7), 1);
        dummy.updateMatrix();
        instanced.setMatrixAt(i, dummy.matrix);
      }
      instanced.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    }
  });
}
