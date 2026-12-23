import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://www.codingbuds.com",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    // NEXT_PUBLIC_ is kept so EmailJS variables already set in Vercel keep working.
    envPrefix: ["PUBLIC_", "NEXT_PUBLIC_"],
  },
});
