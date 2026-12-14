import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Builds the project pages' EVA-UI widgets into ../js/eva, apart from the
// home page's maps: src/levels.tsx into eva-levels.js and eva-levels.css
// (solo5-mac.html), src/strips.tsx into eva-strips.js and eva-strips.css
// (pantheon.html), src/wave.tsx into eva-wave.js and eva-wave.css
// (kykeon.html), src/scope.tsx into eva-scope.js and eva-scope.css
// (soma.html), src/connectors.tsx into eva-connectors.js and
// eva-connectors.css (browser.html), src/flow.tsx into eva-flow.js and
// eva-flow.css (agora.html) and src/stack.tsx into eva-stack.js and
// eva-stack.css (solo5-mac.html, with the level bars), sharing a React chunk. Run after vite.config.ts's build,
// which empties ../js/eva (`npm run build` runs both).
export default defineConfig({
  plugins: [react()],
  base: "/js/eva/",
  build: {
    outDir: "../js/eva",
    emptyOutDir: false,
    cssCodeSplit: true,
    rollupOptions: {
      input: { levels: "src/levels.tsx", strips: "src/strips.tsx", wave: "src/wave.tsx", scope: "src/scope.tsx", connectors: "src/connectors.tsx", flow: "src/flow.tsx", stack: "src/stack.tsx" },
      output: {
        entryFileNames: "eva-[name].js",
        chunkFileNames: "eva-pages-[name]-[hash].js",
        assetFileNames: "eva-[name][extname]",
      },
    },
  },
});
