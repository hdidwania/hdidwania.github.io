import fs from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
export const mode = process.env.CONCERT_BUILD || "off";
if (!["off", "candidate", "release"].includes(mode))
  throw Error("Unknown CONCERT_BUILD");
export const concertPaths = [
  "/wrapped/concert-2026/",
  "/wrapped/concert-2026/lineup/",
  "/wrapped/concert-2026/gallery/",
];
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
export default {
  name: "concert-release",
  hooks: {
    "astro:build:done": ({ dir }) => {
      if (mode === "off") return;
      const source = process.env.CONCERT_PACK || ".astro/concert-pack";
      const manifest = fs.readFileSync(join(source, "manifest.json"));
      if (
        mode === "release" &&
        hash(manifest) !== process.env.CONCERT_APPROVED_SHA256
      )
        throw Error("Release manifest has not been approved");
      const { entries, edition } = JSON.parse(manifest);
      const names = Object.keys(entries);
      if (
        edition !== "2026-full" ||
        names.length !== 449 ||
        names.filter((n) => n.endsWith(".m4a")).length !== 9 ||
        names.filter((n) => n.endsWith(".mp4")).length !== 3
      )
        throw Error("Incomplete release pack");
      const target = join(fileURLToPath(dir), "_cw");
      fs.mkdirSync(target, { recursive: true });
      for (const name of names) {
        if (
          !/^[\w-]+\.(?:webp|jpg|ttf|mp4|m4a|txt)$|^(?:paint|engine)\.js$|^(?:gallery|data)\.json$/.test(
            name,
          )
        )
          throw Error("Unexpected release file " + name);
        const bytes = fs.readFileSync(join(source, name));
        if (hash(bytes) !== entries[name].sha256)
          throw Error("Changed release file " + name);
        fs.writeFileSync(join(target, name), bytes);
      }
    },
  },
};
