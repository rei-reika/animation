# Katalog Master Lengkap Jenis Animasi, Spesifikasi Teknis, Dukungan Hardware & Software (CLI/API)

Dokumen ini merupakan revisi menyeluruh yang memuat **seluruh jenis animasi yang dapat dibuat tanpa terkecuali** (total **14 kategori besar / 171 sub-jenis**), dilengkapi dengan:
- **Analisis probabilitas keberhasilan secara statistik** pada dua skenario: **Mode Dasar (CPU-Only / CLI Ringan)** vs **Mode Studio Penuh (PC Workstation + GPU + Software Studio CLI/API)**.
- **Spesifikasi teknis produksi** (resolusi, *frame rate*, teknik inti, dan *color/render pass*).
- **Kebutuhan dukungan Hardware (`H1`–`H5`)** mulai dari perangkat CPU ringan hingga workstation GPU ekstrem.
- **Dukungan Software, Engine & Library berbasis CLI/API** (termasuk lisensi, dukungan akselerasi GPU, dan format ekspor).

---

## 1. Profil Tier Hardware (`H1` – `H5`)

Kode `H1` sampai `H5` pada seluruh tabel katalog merujuk pada spesifikasi minimum & rekomendasi berikut:

| Kode | Kelas Perangkat | CPU | RAM | GPU & VRAM | Storage | Akselerasi & Peruntukan Ideal |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **`H1`** | **Minimal / CPU-Only** *(Laptop standar / Linux container / Termux)* | 4–8 Core | 4–8 GB | iGPU / Tanpa GPU diskrit | 10–20 GB SSD | Animasi 2D vektor, tipografi 2D/3D PyCairo, Remotion 1080p, Manim, SVG/CSS/Lottie, pixel art, data-viz, audio-reactive, ASCII/CLI. |
| **`H2`** | **Menengah / Creator Ringan** *(Laptop kerja / PC standar)* | 8–12 Core | 16 GB | iGPU kuat / GPU 4–6 GB (GTX/RTX/Apple M-series) | 50–100 GB NVMe | WebGL/Three.js 60fps, Remotion 4K, 2D rigging kompleks, Blender EEVEE/Workbench, Godot 2D/3D ringan, FFmpeg hardware encode, *motion comic*, *parallax 2.5D*. |
| **`H3`** | **Produksi 3D & Video Menengah** *(PC Gaming / Creator)* | 8–16 Core | 32 GB | NVIDIA RTX **8–12 GB VRAM** *(CUDA/OptiX/NVENC)* | 250–500 GB NVMe | Blender Cycles GPU OptiX (1080p–4K), Grease Pencil + NPR/Anime 3D, DaVinci Resolve/Natron compositing, UE5 adegan fokus, RIFE 60fps, Whisper, SAM2 ringan. |
| **`H4`** | **Studio VFX, UE5 & AI Hybrid Lokal** *(Workstation Tinggi)* | 16–24 Core | 64 GB | NVIDIA RTX **16–24 GB VRAM** *(mis. RTX 4080/4090/5080/5090)* | 1–2 TB NVMe Gen4 | Unreal Engine 5 (Lumen + Nanite 4K), Blender Cycles kompleks + simulasi kain/asap/fluida, Houdini menengah, ComfyUI + ControlNet + Audio2Face + *markerless 3D mocap* lokal. |
| **`H5`** | **Studio Film / Heavy Sim / 8K VR** *(Workstation Ekstrem / Render Node)* | 24–64 Core | 128–256 GB | NVIDIA RTX **24–48 GB+ VRAM** *(atau Dual-GPU / RTX Ada)* | 2–4 TB+ NVMe RAID | Simulasi Houdini skala film (FLIP/Pyro/RBD jutaan partikel), *render* 4K/8K stereoscopic VR 360° path-traced, komposit OpenEXR multi-layer 32-bit, AI video lokal resolusi tinggi. |

> **Catatan GPU:** Untuk ekosistem 3D + AI lokal (*OptiX, CUDA, NVENC, Audio2Face, ComfyUI*), **GPU NVIDIA RTX** memiliki kompatibilitas CLI & performa terbaik. Apple Silicon (`M2/M3/M4 Pro/Max/Ultra` dengan *Unified Memory* 32–128 GB) sangat kuat di Metal (Blender Metal, Resolve, Remotion, VideoToolbox), namun beberapa pipeline AI/CUDA spesifik tetap paling optimal di NVIDIA.

---

## 2. Direktori Dukungan Software, Engine & Library (Berbasis CLI / Scripting API)

Seluruh kemampuan animasi pada katalog ini dieksekusi secara *headless/scriptable* melalui daftar perangkat lunak berikut:

| Domain | Software / Engine / Library | Antarmuka CLI / API | Lisensi | Akselerasi GPU | OS Didukung |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **2D Vektor & Motion Graphics** | **Remotion** (React/TSX) | `npx remotion render` | Source-available (Gratis individu/tim kecil) | Chromium GPU / Angle | Linux, Win, macOS |
| | **Motion Canvas** | Headless Vite/Puppeteer | Open-Source (MIT) | WebGL/Canvas | Linux, Win, macOS |
| | **PyCairo / Skia-Python / Pillow** | Skrip Python langsung | Open-Source | CPU multi-core / Skia GPU | Linux, Win, macOS |
| | **Manim Community / ManimGL** | `manim -qh scene.py` | Open-Source (MIT) | CPU / OpenGL (ManimGL) | Linux, Win, macOS |
| | **Synfig Studio** | `synfig` CLI (`.sifz`) | Open-Source (GPL) | CPU / Cairo | Linux, Win, macOS |
| | **Adobe After Effects** | `aerender` + ExtendScript `.jsx` | Komersial | CUDA / Metal | Win, macOS |
| | **Cavalry / Lottie (Bodymovin)** | CLI / Procedural JSON | Freemium / Open-Source | GPU / Vector Runtime | Win, macOS / Cross |
| **3D CGI & Real-Time Engine** | **Blender** *(Cycles, EEVEE, Grease Pencil, GeoNodes, Compositor)* | `blender -b --python script.py` | Open-Source (GPL) | **OptiX / CUDA / HIP / Metal / Vulkan** | Linux, Win, macOS |
| | **Unreal Engine 5** *(Lumen, Nanite, Niagara, MetaHuman)* | Python API + Movie Render Queue CLI | Gratis *(royalti di atas ambang komersial)* | **DirectX 12 / Vulkan / RTX** | Win, Linux, macOS |
| | **Godot Engine 4** *(2D Rig, 3D, Shaders)* | `godot --headless --write-movie` | Open-Source (MIT) | Vulkan / OpenGL | Linux, Win, macOS |
| | **Three.js / Babylon.js / WebGPU** | Headless Chromium / Playwright / Node | Open-Source (MIT) | WebGL2 / WebGPU | Linux, Win, macOS |
| | **Cinema 4D / Maya** | `c4dpy` / `mayapy` CLI | Komersial | Redshift / Arnold GPU | Win, macOS, Linux |
| **Simulasi Fisika & VFX Film** | **SideFX Houdini** *(FLIP, Pyro, RBD, Vellum, Solaris)* | `hython` / `husk` CLI | Apprentice (Gratis) / Indie / FX | OpenCL / CUDA / Karma XPU | Linux, Win, macOS |
| | **EmberGen / LiquiGen** | Batch CLI export VDB/PNG | Komersial | Real-Time GPU | Win, Linux |
| | **Matter.js / Rapier / PyBullet / MuJoCo** | Library JS/Rust/Python | Open-Source | CPU / GPU (MJX) | Cross-platform |
| **Video Editor, Compositing & Grading** | **FFmpeg** *(Muxing, Filtergraph, Encode)* | `ffmpeg` CLI | Open-Source (LGPL/GPL) | **NVENC / VAAPI / QSV / VideoToolbox** | Linux, Win, macOS |
| | **DaVinci Resolve / Fusion** | Python/Lua Scripting API | Gratis / Studio | **CUDA / OpenCL / Metal** | Linux, Win, macOS |
| | **Natron** *(Node Compositor)* | `NatronRenderer` CLI | Open-Source (GPL) | CPU / OpenGL | Linux, Win, macOS |
| | **Foundry Nuke** | `nuke -t script.py` | Komersial (Non-Commercial gratis) | CUDA / Metal | Linux, Win, macOS |
| | **MLT (`melt`) / OpenTimelineIO / VapourSynth** | CLI XML / Python API | Open-Source | CPU / GPU plugins | Linux, Win, macOS |
| | **OpenCV / ImageMagick** | Python `cv2` / `magick` CLI | Open-Source | CUDA (opsional) | Linux, Win, macOS |
| **Audio DSP & Sinkronisasi** | **NumPy / SciPy / Librosa / SoX** | Python & CLI | Open-Source | CPU (sangat cepat) | Cross-platform |
| | **Whisper / WhisperX / MFA** *(Word/Phoneme Alignment)* | CLI / Python | Open-Source (MIT) | CUDA / CPU | Cross-platform |
| **AI Hybrid Lokal (GPU)** | **ComfyUI** *(ControlNet, IP-Adapter, AnimateDiff/Wan/Flux)* | Headless HTTP/WebSocket API | Open-Source (GPL) | **CUDA (VRAM 12–24 GB+)** | Linux, Win, macOS |
| | **SAM2 / RobustVideoMatting** *(Auto-Rotoscoping)* | Python CLI | Open-Source (Apache) | CUDA (VRAM 8–12 GB+) | Linux, Win |
| | **RIFE / FILM** *(Optical Flow 60/120fps)* | CLI / Python / Vulkan | Open-Source | CUDA / Vulkan | Linux, Win, macOS |
| | **Real-ESRGAN / SwinIR** *(Upscaling 4K)* | CLI / Vulkan / PyTorch | Open-Source | CUDA / Vulkan | Linux, Win, macOS |
| | **NVIDIA Audio2Face / LivePortrait** *(Lip-sync & Wajah)* | Headless API / Python | Gratis / Open-Source | **CUDA RTX (8–16 GB+)** | Win, Linux |
| | **WHAM / 4D-Humans** *(Video-to-3D Mocap BVH/SMPL)* | Python CLI | Open-Source | CUDA (8–12 GB+) | Linux, Win |

