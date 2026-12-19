/* ==========================================================================
   KINETIC.INDEX v2 — 171-Page Dedicated Technical Documentation Engine
   - Clean Hash Deep-Linking (#/docs/1.1 .. #/docs/14.16) — works on HTTP & file://
   - Seeded Live 60FPS Mini-Preview Canvas tailored per category & item ID
   - Detailed Hardware H1-H5 matrix, Tool Stack breakdown, 6-Stage Pipeline,
     copyable CLI/Code Starter Snippets, Output Formats & Prev/Next navigation
   ========================================================================== */
import { CATEGORIES } from "../data/catalog.js";
import { studioState } from "../core/runtime.js";
import { getExampleForItem } from "./examples-registry.js";

const HW_SPECS = {
  H1: {
    code: "H1",
    tier: "Minimal / CPU-Only",
    cpu: "4–8 Core (Laptop / Linux / Termux)",
    ram: "4–8 GB",
    gpu: "iGPU / Tanpa GPU Diskrit",
    storage: "10–20 GB SSD",
    note: "Optimal untuk animasi 2D vektor, tipografi PyCairo/Remotion 1080p, Manim, SVG/CSS/Lottie, pixel art, data-viz, dan ASCII/CLI."
  },
  H2: {
    code: "H2",
    tier: "Menengah / Creator Ringan",
    cpu: "8–12 Core",
    ram: "16 GB",
    gpu: "iGPU Kuat / GPU 4–6 GB (GTX/RTX/Apple M)",
    storage: "50–100 GB NVMe",
    note: "Optimal untuk WebGL/Three.js 60fps, Remotion 4K, 2D rigging kompleks, Blender EEVEE, Godot 2D/3D ringan, dan parallax 2.5D."
  },
  H3: {
    code: "H3",
    tier: "Produksi 3D & Video Menengah",
    cpu: "8–16 Core",
    ram: "32 GB",
    gpu: "NVIDIA RTX 8–12 GB VRAM (CUDA/OptiX/NVENC)",
    storage: "250–500 GB NVMe",
    note: "Optimal untuk Blender Cycles OptiX, Grease Pencil + NPR/Anime 3D, DaVinci Resolve/Natron compositing, RIFE 60fps, dan SAM2 ringan."
  },
  H4: {
    code: "H4",
    tier: "Studio VFX, UE5 & AI Hybrid Lokal",
    cpu: "16–24 Core",
    ram: "64 GB",
    gpu: "NVIDIA RTX 16–24 GB VRAM (RTX 4080/4090/5080/5090)",
    storage: "1–2 TB NVMe Gen4",
    note: "Optimal untuk Unreal Engine 5 Lumen/Nanite 4K, Blender simulasi kain/asap/fluida, Houdini menengah, serta ComfyUI + ControlNet + Audio2Face lokal."
  },
  H5: {
    code: "H5",
    tier: "Studio Film / Heavy Sim / 8K VR",
    cpu: "24–64 Core",
    ram: "128–256 GB",
    gpu: "NVIDIA RTX 24–48 GB+ VRAM / Dual-GPU",
    storage: "2–4 TB+ NVMe RAID",
    note: "Optimal untuk simulasi Houdini FLIP/Pyro/RBD jutaan voxel, 8K 360° VR path-traced, komposit OpenEXR 32-bit, dan AI video lokal resolusi tinggi."
  }
};

const TOOL_CATALOG = [
  { key: "blender", name: "Blender CLI (bpy)", license: "Open-Source (GPL)", gpu: "OptiX / CUDA / Metal / Vulkan", role: "3D modeling, Geometry Nodes, Grease Pencil 2D/3D, Cycles/EEVEE render & Compositor via headless Python." },
  { key: "remotion", name: "Remotion (React/TSX)", license: "Source-Available", gpu: "Chromium GPU / Angle", role: "Programmatic video rendering berbasis React + FFmpeg dengan sinkronisasi frame deterministik." },
  { key: "three", name: "Three.js / WebGL2", license: "Open-Source (MIT)", gpu: "WebGL2 / WebGPU", role: "Real-time 3D scene graph, PBR materials, InstancedMesh, dan custom GLSL shaders di browser/headless Chromium." },
  { key: "ffmpeg", name: "FFmpeg CLI", license: "Open-Source (LGPL/GPL)", gpu: "NVENC / VAAPI / VideoToolbox", role: "Encoding, muxing audio lossless, filtergraph compositing, alpha matte, dan ekspor multi-format." },
  { key: "manim", name: "Manim Community / ManimGL", license: "Open-Source (MIT)", gpu: "CPU / OpenGL", role: "Mesin animasi matematika, vektor presisi, transformasi linear, dan morfosis persamaan LaTeX." },
  { key: "pycairo", name: "PyCairo + NumPy", license: "Open-Source", gpu: "CPU Multi-Core", role: "Rasterisasi vektor sub-piksel 2D & proyeksi True-3D glyph bebas aliasing dengan multi-sample shutter blur." },
  { key: "cairo", name: "Cairo / Canvas Engine", license: "Open-Source", gpu: "CPU / Hardware 2D", role: "Rendering kurva Bezier, komposisi grafis prosedural, dan ekspor frame rawvideo pipe ke FFmpeg." },
  { key: "houdini", name: "SideFX Houdini (hython)", license: "Apprentice (Gratis) / Indie / FX", gpu: "OpenCL / CUDA / Karma XPU", role: "Simulasi VFX skala film (FLIP liquid, Pyro ledakan, RBD fracture, Vellum cloth/grains) berbasis skrip Python." },
  { key: "ue5", name: "Unreal Engine 5 (MRQ CLI)", license: "Gratis (Royalti Komersial)", gpu: "DX12 / Vulkan / RTX", role: "Real-time cinema 3D dengan Lumen GI, Nanite jutaan poligon, MetaHuman, dan Movie Render Queue Python API." },
  { key: "resolve", name: "DaVinci Resolve / Fusion", license: "Gratis / Studio", gpu: "CUDA / OpenCL / Metal", role: "Editing timeline, node compositing Fusion, dan cinema color grading ACES/3D LUT via Python API." },
  { key: "comfyui", name: "ComfyUI (Headless API)", license: "Open-Source (GPL)", gpu: "CUDA RTX (12–24GB+)", role: "Orkestrasi pipeline AI lokal terkendali (ControlNet Depth/Normal/Canny, IP-Adapter, video diffusion) via HTTP/WS JSON." },
  { key: "glsl", name: "GLSL / WGSL Shaders", license: "Open Standard", gpu: "GPU Fragment/Compute", role: "Raymarching SDF, procedural fluid, reaction-diffusion, dan post-processing optik murni di GPU." },
  { key: "gsap", name: "GSAP 3 + ScrollTrigger", license: "Standard Free / Club", gpu: "DOM / SVG / Canvas", role: "Koreografi timeline presisi tinggi, scroll-scrubbing, dan micro-interactions 60/120 FPS." },
  { key: "d3", name: "D3.js v7", license: "Open-Source (ISC)", gpu: "SVG / Canvas", role: "Visualisasi data berbasis skala matematis, Voronoi/Delaunay, proyeksi peta geospasial, dan bar chart race." },
  { key: "lottie", name: "Lottie / Bodymovin", license: "Open-Source (MIT)", gpu: "Vector SVG / Canvas", role: "Format animasi vektor JSON super ringan (<50KB) lintas Web, Android, iOS, dan Flutter." },
  { key: "godot", name: "Godot Engine 4 CLI", license: "Open-Source (MIT)", gpu: "Vulkan / OpenGL", role: "2D skeletal rigging (Skeleton2D), shader NPR/HD-2D, dan movie writer headless ringan." },
  { key: "matter", name: "Matter.js / Rapier Physics", license: "Open-Source (MIT/Apache)", gpu: "CPU / WASM", role: "Simulasi tumbukan benda kaku 2D/3D, pegas, rantai, dan constraint deterministik." },
  { key: "whisper", name: "WhisperX / Audio DSP", license: "Open-Source (MIT)", gpu: "CUDA / CPU", role: "Forced-alignment lirik & fonem (<50ms) serta ekstraksi RMS, bass, onset beat, dan pitch F0." },
  { key: "sam2", name: "SAM2 / Video Matting", license: "Open-Source (Apache)", gpu: "CUDA RTX (8–12GB+)", role: "Auto-rotoscoping & isolasi subjek video presisi tinggi tanpa layar hijau." },
  { key: "rife", name: "RIFE / Real-ESRGAN", license: "Open-Source", gpu: "CUDA / Vulkan", role: "Interpolasi optical flow (60–480fps) dan upscaling tajam menuju 4K." },
  { key: "after effects", name: "After Effects (aerender + JSX)", license: "Komersial", gpu: "CUDA / Metal", role: "Otomatisasi komposisi motion graphics berbasis skrip ExtendScript (.jsx) dan render CLI." },
  { key: "natron", name: "Natron / Nuke CLI", license: "Open-Source / Komersial", gpu: "CPU / CUDA", role: "Node-based VFX compositing 32-bit float (OpenEXR, chroma key, tracking, rotoscope)." },
  { key: "audio2face", name: "NVIDIA Audio2Face / LivePortrait", license: "Gratis / Open-Source", gpu: "CUDA RTX (8–16GB+)", role: "Animasi wajah 3D/2D ekspresif & lip-sync otomatis 52 ARKit blendshapes langsung dari audio." },
  { key: "wham", name: "WHAM / 4D-Humans Mocap", license: "Open-Source", gpu: "CUDA (8–12GB+)", role: "Ekstraksi tulang 3D markerless dari video manusia biasa menuju BVH/SMPL untuk retargeting karakter." }
];

