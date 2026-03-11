import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/",
  server: {
    proxy: {
      "/system-status": "http://localhost:5000",
      "/api/alerts": "http://localhost:5000",
      "/image-upload": "http://localhost:5000",
      "/video-upload": "http://localhost:5000",
      "/live-camera": "http://localhost:5000",
      "/video-feed": "http://localhost:5000",
      "/alerts": "http://localhost:5000",
      "/dashboard": "http://localhost:5000",
      "/static": "http://localhost:5000",
    },
  },
  build: {
    outDir: path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../finalProject/static/react"),
    emptyOutDir: true,
    assetsDir: "assets",
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
        entryFileNames: "assets/app.js",
        chunkFileNames: "assets/app.js",
        assetFileNames: (assetInfo) => {
          const name = assetInfo?.name || "";
          if (name.endsWith(".css")) return "assets/app.css";
          return "assets/[name][extname]";
        },
      },
    },
  },
});