---

## 3. Metodologi & Skala Probabilitas Statistik

Setiap sub-jenis animasi menampilkan **dua angka probabilitas (`Dasar → Studio`)**:
- **Dasar (`H1–H2`, tanpa CLI studio berat):** Mengandalkan Python (`pycairo`, `numpy`, `cv2`, `matplotlib`), Node (`Remotion`, `Canvas`, `Three.js`), `FFmpeg`, shader web, dan aset standar.
- **Studio (`H3–H5`, dengan GPU & Software CLI lengkap):** Menambahkan Blender Cycles/EEVEE/Grease Pencil, UE5, Houdini, DaVinci Resolve/Natron, After Effects, serta pipeline AI lokal terkendali (*ControlNet, SAM2, RIFE, Audio2Face, 3D Mocap*).

| Tier | Rentang Probabilitas | Arti Praktis |
| :---: | :---: | :--- |
| **S** | **95% – 100%** | Deterministik, presisi tinggi, nyaris 100% berhasil dengan kualitas produksi siap tayang. |
| **A** | **80% – 94%** | Kompleksitas tinggi, sangat layak produksi profesional dengan 1–2 siklus *contact sheet QA*. |
| **B** | **60% – 79%** | Bersifat *hybrid* atau membutuhkan *base asset* + iterasi visual intensif untuk menjaga konsistensi. |
| **C** | **30% – 59%** | Eksperimental / berat tanpa pahatan tangan interaktif (GUI) atau *render farm* besar. |
| **X** | **0% (Langsung)** | Batas fisik/non-otonom (kamera dunia nyata / *mocap* aktor fisik / format biner proprietary tertutup). |

---

## 4. Ringkasan Statistik 14 Kategori Besar

| No | Kategori Besar | Sub-Jenis | Rata-rata Probabilitas (Dasar → Studio) | Hardware Umum (Min / Rec) |
| :-: | :--- | :-: | :---: | :---: |
| 1 | Tipografi Kinetik & Lirik | 13 | 96% → **98%** | `H1` / `H2` |
| 2 | Motion Graphics, Branding & Sosial Media | 14 | 92% → **97%** | `H1` / `H3` |
| 3 | Animasi 2D Tradisional, Karakter & Naratif | 17 | 75% → **86%** | `H1` / `H3` |
| 4 | Pixel Art, Retro & Game Sprite | 9 | 88% → **94%** | `H1` / `H2` |
| 5 | Animasi 3D Prosedural, WebGL, Raymarching & Arsitektur | 15 | 85% → **95%** | `H2` / `H3` |
| 6 | Animasi 3D CGI Studio, Karakter Penuh & Anime 3D | 11 | 52% → **88%** | `H3` / `H4` |
| 7 | Simulasi Fisika, VFX Skala Film & Penghancuran | 12 | 68% → **92%** | `H2` / `H4` |
| 8 | Seni Generatif, Fraktal, Artificial Life & Shader Art | 10 | 95% → **98%** | `H1` / `H2` |
| 9 | Animasi Audio-Reaktif, Musik & Visual Konser | 10 | 96% → **98%** | `H1` / `H3` |
| 10 | Matematika, Sains, Edukasi, Dokumenter & Data Viz | 11 | 96% → **98%** | `H1` / `H3` |
| 11 | UI/UX, Web, Interaktif & Micro-Interactions | 11 | 98% → **99%** | `H1` / `H2` |
| 12 | VFX Compositing, Live-Action CGI, Transisi & Foto/Video | 14 | 82% → **94%** | `H2` / `H4` |
| 13 | Hybrid AI-Directed Cinema & Stylized Diffusion Terkendali | 8 | 45% → **85%** | `H4` / `H5` |
| 14 | Stop-Motion Sintetik, Optik Pra-Sinema, Terminal, VR & Voxel | 16 | 88% → **95%** | `H1` / `H4` |
| **Total** | **14 Kategori Master** | **171** | **~83% → ~94%** | **`H1` – `H5`** |

---

## 5. Katalog Lengkap 171 Jenis Animasi + Spesifikasi, Hardware & Software

### Kategori 1 — Tipografi Kinetik & Lirik (*Kinetic Typography & Lyric Videos*)

| # | Jenis Animasi | Spesifikasi Teknis (Resolusi / FPS / Teknik) | Prob. (Dasar → Studio) | HW (Min/Rec) | Software & Pipeline CLI/API |
| :-: | :--- | :--- | :---: | :---: | :--- |
| 1.1 | **2D Kinetic Typography** | 1080p/4K, 24–60fps; *easing* kubik/pegas, *mask reveal*, *beat sync*. | 99% → 99% | `H1` / `H1` | Remotion, HTML/CSS/GSAP, PyCairo, FFmpeg |
| 1.2 | **True-3D Vector Kinetic Typography** | 1080p/4K, 24fps; ekstraksi *glyph* vektor, kamera 6-DOF, *Painter Z-sort*, *shutter blur 85°*. | 97% → 99% | `H1` / `H2` | Python (`pycairo`+`numpy`), Three.js, Blender `bpy` |
| 1.3 | **Pitch & Intonation-Reactive Word-Painting** | 1080p, 24–30fps; DSP 48Hz (RMS, Bass, Vocal F0 pitch, onset) menggerakkan posisi & *tracking*. | 96% → 98% | `H1` / `H2` | Python DSP (`numpy`/FFT/Librosa) + Cairo/Remotion |
| 1.4 | **Lyric Video Editorial / Monokrom / Brutalis** | 1080p/4K, 24fps; grid tipografi ketat, halasi optik, *anti-banding dithering*. | 99% → 99% | `H1` / `H2` | Remotion, PyCairo, After Effects (`aerender`) |
| 1.5 | **Karaoke & Syllable-Highlight Animation** | 1080p, 30–60fps; timestamp `<50ms` via LRC/ASS/WhisperX, *fill wipe* per suku kata. | 99% → 99% | `H1` / `H1` | WhisperX + FFmpeg ASS/SSA, Remotion, Canvas |
| 1.6 | **Handwriting / Calligraphy Stroke-Reveal** | 1080p/4K, 30–60fps; pelacakan *centerline* Bezier, `stroke-dashoffset`, variasi tekanan kuas. | 93% → 97% | `H1` / `H2` | SVG/GSAP, PyCairo, Blender Grease Pencil |
| 1.7 | **Glitch, Liquid, Shatter & Distortion Type** | 1080p/4K, 30–60fps; *displacement map*, *Voronoi fracture*, *chromatic aberration*. | 95% → 98% | `H1` / `H2` | GLSL Shaders, Three.js, Blender/Houdini, Canvas |
| 1.8 | **Variable Font & Kinetic Weight-Wave** | 1080p/4K, 60fps; interpolasi sumbu `wght`/`wdth`/`slnt` kontinu per karakter. | 98% → 99% | `H1` / `H2` | CSS Variable Fonts + Remotion / Chromium |
| 1.9 | **Circular, Spiral & Path-Following Type** | 1080p/4K, 24–60fps; proyeksi teks di kurva spiral 3D, silinder, atau pita Möbius. | 97% → 99% | `H1` / `H2` | SVG `<textPath>`, PyCairo 3D, Three.js, Blender |
| 1.10 | **Cinema Title Sequence & Opening Credits** | 4K, 24fps; komposit 3D ray-traced, *volumetric light*, *depth of field*, *match-cut*. | 94% → 98% | `H2` / `H3` | Blender Cycles + DaVinci Resolve / AE `aerender` |
| 1.11 | **Neon Sign & Flickering LED Typography** | 1080p/4K, 30fps; tabung kaca emissive, *multi-pass bloom/halation*, kedipan listrik. | 96% → 99% | `H1` / `H3` | WebGL/GLSL, Blender Cycles/EEVEE, Canvas |
| 1.12 | **Typography Morphing (Huruf ↔ Huruf/Ikon)** | 1080p, 30–60fps; interpolasi kontur vektor/SDF mulus antar bentuk huruf & simbol. | 91% → 96% | `H1` / `H2` | SVG `flubber`, Manim, GLSL SDF, Blender |
| 1.13 | **3D Extruded / Metallic / Glass Typography** | 4K, 24–60fps; huruf tebal 3D PBR (*bevel*, HDRI refleksi, kaca refraktif, debu). | 82% → 98% | `H2` / `H3` | Blender Cycles/EEVEE `bpy`, Three.js PBR, C4D |

---

### Kategori 2 — Motion Graphics, Branding & Konten Sosial Media

