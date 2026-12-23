import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: process.env.DEPLOY_TARGET === "cloudflare" ? "/" : "/alonso-space/",

  plugins: [react()],

  build: {
    rolldownOptions: {
      input: ["index.html", "servicios/index.html"],
    },
  },
});
