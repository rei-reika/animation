/* ==========================================================================
   ACT 00 — HERO: MATTE MACHINED 3D KINETIC OPTICAL GIMBAL INSTRUMENT
   Unslop Pass 8: Replaces glossy chrome blob + additive glow with a real
   anodized graphite & brushed bone-aluminum calibration instrument.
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
      const renderer = createSafeWebGLRenderer(canvas, { maxDpr: 1.75, exposure: 1.05 });
      if (!renderer) {
        if (badge) badge.textContent = "Canvas fallback";
        return;
      }

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x161513);

      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
      camera.position.set(-0.6, 0.18, 7.2);

      // Soft matte studio reflections
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.08).texture;

      // Neutral softbox 3-point lighting (no colored glow lights)
      const keyLight = new THREE.DirectionalLight(0xf7f4ee, 2.4);
      keyLight.position.set(4.5, 5.5, 5.0);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xdad3c6, 0.9);
      fillLight.position.set(-5.0, -2.0, 3.0);
      scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight(0xefe9de, 1.3);
      rimLight.position.set(-2.5, 4.0, -5.0);
      scene.add(rimLight);

      // Matte Industrial Materials (Braun / Leica inspired)
      const matGraphite = new THREE.MeshStandardMaterial({
        color: 0x262421,
        metalness: 0.32,
        roughness: 0.62
      });
      const matCarbon = new THREE.MeshStandardMaterial({
        color: 0x1a1816,
        metalness: 0.25,
        roughness: 0.72
      });
      const matAluminum = new THREE.MeshStandardMaterial({
        color: 0xd8d1c4,
        metalness: 0.42,
        roughness: 0.46
      });
      const matEmber = new THREE.MeshStandardMaterial({
        color: 0xc93218,
        metalness: 0.15,
        roughness: 0.42
      });

      // Root Instrument Rig positioned cleanly on right half
      const rig = new THREE.Group();
      rig.position.set(1.35, 0.04, 0);
      scene.add(rig);

      // 1. Outer Anodized Graphite Gimbal Ring + 24 Calibration Degree Ticks
      const outerGimbal = new THREE.Group();
      const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.085, 24, 96), matGraphite);
      outerGimbal.add(outerRing);

      const tickGeo = new THREE.BoxGeometry(0.028, 0.14, 0.04);
      const ticks = new THREE.InstancedMesh(tickGeo, matAluminum, 24);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        dummy.position.set(Math.cos(a) * 1.92, Math.sin(a) * 1.92, 0.06);
        dummy.rotation.set(0, 0, a - Math.PI * 0.5);
        dummy.scale.set(1, i % 6 === 0 ? 1.55 : 0.85, 1);
        dummy.updateMatrix();
        ticks.setMatrixAt(i, dummy.matrix);
      }
      ticks.instanceMatrix.needsUpdate = true;
      outerGimbal.add(ticks);

      // Single calibrated ember-vermilion index pin on outer ring
      const indexPin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.11), matEmber);
      indexPin.position.set(0, 2.05, 0.04);
      outerGimbal.add(indexPin);
      rig.add(outerGimbal);

      // 2. Inner Brushed Bone-Aluminum Gimbal Ring (orthogonal pivot)
      const innerGimbal = new THREE.Group();
      const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.065, 20, 84), matAluminum);
      innerGimbal.add(innerRing);

      // Two machined pivot trunnions connecting outer -> inner gimbal
      const pinL = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.52, 16), matAluminum);
      pinL.rotation.z = Math.PI * 0.5;
      pinL.position.set(-1.78, 0, 0);
      const pinR = pinL.clone();
      pinR.position.set(1.78, 0, 0);
      outerGimbal.add(pinL, pinR);
      outerGimbal.add(innerGimbal);

      // 3. Central Optical Aperture Barrel + 8 Physical Mechanical Iris Blades
      const barrel = new THREE.Group();
      const housing = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.08, 0.44, 48, 1, true), matGraphite);
      housing.rotation.x = Math.PI * 0.5;
      barrel.add(housing);

      const frontBezel = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.045, 18, 64), matCarbon);
      frontBezel.position.z = 0.22;
      barrel.add(frontBezel);

      const emberRing = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.018, 14, 64), matEmber);
      emberRing.position.z = 0.23;
      barrel.add(emberRing);

      // 8 physical shutter iris leaves that open & close cleanly as you scroll!
      const blades = [];
      const bladeGeo = new THREE.BoxGeometry(0.62, 0.34, 0.022);
      for (let i = 0; i < 8; i++) {
        const pivot = new THREE.Group();
        const a = (i / 8) * Math.PI * 2;
        pivot.position.set(Math.cos(a) * 0.72, Math.sin(a) * 0.72, 0.06 + (i % 2) * 0.025);
        pivot.rotation.z = a;
        const leaf = new THREE.Mesh(bladeGeo, i % 2 === 0 ? matCarbon : matGraphite);
        leaf.position.set(-0.22, 0.14, 0);
        pivot.add(leaf);
        barrel.add(pivot);
        blades.push({ pivot, baseA: a });
      }

      // Matte recessed optical center plate
      const coreDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.14, 32), matCarbon);
      coreDisc.rotation.x = Math.PI * 0.5;
      coreDisc.position.z = -0.06;
      barrel.add(coreDisc);

      innerGimbal.add(barrel);

      s.user = { renderer, scene, camera, rig, outerGimbal, innerGimbal, barrel, blades, aspect: 1.6 };
    },
    resize(s) {
      if (!s.user.renderer) return;
      const aspect = s.width / Math.max(1, s.heightPx);
      s.user.aspect = aspect;
      s.user.renderer.setSize(s.width, s.heightPx, false);
      s.user.camera.aspect = aspect;
      s.user.camera.updateProjectionMatrix();
      if (aspect < 0.85) {
        s.user.rig.position.set(0, 0.35, -0.4);
      } else {
        s.user.rig.position.set(s.width > 1040 ? 1.42 : 0.75, 0.02, 0);
      }
    },
    render(s, st) {
      if (!s.user.renderer) return;
      const { renderer, scene, camera, rig, outerGimbal, innerGimbal, barrel, blades } = s.user;
      const p = s.progress;
      const t = st.time;
      const isPortrait = (s.user.aspect || 1.6) < 0.85;

      // Calm, deliberate camera dolly on scroll
      camera.position.z = lerp(isPortrait ? 8.6 : 7.0, isPortrait ? 5.6 : 4.5, p);
      camera.position.x = lerp(isPortrait ? 0 : -0.45, 0, p) + (st.smoothPX - 0.5) * (isPortrait ? 0.22 : 0.48);
      camera.position.y = (0.5 - st.smoothPY) * 0.35 + p * 0.18;
      camera.lookAt(rig.position.x * (1 - p * 0.45), rig.position.y, 0);

      // Precision multi-axis gimbal calibration motion
      const velNudge = clamp(st.smoothVel * 0.02, -0.45, 0.45);
      outerGimbal.rotation.y = -0.35 + t * 0.12 + p * 1.9 + velNudge;
      outerGimbal.rotation.x = 0.22 + Math.sin(t * 0.2) * 0.06 + p * 0.45;

      innerGimbal.rotation.x = 0.38 + p * 2.4 + Math.cos(t * 0.28) * 0.08;
      innerGimbal.rotation.z = -t * 0.09 - p * 1.2;

      barrel.rotation.z = p * Math.PI * 1.25;

      // Mechanical shutter iris opens smoothly as you scroll through Hero!
      const irisAngle = lerp(0.18, 0.82, Math.sin(p * Math.PI * 0.85 + 0.15));
      for (let i = 0; i < blades.length; i++) {
        blades[i].pivot.rotation.z = blades[i].baseA + irisAngle;
      }

      renderer.render(scene, camera);
    }
  });
}