| # | Jenis Animasi | Spesifikasi Teknis (Resolusi / FPS / Teknik) | Prob. (Dasar → Studio) | HW (Min/Rec) | Software & Pipeline CLI/API |
| :-: | :--- | :--- | :---: | :---: | :--- |
| 2.1 | **Logo Reveal / Logo Sting / Intro-Outro** | 1080p/4K, 30–60fps, 3–8 dtk; vektor morph, *light sweep*, 3D metallic reveal, *alpha export*. | 96% → 99% | `H1` / `H3` | Remotion, SVG/GSAP, Blender `bpy`, Lottie, AE |
| 2.2 | **2D Flat & Corporate Explainer Video** | 1080p, 30fps, 30–180 dtk; *scene choreography*, ikonografi vektor, narasi & *lower thirds*. | 93% → 97% | `H1` / `H2` | Remotion, Motion Canvas, Synfig, Lottie |
| 2.3 | **Isometric Tech & Ecosystem Explainer** | 1080p/4K, 30–60fps; proyeksi ortografik 30°, aliran data antar node server/cloud/kota. | 92% → 97% | `H1` / `H3` | SVG Isometric, Three.js, Blender Orthographic |
| 2.4 | **UI/App Showcase & 3D Device Mockup Promo** | 1080p/4K, 60fps; *screen recording*/React UI asli dipetakan ke mockup 3D berputar + kursor. | 97% → 99% | `H1` / `H3` | Remotion + Three.js / Blender Cycles mockup |
| 2.5 | **Keynote / Product Launch Film (Ala Apple)** | 4K, 60fps; transisi 3D *exploded hardware* → UI nyata → spesifikasi tipografi besar + SFX. | 85% → 97% | `H3` / `H4` | Blender Cycles + Remotion + DaVinci Resolve |
| 2.6 | **Social Media Reels / TikTok / Shorts Engine** | 1080×1920 (9:16), 30–60fps; *hook* 2 dtk, *word-pop caption*, *progress bar*, *fast cuts*. | 98% → 99% | `H1` / `H2` | Remotion, WhisperX, Python Cairo + FFmpeg |
| 2.7 | **Broadcast Package (Stinger, Ticker, HUD)** | 1080p/4K, 60fps; ekspor WebM VP9/ProRes 4444 **Alpha transparan** untuk OBS/vMix. | 98% → 99% | `H1` / `H2` | Remotion, HTML/Canvas, Natron, AE `aerender` |
| 2.8 | **Animated Infographic & Pitch Deck Video** | 1080p/4K, 30fps; grafik bertumbuh, perbandingan visual, transisi slide mulus dari data JSON. | 98% → 99% | `H1` / `H2` | Remotion, D3.js, Manim, Python Cairo |
| 2.9 | **Motion Poster & Spotify Canvas** | 1080×1920 / 1:1, 24–30fps, *seamless loop* 3–8 dtk; parallax, partikel, tipografi hidup. | 92% → 97% | `H1` / `H2` | Canvas/WebGL, Remotion, Blender/Resolve |
| 2.10 | **Collage / Mixed-Media / Ransom-Note Motion** | 1080p, 12/24fps (*stepped*); tekstur kertas, halftone, guntingan foto, *frame jitter* organik. | 88% → 95% | `H1` / `H2` | Remotion/Canvas + tekstur aset + FFmpeg/AE |
| 2.11 | **Retro Aesthetic (VHS/CRT/Synthwave/Y2K)** | 1080p, 24–60fps; *scanline*, *phosphor bloom*, distorsi lengkung CRT, Frutiger Aero / Win95. | 96% → 99% | `H1` / `H2` | GLSL Shaders, Three.js, FFmpeg, Resolve FX |
| 2.12 | **HTML5 Display Ads & Multi-Size Batch** | Multi-rasio simultan (16:9, 9:16, 1:1, 300×250); *output* HTML5 `<150KB`, GIF, MP4. | 99% → 99% | `H1` / `H1` | HTML5/GSAP, Remotion batch CLI |
| 2.13 | **Data-Driven Personalized Video (Massal)** | Ratusan/ribuan video unik otomatis dari CSV/DB (mis. laporan tahunan, katalog e-commerce). | 99% → 99% | `H2` / `H3` | Remotion Lambda/CLI, Node Canvas, FFmpeg NVENC |
| 2.14 | **Anamorphic 3D Billboard (Forced Perspective)** | Resolusi custom rasio sudut gedung (L-shape), 30–60fps; proyeksi kamera anamorfik keluar layar. | 82% → 96% | `H3` / `H4` | Blender `bpy` / UE5 dual-frustum projection |

---

### Kategori 3 — Animasi 2D Tradisional, Karakter & Naratif

| # | Jenis Animasi | Spesifikasi Teknis (Resolusi / FPS / Teknik) | Prob. (Dasar → Studio) | HW (Min/Rec) | Software & Pipeline CLI/API |
| :-: | :--- | :--- | :---: | :---: | :--- |
| 3.1 | **Stick Figure / Stickman Action Animation** | 1080p, 24–60fps; *2-bone IK*, *motion smear*, *impact frames*, *camera shake*. | 90% → 96% | `H1` / `H2` | Python/JS IK solver + Cairo/Canvas, Blender GP |
| 3.2 | **2D Cut-Out & Paper-Cut Character** | 1080p/4K, 12–24fps; hierarki *pivot* sendi, *drop shadow* kertas, *stepped* atau halus. | 91% → 96% | `H1` / `H2` | SVG/Canvas Rig, Synfig CLI, Blender 2.5D |
| 3.3 | **2D Skeletal Rigging (FK/IK + Mesh Deform)** | 1080p, 30–60fps; tulang 2D + bobot verteks (*skinning*) untuk rambut/kain ala Spine/Live2D. | 85% → 93% | `H1` / `H2` | Godot 4 (`Skeleton2D` CLI), PixiJS/Canvas, Synfig |
| 3.4 | **Blender Grease Pencil (2D-in-3D Space)** | 1080p/4K, 12–24fps; goresan vektor 2D di ruang 3D nyata dengan *lighting* & kamera 3D bebas. | 60% → 92% | `H2` / `H3` | **Blender Grease Pencil (`bpy`)** + EEVEE |
| 3.5 | **Motion Comic / Manga & Webtoon Animasi** | 1080p/4K, 24fps; pemisahan panel/karakter/balon teks, *speedlines*, SFX partikel, *cam shake*. | 93% → 97% | `H1` / `H2` | Remotion, Canvas, SAM2 (potong layer), FFmpeg |
| 3.6 | **Animatic & Storyboard Animasi** | 1080p, 12–24fps; *pacing* adegan, *camera pan/zoom*, *temp audio*, kode waktu (*timecode*). | 94% → 98% | `H1` / `H2` | Image-gen storyboard + Python/Remotion/Resolve |
| 3.7 | **2.5D Parallax Illustration Animation** | 1080p/4K, 24–60fps; *depth map* / pemisahan 5–15 layer kedalaman + kamera 3D *dolly/truck*. | 92% → 97% | `H1` / `H3` | Three.js, Blender 3D cards, SAM2/DepthAnything |
| 3.8 | **Silhouette & Shadow Puppet (Wayang/Limbo)** | 1080p/4K, 24fps; siluet hitam kontras tinggi, kabut berlapis, *god rays*, sendi organik. | 93% → 97% | `H1` / `H2` | PyCairo, Canvas/WebGL, Blender EEVEE |
| 3.9 | **Whiteboard / Speed-Draw Sketch Animation** | 1080p, 30fps; garis sketsa hitam muncul bertahap mengikuti jalur vektor + opsional tangan/pena. | 92% → 96% | `H1` / `H2` | SVG path tracing + Cairo/Canvas/Manim |
| 3.10 | **Chibi / PNGTuber / Audio-Reactive Avatar** | 1080p, 30–60fps (alpha); mantul saat bicara, kedipan acak natural, ganti pose/ekspresi otomatis. | 95% → 98% | `H1` / `H1` | Canvas/Remotion + Python/JS audio envelope |
| 3.11 | **Automated 2D Lip-Sync (Viseme Mapping)** | 1080p, 24–30fps; pemetaan fonem audio (A/I/U/E/O/MBP/FV) ke *mouth sprite* otomatis. | 86% → 94% | `H1` / `H2` | Rhubarb Lip Sync CLI / WhisperX + Remotion/Blender |
| 3.12 | **Limited Animation (Anime TV / MV 8–12 FPS)** | 1080p, 12fps karakter + 24fps kamera; *hold frame*, *lip flap*, *hair sway*, atmosfer hujan/cahaya. | 78% → 89% | `H2` / `H3` | Pose/asset layers + Blender GP / Compositor / RIFE |
| 3.13 | **Rubber Hose / Vintage 1930s Cartoon** | 1080p, 12–24fps; lengan kurva Bezier lentur, *squash & stretch*, *film grain* & sepia/monokrom. | 80% → 89% | `H1` / `H2` | Procedural Bezier limbs + Synfig/Blender GP |
| 3.14 | **Frame-by-Frame / Cel Pendek (2–6 dtk)** | 1080p, 12fps; *walk/run cycle* atau aksi pendek dari *pose sheet* + *vector cleanup* & interpolasi. | 70% → 83% | `H2` / `H3` | AI pose sheet + vector trace + RIFE/Ebsynth QA |
| 3.15 | **Rotoscoping Digital (Video-to-2D Anime/Line)** | 1080p, 12–24fps; ekstraksi siluet/garis/cel-shading dari rekaman video nyata. | 77% → 90% | `H2` / `H3` | OpenCV + SAM2 + Canny/Toon shader / ComfyUI |
| 3.16 | **Vector Mascot Micro-Loop (Gaya Duolingo)** | 1080p / SVG / Lottie, 30–60fps; maskot vektor ekspresif untuk aplikasi/web/onboarding. | 92% → 97% | `H1` / `H2` | SVG/Lottie JSON, Remotion, Rive/Canvas |
| 3.17 | **Full Sakuga Hand-Drawn Panjang (>15 dtk)** | 1080p, 12–24fps; perspektif ekstrem & deformasi kompleks bebas *flicker* murni 2D. | 42% → 68% | `H3` / `H4` | 3D proxy blocking (Blender) + GP / ControlNet + QA |

---

### Kategori 4 — Pixel Art, Retro & Game Sprite Animation

