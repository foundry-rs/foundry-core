import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  // `pnpm dev` serves the app from Vite, so forward API calls to a server on the default port.
  server: {
    // Leave CORS to the Rust server: Vite's default allows any loopback origin and answers
    // preflights itself, which would let other local pages use the proxied API.
    cors: false,
    proxy: {
      "/api": { target: "http://127.0.0.1:9545", changeOrigin: true },
    },
  },
  build: {
    outDir: "../assets",
    emptyOutDir: true,
    assetsDir: ".",
    sourcemap: true,
    cssCodeSplit: false,
    modulePreload: false,
    rollupOptions: {
      input: "index.html",
      output: {
        codeSplitting: false,
        manualChunks: undefined,
        entryFileNames: "main.js",
        chunkFileNames: "main.js",
        assetFileNames: (assetInfo) =>
          assetInfo.name?.endsWith(".css") ? "styles.css" : "[name][extname]",
      },
    },
  },
});
