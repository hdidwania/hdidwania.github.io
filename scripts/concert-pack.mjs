import { prepare } from "./concert-assets.mjs";
import fs from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { join } from "node:path";
const sharp = createRequire(createRequire(import.meta.url).resolve("astro"))(
  "sharp",
);
const files = await prepare(false);
const dir = ".astro/concert-pack";
fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
const entries = {};
for (const [key, path] of [...files].sort()) {
  const name = key.slice(5);
  if (!/^[\w.-]+$/.test(name)) throw Error(name);
  const data = fs.readFileSync(path);
  if (/\.(webp|jpg)$/.test(name)) {
    const { exif, xmp, iptc, width, height } = await sharp(data).metadata();
    if (exif || xmp || iptc || !width || !height)
      throw Error("Invalid image " + name);
    if (name.endsWith(".jpg") && (width !== 1200 || height !== 630))
      throw Error("Invalid share image");
  } else if (/\.(mp4|m4a)$/.test(name)) {
    const info = JSON.parse(
      execFileSync("ffprobe", [
        "-v",
        "error",
        "-show_entries",
        "stream=codec_type:stream_tags:format_tags",
        "-of",
        "json",
        path,
      ]),
    );
    if (
      info.streams.length !== 1 ||
      info.streams[0].codec_type !==
        (name.endsWith("mp4") ? "video" : "audio") ||
      /location|creation_time|latitude|longitude|serial_number|com.apple.quicktime|\/Users\//i.test(
        JSON.stringify(info),
      )
    )
      throw Error("Invalid AV stream or private metadata " + name);
  } else if (
    /\.(js|json|txt)$/.test(name) &&
    /\/Users\/|\/home\/|file:\/\/|sha256|privateOnly|approvalReference|sourceSequence|\.m4a\.tmp/i.test(
      data.toString(),
    )
  )
    throw Error("Internal data in " + name);
  const sha256 = createHash("sha256").update(data).digest("hex");
  entries[name] = { bytes: data.length, sha256 };
  fs.writeFileSync(join(dir, name), data);
}
const manifest =
  JSON.stringify({ edition: "2026-full", entries }, null, 2) + "\n";
fs.writeFileSync(join(dir, "manifest.json"), manifest);
console.log(
  "Files",
  files.size,
  "bytes",
  Object.values(entries).reduce((sum, item) => sum + item.bytes, 0),
);
console.log(
  "Manifest SHA-256",
  createHash("sha256").update(manifest).digest("hex"),
);