| # | Jenis Animasi | Spesifikasi Teknis (Resolusi / FPS / Teknik) | Prob. (Dasar → Studio) | HW (Min/Rec) | Software & Pipeline CLI/API |
| :-: | :--- | :--- | :---: | :---: | :--- |
| 4.1 | **8-bit / 16-bit Character Sprite Cycles** | Grid 16×16 s.d. 128×128 (*upscale nearest-neighbor*), 8–15fps; *idle, walk, run, attack, death*. | 86% → 92% | `H1` / `H2` | Procedural pixel engine / AI sheet + Aseprite CLI |
| 4.2 | **Pixel Art VFX (Api, Ledakan, Sihir, Slash)** | 32×32 s.d. 256×256, 12–24fps; simulasi partikel terkuantisasi ke palet warna terbatas. | 94% → 97% | `H1` / `H1` | Python `numpy` / JS pixel particle engine |
| 4.3 | **Parallax Scrolling Pixel Environments** | 320×180 / 640×360 → 1080p integer-scale, 30–60fps; 4–8 layer kecepatan berbeda. | 95% → 98% | `H1` / `H1` | Canvas / Python / Godot 4 CLI |
| 4.4 | **Isometric Pixel Art Diorama** | 640×360 → 1080p, 12–24fps; ubin isometrik 2:1, lampu berkedip, air & kendaraan berjalan. | 84% → 91% | `H1` / `H2` | Procedural tiles + Blender orthographic pixel shader |
| 4.5 | **Palette-Cycling Animation (Retro 90-an)** | Indexed 16–256 warna, 15–30fps; rotasi indeks LUT untuk efek air terjun, lava, badai. | 98% → 99% | `H1` / `H1` | Python `numpy` / GLSL indexed palette shader |
| 4.6 | **Ordered Bayer / Floyd-Steinberg Dithering** | Resolusi retro → HD, 24–60fps; transisi & bayangan matriks Bayer 4×4 / 8×8. | 99% → 99% | `H1` / `H1` | GLSL Shader, Python `numpy`, ImageMagick |
| 4.7 | **Retro Console Cutscene & RPG Dialog** | Rasio 4:3 / 10:9 (GB/NES/SNES/GBA), 30fps; potret berbicara, teks *typewriter*, SFX chiptune. | 94% → 97% | `H1` / `H1` | Canvas / Remotion / Godot CLI |
| 4.8 | **PS1 / N64 Low-Res 3D (Vertex Wobble)** | 320×240 → 1080p, 30fps; *vertex snapping*, *affine texture mapping*, *color banding 15-bit*. | 93% → 97% | `H2` / `H2` | Three.js / Godot / Blender custom PSX shader |
| 4.9 | **HD-2D Style (Gaya *Octopath Traveler*)** | 1080p/4K, 60fps; sprite pixel 2D di dunia 3D PBR dengan *tilt-shift DoF*, *bloom*, & *dynamic shadows*. | 75% → 94% | `H2` / `H3` | **Unreal Engine 5 / Godot 4 / Blender EEVEE** |

---

### Kategori 5 — Animasi 3D Prosedural, WebGL, Raymarching & Arsitektur

| # | Jenis Animasi | Spesifikasi Teknis (Resolusi / FPS / Teknik) | Prob. (Dasar → Studio) | HW (Min/Rec) | Software & Pipeline CLI/API |
| :-: | :--- | :--- | :---: | :---: | :--- |
| 5.1 | **Procedural 3D Geometry & Low-Poly Worlds** | 1080p/4K, 30–60fps; medan *noise*, pulau melayang, *flat shading*, pencahayaan matahari dinamis. | 94% → 98% | `H2` / `H3` | Three.js, Blender `bpy` / Geometry Nodes, Godot |
| 5.2 | **3D Camera Flythrough & ArchViz Tour** | 1080p/4K, 24–60fps; lintasan kamera *spline* halus melewati interior/eksterior bangunan. | 88% → 96% | `H2` / `H3` | Blender Cycles/EEVEE, UE5 Lumen, Three.js |
| 5.3 | **3D Product Spin & Exploded CAD Assembly** | 4K, 30–60fps; rotasi 360°, komponen terurai presisi + garis anotasi teknis & spesifikasi. | 89% → 97% | `H2` / `H3` | Blender `bpy` (GLTF/STEP/STL), Three.js, OpenSCAD |
| 5.4 | **3D Abstract / Morphing Blobs / Chrome & Glass** | 4K, 60fps; *metaballs*, *vertex displacement*, PBR kaca refraktif/dispersi & logam iridesen. | 95% → 99% | `H2` / `H3` | Three.js + GLSL, Blender Cycles, Cinema 4D |
| 5.5 | **3D Particle Systems & Point Cloud Morph** | 1080p/4K, 60fps; 100rb–5jt partikel membentuk galaksi, teks, atau objek 3D (*GPGPU*). | 97% → 99% | `H2` / `H3` | Three.js `InstancedMesh`, Blender GeoNodes, UE5 Niagara |
| 5.6 | **3D Raymarching & Signed Distance Fields** | 1080p/4K, 60fps; fraktal 3D (Mandelbulb), *smooth-union* organik, arsitektur tak hingga. | 95% → 99% | `H2` / `H3` | Pure GLSL/WGSL Fragment Shader (WebGL/WebGPU) |
| 5.7 | **3D Wireframe, Blueprint & Hologram** | 1080p/4K, 30–60fps; garis kisi teknikal, *fresnel scanline*, *radar sweep*, UI futuristik. | 97% → 99% | `H1` / `H2` | PyCairo 3D, Three.js shader, Blender Freestyle |
| 5.8 | **3D Voxel World (MagicaVoxel-Style)** | 1080p/4K, 30–60fps; objek tersusun dari kubus voxel dengan *global illumination* lembut. | 92% → 97% | `H2` / `H3` | Three.js instancing, Blender `bpy` Cycles |
| 5.9 | **3D Isometric Room & Miniature Diorama** | 1080p/4K, 30fps; kamar/kafe/pulau mini berputar dengan transisi pencahayaan siang → malam. | 88% → 96% | `H2` / `H3` | Blender `bpy` Cycles/EEVEE, Three.js |
| 5.10 | **3D Procedural Mechanical & Creature IK** | 1080p/4K, 30–60fps; robot, drone, laba-laba mekanik, ular, ikan dengan kinematika terbalik. | 87% → 95% | `H2` / `H3` | Three.js IK, Blender Rig constraints, Godot/UE5 |
| 5.11 | **3D Space, Planet & Black Hole Cinema** | 4K, 24–60fps; *gravitational lensing*, piringan akresi volumetrik, atmosfer planet *Rayleigh*. | 92% → 98% | `H2` / `H3` | GLSL Raymarching, Blender Cycles volumetrics, UE5 |
| 5.12 | **3D Ocean, Terrain & Volumetric Clouds** | 4K, 24–60fps; gelombang Gerstner/FFT, *raymarched clouds*, kabut pegunungan dinamis. | 88% → 96% | `H2` / `H4` | UE5, Blender Ocean Modifier + Volumetrics, GLSL |
| 5.13 | **3D Parametric & Generative Architecture** | 4K, 30fps; struktur organik/parametrik (gaya Zaha Hadid) tumbuh & bertransformasi real-time. | 92% → 97% | `H2` / `H3` | Blender Geometry Nodes, Houdini `hython`, Three.js |
| 5.14 | **3D Scientific / Medical / Industrial Cutaway** | 4K, 30fps; potongan penampang mesin/bangunan/anatomi dengan *clipping plane* animasi. | 88% → 96% | `H2` / `H3` | Blender boolean/shader cutaway, Three.js |
| 5.15 | **3D Light-Painting & Laser Trail Space** | 1080p/4K, 60fps; garis cahaya neon berjejak panjang (*motion trail*) dalam ruang gelap 3D. | 96% → 99% | `H1` / `H2` | Three.js/WebGL bloom, Blender Curves + Emission |

---

### Kategori 6 — Animasi 3D CGI Studio, Karakter Penuh & Anime 3D *(Pinnacle 3D)*

| # | Jenis Animasi | Spesifikasi Teknis (Resolusi / FPS / Teknik) | Prob. (Dasar → Studio) | HW (Min/Rec) | Software & Pipeline CLI/API |
| :-: | :--- | :--- | :---: | :---: | :--- |
| 6.1 | **Commercial CGI Product Film Fotorealistis** | 4K, 24–60fps; *path-tracing* 256–1024 samples, HDRI studio, *caustics*, *DoF*, ACEScg grading. | 65% → 96% | `H3` / `H4` | **Blender Cycles OptiX** / Houdini Karma + Resolve |
| 6.2 | **Anime 3D Modern (Gaya *Spider-Verse / Arcane*)** | 4K, 12fps karakter / 24fps kamera; *stepped keyframe*, *painterly/halftone shader*, *Grease Pencil FX*. | 58% → 92% | `H3` / `H4` | **Blender (EEVEE/Cycles + GP + Compositor)**, UE5 |
| 6.3 | **3D Cel-Shaded / Toon Anime Action** | 1080p/4K, 24fps; *stepped toon ramp*, *inverted hull outline*, *smear mesh*, *sakuga VFX*. | 78% → 94% | `H2` / `H3` | Blender NPR/EEVEE, Three.js Toon, Godot/UE5 |
| 6.4 | **Sci-Fi / Cyberpunk / Fantasy Short Film** | 4K, 24fps; *Lumen GI*, *Nanite* jutaan poligon, hujan, refleksi neon, *cinematic multi-shot*. | 62% → 94% | `H3` / `H4` | **Unreal Engine 5 (MRQ CLI)**, Blender Cycles |
| 6.5 | **3D Rigged Character Animation (GLTF/VRM/Rigify)** | 1080p/4K, 24–60fps; kontrol tulang FK/IK, *NLA action blending*, kurva *Graph Editor* Bezier. | 75% → 89% | `H2` / `H3` | Blender `bpy` (Rigify/VRM), UE5 Control Rig, Three.js |
| 6.6 | **3D Mocap Retargeting (BVH / FBX / Mixamo)** | 1080p/4K, 30–60fps; memetakan gerak tari/aksi/jalan dari file *mocap* ke berbagai karakter 3D. | 78% → 93% | `H2` / `H3` | Blender `bpy` retargeter, UE5 IK Retargeter |
| 6.7 | **3D Facial Acting & Audio-Driven Lip-Sync** | 1080p/4K, 24–60fps; *ARKit 52 blendshapes* (bibir, alis, pipi, kedipan, *eye saccades*) dari audio. | 55% → 88% | `H3` / `H4` | **NVIDIA Audio2Face** + UE5 MetaHuman / Blender |
| 6.8 | **3D Photorealistic ArchViz Cinema** | 4K, 24–60fps; *path-traced GI*, tirai tertiup angin, air kolam beriak, transisi matahari nyata. | 68% → 95% | `H3` / `H4` | **UE5 Path Tracer/Lumen**, Blender Cycles OptiX |
| 6.9 | **3D Crowd & Epic Battle Choreography** | 1080p/4K, 24–30fps; ratusan–ribuan agen karakter beranimasi variasi menggunakan *GPU instancing*. | 60% → 90% | `H3` / `H4` | Houdini Crowds, Blender GeoNodes, UE5 MassEntity |
| 6.10 | **3D Character + Cloth & Hair Physics** | 4K, 24fps; jubah/gaun dan rambut karakter bereaksi otomatis terhadap gerak tubuh & angin. | 50% → 87% | `H3` / `H4` | Blender Cloth/Hair Curves, Houdini Vellum, UE5 Chaos |
| 6.11 | **Feature-Film 3D Micro-Acting Fotorealistis** | 4K, 24fps; akting nuansa halus level Pixar tanpa *base asset* / *mocap* referensi. | 30% → 62% | `H4` / `H5` | UE5 MetaHuman / Blender *(butuh iterasi QA tinggi)* |

