import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/product": "http://localhost:3000",
      "/inventory": "http://localhost:3000",
      "/health": "http://localhost:3000",
    },
  },
});
