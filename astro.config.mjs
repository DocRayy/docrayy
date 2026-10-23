// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  site: "https://docrayy.my.id",
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [icon(), sitemap(), react()],
});