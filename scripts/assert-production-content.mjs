import { mode, concertPaths } from "./concert-release.mjs";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL(
  mode === "candidate" ? "../.astro/concert-site" : "../dist",
  import.meta.url,
).pathname;
const forbidden = [
  "draft-only",
  "[Review before publishing]",
  "[Add ",
  "[Confirm ",
  "Date to confirm",
  "Dates to confirm",
  "draft case-study shell",
  "This section will describe",
  "will be added after review",
  "placeholder project page",
  "placeholder reading shelf",
  "public-safe",
  "date to confirm",
  "draft content",
  "review before publishing",
  "coming soon",
  "placeholder",
  "TODO",
  "personal tools",
];

const approvedCopy = [
  "I’m Himansu Didwania, a Founding Engineer at Sarvam AI. I work on speech synthesis, multilingual AI, and the path from research systems to production.",
  "Outside work, I spend time with heavy music, fantasy, photography, and guitar.",
  "Speech · Systems · AI",
];

const hiddenRoutes = [
  "projects/index.html",
  "writing/index.html",
  "studio/index.html",
  "life/index.html",
  "library/index.html",
  "collections/index.html",
  "ideas/index.html",
  "timeline/index.html",
  "now/index.html",
  "uses/index.html",
  "principles/index.html",
  "archive/index.html",
  "search/index.html",
  "work/multilingual-speech-systems/index.html",
  "projects/luthier/index.html",
  "writing/transformers-and-inductive-biases/index.html",
  "studio/music/index.html",
  "library/books/index.html",
];

function walk(dir) {
  for (const item of readdirSync(dir)) {
    const path = join(dir, item);
    if (statSync(path).isDirectory()) {
      walk(path);
      continue;
    }
    if (
      !path.endsWith(".html") &&
      !path.endsWith(".xml") &&
      !path.endsWith(".json")
    )
      continue;
    const text = readFileSync(path, "utf8").toLowerCase();
    for (const needle of forbidden) {
      if (text.includes(needle.toLowerCase())) {
        throw new Error(`Production output contains ${needle} in ${path}`);
      }
    }
  }
}

walk(root);

function readDist(path) {
  return readFileSync(join(root, path), "utf8");
}

function count(text, needle) {
  return text.split(needle).length - 1;
}

const home = readDist("index.html");

for (const text of approvedCopy) {
  if (!home.includes(text))
    throw new Error(`Homepage missing approved copy: ${text}`);
}

const expectedLinks = [
  "mailto:hdidwania1997@gmail.com",
  "https://github.com/hdidwania",
  "https://www.linkedin.com/in/himansu-didwania/",
  "https://x.com/hdidwania1997",
];

for (const href of expectedLinks) {
  if (count(home, `href="${href}"`) !== 1) {
    throw new Error(`Expected exactly one homepage link for ${href}`);
  }
}

if (!home.includes("Built with Astro and Luthier.")) {
  throw new Error("Homepage footer missing minimal footer text");
}

const footerStart = home.indexOf("<footer");
const footer = footerStart >= 0 ? home.slice(footerStart) : "";
if (footer.includes("<a ")) {
  throw new Error("Minimal launch footer contains links");
}

for (const route of hiddenRoutes) {
  const path = join(root, route);
  if (!existsSync(path)) continue;
  const text = readFileSync(path, "utf8");
  if (!text.includes('http-equiv="refresh" content="0; url=/"')) {
    throw new Error(`${route} does not include a static redirect to /`);
  }
  if (
    !text.includes('<link rel="canonical" href="https://hdidwania.github.io/">')
  ) {
    throw new Error(`${route} does not canonicalize to /`);
  }
  if (!text.includes('<meta name="robots" content="noindex,nofollow">')) {
    throw new Error(`${route} is missing noindex,nofollow`);
  }
  if (!text.includes('href="/">')) {
    throw new Error(`${route} is missing a visible homepage fallback link`);
  }
}

const sitemap = readDist("sitemap-0.xml");
if (
  !sitemap.includes("<loc>https://hdidwania.github.io/</loc>") ||
  !sitemap.includes("<loc>https://hdidwania.github.io/about/</loc>") ||
  !sitemap.includes("<loc>https://hdidwania.github.io/work/</loc>") ||
  count(sitemap, "<url>") !== (mode === "off" ? 3 : 6)
) {
  throw new Error("Sitemap differs from the launch allowlist");
}

const rss = readDist("rss.xml");
if (rss.includes("<item>")) {
  throw new Error("RSS should not expose entries during minimal launch");
}

const about = readDist("about/index.html");
if (about.includes('http-equiv="refresh" content="0; url=/"')) {
  throw new Error("About should not redirect during minimal launch");
}
if (about.includes('<meta name="robots" content="noindex,nofollow">')) {
  throw new Error("About should be indexable during minimal launch");
}
if (!about.includes("<title>About - Himansu Didwania</title>")) {
  throw new Error("About is missing the expected metadata title");
}
if (!about.includes("<h1")) {
  throw new Error("About is missing the Markdown page title");
}

const work = readDist("work/index.html");
if (work.includes('http-equiv="refresh" content="0; url=/"')) {
  throw new Error("Work should not redirect during minimal launch");
}
if (work.includes('<meta name="robots" content="noindex,nofollow">')) {
  throw new Error("Work should be indexable during minimal launch");
}
if (!work.includes("<title>Work - Himansu Didwania</title>")) {
  throw new Error("Work is missing the expected metadata title");
}
for (const text of [
  "Bulbul v4",
  "Bulbul v3",
  "Bulbul v2",
  "Bulbul v1",
  "Sarvam Dub",
  "Earlier research",
]) {
  if (!work.includes(text)) {
    throw new Error(`Work is missing frozen content: ${text}`);
  }
}

if (mode === "off") {
  if (
    existsSync(join(root, "_cw")) ||
    existsSync(join(root, "wrapped/concert-2026")) ||
    home.includes("wrapped/concert-2026")
  )
    throw Error("Concert leak");
} else {
  if (!home.includes('href="/wrapped/concert-2026/"'))
    throw Error("Missing concert link");
  for (const path of concertPaths) {
    const html = readDist(path.slice(1) + "index.html"),
      url = "https://hdidwania.github.io" + path;
    const card =
      path.split("/").at(-2).replace("concert-2026", "main") + ".jpg";
    if (
      !sitemap.includes("<loc>" + url + "</loc>") ||
      !html.includes('rel="canonical" href="' + url + '"') ||
      !html.includes('property="og:url" content="' + url + '"') ||
      html.includes("noindex") ||
      !html.includes('name="twitter:card" content="summary_large_image"') ||
      count(html, "/_cw/" + card) !== 2 ||
      !existsSync(join(root, "_cw", card))
    )
      throw Error("Invalid discovery metadata for " + path);
  }
}
