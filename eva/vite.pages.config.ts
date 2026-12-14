import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Builds the project pages' EVA-UI widgets into ../js/eva, apart from the
// home page's maps: src/levels.tsx into eva-levels.js and eva-levels.css
// (solo5-mac.html) and src/strips.tsx into eva-strips.js and eva-strips.css
// (pantheon.html), sharing a React chunk. Run after vite.config.ts's build,
// which empties ../js/eva (`npm run build` runs both).
export default defineConfig({
  plugins: [react()],
  base: "/js/eva/",
  build: {
    outDir: "../js/eva",
    emptyOutDir: false,
    cssCodeSplit: true,
    rollupOptions: {
      input: { levels: "src/levels.tsx", strips: "src/strips.tsx" },
      output: {
        entryFileNames: "eva-[name].js",
        chunkFileNames: "eva-pages-[name]-[hash].js",
        assetFileNames: "eva-[name][extname]",
      },
    },
  },
});
