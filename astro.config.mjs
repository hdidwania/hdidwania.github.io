import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { isMinimalPublicPath, siteFeatures } from "./src/config/features.ts";

export default defineConfig({
  site: "https://hdidwania.github.io",
  integrations: [
    mdx(),
    sitemap({
      filter: (page) =>
        !siteFeatures.minimalLaunch ||
        isMinimalPublicPath(new URL(page).pathname),
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: "github-light",
    },
  },
});
