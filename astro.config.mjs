import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { siteFeatures } from "./src/config/features.ts";

export default defineConfig({
  site: "https://hdidwania.github.io",
  integrations: [
    mdx(),
    sitemap({
      filter: (page) =>
        !siteFeatures.minimalLaunch || page === "https://hdidwania.github.io/",
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: "github-light",
    },
  },
});
