import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/landing-page-wedding/",
  plugins: [tailwindcss()],
  server: {
    proxy: {
      "/api": "http://localhost:4000", // stuurt /api naar Express
    },
  },
});
