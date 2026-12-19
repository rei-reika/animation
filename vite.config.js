import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig(({ command }) => ({
  plugins: command === "build" ? [viteSingleFile()] : [],
  optimizeDeps: {
    include: [
      "three",
      "three/examples/jsm/environments/RoomEnvironment.js",
      "gsap",
      "gsap/ScrollTrigger",
      "lenis",
      "matter-js",
      "d3",
      "lottie-web/build/player/lottie_light",
      "simplex-noise",
      "tone"
    ]
  },
  build: {
    target: "es2020",
    minify: "esbuild",
    assetsInlineLimit: 100000000,
    cssCodeSplit: false,
    outDir: "dist",
    emptyOutDir: true
  },
  server: {
    port: 5173
  }
}));
