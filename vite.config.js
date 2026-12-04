import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./",
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.js"],
    // compile the token module so components get real colors and breakpoints
    css: { include: [/tokens\.module\.scss$/] },
  },
});