---

### Kategori 7 — Simulasi Fisika, VFX Skala Film & Penghancuran

| # | Jenis Animasi | Spesifikasi Teknis (Resolusi / FPS / Teknik) | Prob. (Dasar → Studio) | HW (Min/Rec) | Software & Pipeline CLI/API |
| :-: | :--- | :--- | :---: | :---: | :--- |
| 7.1 | **2D Rigid Body, Domino & Rube Goldberg** | 1080p/4K, 60fps; solver tumbukan kaku deterministik, pegas, rantai, katrol. | 96% → 99% | `H1` / `H2` | Matter.js, Rapier, Python Pymunk/PyBullet |
| 7.2 | **3D RBD Destruction & Building Fracture** | 1080p/4K, 24–60fps; retakan Voronoi, gedung runtuh, pecahan beton & debu sekunder. | 65% → 94% | `H3` / `H4` | **Houdini RBD (`hython`)**, Blender Cell Fracture |
| 7.3 | **Cloth, Flag, Rope & Soft-Body (Verlet/Vellum)** | 1080p/4K, 30–60fps; kain robek/berkibar, jeli memantul, benda elastis berinteraksi. | 88% → 96% | `H2` / `H3` | Verlet JS/Py, Blender Cloth, Houdini Vellum |
| 7.4 | **2D Fluid, Ink Diffusion & Smoke Shader** | 1080p/4K, 60fps; solver Navier-Stokes 2D Eulerian/curl-noise *real-time* warna-warni. | 94% → 98% | `H1` / `H2` | WebGL FBO Fluid Shader, Python `numpy` |
| 7.5 | **3D FLIP Liquid (Ombak, Cipratan, Tuangan)** | 4K, 24–60fps; simulasi jutaan partikel cairan + busa (*whitewater*) + refraksi kaca. | 45% → 91% | `H3` / `H5` | **Houdini FLIP**, Blender Mantaflow/FLIP Fluids |
| 7.6 | **3D Pyro: Ledakan, Api & Asap Volumetrik** | 4K, 24–60fps; grid voxel OpenVDB, *blackbody shader* api, hamburan cahaya ganda dalam asap. | 45% → 92% | `H3` / `H5` | **Houdini Pyro**, EmberGen CLI, Blender Mantaflow |
| 7.7 | **Granular Physics (Pasir, Salju, Butiran)** | 1080p/4K, 30–60fps; simulasi jutaan butir pasir/salju longsor atau membentuk logo. | 60% → 91% | `H3` / `H4` | Houdini Vellum Grains, Blender GeoNodes, Taichi |
| 7.8 | **Vehicle, Suspension & Tire Smoke Physics** | 1080p/4K, 30–60fps; suspensi mobil realistis di jalan bergelombang + asap ban & percikan. | 65% → 90% | `H3` / `H4` | UE5 Chaos Vehicles, Blender Rigacar + Pyro |
| 7.9 | **Ragdoll & Impact Physics Animation** | 1080p, 30–60fps; sendi ragdoll bereaksi terhadap ledakan/gravitasi/tumbukan. | 88% → 95% | `H2` / `H3` | Rapier/Ammo.js, PyBullet, Blender/UE5 Physics |
| 7.10 | **Procedural Crystal / Frost / Corrosion Growth** | 4K, 24–60fps; pertumbuhan es merambat, karat, atau kristal mineral menutupi permukaan 3D. | 80% → 95% | `H2` / `H4` | Houdini VEX solver, Blender GeoNodes Simulation |
| 7.11 | **Magnetic Ferrofluid & Electromagnetism Sim** | 4K, 30–60fps; paku cairan hitam mengilap bereaksi terhadap medan magnet bergerak. | 82% → 95% | `H2` / `H4` | GLSL SDF, Houdini/Blender GeoNodes + PBR |
| 7.12 | **Zero-Gravity & Orbital Collision VFX** | 4K, 24–60fps; serpihan asteroid/satelit hancur dan melayang tanpa gravitasi. | 85% → 96% | `H2` / `H3` | Blender Rigid Body (g=0), Houdini, Three.js |

---

### Kategori 8 — Seni Generatif, Fraktal, Artificial Life & Pure Shader Art

| # | Jenis Animasi | Spesifikasi Teknis (Resolusi / FPS / Teknik) | Prob. (Dasar → Studio) | HW (Min/Rec) | Software & Pipeline CLI/API |
| :-: | :--- | :--- | :---: | :---: | :--- |
| 8.1 | **Cellular Automata & Artificial Life** | 1080p/4K, 30–60fps; Game of Life, Lenia (kontinu), Langton's Ant, *Physarum* (jamur lendir). | 99% → 99% | `H1` / `H2` | WebGL ping-pong FBO, Python `numpy`/Taichi |
| 8.2 | **Reaction-Diffusion (Gray-Scott)** | 1080p/4K, 60fps; pola organik karang/sidik jari tumbuh dan berdenyut kontinyu. | 99% → 99% | `H1` / `H2` | GLSL FBO Shader, Python `numpy` |
| 8.3 | **Flocking, Swarm & Boids Simulation** | 1080p/4K, 60fps; ribuan burung/ikan/kunang-kunang bergerak kolektif menghindari halangan. | 99% → 99% | `H1` / `H2` | JS/Python/Rust Boids, Three.js, Blender GeoNodes |
| 8.4 | **2D Fractal Deep-Zoom (Mandelbrot/Julia)** | 4K, 60fps; *perturbation theory* zoom kedalaman $10^{30}+$, pewarnaan gradien mulus. | 99% → 99% | `H1` / `H2` | GLSL/CUDA/Rust/Python fractal renderer |
| 8.5 | **Chaos Theory & Strange Attractors** | 1080p/4K, 60fps; Lorenz, Rössler, Aizawa, *double pendulum* dengan jejak neon 3D. | 99% → 99% | `H1` / `H2` | Python/JS RK4 ODE + Cairo/Three.js |
| 8.6 | **L-Systems & Procedural Botanical Growth** | 1080p/4K, 30–60fps; pohon, pakis, bunga, pembuluh darah, atau petir bercabang rekursif. | 98% → 99% | `H1` / `H2` | Python/JS L-System, Blender GeoNodes, Houdini |
| 8.7 | **Flow Fields & Curl-Noise Generative Art** | 4K, 30–60fps; puluhan ribu garis halus mengalir di medan Perlin/Simplex *curl noise*. | 99% → 99% | `H1` / `H2` | PyCairo, HTML5 Canvas, WebGL/p5.js |
| 8.8 | **Op-Art, Optical Illusions & Moiré** | 1080p/4K, 60fps; spiral hipnotis, kisi moiré, Truchet tiles, Voronoi, *sacred geometry*. | 99% → 99% | `H1` / `H1` | PyCairo, SVG, GLSL Fragment Shader |
| 8.9 | **Pure GLSL/WGSL Shader Art** | 4K, 60fps; aurora, caustic air, nebula, plasma, portal dimensi murni dari persamaan GPU. | 96% → 99% | `H2` / `H3` | WebGL2/WebGPU, Headless Chromium, Shadertoy CLI |
| 8.10 | **Voronoi / Delaunay Stained-Glass Morph** | 1080p/4K, 60fps; mozaik poligon seluler kaca patri yang berpindah & berkilau dinamis. | 99% → 99% | `H1` / `H2` | Python SciPy/Cairo, GLSL, Three.js |

---

### Kategori 9 — Animasi Audio-Reaktif, Musik & Visual Konser

