/* ==========================================================================
   KINETIC.INDEX v2 — Main Studio Entrypoint
   ========================================================================== */
import "./styles/main.css";
import { bootRuntime, computeMetrics } from "./core/runtime.js";
import { setupAct00Hero } from "./scenes/act00-hero-three.js";
import { setupAct01Type3D } from "./scenes/act01-type3d-three.js";
import { setupAct02FourierD3 } from "./scenes/act02-fourier-d3.js";
import { setupAct03PhysicsMatter } from "./scenes/act03-physics-matter.js";
import { setupAct04AudioToneThree } from "./scenes/act04-audio-tone-three.js";
import { setupAct05HorizontalReel } from "./scenes/act05-reel-multi.js";
import { setupAct06SimplexGPU } from "./scenes/act06-simplex-gpu.js";
import { setupAct07Ledger } from "./data/catalog.js";
import { setupDocumentationRouter } from "./docs/doc-engine.js";

function initPortfolio() {
  setupAct00Hero();
  setupAct01Type3D();
  setupAct02FourierD3();
  setupAct03PhysicsMatter();
  setupAct04AudioToneThree();
  setupAct05HorizontalReel();
  setupAct06SimplexGPU();
  setupAct07Ledger(() => requestAnimationFrame(computeMetrics));
  bootRuntime();
  setupDocumentationRouter();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPortfolio);
} else {
  initPortfolio();
}
