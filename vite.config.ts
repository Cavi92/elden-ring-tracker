import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
// NOTE: Before deploying to GitHub Pages, replace YOUR_REPO_NAME below
// with your actual GitHub repository name (e.g. "cavicosa-com").
// The deployed URL will be: https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/elden-ring-app/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/elden-ring-tracker/",
  server: {
    host: "0.0.0.0",
    port: 5176,
  },
});