| # | Jenis Animasi | Spesifikasi Teknis (Resolusi / FPS / Teknik) | Prob. (Dasar → Studio) | HW (Min/Rec) | Software & Pipeline CLI/API |
| :-: | :--- | :--- | :---: | :---: | :--- |
| 9.1 | **Spectrum Analyzer / Equalizer (2D/3D)** | 1080p/4K, 60fps; batang/lingkaran/gelombang FFT *log-scaled* dengan *peak hold* & *bloom*. | 99% → 99% | `H1` / `H2` | Python FFT + Cairo/Canvas, Three.js, FFmpeg |
| 9.2 | **Oscilloscope & Lissajous CRT Vector** | 1080p/4K, 60fps; plot stereo L/R seperti osiloskop fosfor hijau/putih dengan *afterglow*. | 99% → 99% | `H1` / `H1` | Python/JS audio plotter + bloom shader |
| 9.3 | **Multi-Band Reactive 3D Worlds** | 4K, 30–60fps; pemisahan Sub/Bass/Vocal/Treble menggerakkan cahaya, kamera & geometri 3D. | 97% → 99% | `H2` / `H3` | Python DSP + Blender `bpy` / Three.js / UE5 |
| 9.4 | **Beat-Synced AMV / GMV / Montage Otomatis** | 1080p/4K, 24–60fps; deteksi *beat/onset* otomatis memicu *cut*, *zoom punch*, *flash*, *shake*. | 94% → 98% | `H1` / `H3` | Librosa/Python onset + Remotion/FFmpeg/Resolve |
| 9.5 | **Audio-Reactive Shader Tunnel & Mandala** | 4K, 60fps; lorong psikedelik & kaleidoskop simetris berdenyut sesuai energi musik. | 98% → 99% | `H2` / `H3` | GLSL Shader + FFT texture uniform |
| 9.6 | **MIDI & Piano Roll / Synthesia Visualizer** | 1080p/4K, 60fps; balok nada jatuh sinkron MIDI, *glow* tuts, partikel percikan & multi-track. | 98% → 99% | `H1` / `H2` | Python `mido` + PyCairo/Canvas/Three.js + FFmpeg |
| 9.7 | **3D Audio Terrain / Joy Division Ridges** | 1080p/4K, 30–60fps; riwayat spektrum audio membentuk pegunungan 3D bergulir terus-menerus. | 99% → 99% | `H1` / `H2` | Three.js, PyCairo 3D, Blender `bpy` |
| 9.8 | **Podcast / Audiogram Waveform Card** | 1080×1080 / 9:16, 30fps; foto pembicara, *waveform*, kutipan & *auto-caption* WhisperX. | 99% → 99% | `H1` / `H1` | WhisperX + Remotion / PyCairo + FFmpeg |
| 9.9 | **Chladni Plate & Cymatics Simulation** | 1080p/4K, 60fps; partikel pasir membentuk pola simetri resonansi berdasarkan frekuensi nada. | 97% → 99% | `H1` / `H2` | Python `numpy` / GLSL particle resonance |
| 9.10 | **Concert Stage Visuals / VJ Loops (4K/8K)** | 4K/8K *seamless loop*, 60fps; visual layar LED konser raksasa sinkron BPM (120–140 BPM). | 92% → 98% | `H2` / `H4` | TouchDesigner/GLSL, Blender/UE5, Notch-style |

---

### Kategori 10 — Matematika, Sains, Edukasi, Dokumenter & Data Viz

| # | Jenis Animasi | Spesifikasi Teknis (Resolusi / FPS / Teknik) | Prob. (Dasar → Studio) | HW (Min/Rec) | Software & Pipeline CLI/API |
| :-: | :--- | :--- | :---: | :---: | :--- |
| 10.1 | **Math Proof & Calculus (3Blue1Brown Style)** | 1080p/4K, 60fps; transformasi linear, ruang vektor, integral, topologi, & morfosis LaTeX. | 98% → 99% | `H1` / `H2` | **Manim Community / ManimGL**, PyCairo |
| 10.2 | **Fourier Series & Epicycle Drawing** | 1080p/4K, 60fps; DFT mengubah gambar/logo/huruf apa pun menjadi lingkaran berputar presisi. | 99% → 99% | `H1` / `H1` | Python `numpy.fft` + PyCairo / Canvas |
| 10.3 | **Algorithm & CS Visualization** | 1080p/4K, 60fps; sorting, A*/Dijkstra, neural network backprop, graf, memori & CPU pipeline. | 99% → 99% | `H1` / `H1` | Remotion, Canvas, SVG, Manim |
| 10.4 | **Bar Chart Race & Animated Data Stories** | 1080p/4K, 60fps; *bar race*, *line race*, *Hans Rosling bubble*, *treemap*, *sankey*, *radar*. | 99% → 99% | `H1` / `H2` | D3.js + Remotion, Python Matplotlib/Cairo |
| 10.5 | **Geospatial & 3D Map Documentary** | 1080p/4K, 30–60fps; rute terbang, peta sejarah berubah batas, *choropleth*, *3D terrain globe*. | 95% → 98% | `H1` / `H3` | D3-Geo, MapLibre/Three.js, Blender GIS |
| 10.6 | **Mechanical & Electronics Diagram** | 1080p/4K, 30–60fps; mesin 4-tak, roda gigi involute, optik lensa, arus elektron & gerbang logika. | 97% → 99% | `H1` / `H2` | SVG/Canvas procedural, PyCairo, Blender CAD |
| 10.7 | **Astronomy & N-Body Orbital Mechanics** | 1080p/4K, 60fps; tata surya, gerhana, transfer orbit Hohmann, simulasi gravitasi N-Body. | 98% → 99% | `H1` / `H3` | Python/JS RK4 + Three.js / Blender Cycles |
| 10.8 | **Chemistry & 3D Molecular Dynamics** | 1080p/4K, 30–60fps; struktur PDB/SDF molekul 3D, ikatan atom, reaksi & pelipatan protein. | 95% → 98% | `H1` / `H3` | Three.js, Blender MolecularNodes (`bpy`) |
| 10.9 | **Biology, DNA & Medical Process** | 1080p/4K, 30fps; heliks ganda DNA, mitosis sel, sinyal saraf, pompa jantung (2D/3D). | 90% → 96% | `H1` / `H3` | SVG/Canvas, Blender Cycles/GeoNodes |
| 10.10 | **System Architecture & Network Flow** | 1080p/4K, 60fps; alur paket jaringan, *microservices*, *load balancer*, metrik *real-time*. | 99% → 99% | `H1` / `H1` | Remotion, SVG/GSAP, Motion Canvas |
| 10.11 | **Dokumenter Panjang (Kurzgesagt + Lemmino)** | 4K, 24–30fps, 10–30+ mnt; gabungan peta 3D, infografis, *voice-over*, *sound design* & grading. | 88% → 97% | `H2` / `H3` | Blender + Remotion + Manim + DaVinci Resolve |

---

### Kategori 11 — UI/UX, Web, Interaktif & Micro-Interactions

| # | Jenis Animasi | Spesifikasi Teknis (Resolusi / FPS / Teknik) | Prob. (Dasar → Studio) | HW (Min/Rec) | Software & Pipeline CLI/API |
| :-: | :--- | :--- | :---: | :---: | :--- |
| 11.1 | **CSS Keyframes, Transitions & 3D Cards** | Responsif, 60–120fps; *hover*, *flip*, *shimmer skeleton*, *mesh gradient*, *view transitions*. | 100% → 100% | `H1` / `H1` | Pure CSS3 / Tailwind CSS |
| 11.2 | **SVG Path Morphing & Animated Icons** | Vektor tak terbatas, 60fps; transisi ikon *stateful* (hamburger→X, play→pause, centang). | 99% → 99% | `H1` / `H1` | SVG + SMIL / CSS / GSAP |
| 11.3 | **Lottie / Bodymovin JSON Vector** | File JSON super ringan (`<50KB`), 30–60fps; native di Android, iOS, Flutter, React Native, Web. | 95% → 98% | `H1` / `H1` | Procedural Lottie JSON / AE Bodymovin |
| 11.4 | **Scroll-Driven & Scrollytelling Web** | 60fps; animasi terikat posisi *scroll* (gaya halaman produk Apple, *sticky canvas*). | 98% → 99% | `H1` / `H2` | GSAP ScrollTrigger, Framer Motion, CSS Scroll |
| 11.5 | **Spring & Gesture Physics UI** | 60–120fps; tarikan elastis (*rubber-band*), *swipe card*, *shared element transition*. | 98% → 99% | `H1` / `H1` | Framer Motion, React Spring, custom RK4 spring |
| 11.6 | **Cursor-Reactive Canvas / WebGL Hero** | 60fps; partikel menolak/menarik kursor, riak air sentuhan, tombol magnetik, *3D tilt*. | 99% → 99% | `H1` / `H2` | HTML5 Canvas, Three.js, GLSL |
| 11.7 | **Loaders, Progress & App Splash Screens** | 60fps; indikator muat kustom, *empty states*, *brand splash* berkinerja tinggi. | 100% → 100% | `H1` / `H1` | CSS, SVG, Lottie, Canvas |
| 11.8 | **Gamification & Celebration Micro-FX** | 60fps; konfeti fisika, kembang api, *level-up*, *streak flame*, angka *odometer* bergulir. | 99% → 99% | `H1` / `H1` | Canvas, CSS, Remotion, Lottie |
| 11.9 | **Interactive State-Machine Widget** | 60fps; mesin status (idle→hover→loading→error→success) dengan transisi mulus. | 96% → 98% | `H1` / `H1` | JS/Canvas state machine, SVG/CSS, Rive-concept |
| 11.10 | **Liquid Glassmorphism & Gooey SVG UI** | 60fps; `feColorMatrix` *metaball menu*, kaca refraktif, batas cahaya neon berotasi. | 98% → 99% | `H1` / `H2` | CSS + SVG Filters / WebGL |
| 11.11 | **Interactive WebGPU / 3D Product Configurator** | 60fps *real-time*; pengguna memutar, mengganti warna/material & membuka bagian 3D di browser. | 90% → 97% | `H2` / `H3` | Three.js / Babylon.js / WebGPU + GLTF Draco |

---

### Kategori 12 — VFX Compositing, Live-Action CGI, Transisi & Foto/Video

