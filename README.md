# KINETIC.INDEX — Motion Engineering & Creative Frontend Portfolio

A scroll-choreographed creative frontend portfolio demonstrating real-time procedural cinema directly in the browser—backed by a comprehensive **14-discipline / 171-animation-type** technical capability ledger ([`LIST_ANIMATION.md`](./LIST_ANIMATION.md)).

## Live Tech Stack

| Layer | Technology | Role in Portfolio |
| :--- | :--- | :--- |
| **3D & Shaders** | `three` (WebGL2 PBR, `RoomEnvironment`, `InstancedMesh`, GLSL `ShaderMaterial`) | Hero iridescent sculpture, 3D extruded kinetic typography, orthographic exploded CAD, GLSL audio terrain, 2,197-point GPU lattice |
| **Scroll Choreography** | `gsap` (`ScrollTrigger`) + `lenis` | Inertial smooth scrolling synced to `gsap.ticker`, pinned scrub chapters, velocity-skewed horizontal reel |
| **Physics & Kinematics** | `matter-js` + Analytic 2-Bone IK + Verlet Cloth | Interactive drag/throw rigid bodies, scroll-tilted gravity vector, zero-G pulse, procedural acrobat |
| **Audio DSP** | `tone` (`PolySynth`, `Reverb`, `Analyser` FFT) | Optional live polyphonic synth changing harmonic chords across scroll modes (CRT Lissajous, Chladni Cymatics, 3D Terrain) |
| **Data & Vector** | `d3` (`Delaunay`/Voronoi, Scales) + `lottie-web` + `simplex-noise` | Breathing Voronoi cellular mesh, reliability bar race, canvas-rendered scroll-scrubbed Bodymovin Lottie, 3D curl turbulence |
| **Build Pipeline** | `vite` + `vite-plugin-singlefile` | Fast HMR dev server + zero-CORS self-contained production bundle |

## Showreel Chapters

- **ACT 00 — Hero:** Three.js WebGL2 PBR obsidian-chrome Torus-Knot + custom GLSL Fresnel shell + 200 instanced monoliths.
- **ACT 01 — Spatial 3D Type:** Real 3D extruded `FORM → DEPTH → TEMPO` word planes + 48-blade 3D pinwheel vortex.
- **ACT 02 — Fourier & Voronoi:** Archival-paper split stage pairing `d3.Delaunay` Voronoi mesh with DFT epicycles (`N = 1 → 40`).
- **ACT 03 — Rigid Body & Kinematics:** Interactive `Matter.js` arena (grab/throw blocks, spawn monoliths, Zero-G pulse) + 2-bone IK acrobat & Verlet scarf.
- **ACT 04 — Signal to Resonance:** `Tone.js` live synth + CRT Lissajous → Chladni Plate Cymatics → Three.js GLSL 3D spectral terrain.
- **ACT 05 — Horizontal Filmstrip ×7:** Frustum-culled 60 FPS filmstrip featuring Lottie-Web, Three.js Exploded CAD, D3 Bar Race, `Uint32Array` 16-bit Pixel Palette Cycling, Gray-Scott Reaction-Diffusion, pre-baked Scanimation Barrier-Grid, and row-batched 3D ASCII Torus.
- **ACT 06 — 3D Simplex to Lattice:** 2,197 GPU 3D particles morphing from 3D Simplex curl turbulence → golden double helix → 3D Swiss cube lattice.
- **ACT 07 — 171-Type Motion Ledger:** Searchable, filterable archive of all 14 disciplines & 171 animation types with `H1–H5` hardware profiles and CLI/API stacks.

## Getting Started

```bash
npm install
npm run dev      # Start local Vite dev server (HMR)
npm run build    # Build self-contained production bundle to dist/index.html
npm run preview  # Preview production build
```
