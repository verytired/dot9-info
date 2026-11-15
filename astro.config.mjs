import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({ site: "https://dot9.info", integrations: [sitemap()] });