const CATEGORY_META = {
  1: {
    output: "MP4 (H.264 CRF 16, yuv420p, Rec.709) · WebM VP9 Alpha (untuk overlay lirik) · Audio AAC 320k / FLAC copy",
    workflow: [
      "Analisis Audio & Alignment: Ekstrak durasi, BPM, onset, kurva vokal F0 (48 Hz), dan timestamp kata/suku kata (<50ms).",
      "Dramaturgi Tipografi: Petakan kata hero vs filler, arah gerak masuk, tracking, dan jeda hening (word-painting).",
      "Konstruksi Vektor/3D Glyph: Ekstrak kontur font (pycairo / Three.js / CSS Variable Font) dan bangun rig kamera.",
      "Optik & Motion Blur: Terapkan multi-sample shutter blur (85°), halasi mikro, dan anti-banding dithering.",
      "Audit Contact Sheet 4×4: Verifikasi margin aman, keterbacaan kontras, dan sinkronisasi puncak intonasi.",
      "Final Render & Lossless Mux: Pipe rawvideo multi-core ke FFmpeg + verifikasi durasi & stream via ffprobe."
    ]
  },
  2: {
    output: "MP4 16:9 / 9:16 (H.264/H.265) · WebM VP9 Alpha / ProRes 4444 (Stinger/HUD) · HTML5 Bundle / Lottie JSON",
    workflow: [
      "Brand Grid & Hierarchy: Kunci palet warna, tipografi, safe margin (broadcast/Reels), dan tempo pacing.",
      "Modular Scene Schema: Pisahkan data (teks, angka, aset) dari logika animasi agar mudah di-render massal.",
      "Choreography & Easing: Rangkai transisi kurva expo/spring antar adegan dengan ritme audio/SFX.",
      "Device/3D Integration: Gabungkan UI asli, mockup 3D, atau tekstur kolase pada frame rate target (30/60fps).",
      "Multi-Aspect QA: Periksa framing simultan untuk 16:9, 9:16, dan 1:1 pada contact sheet.",
      "Batch Export: Render paralel via Remotion/FFmpeg NVENC dengan -movflags +faststart."
    ]
  },
  3: {
    output: "MP4 1080p/4K (12/24fps stepped atau 30–60fps halus) · PNG Sequence Alpha · Sprite/Rig JSON",
    workflow: [
      "Desain Karakter & Breakdown Layer: Pisahkan bagian tubuh (kepala, torso, sendi, rambut, mulut viseme) atau siapkan pose sheet.",
      "Rigging / Timing Animatic: Bangun hierarki tulang FK/IK (atau Grease Pencil / SVG) dan kunci timing blocking.",
      "Ekspresi & Lip-Sync: Petakan fonem audio ke viseme mulut, kedipan mata organik, dan gerak sekunder kain/rambut.",
      "Atmosfer & Efek Aksi: Tambahkan smear frame, garis kecepatan, depth parallax, dan pencahayaan rim.",
      "QA Kontinuitas Pose: Cek grid 16 frame untuk konsistensi proporsi, engsel sendi, dan keterbacaan siluet.",
      "Compositing & Final Mux: Gabungkan layer latar, karakter, partikel depan, dan audio dialog/BGM."
    ]
  },
  4: {
    output: "Sprite Sheet PNG + JSON Atlas · Integer-Scaled MP4/GIF/WebP (nearest-neighbor) · Indexed Palette Buffers",
    workflow: [
      "Resolusi Grid & Palet: Kunci kanvas rendah asli (mis. 64×64 sprite atau 320×180 scene) dan palet warna terbatas (16–64 warna).",
      "Blocking Siluet & Key Poses: Bentuk pose kunci yang terbaca jelas dalam siluet murni sebelum detail piksel.",
      "In-Betweening / Palette Cycling: Tambah frame transisi (8–15fps), efek Bayer dithering, atau pergeseran indeks warna.",
      "Parallax & Pixel VFX: Susun layer kedalaman berkecepatan berbeda plus partikel api/percikan terkuantisasi.",
      "Inspeksi Integer-Scale: Pastikan tidak ada blur bilinear (image-rendering: pixelated) dan tidak ada mixel.",
      "Export Atlas & Video: Ekspor sprite sheet + metadata JSON untuk game engine atau video upscale 6× tajam."
    ]
  },
  5: {
    output: "MP4 4K 60fps (H.264/HEVC) · Interactive WebGL/WebGPU HTML · GLTF/GLB Draco · OpenEXR Passes",
    workflow: [
      "Arsitektur Scene & Skala: Tentukan koordinat dunia nyata, rasio kamera, dan struktur geometri prosedural/CAD.",
      "Material & Shader PBR/GLSL: Racik material metalness/roughness, glass refraction, atau SDF raymarching shader.",
      "Lighting Studio / HDRI: Pasang 3-point lighting, environment map (PMREM/HDRI), dan kabut atmosferik.",
      "Kamera Spline & Animasi: Rancang lintasan kamera sinematik 6-DOF dan transformasi instanced/partikel.",
      "Preview Viewport Multi-Sudut: Uji komposisi, z-fighting, dan pencahayaan pada resolusi draft.",
      "Final Render & Post: Render 60fps / Cycles / WebGL headless + tone mapping ACES Filmic."
    ]
  },
  6: {
    output: "4K 24/60fps Master (ProRes 422 HQ / H.265 10-bit) · OpenEXR 16-bit Multi-Layer (ACEScg)",
    workflow: [
      "Aset Dasar & Lookdev: Siapkan base mesh/rig (VRM/Rigify/MetaHuman/CAD) dan uji material PBR/NPR toon ramp.",
      "Blocking 3D & Kamera: Kunci komposisi shot-by-shot, focal length lensa sinema (35/50/85mm), dan tempo animasi.",
      "Animasi Karakter & Fisika: Terapkan keyframe Bezier, mocap retargeting BVH, Audio2Face lip-sync, serta bake cloth/hair.",
      "Lighting & Volumetrics: Atur Lumen GI / Cycles OptiX, volumetric fog, rim light, dan depth-of-field.",
      "Contact Sheet QA 16-Shot: Evaluasi shadow noise, clipping kain, dan konsistensi ekspresi sebelum final bake.",
      "Path-Traced Render & Grading: Render GPU OptiX/MRQ ke EXR → color grading ACES di DaVinci Resolve."
    ]
  },
  7: {
    output: "4K 24–60fps MP4 / ProRes 4444 · OpenVDB Sequence (Asap/Api) · Alembic (.abc) Cache",
    workflow: [
      "Geometri Collider & Emitter: Siapkan mesh sumber, domain voxel/partikel, dan skala fisik akurat (meter/gravitasi).",
      "Solver & Substeps: Konfigurasi solver (Matter.js / Houdini FLIP / Pyro / RBD Voronoi / Vellum) dan substeps anti-tunneling.",
      "Simulasi Draft & Cache: Jalankan bake resolusi rendah untuk mengunci timing tumbukan, cipratan, atau ledakan.",
      "High-Res Cache & Secondary FX: Tingkatkan jumlah partikel/voxel + tambahkan busa (whitewater), debu, atau serpihan.",
      "Shading Volumetrik/Material: Terapkan blackbody temperature shader api, refraksi cairan, atau tekstur retakan.",
      "GPU Render & Compositing: Render dengan motion vector blur + compositing atmosferik."
    ]
  },
  8: {
    output: "4K 60fps Seamless Loop MP4 · Interactive WebGL/GLSL Canvas · High-DPI Still Prints",
    workflow: [
      "Formulasi Matematis: Tentukan persamaan inti (Gray-Scott PDE, Simplex curl-noise, Lorenz ODE, L-System, atau Mandelbrot).",
      "Pemetaan Ruang & Parameter: Cari titik resonansi visual (feed/kill rate, frekuensi noise, iterasi maksimum).",
      "Skema Warna & Kontras: Bangun color ramp editorial / LUT deterministik bebas warna muddy.",
      "Integrasi GPU/Vectorized: Pindahkan komputasi ke WebGL FBO ping-pong atau NumPy/Taichi agar mulus 60fps.",
      "Seamless Loop & Interaktivitas: Kunci periode waktu atau tambahkan respons kursor/scroll tanpa patahan.",
      "Capture 60 FPS Lossless: Rekam frame deterministik ke H.264/HEVC bitrate tinggi untuk menghindari artefak kompresi detail halus."
    ]
  },
  9: {
    output: "1080p/4K 60fps MP4 + Audio Lossless/AAC 320k · Real-Time Web Audio / VJ Loop 4K–8K",
    workflow: [
      "Ekstraksi Sinyal DSP: Analisis file audio menjadi pita Sub-bass, Bass, Mid/Vocal, Treble, onset beat, dan pitch F0.",
      "Pemetaan Reaktivitas: Ikat tiap pita frekuensi ke parameter visual (bass → dorongan kamera, vokal → skala, treble → kilatan).",
      "Smoothing & Attack/Release: Terapkan envelope follower (attack cepat, release halus) agar visual tidak bergetar kasar.",
      "Desain Instrumen Visual: Bangun spektrum, osiloskop CRT, partikel cymatics, atau medan 3D GLSL.",
      "Uji Sinkronisasi Drop/Klimaks: Verifikasi frame tepat di puncak beat & bagian sunyi audio.",
      "Final Render + Audio Mux: Render 60fps sinkron frame-exact dan mux langsung dengan master audio asli."
    ]
  },
  10: {
    output: "1080p/4K 60fps MP4 · Interactive D3/SVG Web Embed · Manim High-Quality MP4/WebM",
    workflow: [
      "Struktur Data & Verifikasi Akurasi: Bersihkan dataset CSV/JSON/GeoJSON atau verifikasi rumus matematika/fisika sumber.",
      "Storyboarding Penjelasan: Pecah konsep kompleks menjadi langkah visual bertahap yang mudah dicerna audiens.",
      "Implementasi Engine Presisi: Bangun adegan di Manim, D3.js, Remotion, atau Python RK4/FFT.",
      "Hierarki Label & Anotasi: Pastikan angka, sumbu, legenda, dan persamaan terbaca tajam bahkan di layar HP.",
      "Pacing Narasi / Voice-Over: Sinkronkan durasi tiap transisi dengan skrip narasi atau jeda berpikir penonton.",
      "Final Render & Grading: Ekspor 60fps tajam bebas artefak teks untuk YouTube/presentasi."
    ]
  },
  11: {
    output: "Production CSS/JS/TS Component · Lottie JSON (<50KB) · Interactive SVG/WebGL Module",
    workflow: [
      "Definisi State & Interaksi: Petakan seluruh status UI (idle, hover, active, scroll progress, loading, error, success).",
      "Fisika Gerak & Kurva Easing: Pilih spring stiffness/damping atau kurva cubic-bezier yang responsif dan organik.",
      "Implementasi GPU-Only Properties: Prioritaskan transform & opacity agar bebas layout thrashing (locked 60/120fps).",
      "Aksesibilitas & Reduced Motion: Tambahkan dukungan prefers-reduced-motion dan fokus keyboard yang bersih.",
      "Profiling DevTools & Mobile Test: Verifikasi frame budget <8ms di perangkat mobile dan sentuhan touch-safe.",
      "Integrasi & Minifikasi: Kemas ke komponen modular ringan siap pakai di Web/React/Flutter/Mobile."
    ]
  },
  12: {
    output: "4K 10-bit Master (ProRes 422/4444 / H.265) · WebM/MOV Alpha Overlay · OpenEXR Sequence",
    workflow: [
      "Analisis Footage Sumber: Cek resolusi, frame rate, color profile (Log/Rec.709), distorsi lensa, dan stabilitas kamera.",
      "Tracking / Matting / Masking: Jalankan 2D/3D camera solve (Blender/OpenCV) atau auto-rotoscoping SAM2.",
      "Komposisi Multi-Layer: Padukan elemen 3D/VFX, shadow catcher, spill suppression, dan edge light-wrap.",
      "Optik & Pencocokan Film: Samakan motion blur, depth-of-field, halation, chromatic aberration, dan film grain.",
      "Color Grading ACES/LUT: Satukan seluruh layer dalam satu ruang warna sinematik konsisten.",
      "Final Delivery & QA: Render master + uji detail tepi masker pada resolusi 100%."
    ]
  },
  13: {
    output: "1080p/4K 24–60fps MP4 · Multi-Pass Control Guides (Depth/Normal/Canny) · RIFE Interpolated Master",
    workflow: [
      "3D Blocking / Referensi Terkendali: Bangun struktur kamera & gerak di Blender/UE5 (atau video referensi) untuk mengunci kontinuitas.",
      "Ekstraksi Control Pass: Render pass Depth 16-bit, Normal map, Canny edge, Pose 3D (WHAM), atau Audio2Face.",
      "Pipeline AI Lokal (ComfyUI API): Kunci identitas gaya via ControlNet + IP-Adapter dengan seed deterministik.",
      "Stabilisasi Temporal & Deflicker: Terapkan optical flow guidance / EbSynth / temporal consistency pass.",
      "Upscale 4K & Optical Flow: Haluskan frame rate dengan RIFE dan tingkatkan detail tajam dengan Real-ESRGAN.",
      "Final Color Grading & Sound: Lakukan grading akhir di DaVinci Resolve + mux audio master."
    ]
  },
  14: {
    output: "MP4 1080p/4K (12/24/60fps) · 8K 360° VR Equirectangular · Printable PDF 300–600 DPI · CLI/Game Scripts",
    workflow: [
      "Konsep Medium & Estetika: Tetapkan aturan khas medium (stepped 12fps stop-motion, slit barrier-grid, polar disc, atau ANSI 24-bit).",
      "Konstruksi Generator / Scene: Bangun geometri prosedural, tekstur fisik (kertas/tanah liat/plastik), atau pemetaan proyeksi polar/360°.",
      "Simulasi Ketidaksempurnaan Organik: Tambahkan micro-jitter, perubahan tekstur sidik jari, atau kedipan stroboskopik terkendali.",
      "Kalibrasi Format Target: Verifikasi rasio kisi optik (DPI cetak), proyeksi equirectangular, atau lebar kolom terminal.",
      "Uji Pratinjau Nyata: Tes hasil render animasi atau cetak uji pola optik pada skala 1:1.",
      "Export Multi-Tujuan: Ekspor video master, PDF cetak resolusi tinggi, atau paket skrip/engine siap pakai."
    ]
  }
};

