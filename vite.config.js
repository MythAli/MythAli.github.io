// LIBRARY IMPORTS
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// HELPERS IMPORTS
import highlightCode from "./highlightCode.js";

export default defineConfig({
  plugins: [highlightCode(), react()],
  base: "./", // Relative paths, so the built site works at any URL (Including a GitHub Pages subfolder)
});
