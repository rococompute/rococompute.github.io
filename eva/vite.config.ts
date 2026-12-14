import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Builds src/main.tsx into ../js/eva: eva-maps.js and eva-maps.css, which
// index.html loads, plus chunks fetched on demand (the topographic map).
export default defineConfig({
  plugins: [react()],
  base: "/js/eva/",
  build: {
    outDir: "../js/eva",
    emptyOutDir: true,
    cssCodeSplit: false,
    // the topographic map chunk is mostly Three.js
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      input: "src/main.tsx",
      output: {
        entryFileNames: "eva-maps.js",
        chunkFileNames: "eva-[name]-[hash].js",
        assetFileNames: "eva-maps[extname]",
      },
    },
  },
});