function buildStarterSnippet(item, cat) {
  const stackLower = (item.stack + " " + item.name).toLowerCase();
  if (stackLower.includes("blender")) {
    return {
      lang: "PYTHON · BLENDER CLI (BPY)",
      code: `# Run headless: blender --background --python render_${item.id.replace(".", "_")}.py
import bpy, math

scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.device = 'GPU'
scene.render.resolution_x, scene.render.resolution_y = 1920, 1080
scene.render.fps = 24
scene.frame_start, scene.frame_end = 1, 144

# Procedural keyframe animation for ${item.name}
cam = scene.camera
for f in range(1, 145, 24):
    t = (f - 1) / 143.0
    cam.location = (math.sin(t * math.tau) * 5.0, -6.0 + t * 2.0, 2.2)
    cam.keyframe_insert(data_path="location", frame=f)

scene.render.filepath = "//out_${item.id.replace(".", "_")}_####.png"
bpy.ops.render.render(animation=True)`
    };
  }
  if (stackLower.includes("houdini")) {
    return {
      lang: "PYTHON · HOUDINI CLI (HYTHON)",
      code: `# Run headless: hython sim_${item.id.replace(".", "_")}.py
import hou

hou.hipFile.clear(suppress_save_prompt=True)
obj = hou.node("/obj")
geo = obj.createNode("geo", "fx_${item.id.replace(".", "_")}")
src = geo.createNode("sphere")
src.parm("type").set("poly")
rop = hou.node("/out").createNode("opengl")
rop.parm("trange").set("normal")
rop.parm("f1").set(1)
rop.parm("f2").set(120)
rop.parm("picture").set("$HIP/render_${item.id.replace(".", "_")}.$F4.exr")
rop.render()`
    };
  }
  if (stackLower.includes("manim")) {
    return {
      lang: "PYTHON · MANIM CLI",
      code: `# Run CLI: manim -qh scene_${item.id.replace(".", "_")}.py KineticProof
from manim import *

class KineticProof(Scene):
    def construct(self):
        self.camera.background_color = "#080807"
        eq = MathTex(r"z(t) = \\sum_{k=1}^{N} A_k e^{i(\\omega_k t + \\phi_k)}", color="#EFEAE0")
        ring = Circle(radius=2.1, color="#E6391A", stroke_width=3)
        self.play(Write(eq), Create(ring), run_time=1.8)
        self.play(eq.animate.to_edge(UP), ring.animate.scale(1.25), run_time=1.2)
        self.wait(0.8)`
    };
  }
  if (stackLower.includes("remotion")) {
    return {
      lang: "TSX · REMOTION CLI",
      code: `// Render CLI: npx remotion render src/index.ts Comp_${item.id.replace(".", "_")} out.mp4 --crf=16
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 140 } });
  const y = interpolate(enter, [0, 1], [64, 0]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#080807", justifyContent: "center", alignItems: "center" }}>
      <h1 style={{ color: "#EFEAE0", transform: \`translateY(\${y}px)\`, fontSize: 96 }}>${item.name}</h1>
    </AbsoluteFill>
  );
};`
    };
  }
  if (stackLower.includes("three") || stackLower.includes("webgl") || stackLower.includes("glsl")) {
    return {
      lang: "JAVASCRIPT · THREE.JS / WEBGL2",
      code: `// Real-time 60 FPS Three.js setup for ${item.name}
import * as THREE from "three";

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100);
camera.position.z = 5;

const mesh = new THREE.Mesh(
  new THREE.TorusKnotGeometry(1.1, 0.32, 180, 32),
  new THREE.MeshPhysicalMaterial({ color: 0x151513, metalness: 0.92, roughness: 0.14, clearcoat: 1 })
);
scene.add(mesh, new THREE.DirectionalLight(0xefeae0, 3), new THREE.PointLight(0xe6391a, 24));
renderer.setAnimationLoop((t) => { mesh.rotation.y = t * 0.0008; renderer.render(scene, camera); });`
    };
  }
  if (stackLower.includes("comfyui") || stackLower.includes("sam2") || stackLower.includes("rife")) {
    return {
      lang: "BASH · LOCAL GPU AI + FFMPEG PIPELINE",
      code: `# 1. Extract 3D/Video Control Passes -> Run ComfyUI Headless API -> Upscale & RIFE 60fps
python3 run_comfy_api.py --workflow workflows/${item.id.replace(".", "_")}.json --seed 42 --out ./frames_raw/

# 2. Interpolate to 60fps & mux lossless master with NVENC
ffmpeg -y -framerate 60 -i ./frames_raw/%05d.png -i master_audio.wav \\
  -c:v h264_nvenc -preset p7 -cq 16 -pix_fmt yuv420p -c:a aac -b:a 320k \\
  -movflags +faststart "render_${item.id.replace(".", "_")}.mp4"`
    };
  }
  if (stackLower.includes("css") || stackLower.includes("svg") || stackLower.includes("lottie") || stackLower.includes("gsap")) {
    return {
      lang: "JAVASCRIPT · GSAP SCROLLTRIGGER / SVG",
      code: `// GPU-only 60/120 FPS choreography for ${item.name}
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

gsap.to(".kinetic-target", {
  yPercent: -12,
  rotate: 4,
  ease: "none",
  scrollTrigger: { trigger: ".stage", start: "top top", end: "bottom bottom", scrub: true }
});`
    };
  }
  return {
    lang: "PYTHON + FFMPEG · PROCEDURAL PIPE",
    code: `# Multi-core procedural frame generator piped directly into FFmpeg (Zero disk bloat)
# Usage: python3 render_${item.id.replace(".", "_")}.py | ffmpeg -y -f rawvideo -pix_fmt rgb24 -s 1920x1080 -r 24 -i - \\
#   -c:v libx264 -crf 16 -pix_fmt yuv420p -movflags +faststart out_${item.id.replace(".", "_")}.mp4
import sys, numpy as np

W, H, FPS, SEC = 1920, 1080, 24, 6
for f in range(FPS * SEC):
    t = f / (FPS * SEC)
    frame = np.zeros((H, W, 3), dtype=np.uint8)
    # Procedural synthesis for ${item.name} (${cat.title})
    sys.stdout.buffer.write(frame.tobytes())`
  };
}