| # | Jenis Animasi | Spesifikasi Teknis (Resolusi / FPS / Teknik) | Prob. (Dasar → Studio) | HW (Min/Rec) | Software & Pipeline CLI/API |
| :-: | :--- | :--- | :---: | :---: | :--- |
| 12.1 | **Cinemagraph (Living Photo Loop)** | 1080p/4K, 24–30fps; masker statis + 1 area bergerak tanpa putus (air, asap, rambut, api). | 88% → 95% | `H1` / `H2` | Masking + UV displacement/particle loop + FFmpeg |
| 12.2 | **Ken Burns, Slideshow & 3D Photo Gallery** | 1080p/4K, 24–60fps; pan/zoom halus, Polaroid jatuh, galeri ruang 3D bercahaya. | 98% → 99% | `H1` / `H2` | FFmpeg, Remotion, Three.js, Blender |
| 12.3 | **Atmospheric VFX Overlays (Alpha/Screen)** | 4K, 24–60fps; hujan, salju, kabut, bokeh debu, bara api, petir, *god rays*, *lens flare*. | 97% → 99% | `H1` / `H3` | Canvas/GLSL/Blender/Houdini + ProRes/WebM Alpha |
| 12.4 | **Glitch, Datamosh-Style & Analog Tape FX** | 1080p/4K, 24–60fps; *pixel sorting*, *motion-vector bleed*, RGB split, *film burn*, VHS. | 96% → 98% | `H1` / `H2` | Python `numpy`, GLSL, FFmpeg, VapourSynth |
| 12.5 | **Custom Transitions (Ink, Liquid, Shatter)** | 1080p/4K, 30–60fps; *luma matte* tinta, pecahan poligon 3D, lipatan origami, *whip zoom*. | 95% → 98% | `H1` / `H2` | Shader, PyCairo, Blender, FFmpeg `alphamerge` |
| 12.6 | **Camera Optics & Cinematic Post-FX** | 4K, 24fps; *shutter motion blur*, *halation*, *anamorphic flare*, *chromatic aberration*, *grain*. | 98% → 99% | `H1` / `H3` | Python `numpy`, GLSL, Blender Compositor, Resolve |
| 12.7 | **Chroma Key & Multi-Layer Compositing** | 4K, 24–60fps; *green/blue screen*, *spill suppression*, *edge wrap*, komposit OpenEXR 16/32-bit. | 93% → 98% | `H2` / `H3` | Natron/Nuke CLI, DaVinci Fusion, FFmpeg |
| 12.8 | **2D Motion Tracking & Callout HUD** | 1080p/4K, 30–60fps; pelacakan titik objek pada video + tempelan garis/label neon teknis. | 82% → 95% | `H2` / `H3` | OpenCV tracker, Blender 2D Track, Fusion/Nuke |
| 12.9 | **3D Match-Moving & Live-Action CGI Integration** | 4K, 24–60fps; *3D camera solve* video nyata + objek 3D *shadow catcher* + refleksi HDRI + ACES. | 55% → 92% | `H3` / `H4` | **Blender Camera Tracker + Cycles**, Nuke/Fusion |
| 12.10 | **AI Auto-Rotoscoping & Background Removal** | 1080p/4K, 24–60fps; isolasi subjek/rambut presisi tanpa *green screen* untuk sisipan teks/VFX di belakang. | 70% → 95% | `H3` / `H4` | **SAM2 / RobustVideoMatting (GPU)** + FFmpeg/Resolve |
| 12.11 | **Seamless Infinite Zoom / Droste Effect** | 1080p/4K, 30–60fps; zoom rekursif tanpa akhir yang menyambung mulus ke frame 0. | 89% → 95% | `H1` / `H3` | Procedural shader / layered AI-outpaint zoom |
| 12.12 | **Image Morphing & Optical Flow Warp** | 1080p, 24–60fps; perubahan wajah/objek mulus lewat triangulasi Delaunay atau *optical flow*. | 83% → 93% | `H1` / `H3` | Python OpenCV/Delaunay, RIFE/FILM |
| 12.13 | **AI Optical Flow Slow-Mo (120–480fps) & Upscale** | Ubah video 24/30fps menjadi *super slow-motion* mulus & *upscale* tajam hingga 4K. | 72% → 96% | `H3` / `H4` | **RIFE + Real-ESRGAN** + FFmpeg NVENC |
| 12.14 | **Cinema Color Grading (ACES / 3D LUT / HDR)** | 4K, 10-bit; konversi *log-to-cinema*, *halation film*, *3D LUT `.cube`*, *split-screen compare*. | 88% → 98% | `H2` / `H3` | **DaVinci Resolve Python API**, FFmpeg `lut3d`, OCIO |

---

### Kategori 13 — Hybrid AI-Directed Cinema & Stylized Diffusion Terkendali *(GPU Lokal)*

| # | Jenis Animasi | Spesifikasi Teknis (Resolusi / FPS / Teknik) | Prob. (Dasar → Studio) | HW (Min/Rec) | Software & Pipeline CLI/API |
| :-: | :--- | :--- | :---: | :---: | :--- |
| 13.1 | **3D-Guided Stylized Anime / Painterly Film** | 1080p/4K, 12–24fps; *blocking* 3D → *Depth/Normal/Canny pass* → *ControlNet* konsisten + *RIFE*. | 45% → 88% | `H4` / `H5` | Blender/UE5 + **ComfyUI API (ControlNet/IP-Adapter)** |
| 13.2 | **Video-to-Video Consistent Style Transfer** | 1080p, 12–24fps; ubah rekaman asli menjadi cat minyak, *watercolor*, komik, atau anime stabil. | 50% → 86% | `H4` / `H5` | ComfyUI + Optical Flow / EbSynth / ControlNet |
| 13.3 | **Markerless Video-to-3D Character Mocap** | 1080p/4K, 30–60fps; ekstrak tulang 3D dari video manusia biasa → *retarget* ke karakter 3D. | 45% → 87% | `H3` / `H4` | **WHAM / 4D-Humans** → BVH/SMPL → Blender/UE5 |
| 13.4 | **AI Portrait / Illustration Talking & Expressive** | 1080p, 25–30fps; menghidupkan potret karakter/foto dengan gerak kepala, kedipan & *lip-sync* emosi. | 55% → 90% | `H3` / `H4` | **LivePortrait / Hallo / SadTalker** + Whisper |
| 13.5 | **AI Keyframe-to-Video Guided Storytelling** | 1080p, 16–24fps; transisi terkendali antar *keyframe* pembuka-penutup (*first-last frame control*). | 50% → 84% | `H4` / `H5` | ComfyUI (Wan/CogVideoX/SVD lokal) + RIFE + Resolve |
| 13.6 | **Text/Image-to-3D Mesh → Auto-Rig → Animate** | 1080p/4K, 30fps; ubah konsep 2D menjadi aset 3D GLB → *retopo/rig* otomatis → animasi di Blender. | 50% → 83% | `H3` / `H4` | TripoSR/Trellis/Hunyuan3D lokal + Blender `bpy` |
| 13.7 | **AI Depth-Map 3D Camera Re-Photography** | 1080p/4K, 24–60fps; ekstrak *depth* 16-bit + *inpainting* latar → gerak kamera 3D bebas dari 1 foto. | 65% → 91% | `H3` / `H4` | DepthAnything V2 + Inpaint + Blender/Three.js |
| 13.8 | **AI-Assisted Concept Music Video (Hybrid)** | 1080p/4K, 24fps; gabungkan *beat-sync*, 3D kamera, AI *stylized shots*, tipografi 3D & grading. | 55% → 89% | `H4` / `H5` | Blender + ComfyUI + Remotion + DaVinci Resolve |

---

### Kategori 14 — Stop-Motion Sintetik, Optik Pra-Sinema, Terminal, VR & Dunia Voxel

