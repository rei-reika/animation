/* ==========================================================================
   KINETIC.INDEX v2 — Lenis + GSAP ScrollTrigger Master Choreography Core
   ========================================================================== */
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

export const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0 || 1), 0, 1);
  return t * t * (3 - 2 * t);
};
export const mapRange = (v, a, b, c, d) => c + clamp((v - a) / (b - a || 1), 0, 1) * (d - c);

export const reducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const studioState = {
  time: 0,
  dt: 0.016,
  fps: 60,
  scrollY: 0,
  velocity: 0,
  smoothVel: 0,
  docProgress: 0,
  vw: window.innerWidth,
  vh: window.innerHeight,
  dpr: Math.min(window.devicePixelRatio || 1, 2),
  pointerX: 0.5,
  pointerY: 0.5,
  smoothPX: 0.5,
  smoothPY: 0.5,
  pointerClientX: -100,
  pointerClientY: -100,
  pointerActive: false,
  docOpen: false,
  lenis: null,
  gsap,
  ScrollTrigger
};

const scenes = [];
const visibleMap = new Map();

const renderVisibleMap = new Map();

// Strict 0px margin for active rendering: NEVER run two heavy full-screen acts simultaneously!
const ioRender = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) renderVisibleMap.set(entry.target, entry.isIntersecting);
  },
  { rootMargin: "0px", threshold: 0 }
);

// 280px preload margin ONLY for one-time lazy initialization before entering view
const ioPreload = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) visibleMap.set(entry.target, true);
    }
  },
  { rootMargin: "280px 0px 280px 0px", threshold: 0 }
);

export function createSafeWebGLRenderer(canvas, opts = {}) {
  try {
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: opts.antialias !== false,
      alpha: Boolean(opts.alpha),
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.maxDpr || 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = opts.exposure || 1.15;
    return renderer;
  } catch {
    return null;
  }
}

export function registerScene(cfg) {
  const entry = {
    id: cfg.id,
    el: cfg.el || document.getElementById(cfg.id),
    canvas: cfg.canvas || null,
    useThree: Boolean(cfg.useThree),
    init: cfg.init || null,
    resize: cfg.resize || null,
    render: cfg.render || null,
    progress: 0,
    width: 1,
    heightPx: 1,
    inited: false,
    user: {}
  };
  scenes.push(entry);
  if (entry.el) {
    ioRender.observe(entry.el);
    ioPreload.observe(entry.el);
    // Only act-00 starts eagerly visible; others lazy-init as they approach viewport
    visibleMap.set(entry.el, entry.id === "act-00");
    renderVisibleMap.set(entry.el, entry.id === "act-00");
  }
  return entry;
}

