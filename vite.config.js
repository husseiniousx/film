import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { hmr: { overlay: true } } // set to false if you want to hide it
});
