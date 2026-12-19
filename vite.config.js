import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig({
  plugins: [viteSingleFile()],
  build: {
    target: "es2020",
    minify: "esbuild",
    assetsInlineLimit: 100000000,
    cssCodeSplit: false,
    outDir: "dist",
    emptyOutDir: true
  },
  server: {
    port: 5173,
    host: true
  }
});
