import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Builds src/levels.tsx into ../js/eva/eva-levels.js and eva-levels.css,
// which solo5-mac.html loads. Run after vite.config.ts's build, which empties
// ../js/eva (`npm run build` runs both).
export default defineConfig({
  plugins: [react()],
  base: "/js/eva/",
  build: {
    outDir: "../js/eva",
    emptyOutDir: false,
    cssCodeSplit: false,
    rollupOptions: {
      input: "src/levels.tsx",
      output: {
        entryFileNames: "eva-levels.js",
        chunkFileNames: "eva-levels-[name]-[hash].js",
        assetFileNames: "eva-levels[extname]",
      },
    },
  },
});