function formatTimecode(docProg) {
  const totalFrames = Math.floor(clamp(docProg, 0, 1) * 180 * 24);
  const ff = totalFrames % 24;
  const totalSec = Math.floor(totalFrames / 24);
  const ss = totalSec % 60;
  const mm = Math.floor(totalSec / 60) % 60;
  const pad = (n) => (n < 10 ? "0" + n : "" + n);
  return `00:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
}

function sizeSceneCanvas(s) {
  if (s.canvas && !s.useThree) {
    const cw = Math.max(1, Math.floor(s.canvas.clientWidth * studioState.dpr));
    const ch = Math.max(1, Math.floor(s.canvas.clientHeight * studioState.dpr));
    if (s.canvas.width !== cw || s.canvas.height !== ch) {
      s.canvas.width = cw;
      s.canvas.height = ch;
    }
    s.width = cw;
    s.heightPx = ch;
  } else if (s.canvas && s.useThree) {
    s.width = Math.max(1, s.canvas.clientWidth);
    s.heightPx = Math.max(1, s.canvas.clientHeight);
  }
}

function ensureSceneInit(s) {
  if (s.inited || s.failed) return;
  try {
    sizeSceneCanvas(s);
    if (s.init) s.init(s, studioState);
    s.inited = true;
    sizeSceneCanvas(s);
    if (s.resize) s.resize(s, studioState);
  } catch (err) {
    s.failed = true;
    console.warn(`[KINETIC] Scene ${s.id} init skipped:`, err);
  }
}

export function computeMetrics() {
  studioState.vw = window.innerWidth;
  studioState.vh = window.innerHeight;
  studioState.dpr = Math.min(window.devicePixelRatio || 1, 2);

  for (const s of scenes) {
    if (!s.inited) continue;
    sizeSceneCanvas(s);
    if (s.resize) s.resize(s, studioState);
  }
  ScrollTrigger.refresh();
}

export function bootRuntime() {
  // 1. Lenis Inertial Smooth Scroll synced to GSAP ScrollTrigger
  const lenis = new Lenis({
    duration: reducedMotion ? 0.01 : 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: !reducedMotion,
    wheelMultiplier: 1.0,
    touchMultiplier: 1.6
  });
  studioState.lenis = lenis;

  lenis.on("scroll", (e) => {
    studioState.scrollY = e.scroll;
    studioState.velocity = e.velocity;
    ScrollTrigger.update();
  });

  // Mobile Editorial Chapter Drawer
  const menuBtn = document.getElementById("hud-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("mobile-drawer-close");
  const drawerLinks = Array.from(document.querySelectorAll(".mobile-drawer__link"));

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("drawer-open", open);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
    if (open) lenis.stop();
    else lenis.start();
  }

  menuBtn?.addEventListener("click", () => setDrawer(!drawer?.classList.contains("is-open")));
  drawerClose?.addEventListener("click", () => setDrawer(false));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer?.classList.contains("is-open")) setDrawer(false);
  });

  // Smooth anchor jumps via Lenis (skip #/docs/ router links!)
  document.addEventListener("click", (e) => {
    const link = e.target?.closest?.('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute("href") || "";
    if (href.startsWith("#/")) return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      if (drawer?.classList.contains("is-open")) setDrawer(false);
      lenis.scrollTo(target, { duration: reducedMotion ? 0 : 1.25 });
    }
  });

  // 2. Reticle Cursor
  const reticle = document.getElementById("reticle");
  const reticleLabel = document.getElementById("reticle-label");
  let retX = -100, retY = -100;

  if (reticle && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    window.addEventListener("pointermove", (e) => {
      studioState.pointerActive = true;
      studioState.pointerClientX = e.clientX;
      studioState.pointerClientY = e.clientY;
      studioState.pointerX = clamp(e.clientX / (studioState.vw || 1), 0, 1);
      studioState.pointerY = clamp(e.clientY / (studioState.vh || 1), 0, 1);
      reticle.classList.add("is-visible");

      const target = e.target?.closest?.("[data-cursor]");
      if (target) {
        reticle.classList.add("is-hover");
        if (reticleLabel) reticleLabel.textContent = target.getAttribute("data-cursor") || "";
      } else {
        reticle.classList.remove("is-hover");
        if (reticleLabel) reticleLabel.textContent = "";
      }
    }, { passive: true });
    document.addEventListener("pointerleave", () => reticle.classList.remove("is-visible"));
  }

  // 3. GSAP Hero Title Entrance & ScrollTrigger Scrub
  const heroLines = document.querySelectorAll(".hero-title__line > span, .hero-title__line > em");
  if (heroLines.length && !reducedMotion) {
    gsap.from(heroLines, {
      yPercent: 115,
      opacity: 0,
      duration: 1.15,
      stagger: 0.08,
      ease: "expo.out",
      clearProps: "transform"
    });
  }

  const heroTitle = document.getElementById("hero-title");
  if (heroTitle) {
    gsap.to(heroTitle, {
      y: -52,
      scale: 0.94,
      opacity: 0.22,
      ease: "none",
      scrollTrigger: {
        trigger: "#act-00",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }

  // 4. Create GSAP ScrollTrigger progress trackers; eagerly init ONLY Hero (act-00) for instant First Paint
  for (const s of scenes) {
    if (s.el) {
      ScrollTrigger.create({
        trigger: s.el,
        start: "top top",
        end: "bottom bottom",
        onUpdate(self) {
          s.progress = self.progress;
        }
      });
    }
    if (s.id === "act-00") {
      ensureSceneInit(s);
    }
  }

  computeMetrics();

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(computeMetrics, 90);
  });

  // 5. HUD & Theme Elements
  const hudTop = document.getElementById("hud-top");
  const hudTc = document.getElementById("hud-tc");
  const hudFps = document.getElementById("hud-fps");
  const scrubFill = document.getElementById("scrub-fill");
  const scrubPct = document.getElementById("scrub-pct");
  const heroVel = document.getElementById("hero-vel-readout");
  const tickerTrack = document.getElementById("ticker-track");
  const colophonClock = document.getElementById("colophon-clock");
  const navItems = Array.from(document.querySelectorAll(".hud-nav__item"));
  const themeSections = Array.from(document.querySelectorAll("[data-theme]"));

  let fpsAccum = 0;
  let fpsFrames = 0;
  let tickerX = 0;
  let lastNow = performance.now();

  // Unified GSAP Ticker driving Lenis + Telemetry + All Visible Scenes
  gsap.ticker.add((timeSec) => {
    const now = performance.now();
    const dt = clamp((now - lastNow) / 1000, 0.001, 0.05);
    lastNow = now;
    studioState.dt = dt;
    studioState.time = timeSec;

    lenis.raf(now);

    fpsAccum += dt;
    fpsFrames++;
    if (fpsAccum >= 0.4) {
      studioState.fps = Math.round(fpsFrames / fpsAccum);
      if (hudFps) hudFps.textContent = String(studioState.fps);
      if (colophonClock) {
        colophonClock.textContent = `${studioState.vw}×${studioState.vh} · DPR ${studioState.dpr}× · ${studioState.fps} FPS · LENIS+GSAP`;
      }
      fpsAccum = 0;
      fpsFrames = 0;
    }

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - studioState.vh);
    studioState.scrollY = window.scrollY || lenis.scroll || 0;
    studioState.docProgress = clamp(studioState.scrollY / maxScroll, 0, 1);
    studioState.smoothVel = lerp(studioState.smoothVel, studioState.velocity, 0.14);
    studioState.smoothPX = lerp(studioState.smoothPX, studioState.pointerX, 0.1);
    studioState.smoothPY = lerp(studioState.smoothPY, studioState.pointerY, 0.1);

    if (reticle && studioState.pointerActive) {
      retX = lerp(retX, studioState.pointerClientX, 0.22);
      retY = lerp(retY, studioState.pointerClientY, 0.22);
      reticle.style.transform = `translate3d(${retX.toFixed(1)}px, ${retY.toFixed(1)}px, 0)`;
    }

    if (hudTc) hudTc.textContent = formatTimecode(studioState.docProgress);
    if (scrubFill) scrubFill.style.transform = `scaleY(${studioState.docProgress.toFixed(4)})`;
    if (scrubPct) scrubPct.textContent = String(Math.round(studioState.docProgress * 100)).padStart(3, "0") + "%";
    if (heroVel) {
      const v = clamp(studioState.smoothVel * 1.4, -99.9, 99.9);
      heroVel.textContent = `VEL ${v >= 0 ? "+" : ""}${v.toFixed(1)}`;
    }

    if (tickerTrack) {
      tickerX -= (42 + Math.min(Math.abs(studioState.smoothVel) * 9.5, 420)) * dt;
      const half = tickerTrack.scrollWidth * 0.5 || 1200;
      if (tickerX < -half) tickerX += half;
      tickerTrack.style.transform = `translate3d(${tickerX.toFixed(1)}px, 0, 0)`;
    }

    const probeY = studioState.scrollY + 72;
    let activeTheme = "dark";
    let activeId = "act-00";
    for (const sec of themeSections) {
      const top = sec.offsetTop;
      if (probeY >= top && probeY < top + sec.offsetHeight) {
        activeTheme = sec.getAttribute("data-theme") || "dark";
        activeId = sec.id || activeId;
        break;
      }
    }
    if (hudTop) hudTop.classList.toggle("is-light", activeTheme === "light");
    for (const item of navItems) {
      item.classList.toggle("is-active", item.getAttribute("data-act") === activeId);
    }
    for (const dLink of drawerLinks) {
      dLink.classList.toggle("is-active", dLink.getAttribute("data-act") === activeId);
    }

    if (studioState.docOpen) return;

    for (const s of scenes) {
      if (s.el && !s.inited && visibleMap.get(s.el)) {
        ensureSceneInit(s);
      }
      if (s.el && renderVisibleMap.get(s.el) !== true) continue;
      if (!s.inited) ensureSceneInit(s);
      if (s.inited && !s.failed && s.render) {
        try {
          s.render(s, studioState);
        } catch (err) {
          s.failed = true;
          console.warn(`[KINETIC] Scene ${s.id} render error:`, err);
        }
      }
    }
  });

  gsap.ticker.lagSmoothing(0);
}