function parseProbPair(probStr) {
  const nums = String(probStr).match(/\d+/g) || [];
  const base = Math.min(100, Number(nums[0] || 80));
  const studio = Math.min(100, Number(nums[1] || base));
  return { base, studio, delta: Math.max(0, studio - base) };
}

function parseHwCodes(hwStr) {
  const matches = String(hwStr).match(/H[1-5]/g) || ["H1", "H2"];
  const min = matches[0] || "H1";
  const rec = matches[1] || min;
  return { min, rec };
}

function getTierFromStudio(studioPct) {
  if (studioPct >= 95) return { code: "TIER S", label: "NATIVE MASTERY" };
  if (studioPct >= 80) return { code: "TIER A", label: "STUDIO PRODUCTION" };
  if (studioPct >= 60) return { code: "TIER B", label: "HYBRID / ITERATIVE" };
  return { code: "TIER C", label: "EXPERIMENTAL" };
}

function matchTools(stackStr) {
  const low = stackStr.toLowerCase();
  const found = [];
  for (const t of TOOL_CATALOG) {
    if (low.includes(t.key)) found.push(t);
  }
  if (!found.length) {
    found.push({
      name: stackStr,
      license: "Open / Standard Pipeline",
      gpu: "CPU / GPU Adaptive",
      role: "Pipeline khusus yang direkomendasikan untuk mengeksekusi teknik ini secara deterministik."
    });
  }
  return found.slice(0, 5);
}