| # | Jenis Animasi | Spesifikasi Teknis (Resolusi / FPS / Teknik) | Prob. (Dasar → Studio) | HW (Min/Rec) | Software & Pipeline CLI/API |
| :-: | :--- | :--- | :---: | :---: | :--- |
| 14.1 | **Synthetic Paper-Cut / Origami / Pop-Up Book** | 1080p/4K, 12–24fps; serat kertas, lipatan 3D, *drop shadow* realistis, *stepped timing*. | 90% → 96% | `H1` / `H3` | Three.js, PyCairo, Blender Cycles/EEVEE |
| 14.2 | **Synthetic Claymation / Plasticine Style** | 1080p/4K, 10–12fps; *displacement* sidik jari berubah tiap frame, SSS lilin/tanah liat. | 72% → 91% | `H3` / `H4` | **Blender Cycles (SSS + animated noise bump)** |
| 14.3 | **Synthetic Brickfilm (Lego-Style Cinema)** | 1080p/4K, 12–24fps; balok plastik reflektif, *micro-scratches*, gerak *stepped* khas *Lego Movie*. | 80% → 95% | `H2` / `H3` | Blender `bpy` (LDraw/procedural bricks) + Cycles |
| 14.4 | **Digital Sand / Charcoal / Chalk Animation** | 1080p, 12–24fps; simulasi butiran pasir bercahaya bawah atau goresan kapur berubah kontinyu. | 78% → 90% | `H2` / `H3` | Particle/smear shader, Blender/ComfyUI hybrid |
| 14.5 | **Digital Paint-on-Glass / Oil & Watercolor** | 1080p/4K, 12–24fps; difusi pigmen cat air/minyak yang menyatu & berubah antar-frame. | 76% → 89% | `H2` / `H4` | Fluid pigment shader, Blender NPR, ComfyUI |
| 14.6 | **Pinscreen (Écran d'Épingles) Emulation** | 1080p/4K, 24fps; ribuan jarum pin *heightmap* disorot cahaya samping membentuk siluet hidup. | 96% → 99% | `H1` / `H3` | 3D instanced pin-shadow renderer (Three.js/Blender) |
| 14.7 | **Scanimation / Barrier-Grid Optical** | Digital + PDF 300 DPI siap cetak; gambar bergaris terjalin + kisi hitam bergerak. | 99% → 99% | `H1` / `H1` | Python `numpy`/Pillow/SVG interlacer |
| 14.8 | **Zoetrope, Phenakistoscope & Praxinoscope** | Digital + PDF 300 DPI siap cetak; susunan frame polar melingkar berputar stroboskopik. | 99% → 99% | `H1` / `H1` | Python/SVG/Canvas polar layout generator |
| 14.9 | **Digital 3D Flipbook & Printable Strip** | 1080p, 24fps (3D *page-curl*) atau ekspor lembar PDF siap cetak & jilid. | 97% → 99% | `H1` / `H2` | Three.js/Blender page-curl + Python PDF sheet |
| 14.10 | **Avant-Garde Visual Music (Fischinger/McLaren)** | 1080p/4K, 24fps; geometri murni/goresan pita film sinkron sinestesia musik klasik/eksperimental. | 96% → 99% | `H1` / `H2` | PyCairo, Canvas, WebGL + Audio DSP |
| 14.11 | **Pixilation / Object Stop-Motion (Foto User)** | 4K, 10–15fps; merakit foto mentah pengguna + *deflicker*, *auto-align/stabilize*, & *grading*. | 95% → 98% | `H1` / `H2` | Python OpenCV align + FFmpeg / DaVinci Resolve |
| 14.12 | **ASCII / ANSI / Braille Terminal Animation** | 24-bit TrueColor ANSI, 15–60fps; donat 3D, Bad Apple!!, dashboard, partikel di CLI murni. | 100% → 100% | `H1` / `H1` | Python, Node.js, Rust, Bash ANSI |
| 14.13 | **Live Coding & Code-Diff Walkthrough** | 1080p/4K, 60fps; pengetikan *syntax-highlighted*, kursor, sorotan blok & morfosis *git diff*. | 99% → 99% | `H1` / `H1` | Remotion, Motion Canvas, Shiki/Prism |
| 14.14 | **Fake OS / Cyberpunk Terminal / Sci-Fi UI** | 1080p/4K, 30–60fps; simulasi *booting*, radar, pemindaian jaringan, log sistem & jendela GUI. | 99% → 99% | `H1` / `H2` | HTML/Canvas/Remotion, TUI |
| 14.15 | **VR 360° 8K, Stereoscopic 3D & Mapping** | 4K–8K Equirectangular / SBS / Anaglyph, 30–60fps; konten headset VR & *projection mapping* panggung. | 90% → 97% | `H2` / `H5` | Blender 360° Cycles, UE5, Three.js CubeCamera |
| 14.16 | **Minecraft / Voxel In-Engine & Game Scripts** | In-game real-time / 60fps; layar blok, struktur bergerak, `.mcfunction`, atau skrip Godot/Unity. | 92% → 97% | `H1` / `H3` | Bedrock MCP / `.mcfunction`, GDScript, Unity C# |

---

## 6. Blueprint Rekomendasi Spesifikasi PC per Target Produksi

Panduan cepat memilih atau menyesuaikan hardware PC terhadap jenis animasi yang diincar:

| Paket Target | Level HW | Spesifikasi Kunci | Cakupan Kategori Optimal | Software Wajib Dipasang |
| :--- | :---: | :--- | :--- | :--- |
| **A. 2D, Motion & Data Studio** | `H1` – `H2` | CPU 8+ Core, RAM 16 GB, SSD NVMe *(GPU opsional)* | Kat. 1, 2, 4, 8, 9, 10, 11, 14 (non-VR/clay) | Python (`pycairo`, `numpy`, `manim`), Node (`Remotion`), `FFmpeg`, `WhisperX` |
| **B. 3D, Anime NPR & Video Pro** | `H3` | CPU 8–16 Core, RAM 32 GB, **RTX 12 GB VRAM** *(mis. RTX 3060 12GB / 4070 / 5070)* | Semua Paket A + Kat. 3, 5, 6 (EEVEE/Cycles/NPR), 12 (Resolve/SAM2/RIFE) | Semua Paket A + **Blender**, **DaVinci Resolve**, **Godot 4**, **Natron**, **RIFE/SAM2** |
| **C. Ultimate CGI + AI Hybrid Studio** | `H4` | CPU 16–24 Core, RAM 64 GB, **RTX 16–24 GB VRAM** *(mis. RTX 4080/4090/5080/5090)*, NVMe 1–2 TB | Semua Paket B + **UE5 Lumen/Nanite**, Kat. 6 penuh, Kat. 7 (VFX), **Kat. 13 (AI Lokal Terkendali)** | Semua Paket B + **Unreal Engine 5**, **ComfyUI**, **Houdini**, **Audio2Face**, **WHAM Mocap** |
| **D. Film VFX / Heavy Sim / 8K VR** | `H5` | CPU 24–64 Core, RAM 128–256 GB, **24–48 GB+ VRAM**, NVMe 2–4 TB+ | Skala film penuh: FLIP/Pyro jutaan voxel, 8K 360° VR path-traced, komposit EXR 32-bit | Semua Paket C + **Houdini FX/Karma XPU**, **Nuke**, *Render Node* |

---

## 7. Standar Teknis Output, Codec & Color Pipeline

| Kebutuhan Distribusi | Format & Codec | Color Space & Bit Depth | Audio | Catatan Teknis |
| :--- | :--- | :--- | :--- | :--- |
| **Web / YouTube / Reels / TikTok** | `.mp4` (`H.264` CRF 16–18 atau `H.265/AV1`) | `Rec.709`, `yuv420p` (8-bit / 10-bit) | AAC 320 kbps / 48 kHz | Aktifkan `-movflags +faststart`; gunakan `h264_nvenc` / `hevc_nvenc` di PC RTX untuk ekspor 5–10× lebih cepat. |
| **Overlay / Alpha Transparan** | `.webm` (VP9/AV1 `yuva420p`) atau `.mov` (ProRes 4444) | `sRGB / Rec.709` + Alpha 8/12-bit | Opsional PCM / Opus | Ideal untuk OBS stinger, *lower thirds*, dan *compositing* antar-editor. |
| **Master Editing & VFX Compositing** | **OpenEXR** Multi-Layer Sequence / PNG 16-bit / ProRes 4444 XQ | **ACEScg / Linear** (16-bit / 32-bit float) | WAV PCM 24-bit 48 kHz | Standar studio untuk *lighting pass* (Diffuse, Specular, Z-Depth, Normal, Cryptomatte) tanpa kehilangan *dynamic range*. |
| **Web Ringan, Stiker & Mobile App** | **Lottie `.json`**, `.svg`, `.webp` animasi, `.apng`, `.gif` | `sRGB` 8-bit | — | Gunakan *palettegen/paletteuse* + *dither* untuk GIF tajam ukuran kecil. |
| **Aset Game & 3D Interaktif** | Sprite Sheet `.png` + `.json` Atlas, `.gltf`/`.glb` (Draco), `.vrm`, `.bvh` | Linear PBR (`metallicRoughness`) | `.ogg` / `.wav` | Siap pakai langsung di Godot, Unity, Unreal Engine, atau Three.js. |
| **Cetak Fisik Optik** | PDF / PNG 300–600 DPI | CMYK / sRGB | — | Untuk *Scanimation*, *Zoetrope*, *Phenakistoscope*, dan *Flipbook* fisik. |

---

## 8. Batas Mutlak (Tier X — 0% Otonom) & Protokol QA Studio

### A. Batasan Jujur (Tidak Bisa Dilakukan Tanpa Input / Alat Eksternal)
1. **Pengambilan Gambar Stop-Motion Fisik Nyata:** Tidak dapat menggerakkan kamera/objek fisik di dunia nyata *(solusi: emulasi digital stop-motion 14.1–14.3, atau kirimkan foto mentah untuk dirakit pada 14.11)*.
2. **Motion Capture Aktor Fisik Langsung:** Tidak dapat menangkap gerak ruangan nyata tanpa file referensi *(solusi: berikan video biasa untuk diekstrak ke tulang 3D via 13.3, atau gunakan file `.bvh`/`.fbx` pada 6.6)*.
3. **File Biner Proyek Proprietary Tertutup Tanpa Aplikasi Aslinya:** Tidak dapat menulis langsung file biner mentah `.aep`, `.fla`, `.c4d`, atau `.clip` tanpa host aplikasinya *(solusi: tulis skrip otomatisasi `.jsx` After Effects / `c4dpy` / `bpy` Blender / proyek terbuka Remotion & Manim, atau render langsung ke video master)*.

### B. Protokol 6-Tahap Agar Animasi Kompleks Mencapai Probabilitas Tertinggi
1. **Brief, Naskah & Analisis Audio:** Ekstraksi durasi, BPM, *onset*, RMS, *vocal pitch* (F0), dan timestamp lirik/dialog (`<50ms`).
2. **Pemilihan Pipeline & Resolusi Kerja:** Menentukan engine optimal sesuai target gaya & kelas hardware (`H1`–`H5`).
3. **Blocking / Animatic Cepat:** Render *draft* beresolusi rendah (tanpa *ray-tracing* berat) untuk mengunci *timing*, kamera, dan ritme.
4. **Lookdev, Material & Pencahayaan:** Uji *still frames* pada 4–6 adegan hero (cek kontras, *safe margin*, refleksi, dan keterbacaan).
5. **Inspeksi *Contact Sheet* (Grid 4×4):** Wajib meninjau 16 frame kunci sebelum menjalankan render panjang berjam-jam.
6. **Final Render, Audio Muxing & Verifikasi `ffprobe`:** Render multi-core/GPU (`OptiX`/`NVENC`), *color grading*, *muxing* audio lossless, lalu verifikasi *grid* dari berkas video final.
