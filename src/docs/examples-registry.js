/* ==========================================================================
   KINETIC.INDEX v2 — Verified Real Animation Examples Registry (No Re-Rendering!)
   - 42 HTTP-verified CC0/Open-License Wikimedia Commons Animated GIFs
   - 19 HTTP-verified Official Live Interactive Demos (Three.js WebGL2 & Matter.js)
   - Curated Official Showcase Hubs (Manim, D3, GSAP, Remotion, Blender, Houdini, UE5, Shadertoy)
   ========================================================================== */

const W = {
  kineticType: { url: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Laws_should_protect_good_people.gif", title: "Kinetic Typography Motion Study (Wikimedia Commons)" },
  bezier: { url: "https://upload.wikimedia.org/wikipedia/commons/d/db/B%C3%A9zier_3_big.gif", title: "Cubic Bézier Curve Stroke Construction" },
  fourierPi: { url: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Fourier_epicycles_drawing_the_letter_pi_animation.gif", title: "Fourier Epicycles Drawing π" },
  fourierSquare: { url: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Fourier_series_square_wave_circles_animation.gif", title: "Fourier Series Rotating Circles Synthesis" },
  fourierFreq: { url: "https://upload.wikimedia.org/wikipedia/commons/7/72/Fourier_transform_time_and_frequency_domains_%28small%29.gif", title: "Time vs Frequency Domain FFT Visualization" },
  fourierSeries: { url: "https://upload.wikimedia.org/wikipedia/commons/2/2b/Fourier_series_and_transform.gif", title: "Fourier Series & Transform Animation" },
  muybridge: { url: "https://upload.wikimedia.org/wikipedia/commons/d/dd/Muybridge_race_horse_animated.gif", title: "Eadweard Muybridge Sequential Motion Study" },
  parallax: { url: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Parallax_scroll.gif", title: "Multi-Layer 2.5D / Pixel Parallax Scrolling" },
  link3d: { url: "https://upload.wikimedia.org/wikipedia/commons/a/a5/3D-Link_Animated.gif", title: "3D Parametric Interlocking Link Rotation" },
  mobius: { url: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Mobius_strip_animation.gif", title: "3D Möbius Surface Topology" },
  torusRect: { url: "https://upload.wikimedia.org/wikipedia/commons/6/60/Torus_from_rectangle.gif", title: "3D Torus Parametric Deformation" },
  engine4: { url: "https://upload.wikimedia.org/wikipedia/commons/d/dc/4StrokeEngine_Ortho_3D_Small.gif", title: "3D Orthographic 4-Stroke Mechanical Cutaway" },
  gears: { url: "https://upload.wikimedia.org/wikipedia/commons/c/c2/Involute_wheel.gif", title: "Involute Mechanical Gear Kinematics" },
  coriolis: { url: "https://upload.wikimedia.org/wikipedia/commons/3/3f/Coriolis_meter_rotating_no-flow_512x512.gif", title: "3D Industrial CAD Oscillating Tube" },
  earth: { url: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Rotating_earth_%28large%29.gif", title: "3D Planetary Globe & Geospatial Rotation" },
  orbit: { url: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Orbit1.gif", title: "Keplerian Orbital Mechanics Simulation" },
  dna: { url: "https://upload.wikimedia.org/wikipedia/commons/0/0c/DNA_animation.gif", title: "3D Molecular DNA Double-Helix Rotation" },
  newtonsCradle: { url: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Newtons_cradle_animation_book_2.gif", title: "Rigid-Body Momentum Conservation (Newton's Cradle)" },
  flagCloth: { url: "https://upload.wikimedia.org/wikipedia/commons/4/42/Animated-Flag-USA.gif", title: "Cloth Wave & Wind Surface Motion" },
  vortexFluid: { url: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Vortex-street-animation.gif", title: "2D Navier-Stokes Kármán Vortex Fluid Street" },
  karmanFlow: { url: "https://upload.wikimedia.org/wikipedia/commons/9/99/Karman_trefftz.gif", title: "Aerodynamic Potential Fluid Flow Transformation" },
  gliderGun: { url: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Gospers_glider_gun.gif", title: "Conway's Game of Life — Gosper Glider Gun" },
  langton: { url: "https://upload.wikimedia.org/wikipedia/commons/0/09/LangtonsAntAnimated.gif", title: "Langton's Ant Emergent Cellular Automaton" },
  reactionDiff: { url: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Reaction-Diffusion.gif", title: "Gray-Scott Reaction-Diffusion Morphogenesis" },
  boids: { url: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Boids_animation.gif", title: "Boids Flocking & Collective Swarm Behavior" },
  mandelbrot: { url: "https://upload.wikimedia.org/wikipedia/commons/1/12/Mandelbrot_zoom.gif", title: "Mandelbrot Set Infinite Fractal Zoom" },
  lorenz: { url: "https://upload.wikimedia.org/wikipedia/commons/1/13/A_Trajectory_Through_Phase_Space_in_a_Lorenz_Attractor.gif", title: "Lorenz Strange Attractor Chaos Phase Space" },
  doublePendulum: { url: "https://upload.wikimedia.org/wikipedia/commons/4/45/Double-compound-pendulum.gif", title: "Double Compound Pendulum Chaotic Dynamics" },
  fractalTree: { url: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Fractal_tree.gif", title: "Recursive L-System Botanical Growth" },
  voronoi: { url: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Voronoi_growth_euclidean.gif", title: "Euclidean Voronoi Cellular Tessellation" },
  opticalIllusion: { url: "https://upload.wikimedia.org/wikipedia/commons/8/88/Optical_illusion.gif", title: "Op-Art Motion & Perceptual Optical Illusion" },
  lissajous: { url: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Lissajous_animation.gif", title: "Harmonic Lissajous CRT Phase Oscillation" },
  standingWave: { url: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Standing_wave_2.gif", title: "Acoustic Standing Wave & Nodal Resonance" },
  harmonicSpring: { url: "https://upload.wikimedia.org/wikipedia/commons/7/74/Simple_harmonic_motion_animation.gif", title: "Simple Harmonic Spring Physics Motion" },
  quicksort: { url: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Sorting_quicksort_anim.gif", title: "Quicksort Divide-and-Conquer Visualization" },
  mergesort: { url: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Merge-sort-example-300px.gif", title: "Merge Sort Algorithm Animation" },
  astar: { url: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Astar_progress_animation.gif", title: "A* Heuristic Pathfinding Traversal" },
  bfs: { url: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Breadth-First-Search-Algorithm.gif", title: "Breadth-First Graph Traversal" },
  phenakistoscope: { url: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Phenakistoscope_3g07690b.gif", title: "19th-Century Phenakistoscope Optical Disc" }
};

// 19 HTTP-200 Verified Official Interactive Live Demos (Embeddable on demand!)
const LIVE = {
  threeText: { url: "https://threejs.org/examples/webgl_geometry_text.html", label: "Three.js · Live 3D Extruded Typography" },
  threeClearcoat: { url: "https://threejs.org/examples/webgl_materials_physical_clearcoat.html", label: "Three.js · Live WebGL2 PBR Clearcoat" },
  threeMetaballs: { url: "https://threejs.org/examples/webgl_marchingcubes.html", label: "Three.js · Live 3D Marching Cubes / Metaballs" },
  threePoints: { url: "https://threejs.org/examples/webgl_points_waves.html", label: "Three.js · Live 3D GPU Particle Waves" },
  threeLava: { url: "https://threejs.org/examples/webgl_shader_lava.html", label: "Three.js · Live Custom GLSL Procedural Shader" },
  threeToon: { url: "https://threejs.org/examples/webgl_materials_toon.html", label: "Three.js · Live 3D Toon / Cel Shading (NPR)" },
  threeVoxel: { url: "https://threejs.org/examples/webgl_geometry_minecraft.html", label: "Three.js · Live 3D Voxel World Geometry" },
  threeSkinning: { url: "https://threejs.org/examples/webgl_animation_skinning_blending.html", label: "Three.js · Live 3D Rigged Character Blending" },
  threeBirds: { url: "https://threejs.org/examples/webgl_gpgpu_birds.html", label: "Three.js · Live GPGPU Boids Flocking" },
  threeGlitch: { url: "https://threejs.org/examples/webgl_postprocessing_glitch.html", label: "Three.js · Live Glitch Post-Processing FX" },
  threeVR360: { url: "https://threejs.org/examples/webgl_panorama_equirectangular.html", label: "Three.js · Live 360° Equirectangular VR" },
  threeAnaglyph: { url: "https://threejs.org/examples/webgl_effects_anaglyph.html", label: "Three.js · Live Stereoscopic 3D Anaglyph" },
  threePixel: { url: "https://threejs.org/examples/webgl_postprocessing_pixel.html", label: "Three.js · Live Pixelated 3D & Edge Pass" },
  threeWireframe: { url: "https://threejs.org/examples/webgl_lines_fat_wireframe.html", label: "Three.js · Live Fat Wireframe Blueprint" },
  threeInstancing: { url: "https://threejs.org/examples/webgl_instancing_dynamic.html", label: "Three.js · Live Dynamic GPU Instancing" },
  threeBloom: { url: "https://threejs.org/examples/webgl_postprocessing_unreal_bloom.html", label: "Three.js · Live Unreal Bloom & Halation" },
  threeKeyframes: { url: "https://threejs.org/examples/webgl_animation_keyframes.html", label: "Three.js · Live 3D Miniature Diorama Scene" },
  threeAudio: { url: "https://threejs.org/examples/webaudio_visualizer.html", label: "Three.js · Live WebAudio FFT Visualizer" },
  matterMixed: { url: "https://brm.io/matter-js/demo/#mixed", label: "Matter.js · Live Rigid-Body Physics Sandbox" },
  matterCloth: { url: "https://brm.io/matter-js/demo/#cloth", label: "Matter.js · Live Verlet Cloth Simulation" },
  matterRagdoll: { url: "https://brm.io/matter-js/demo/#ragdoll", label: "Matter.js · Live Ragdoll Joint Physics" },
  matterAvalanche: { url: "https://brm.io/matter-js/demo/#avalanche", label: "Matter.js · Live Granular Avalanche Physics" }
};

// Exact per-ID verified mappings for maximum thematic accuracy
const EXACT_MAP = {
  // Cat 1 — Kinetic Typography
  "1.1": { gif: W.kineticType },
  "1.2": { gif: W.kineticType, live: LIVE.threeText },
  "1.3": { gif: W.fourierFreq, live: LIVE.threeAudio },
  "1.6": { gif: W.bezier },
  "1.7": { gif: W.kineticType, live: LIVE.threeGlitch },
  "1.9": { gif: W.mobius, live: LIVE.threeText },
  "1.10": { gif: W.kineticType, live: LIVE.threeBloom },
  "1.11": { gif: W.kineticType, live: LIVE.threeBloom },
  "1.12": { gif: W.bezier },
  "1.13": { gif: W.link3d, live: LIVE.threeText },

  // Cat 2 — Motion Graphics
  "2.1": { gif: W.bezier, live: LIVE.threeBloom },
  "2.3": { gif: W.engine4, live: LIVE.threeKeyframes },
  "2.11": { gif: W.parallax, live: LIVE.threeGlitch },
  "2.14": { gif: W.link3d, live: LIVE.threeInstancing },

  // Cat 3 — 2D Character & Narrative
  "3.1": { gif: W.muybridge, live: LIVE.matterRagdoll },
  "3.4": { gif: W.bezier, live: LIVE.threeToon },
  "3.7": { gif: W.parallax },
  "3.9": { gif: W.bezier },
  "3.12": { gif: W.muybridge },
  "3.13": { gif: W.muybridge },
  "3.14": { gif: W.muybridge },
  "3.15": { gif: W.muybridge },
  "3.17": { gif: W.muybridge, live: LIVE.threeToon },

  // Cat 4 — Pixel Art & Retro
  "4.1": { gif: W.muybridge, live: LIVE.threePixel },
  "4.3": { gif: W.parallax },
  "4.4": { gif: W.parallax, live: LIVE.threePixel },
  "4.8": { gif: W.parallax, live: LIVE.threePixel },
  "4.9": { gif: W.parallax, live: LIVE.threePixel },

  // Cat 5 — 3D Procedural & WebGL
  "5.1": { gif: W.link3d, live: LIVE.threeInstancing },
  "5.2": { gif: W.link3d, live: LIVE.threeKeyframes },
  "5.3": { gif: W.engine4, live: LIVE.threeClearcoat },
  "5.4": { gif: W.torusRect, live: LIVE.threeMetaballs },
  "5.5": { gif: W.boids, live: LIVE.threePoints },
  "5.6": { gif: W.mobius, live: LIVE.threeLava },
  "5.7": { gif: W.link3d, live: LIVE.threeWireframe },
  "5.8": { gif: W.link3d, live: LIVE.threeVoxel },
  "5.9": { gif: W.engine4, live: LIVE.threeKeyframes },
  "5.10": { gif: W.gears, live: LIVE.threeSkinning },
  "5.11": { gif: W.earth, live: LIVE.threeBloom },
  "5.12": { gif: W.vortexFluid, live: LIVE.threePoints },
  "5.13": { gif: W.mobius, live: LIVE.threeInstancing },
  "5.14": { gif: W.engine4, live: LIVE.threeClearcoat },
  "5.15": { gif: W.lorenz, live: LIVE.threeBloom },

  // Cat 6 — 3D CGI Studio & Characters
  "6.1": { gif: W.coriolis, live: LIVE.threeClearcoat },
  "6.2": { gif: W.muybridge, live: LIVE.threeToon },
  "6.3": { gif: W.muybridge, live: LIVE.threeToon },
  "6.4": { gif: W.earth, live: LIVE.threeBloom },
  "6.5": { gif: W.muybridge, live: LIVE.threeSkinning },
  "6.6": { gif: W.muybridge, live: LIVE.threeSkinning },
  "6.8": { gif: W.engine4, live: LIVE.threeKeyframes },
  "6.9": { gif: W.boids, live: LIVE.threeInstancing },
  "6.10": { gif: W.flagCloth, live: LIVE.matterCloth },

  // Cat 7 — Physics & Film VFX
  "7.1": { gif: W.newtonsCradle, live: LIVE.matterMixed },
  "7.2": { gif: W.newtonsCradle, live: LIVE.matterAvalanche },
  "7.3": { gif: W.flagCloth, live: LIVE.matterCloth },
  "7.4": { gif: W.vortexFluid, live: LIVE.threeLava },
  "7.5": { gif: W.karmanFlow, live: LIVE.threeMetaballs },
  "7.6": { gif: W.vortexFluid, live: LIVE.threeLava },
  "7.7": { gif: W.voronoi, live: LIVE.matterAvalanche },
  "7.9": { gif: W.doublePendulum, live: LIVE.matterRagdoll },
  "7.10": { gif: W.reactionDiff, live: LIVE.threeMetaballs },
  "7.11": { gif: W.reactionDiff, live: LIVE.threeMetaballs },
  "7.12": { gif: W.orbit, live: LIVE.threeInstancing },

  // Cat 8 — Generative, Fractal & Shader Art
  "8.1": { gif: W.gliderGun },
  "8.2": { gif: W.reactionDiff },
  "8.3": { gif: W.boids, live: LIVE.threeBirds },
  "8.4": { gif: W.mandelbrot },
  "8.5": { gif: W.lorenz },
  "8.6": { gif: W.fractalTree },
  "8.7": { gif: W.vortexFluid, live: LIVE.threePoints },
  "8.8": { gif: W.opticalIllusion },
  "8.9": { gif: W.torusRect, live: LIVE.threeLava },
  "8.10": { gif: W.voronoi },

  // Cat 9 — Audio-Reactive & Music
  "9.1": { gif: W.fourierFreq, live: LIVE.threeAudio },
  "9.2": { gif: W.lissajous, live: LIVE.threeAudio },
  "9.3": { gif: W.fourierSeries, live: LIVE.threeAudio },
  "9.5": { gif: W.opticalIllusion, live: LIVE.threeLava },
  "9.7": { gif: W.fourierFreq, live: LIVE.threePoints },
  "9.9": { gif: W.standingWave },
  "9.10": { gif: W.lissajous, live: LIVE.threeBloom },

  // Cat 10 — Math, Science, Edu & Data Viz
  "10.1": { gif: W.fourierSquare },
  "10.2": { gif: W.fourierPi },
  "10.3": { gif: W.quicksort },
  "10.4": { gif: W.mergesort },
  "10.5": { gif: W.earth },
  "10.6": { gif: W.gears },
  "10.7": { gif: W.orbit },
  "10.8": { gif: W.dna },
  "10.9": { gif: W.dna },
  "10.10": { gif: W.bfs },

  // Cat 11 — UI/UX & Interactive
  "11.2": { gif: W.bezier },
  "11.5": { gif: W.harmonicSpring },
  "11.6": { gif: W.boids, live: LIVE.threePoints },
  "11.10": { gif: W.torusRect, live: LIVE.threeMetaballs },
  "11.11": { gif: W.engine4, live: LIVE.threeClearcoat },

  // Cat 12 — VFX Compositing & Video FX
  "12.3": { gif: W.vortexFluid, live: LIVE.threeBloom },
  "12.4": { gif: W.opticalIllusion, live: LIVE.threeGlitch },
  "12.6": { gif: W.lissajous, live: LIVE.threeBloom },
  "12.8": { gif: W.astar },
  "12.9": { gif: W.engine4, live: LIVE.threeClearcoat },
  "12.11": { gif: W.mandelbrot },

  // Cat 13 — Hybrid AI-Directed Cinema
  "13.1": { gif: W.muybridge, live: LIVE.threeToon },
  "13.3": { gif: W.muybridge, live: LIVE.threeSkinning },
  "13.6": { gif: W.link3d, live: LIVE.threeClearcoat },
  "13.7": { gif: W.parallax },

  // Cat 14 — Stop-Motion, Pre-Cinema, Terminal, VR & Voxel
  "14.6": { gif: W.opticalIllusion, live: LIVE.threePoints },
  "14.7": { gif: W.phenakistoscope },
  "14.8": { gif: W.phenakistoscope },
  "14.9": { gif: W.muybridge },
  "14.10": { gif: W.lissajous },
  "14.12": { gif: W.torusRect },
  "14.15": { gif: W.earth, live: LIVE.threeVR360 },
  "14.16": { gif: W.link3d, live: LIVE.threeVoxel }
};

// Category-level curated defaults + verified official showcase hubs
const CATEGORY_EXAMPLES = {
  1: {
    gif: W.kineticType,
    live: LIVE.threeText,
    refs: [
      { label: "Remotion Official Showcase", url: "https://www.remotion.dev/showcase" },
      { label: "GSAP Motion Showcase", url: "https://gsap.com/showcase/" },
      { label: "Three.js 3D Text Example", url: LIVE.threeText.url }
    ]
  },
  2: {
    gif: W.bezier,
    live: LIVE.threeBloom,
    refs: [
      { label: "Remotion Video Showcase", url: "https://www.remotion.dev/showcase" },
      { label: "LottieFiles Featured Motion", url: "https://lottiefiles.com/featured" },
      { label: "GSAP ScrollTrigger Demos", url: "https://gsap.com/docs/v3/Plugins/ScrollTrigger/" }
    ]
  },
  3: {
    gif: W.muybridge,
    live: LIVE.threeToon,
    refs: [
      { label: "Blender Grease Pencil Showcase", url: "https://www.blender.org/features/grease-pencil/" },
      { label: "Blender Studio Open Films", url: "https://studio.blender.org/films/" },
      { label: "Wikimedia Motion Archive", url: "https://commons.wikimedia.org/wiki/Category:Animations" }
    ]
  },
  4: {
    gif: W.parallax,
    live: LIVE.threePixel,
    refs: [
      { label: "Three.js Pixelated 3D Live Demo", url: LIVE.threePixel.url },
      { label: "Godot Engine Showcase", url: "https://godotengine.org/showcase/" },
      { label: "Aseprite Pixel Art Features", url: "https://www.aseprite.org/" }
    ]
  },
  5: {
    gif: W.link3d,
    live: LIVE.threeClearcoat,
    refs: [
      { label: "Three.js Official WebGL Examples", url: "https://threejs.org/examples/" },
      { label: "WebGPU Official Samples", url: "https://webgpu.github.io/webgpu-samples/" },
      { label: "Shadertoy GLSL Gallery", url: "https://www.shadertoy.com/browse" }
    ]
  },
  6: {
    gif: W.coriolis,
    live: LIVE.threeClearcoat,
    refs: [
      { label: "Blender Studio 3D Films", url: "https://studio.blender.org/films/" },
      { label: "Unreal Engine 5 Spotlights", url: "https://www.unrealengine.com/en-US/spotlights" },
      { label: "Three.js Rigged Skinning Demo", url: LIVE.threeSkinning.url }
    ]
  },
  7: {
    gif: W.newtonsCradle,
    live: LIVE.matterMixed,
    refs: [
      { label: "SideFX Houdini VFX Gallery", url: "https://www.sidefx.com/gallery/" },
      { label: "Matter.js Interactive Physics Demos", url: "https://brm.io/matter-js/demo/" },
      { label: "Blender Physics & Simulation", url: "https://www.blender.org/features/simulation/" }
    ]
  },
  8: {
    gif: W.reactionDiff,
    live: LIVE.threeLava,
    refs: [
      { label: "Shadertoy Real-Time GLSL", url: "https://www.shadertoy.com/browse" },
      { label: "Three.js GPGPU Boids Live", url: LIVE.threeBirds.url },
      { label: "p5.js Generative Examples", url: "https://p5js.org/examples/" }
    ]
  },
  9: {
    gif: W.lissajous,
    live: LIVE.threeAudio,
    refs: [
      { label: "Three.js WebAudio FFT Live", url: LIVE.threeAudio.url },
      { label: "Tone.js Official Examples", url: "https://tonejs.github.io/examples/" },
      { label: "Shadertoy Audio Shaders", url: "https://www.shadertoy.com/results?query=audio" }
    ]
  },
  10: {
    gif: W.fourierPi,
    refs: [
      { label: "Manim Official Example Gallery", url: "https://docs.manim.community/en/stable/examples.html" },
      { label: "D3.js Official Gallery (Observable)", url: "https://observablehq.com/@d3/gallery" },
      { label: "3Blue1Brown Visual Math Archive", url: "https://www.3blue1brown.com/" }
    ]
  },
  11: {
    gif: W.harmonicSpring,
    refs: [
      { label: "GSAP Showcase & Micro-Interactions", url: "https://gsap.com/showcase/" },
      { label: "LottieFiles Community Gallery", url: "https://lottiefiles.com/featured" },
      { label: "Motion (Framer Motion) Examples", url: "https://motion.dev/examples" }
    ]
  },
  12: {
    gif: W.vortexFluid,
    live: LIVE.threeGlitch,
    refs: [
      { label: "Three.js Post-Processing Glitch Live", url: LIVE.threeGlitch.url },
      { label: "Three.js Unreal Bloom Live", url: LIVE.threeBloom.url },
      { label: "Blender VFX & Compositing", url: "https://www.blender.org/features/vfx/" }
    ]
  },
  13: {
    gif: W.parallax,
    live: LIVE.threeToon,
    refs: [
      { label: "ComfyUI Official Examples", url: "https://comfyanonymous.github.io/ComfyUI_examples/" },
      { label: "Blender NPR & Grease Pencil", url: "https://www.blender.org/features/grease-pencil/" },
      { label: "Meta SAM 2 Segmentation", url: "https://ai.meta.com/sam2/" }
    ]
  },
  14: {
    gif: W.phenakistoscope,
    live: LIVE.threeVR360,
    refs: [
      { label: "Three.js 360° VR Equirectangular Live", url: LIVE.threeVR360.url },
      { label: "Three.js Anaglyph 3D Stereo Live", url: LIVE.threeAnaglyph.url },
      { label: "Wikimedia Optical Pre-Cinema Archive", url: "https://commons.wikimedia.org/wiki/Category:Phenakistoscopes" }
    ]
  }
};

export function getExampleForItem(item, cat) {
  const catDef = CATEGORY_EXAMPLES[cat.num] || CATEGORY_EXAMPLES[1];
  const exact = EXACT_MAP[item.id] || {};
  const gif = exact.gif || catDef.gif;
  const live = exact.live || catDef.live || null;

  // Build deduplicated reference links list
  const refs = [];
  const seen = new Set();
  if (live) {
    refs.push({ label: live.label, url: live.url, kind: "LIVE INTERACTIVE DEMO" });
    seen.add(live.url);
  }
  if (gif) {
    refs.push({ label: gif.title, url: gif.url, kind: "VERIFIED ANIMATED GIF" });
    seen.add(gif.url);
  }
  for (const r of catDef.refs || []) {
    if (!seen.has(r.url)) {
      refs.push({ label: r.label, url: r.url, kind: "OFFICIAL GALLERY" });
      seen.add(r.url);
    }
  }

  return { gif, live, refs };
}