// Seeded 14-Discipline Live Mini-Canvas Preview Renderer (60 FPS, <0.3ms/frame, unique per item.id!)
function renderDocPreview(ctx, w, h, t, catNum, seed) {
  ctx.fillStyle = "#080807";
  ctx.fillRect(0, 0, w, h);

  // Subtle registration grid
  ctx.strokeStyle = "rgba(239,234,224,0.06)";
  ctx.lineWidth = 1;
  for (let x = 32; x < w; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  for (let y = 32; y < h; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

  const cx = w * 0.5, cy = h * 0.5;
  const s = (seed % 17) * 0.37;

  if (catNum === 1 || catNum === 2) {
    // 3D Kinetic Typography / Motion Graphics planes
    for (let i = 4; i >= 0; i--) {
      const ang = t * 0.8 + i * 0.25 + s;
      const sc = 0.55 + (4 - i) * 0.14;
      ctx.save();
      ctx.translate(cx + Math.sin(ang) * 28, cy + Math.cos(ang * 0.7) * 14);
      ctx.rotate(Math.sin(ang * 0.5) * 0.22);
      ctx.scale(sc, sc);
      ctx.strokeStyle = i === 0 ? "#e6391a" : `rgba(239,234,224,${0.18 + (4 - i) * 0.18})`;
      ctx.lineWidth = i === 0 ? 2.4 : 1.2;
      ctx.strokeRect(-90, -34, 180, 68);
      if (i === 0) {
        ctx.fillStyle = "#efeae0";
        ctx.font = "800 34px 'Syne', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(catNum === 1 ? "KINETIC" : "MOTION", 0, 2);
      }
      ctx.restore();
    }
  } else if (catNum === 3) {
    // 2D IK Rigging & Arc Swing
    const a1 = Math.sin(t * 2.2 + s) * 0.75;
    const a2 = Math.cos(t * 2.2 + s) * 0.9;
    const x1 = cx + Math.sin(a1) * 58, y1 = cy - 40 + Math.cos(a1) * 58;
    const x2 = x1 + Math.sin(a1 + a2) * 54, y2 = y1 + Math.cos(a1 + a2) * 54;
    ctx.strokeStyle = "rgba(239,234,224,0.22)";
    ctx.beginPath(); ctx.arc(cx, cy - 40, 112, 0.3, Math.PI - 0.3); ctx.stroke();
    ctx.strokeStyle = "#efeae0"; ctx.lineWidth = 4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(cx, cy - 40); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    for (const [px, py, c] of [[cx, cy - 40, "#e6391a"], [x1, y1, "#e6391a"], [x2, y2, "#efeae0"]]) {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
    }
  } else if (catNum === 4) {
    // Crisp 16-bit Pixel Grid Wave
    const cell = 12;
    const cols = Math.floor(w / cell), rows = Math.floor(h / cell);
    for (let r = 2; r < rows - 2; r++) {
      for (let c = 3; c < cols - 3; c++) {
        const v = Math.sin(c * 0.45 + t * 3 + s) + Math.cos(r * 0.55 - t * 2);
        if (v > 0.75) {
          ctx.fillStyle = v > 1.35 ? "#e6391a" : "#efeae0";
          ctx.fillRect(c * cell + 1, r * cell + 1, cell - 3, cell - 3);
        }
      }
    }
  } else if (catNum === 5 || catNum === 6) {
    // 3D Wireframe / Toon Shaded Orbiting Polyhedron
    const R = Math.min(w, h) * 0.33;
    const rings = 10, segs = 16;
    const ry = t * 0.7 + s, rx = 0.45 + Math.sin(t * 0.5) * 0.25;
    const cyA = Math.cos(ry), syA = Math.sin(ry), cxA = Math.cos(rx), sxA = Math.sin(rx);
    for (let i = 0; i < rings; i++) {
      const phi = ((i + 0.5) / rings - 0.5) * Math.PI;
      ctx.beginPath();
      for (let j = 0; j <= segs; j++) {
        const th = (j / segs) * Math.PI * 2;
        const x0 = Math.cos(phi) * Math.cos(th), y0 = Math.sin(phi), z0 = Math.cos(phi) * Math.sin(th);
        const x1 = x0 * cyA - z0 * syA, z1 = x0 * syA + z0 * cyA;
        const y2 = y0 * cxA - z1 * sxA, z2 = y0 * sxA + z1 * cxA;
        const sc = 2.6 / (3.2 - z2);
        const px = cx + x1 * R * sc, py = cy + y2 * R * sc;
        if (j === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = i === 5 ? "#e6391a" : "rgba(239,234,224,0.42)";
      ctx.lineWidth = i === 5 ? 2 : 1;
      ctx.stroke();
    }
  } else if (catNum === 7) {
    // Physics / Particle Explosion & Gravity Orbit
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2 + s;
      const ph = (t * 0.55 + (i % 7) * 0.14) % 1;
      const dist = ph * Math.min(w, h) * 0.42;
      const px = cx + Math.cos(a) * dist;
      const py = cy - 12 + Math.sin(a) * dist * 0.7 + ph * ph * 48;
      ctx.fillStyle = i % 5 === 0 ? "#e6391a" : `rgba(239,234,224,${(1 - ph).toFixed(2)})`;
      ctx.fillRect(px - 2.5, py - 2.5, 5, 5);
    }
  } else if (catNum === 9) {
    // Audio Spectrum + Lissajous Wave
    const bars = 28, bw = (w - 80) / bars;
    for (let i = 0; i < bars; i++) {
      const env = Math.sin((i / (bars - 1)) * Math.PI);
      const bh = (18 + Math.abs(Math.sin(t * 4.2 + i * 0.45 + s)) * 90) * env;
      ctx.fillStyle = i === Math.floor(bars * 0.5) ? "#e6391a" : "#efeae0";
      ctx.fillRect(40 + i * bw + 2, cy - bh * 0.5, Math.max(2, bw - 5), bh);
    }
  } else if (catNum === 10 || catNum === 8) {
    // Mathematical Parametric / Fourier Spirograph
    ctx.beginPath();
    const k1 = 3 + (seed % 4), k2 = 5 + (seed % 3);
    const R = Math.min(w, h) * 0.34;
    for (let i = 0; i <= 260; i++) {
      const a = (i / 260) * Math.PI * 2;
      const x = cx + (Math.cos(a) * 0.65 + Math.cos(k1 * a + t + s) * 0.35) * R;
      const y = cy + (Math.sin(a) * 0.65 - Math.sin(k2 * a - t * 0.8 + s) * 0.35) * R;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "#efeae0"; ctx.lineWidth = 1.6; ctx.stroke();
    const headA = (t * 1.4) % (Math.PI * 2);
    const hx = cx + (Math.cos(headA) * 0.65 + Math.cos(k1 * headA + t + s) * 0.35) * R;
    const hy = cy + (Math.sin(headA) * 0.65 - Math.sin(k2 * headA - t * 0.8 + s) * 0.35) * R;
    ctx.fillStyle = "#e6391a"; ctx.beginPath(); ctx.arc(hx, hy, 5, 0, Math.PI * 2); ctx.fill();
  } else if (catNum === 11) {
    // Spring UI Micro-Interaction Cards
    for (let i = 0; i < 3; i++) {
      const yOff = Math.sin(t * 2.8 + i * 1.1 + s) * 14;
      const x = cx + (i - 1) * 96;
      ctx.strokeStyle = i === 1 ? "#e6391a" : "rgba(239,234,224,0.5)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x - 36, cy - 26 + yOff, 72, 52);
      ctx.fillStyle = i === 1 ? "#e6391a" : "#efeae0";
      ctx.fillRect(x - 22, cy - 4 + yOff, 44, 4);
    }
  } else if (catNum === 12 || catNum === 13) {
    // Split-Screen Depth / Optical VFX Pass Comparison
    const splitX = cx + Math.sin(t * 1.3 + s) * (w * 0.28);
    // Left: Wireframe / Depth Pass
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, splitX, h); ctx.clip();
    ctx.strokeStyle = "#efeae0"; ctx.lineWidth = 1.2;
    for (let r = 20; r < 110; r += 16) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); }
    ctx.restore();
    // Right: Stylized Vermilion Pass
    ctx.save();
    ctx.beginPath(); ctx.rect(splitX, 0, w - splitX, h); ctx.clip();
    ctx.fillStyle = "rgba(230,57,26,0.22)";
    ctx.beginPath(); ctx.arc(cx, cy, 94, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#e6391a"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, cy, 62, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = "#e6391a"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(splitX, 16); ctx.lineTo(splitX, h - 16); ctx.stroke();
  } else {
    // Cat 14: Optical Barrier-Grid / Polar Disc
    const segs = 12;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(t * 0.9 + s);
    for (let i = 0; i < segs; i++) {
      ctx.rotate((Math.PI * 2) / segs);
      ctx.fillStyle = i % 3 === 0 ? "#e6391a" : "#efeae0";
      ctx.fillRect(28, -3, 56, 6);
    }
    ctx.restore();
    ctx.strokeStyle = "rgba(239,234,224,0.35)";
    ctx.beginPath(); ctx.arc(cx, cy, 92, 0, Math.PI * 2); ctx.stroke();
  }
}

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// Flatten all 171 items into an indexed lookup + sequential array for Prev/Next
const FLAT_ITEMS = [];
const ITEM_MAP = new Map();
for (const cat of CATEGORIES) {
  for (const item of cat.items) {
    const entry = { item, cat, index: FLAT_ITEMS.length };
    FLAT_ITEMS.push(entry);
    ITEM_MAP.set(item.id, entry);
  }
}

export function setupDocumentationRouter() {
  const overlay = document.getElementById("doc-overlay");
  const scrollWrap = document.getElementById("doc-scroll");
  const contentEl = document.getElementById("doc-content");
  const crumbEl = document.getElementById("doc-breadcrumb");
  const closeBtn = document.getElementById("doc-close-btn");
  const copyUrlBtn = document.getElementById("doc-copy-url");
  if (!overlay || !scrollWrap || !contentEl) return;

  let activeEntry = null;
  let previewRaf = 0;
  let lastPreviewTs = 0;
  let savedScrollY = 0;

  function stopPreviewLoop() {
    if (previewRaf) {
      cancelAnimationFrame(previewRaf);
      previewRaf = 0;
    }
  }

  function startPreviewLoop(catNum, seed) {
    stopPreviewLoop();
    const canvas = document.getElementById("doc-preview-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const tick = (now) => {
      if (!activeEntry) return;
      if (now - lastPreviewTs >= 32) { // Smooth 30 FPS lightweight preview
        lastPreviewTs = now;
        renderDocPreview(ctx, canvas.width, canvas.height, now * 0.001, catNum, seed);
      }
      previewRaf = requestAnimationFrame(tick);
    };
    previewRaf = requestAnimationFrame(tick);
  }

  function closeDoc(pushHash = true) {
    if (!activeEntry) return;
    activeEntry = null;
    stopPreviewLoop();
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("doc-open");
    studioState.docOpen = false;
    studioState.lenis?.start();

    if (pushHash && location.hash.startsWith("#/docs/")) {
      history.replaceState(null, "", "#act-07");
    }
    window.scrollTo(0, savedScrollY);
  }

  function openDoc(id, updateHash = true) {
    const entry = ITEM_MAP.get(String(id));
    if (!entry) return;

    if (!activeEntry) {
      savedScrollY = window.scrollY || studioState.scrollY || 0;
    }
    activeEntry = entry;
    studioState.docOpen = true;
    studioState.lenis?.stop();

    const { item, cat, index } = entry;
    const prevEntry = index > 0 ? FLAT_ITEMS[index - 1] : null;
    const nextEntry = index < FLAT_ITEMS.length - 1 ? FLAT_ITEMS[index + 1] : null;

    const { base, studio, delta } = parseProbPair(item.prob);
    const tier = getTierFromStudio(studio);
    const { min: hwMinCode, rec: hwRecCode } = parseHwCodes(item.hw);
    const hwMin = HW_SPECS[hwMinCode] || HW_SPECS.H1;
    const hwRec = HW_SPECS[hwRecCode] || HW_SPECS.H2;
    const tools = matchTools(item.stack);
    const catMeta = CATEGORY_META[cat.num] || CATEGORY_META[1];
    const snippet = buildStarterSnippet(item, cat);
    const ex = getExampleForItem(item, cat);

    if (crumbEl) {
      crumbEl.innerHTML = `<span>CAT ${cat.code}</span><i>/</i><strong>${escapeHtml(item.id)} · ${escapeHtml(item.name)}</strong>`;
    }

    const siblingsHtml = cat.items
      .map(
        (sib) => `
        <a href="#/docs/${escapeHtml(sib.id)}" class="doc-sib-link${sib.id === item.id ? " is-current" : ""}" data-doc-id="${escapeHtml(sib.id)}">
          <span>${escapeHtml(sib.id)}</span>
          <strong>${escapeHtml(sib.name)}</strong>
        </a>`
      )
      .join("");

    const toolsHtml = tools
      .map(
        (t) => `
        <div class="doc-tool-card">
          <div class="doc-tool-card__top">
            <strong>${escapeHtml(t.name)}</strong>
            <span>${escapeHtml(t.license)}</span>
          </div>
          <p>${escapeHtml(t.role)}</p>
          <div class="doc-tool-card__gpu">ACCEL: ${escapeHtml(t.gpu)}</div>
        </div>`
      )
      .join("");

    const stepsHtml = catMeta.workflow
      .map(
        (step, i) => {
          const [head, ...rest] = step.split(":");
          return `
            <li>
              <span class="doc-step-num">0${i + 1}</span>
              <div><strong>${escapeHtml(head)}</strong>${rest.length ? `: ${escapeHtml(rest.join(":").trim())}` : ""}</div>
            </li>`;
        }
      )
      .join("");

    const refsHtml = ex.refs
      .map(
        (r) => `
        <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" class="doc-ref-card">
          <span class="doc-ref-card__kind">${escapeHtml(r.kind)}</span>
          <strong>${escapeHtml(r.label)}</strong>
          <em>OPEN SOURCE &nearr;</em>
        </a>`
      )
      .join("");

    contentEl.innerHTML = `
      <div class="doc-layout">
        <!-- Left Desktop TOC & Sibling Navigator -->
        <aside class="doc-sidebar">
          <div class="doc-sidebar__section">
            <span class="doc-k">ON THIS PAGE</span>
            <a href="#doc-sec-overview" class="doc-toc-link">01 · Overview &amp; Real Example</a>
            <a href="#doc-sec-refs" class="doc-toc-link">01B · Live Demos &amp; Sources</a>
            <a href="#doc-sec-hw" class="doc-toc-link">02 · Hardware Matrix (${hwMinCode}–${hwRecCode})</a>
            <a href="#doc-sec-stack" class="doc-toc-link">03 · Software &amp; CLI Stack</a>
            <a href="#doc-sec-pipeline" class="doc-toc-link">04 · 6-Stage Production Pipeline</a>
            <a href="#doc-sec-code" class="doc-toc-link">05 · CLI / Code Starter</a>
            <a href="#doc-sec-export" class="doc-toc-link">06 · Export &amp; Color Standards</a>
          </div>
          <div class="doc-sidebar__section">
            <span class="doc-k">CAT ${cat.code} (${cat.items.length} TYPES)</span>
            <div class="doc-sib-list">${siblingsHtml}</div>
          </div>
        </aside>

        <!-- Main Editorial Documentation Article -->
        <article class="doc-article">
          <header class="doc-hero" id="doc-sec-overview">
            <div class="doc-hero__meta">
              <span class="doc-badge doc-badge--sig">${tier.code} · ${tier.label}</span>
              <span class="doc-badge">ID ${escapeHtml(item.id)}</span>
              <span class="doc-badge">MIN ${hwMinCode} / REC ${hwRecCode}</span>
              <span class="doc-badge">INDEX ${index + 1} OF ${FLAT_ITEMS.length}</span>
            </div>

            <div class="doc-hero__grid">
              <div>
                <p class="doc-cat-label">KATEGORI ${cat.code} — ${escapeHtml(cat.title)}</p>
                <h1 class="doc-title">${escapeHtml(item.name)}</h1>
                <p class="doc-spec-lead">${escapeHtml(item.spec)}</p>
              </div>
              <div class="doc-stage-shell">
                <div class="doc-preview-box" id="doc-preview-box">
                  <img id="doc-real-gif" class="doc-real-gif" src="${escapeHtml(ex.gif.url)}" alt="${escapeHtml(ex.gif.title)}" referrerpolicy="no-referrer" />
                  <canvas id="doc-preview-canvas" width="440" height="240" style="display:none"></canvas>
                  <div id="doc-iframe-slot" class="doc-iframe-slot" style="display:none"></div>
                  <span class="doc-preview-tag" id="doc-preview-tag">REAL EXAMPLE · ${escapeHtml(ex.gif.title)}</span>
                </div>
                <div class="doc-stage-tabs" id="doc-stage-tabs">
                  <button type="button" class="doc-stage-tab is-active" data-mode="gif">REAL GIF</button>
                  ${ex.live ? `<button type="button" class="doc-stage-tab" data-mode="live">&blacktriangleright; LIVE INTERACTIVE</button>` : ""}
                  <button type="button" class="doc-stage-tab" data-mode="canvas">PROCEDURAL</button>
                </div>
              </div>
            </div>

            <!-- Statistical Reliability Comparison Strip -->
            <div class="doc-prob-grid">
              <div class="doc-prob-box">
                <span>CPU BASELINE (H1–H2)</span>
                <strong>${base}%</strong>
                <div class="doc-bar"><i style="width:${base}%"></i></div>
              </div>
              <div class="doc-prob-box doc-prob-box--studio">
                <span>FULL WORKSTATION STUDIO (H3–H5)</span>
                <strong>${studio}% <em>+${delta}%</em></strong>
                <div class="doc-bar doc-bar--sig"><i style="width:${studio}%"></i></div>
              </div>
              <div class="doc-prob-box">
                <span>PRIMARY CLI / API STACK</span>
                <p class="doc-stack-inline">${escapeHtml(item.stack)}</p>
              </div>
            </div>
          </header>

          <!-- 01B Verified Real Examples & Live Interactive Demos -->
          <section class="doc-section" id="doc-sec-refs">
            <div class="doc-sec-head"><span>01B</span><h2>Contoh Animasi Nyata &amp; Sumber Resmi (Tanpa Render Ulang)</h2></div>
            <div class="doc-refs-grid">${refsHtml}</div>
          </section>

          <!-- 02 Hardware Requirements -->
          <section class="doc-section" id="doc-sec-hw">
            <div class="doc-sec-head"><span>02</span><h2>Spesifikasi &amp; Dukungan Hardware</h2></div>
            <div class="doc-hw-grid">
              <div class="doc-hw-card">
                <div class="doc-hw-card__head"><span>MINIMUM REQUIREMENT</span><strong>${hwMin.code} — ${escapeHtml(hwMin.tier)}</strong></div>
                <dl>
                  <div><dt>CPU</dt><dd>${escapeHtml(hwMin.cpu)}</dd></div>
                  <div><dt>RAM</dt><dd>${escapeHtml(hwMin.ram)}</dd></div>
                  <div><dt>GPU / VRAM</dt><dd>${escapeHtml(hwMin.gpu)}</dd></div>
                  <div><dt>Storage</dt><dd>${escapeHtml(hwMin.storage)}</dd></div>
                </dl>
                <p class="doc-hw-note">${escapeHtml(hwMin.note)}</p>
              </div>
              <div class="doc-hw-card doc-hw-card--rec">
                <div class="doc-hw-card__head"><span>RECOMMENDED STUDIO</span><strong>${hwRec.code} — ${escapeHtml(hwRec.tier)}</strong></div>
                <dl>
                  <div><dt>CPU</dt><dd>${escapeHtml(hwRec.cpu)}</dd></div>
                  <div><dt>RAM</dt><dd>${escapeHtml(hwRec.ram)}</dd></div>
                  <div><dt>GPU / VRAM</dt><dd>${escapeHtml(hwRec.gpu)}</dd></div>
                  <div><dt>Storage</dt><dd>${escapeHtml(hwRec.storage)}</dd></div>
                </dl>
                <p class="doc-hw-note">${escapeHtml(hwRec.note)}</p>
              </div>
            </div>
          </section>

          <!-- 03 Software & CLI Stack -->
          <section class="doc-section" id="doc-sec-stack">
            <div class="doc-sec-head"><span>03</span><h2>Dukungan Software, Engine &amp; Library (CLI / API)</h2></div>
            <div class="doc-tools-grid">${toolsHtml}</div>
          </section>

          <!-- 04 6-Stage Production Pipeline -->
          <section class="doc-section" id="doc-sec-pipeline">
            <div class="doc-sec-head"><span>04</span><h2>Protokol Produksi 6-Tahap &amp; QA</h2></div>
            <ol class="doc-steps">${stepsHtml}</ol>
          </section>

          <!-- 05 Ready-to-Use CLI / Starter Code -->
          <section class="doc-section" id="doc-sec-code">
            <div class="doc-sec-head">
              <span>05</span>
              <h2>Starter Pipeline / CLI Blueprint</h2>
              <button type="button" class="doc-copy-code" id="doc-copy-code-btn">COPY SNIPPET</button>
            </div>
            <div class="doc-code-wrap">
              <div class="doc-code-lang">${escapeHtml(snippet.lang)}</div>
              <pre><code id="doc-code-block">${escapeHtml(snippet.code)}</code></pre>
            </div>
          </section>

          <!-- 06 Export Standards -->
          <section class="doc-section" id="doc-sec-export">
            <div class="doc-sec-head"><span>06</span><h2>Standar Output, Codec &amp; Color Space</h2></div>
            <div class="doc-export-box">
              <strong>FORMAT REKOMENDASI:</strong>
              <p>${escapeHtml(catMeta.output)}</p>
            </div>
          </section>

          <!-- Mobile Sibling Quick Jump -->
          <section class="doc-section doc-mobile-sibs">
            <div class="doc-sec-head"><span>CAT ${cat.code}</span><h2>Teknik Lain dalam Kategori Ini</h2></div>
            <div class="doc-sib-grid">${siblingsHtml}</div>
          </section>

          <!-- Sequential Prev / Next Footer across all 171 docs -->
          <nav class="doc-pager" aria-label="Previous and Next Documentation">
            ${prevEntry ? `<a href="#/docs/${escapeHtml(prevEntry.item.id)}" class="doc-pager__btn" data-doc-id="${escapeHtml(prevEntry.item.id)}"><span>&larr; PREVIOUS (${escapeHtml(prevEntry.item.id)})</span><strong>${escapeHtml(prevEntry.item.name)}</strong></a>` : `<div></div>`}
            ${nextEntry ? `<a href="#/docs/${escapeHtml(nextEntry.item.id)}" class="doc-pager__btn doc-pager__btn--next" data-doc-id="${escapeHtml(nextEntry.item.id)}"><span>NEXT (${escapeHtml(nextEntry.item.id)}) &rarr;</span><strong>${escapeHtml(nextEntry.item.name)}</strong></a>` : `<div></div>`}
          </nav>
        </article>
      </div>
    `;

    // Wire internal code copy button
    const copyCodeBtn = document.getElementById("doc-copy-code-btn");
    copyCodeBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(snippet.code);
        copyCodeBtn.textContent = "COPIED ✓";
        setTimeout(() => (copyCodeBtn.textContent = "COPY SNIPPET"), 1600);
      } catch {
        copyCodeBtn.textContent = "SELECT TO COPY";
      }
    });

    // Wire internal TOC links cleanly inside the doc scroll container
    contentEl.querySelectorAll(".doc-toc-link").forEach((a) => {
      a.addEventListener("click", (ev) => {
        ev.preventDefault();
        const tgt = contentEl.querySelector(a.getAttribute("href"));
        if (tgt) tgt.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("doc-open");
    scrollWrap.scrollTop = 0;

    if (updateHash && location.hash !== `#/docs/${item.id}`) {
      history.pushState(null, "", `#/docs/${item.id}`);
    }

    const seed = index * 13 + cat.num * 7;

    // Wire 3-mode example stage switcher (REAL GIF / LIVE INTERACTIVE IFRAME / PROCEDURAL CANVAS)
    const gifEl = document.getElementById("doc-real-gif");
    const cvEl = document.getElementById("doc-preview-canvas");
    const iframeSlot = document.getElementById("doc-iframe-slot");
    const tagEl = document.getElementById("doc-preview-tag");
    const tabsWrap = document.getElementById("doc-stage-tabs");

    function setStageMode(mode) {
      if (!tabsWrap) return;
      tabsWrap.querySelectorAll(".doc-stage-tab").forEach((b) =>
        b.classList.toggle("is-active", b.getAttribute("data-mode") === mode)
      );
      if (mode === "gif") {
        stopPreviewLoop();
        if (iframeSlot) { iframeSlot.innerHTML = ""; iframeSlot.style.display = "none"; }
        if (cvEl) cvEl.style.display = "none";
        if (gifEl) gifEl.style.display = "block";
        if (tagEl) tagEl.textContent = `REAL EXAMPLE · ${ex.gif.title}`;
      } else if (mode === "live" && ex.live) {
        stopPreviewLoop();
        if (gifEl) gifEl.style.display = "none";
        if (cvEl) cvEl.style.display = "none";
        if (iframeSlot) {
          iframeSlot.style.display = "block";
          iframeSlot.innerHTML = `<iframe src="${escapeHtml(ex.live.url)}" title="${escapeHtml(ex.live.label)}" loading="lazy" allow="webgl; autoplay" sandbox="allow-scripts allow-same-origin"></iframe>`;
        }
        if (tagEl) tagEl.textContent = `LIVE DEMO · ${ex.live.label}`;
      } else {
        if (iframeSlot) { iframeSlot.innerHTML = ""; iframeSlot.style.display = "none"; }
        if (gifEl) gifEl.style.display = "none";
        if (cvEl) cvEl.style.display = "block";
        if (tagEl) tagEl.textContent = `PROCEDURAL FALLBACK · #${item.id}`;
        startPreviewLoop(cat.num, seed);
      }
    }

    tabsWrap?.addEventListener("click", (ev) => {
      const b = ev.target?.closest?.(".doc-stage-tab");
      if (!b) return;
      setStageMode(b.getAttribute("data-mode") || "gif");
    });

    // Seamless automatic fallback to procedural canvas if user is offline or image fails
    gifEl?.addEventListener("error", () => setStageMode("canvas"));
    stopPreviewLoop();
  }

  // Event delegation for opening any doc link anywhere on the page or inside the overlay
  document.addEventListener("click", (e) => {
    const trigger = e.target?.closest?.("[data-doc-id]");
    if (!trigger) return;
    e.preventDefault();
    const id = trigger.getAttribute("data-doc-id");
    if (id) openDoc(id, true);
  });

  closeBtn?.addEventListener("click", () => closeDoc(true));

  copyUrlBtn?.addEventListener("click", async () => {
    if (!activeEntry) return;
    try {
      await navigator.clipboard.writeText(location.href);
      copyUrlBtn.textContent = "LINK COPIED ✓";
      setTimeout(() => (copyUrlBtn.textContent = "COPY LINK"), 1500);
    } catch {
      copyUrlBtn.textContent = `#/docs/${activeEntry.item.id}`;
    }
  });

  // Keyboard navigation when doc page is open (Esc = close, Left/Right = Prev/Next)
  window.addEventListener("keydown", (e) => {
    if (!activeEntry) return;
    if (e.key === "Escape") closeDoc(true);
    else if (e.key === "ArrowLeft" && activeEntry.index > 0) {
      openDoc(FLAT_ITEMS[activeEntry.index - 1].item.id, true);
    } else if (e.key === "ArrowRight" && activeEntry.index < FLAT_ITEMS.length - 1) {
      openDoc(FLAT_ITEMS[activeEntry.index + 1].item.id, true);
    }
  });

  // Browser Back/Forward hash routing (#/docs/<id>)
  function syncFromHash() {
    const m = location.hash.match(/^#\/docs\/(\d+\.\d+)$/);
    if (m && ITEM_MAP.has(m[1])) {
      openDoc(m[1], false);
    } else if (activeEntry) {
      closeDoc(false);
    }
  }
  window.addEventListener("hashchange", syncFromHash);
  syncFromHash();

  return { openDoc, closeDoc, totalDocs: FLAT_ITEMS.length };
}
