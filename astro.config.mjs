import release, { mode, concertPaths } from "./scripts/concert-release.mjs";
import concert from "./scripts/concert-assets.mjs";
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { isMinimalPublicPath, siteFeatures } from "./src/config/features.ts";

export default defineConfig({
  ...(process.env.CONCERT_REVIEW === "1"
    ? { devToolbar: { enabled: false } }
    : {}),
  ...(mode === "candidate" ? { outDir: "./.astro/concert-site" } : {}),
  site: "https://hdidwania.github.io",
  integrations: [
    concert,
    release,
    mdx(),
    sitemap({
      filter: (page) =>
        (mode !== "off" && concertPaths.includes(new URL(page).pathname)) ||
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
