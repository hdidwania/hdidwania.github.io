import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";
import { createHash } from "node:crypto";
const root =
  process.env.CONCERT_SOURCE ||
  join(
    homedir(),
    "Documents/ChatGPT/Concert Wrapped 2026/editorial/phase-4d-final",
  );
const read = (p) => fs.readFileSync(join(root, p), "utf8");
const json = (p) => JSON.parse(read(p + ".json"));
export async function prepare(privateReview = true) {
  const sharp = createRequire(createRequire(import.meta.url).resolve("astro"))(
    "sharp",
  );
  const cache = join(tmpdir(), "wrapped-live-v2");
  fs.mkdirSync(cache, { recursive: true, mode: 0o700 });
  const files = new Map();
  const put = (name, path) => files.set("/_cw/" + name, path);
  const generated = (name, value) => {
    const file = join(cache, (privateReview ? "local-" : "full-") + name);
    fs.writeFileSync(file, value);
    put(name, file);
  };
  const jsonCopy = json("copy"),
    seq = json("sequence"),
    gallery = json("gallery"),
    acts = json("artists"),
    genres = json("genres").artists;
  if (
    seq.length !== 35 ||
    acts.length !== 34 ||
    gallery.length !== 202 ||
    gallery.filter((g) => g.tier === "S").length !== 53 ||
    gallery.filter((g) => g.tier === "A").length !== 149
  )
    throw Error("Unexpected baseline");
  const shots = gallery.map(
    ({ index, id, event, venue, date, credit, tier }) => ({
      index,
      id,
      event,
      venue,
      date,
      credit,
      tier,
    }),
  );
  generated("gallery.json", JSON.stringify({ shots }));
  generated(
    "data.json",
    JSON.stringify({
      crowds: json("crowds").events.map(
        ({ date, show, venue, attendance, confidence }) => ({
          date,
          show,
          venue,
          attendance,
          confidence,
        }),
      ),
      acts: acts.map(
        ({ name, id, origin, styles, shows, formation, wiki }) => ({
          name,
          formed: formation?.[0],
          wiki,
          origin,
          styles,
          genre: genres.find((g) => g.id === id).primary,
          shows: shows.map(({ date, place, url, status }) => ({
            date,
            place,
            url,
            status,
          })),
        }),
      ),
      states: seq.map(
        ({ sceneId, seconds, cueId, title, canvasId, media }, i) => ({
          sceneId,
          canvasId,
          media: media.map((x) => x.path),
          clips: media
            .filter((x) => x.clip)
            .map((x) => x.clip.split("/").pop()),
          seconds,
          cueId,
          title,
          words: jsonCopy[i].canvasText,
        }),
      ),
      months: json("stats").months,
      hist: json("stats").hist,
    }),
  );
  const score = read("score.js");
  const registry = json("runtime/cue-registry");
  const cues = {};
  for (const s of seq) {
    if (!s.file || cues[s.cueId]) continue;
    const {
      cueId,
      variantId,
      artist,
      title,
      fileName,
      durationSeconds,
      kind,
      sha256,
    } = registry.cues[s.cueId];
    const path = join(root, "audio", fileName);
    if (
      fileName !== s.file ||
      createHash("sha256").update(fs.readFileSync(path)).digest("hex") !==
        sha256
    )
      throw Error("Recording mismatch " + s.cueId);
    put(fileName, path);
    cues[cueId] = {
      cueId,
      variantId,
      artist,
      title,
      fileName,
      durationSeconds,
      kind,
      ...(privateReview ? { sha256 } : {}),
    };
  }
  if (Object.keys(cues).length !== 9) throw Error("Incomplete soundtrack");
  const { crossfadeSeconds, silenceCueId, encoreCueId, defaultPliniCueId } =
    registry;
  const bindings = seq.map(({ sceneId, groupId, cueId, kind }) => ({
    sceneId,
    groupId,
    cueId,
    kind,
  }));
  const controller = read("runtime/audio-controller.js");
  const begin = controller.indexOf("function createLocalAssetLoader"),
    end = controller.indexOf("class AdaptiveScore");
  if (begin < 0 || end <= begin) throw Error("Unknown score loader");
  // Only the asset transport differs. Keep all timing, overlap, sustain and navigation code.
  const runtime = [
    read("sustain.js"),
    "window.ConcertWrappedCueRegistry=" +
      JSON.stringify({
        cues,
        crossfadeSeconds,
        silenceCueId,
        encoreCueId,
        defaultPliniCueId,
      }),
    controller.slice(controller.indexOf("(function(root"), begin) +
      controller
        .slice(end)
        .replace(
          "return {AdaptiveScore,createLocalAssetLoader}",
          "return {AdaptiveScore}",
        ),
    read("runtime/sequence-adapter.js"),
    read("runtime/now-playing.js"),
    `(()=>{const registry=window.ConcertWrappedCueRegistry
    const loader=async cue=>{
      const res=await fetch('/_cw/'+encodeURIComponent(cue.fileName),{mode:'same-origin',cache:'force-cache'})
      if(!res.ok)throw Error('Recording unavailable: '+res.status)
      return res.arrayBuffer()
    }
    const score=new ConcertWrappedAudio.AdaptiveScore({registry,assetLoader:loader})
    const audio=ConcertWrappedSequence.createAdapter({registry,score,manifest:${JSON.stringify(bindings)},fullExperience:true,onError:console.warn})
    ${score.slice(score.indexOf("const disc="), score.indexOf("setInterval"))}
    ${score.slice(score.indexOf("const listening="))}
    window.deck={audio,score,disc,listening,view:ConcertWrappedNowPlaying.presentation}})()`,
  ];
  generated("engine.js", runtime.join("\n;\n"));
  put("OFL.txt", join(root, "media/OFL.txt"));
  put("gothic.ttf", join(root, "media/gothic.ttf"));
  async function image(src, name, width) {
    const path = join(root, src),
      key = createHash("sha256")
        .update(fs.readFileSync(path))
        .update("v3:" + width)
        .digest("hex");
    const out = join(cache, key + ".webp");
    if (!fs.existsSync(out))
      await sharp(path)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: width === 560 ? 85 : 94 })
        .toFile(out);
    put(name + ".webp", out);
  }
  let cursor = 0;
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      while (cursor < shots.length) {
        const s = shots[cursor++];
        await image("archive/" + s.index + ".jpg", s.id, 4096);
        await image("archive/" + s.index + ".jpg", s.id + "-sm", 560);
      }
    }),
  );
  const selected = seq.map((_, i) => i);
  const stats = json("stats");
  const book = {
    artists: acts.map(({ name, styles, origin, formation, shows }) => ({
      name,
      styles,
      origin,
      formation: formation ? [formation[0]] : null,
      shows: shows.map(({ date, place }) => ({ date, place })),
    })),
    stats: Object.fromEntries(
      ["months", "long", "hist", "eras", "countries", "scatter"].map((k) => [
        k,
        stats[k],
      ]),
    ),
  };
  let art = read("art.js").replace(
    "(m?.104:.171)",
    "(m?Math.max(.104,.164*W/H):.171)",
  );
  const atlas = read("atlas.js").split("const rooms=")[0];
  generated(
    "paint.js",
    `(()=>{const book=${JSON.stringify(book)};
${atlas}
${art}
window.concertArt={paint,selected:${JSON.stringify(selected)}}
})()`,
  );
  for (const i of selected) {
    for (const { path: src, clip } of seq[i].media) {
      if (clip) {
        const input = join(root, clip),
          out = join(
            cache,
            createHash("sha256").update(fs.readFileSync(input)).digest("hex") +
              ".mp4",
          );
        if (!fs.existsSync(out))
          execFileSync("ffmpeg", [
            "-v",
            "error",
            "-y",
            "-i",
            input,
            "-map",
            "0:v:0",
            "-c:v",
            "copy",
            "-an",
            "-map_metadata",
            "-1",
            "-map_chapters",
            "-1",
            "-movflags",
            "+faststart",
            out,
          ]);
        put(clip.split("/").pop(), out);
      }
      const name = src.split("/").pop().split(".")[0];
      const file = join(root, src);
      const key = createHash("sha256")
        .update(fs.readFileSync(file))
        .digest("hex");
      const out = join(cache, key + ".webp");
      if (!fs.existsSync(out))
        await sharp(file).rotate().webp({ lossless: true }).toFile(out);
      put("scene-" + name + ".webp", out);
    }
  }
  generated(
    "credits.txt",
    "Concert Wrapped 2026 · Himansu Didwania\nPersonal photography and footage © Himansu Didwania · @hd.shreds\nMap geometry: Natural Earth (public domain) · https://www.naturalearthdata.com/\nUnifrakturCook: SIL Open Font License, see OFL.txt\nLineup engraving created for Concert Wrapped. Encore uses an external booking photograph and Limp Bizkit mark via Seeklogo.\nMusic\n" +
      Object.values(cues)
        .map((c) => c.artist + " — " + c.title)
        .join("\n"),
  );
  await previews(sharp, cache, put, shots);
  return files;
}
async function previews(sharp, cache, put, shots) {
  for (const kind of ["main", "lineup", "gallery"]) {
    const out = join(cache, kind + ".jpg");
    const poster = kind === "lineup",
      gallery = kind === "gallery";
    const source = poster
      ? "poster-wide.jpg"
      : gallery
        ? "archive/" + shots.find((x) => x.tier === "S").index + ".jpg"
        : "media/arena.jpg";
    let card = sharp(join(root, source))
      .rotate()
      .resize(1200, 630, {
        fit: poster ? "contain" : "cover",
        background: "#090c11",
      });
    if (!poster)
      card = card.composite([
        {
          input: Buffer.from(
            `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#02050b" stop-opacity=".1"/><stop offset="1" stop-color="#02050b" stop-opacity=".96"/></linearGradient></defs><rect width="1200" height="630" fill="url(#shade)"/><g font-family="Arial,sans-serif" fill="#f4f4ee"><text x="60" y="88" font-size="26" letter-spacing="4">HIMANSU DIDWANIA   /   2026</text><text x="54" y="422" font-size="100" font-weight="900">${gallery ? "Through my lens." : "CONCERT WRAPPED"}</text><text x="60" y="516" fill="#d9c18b" font-size="37">${gallery ? "202 photographs   /   India + Japan" : "18 dates   /   34 artists   /   India + Japan"}</text></g></svg>`,
          ),
        },
      ]);
    await card.jpeg({ quality: 90, mozjpeg: true }).toFile(out);
    put(kind + ".jpg", out);
  }
}
export default {
  name: "concert-review",
  hooks: {
    "astro:config:setup": async ({ command, updateConfig }) => {
      if (command !== "dev" || process.env.CONCERT_REVIEW !== "1") return;
      const files = await prepare();
      updateConfig({
        vite: {
          plugins: [
            {
              name: "private-score",
              configureServer(server) {
                server.middlewares.use((req, res, next) => {
                  const path = req.url.split("?")[0],
                    file = files.get(path);
                  if (!file && !path.startsWith("/wrapped/concert-2026"))
                    return next();
                  if (
                    !["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(
                      req.socket.remoteAddress,
                    ) ||
                    !/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(
                      req.headers.host,
                    )
                  ) {
                    res.statusCode = 403;
                    return res.end();
                  }
                  if (!file) return next();
                  res.setHeader(
                    "Content-Type",
                    {
                      webp: "image/webp",
                      jpg: "image/jpeg",
                      mp4: "video/mp4",
                      txt: "text/plain",
                      js: "text/javascript",
                      json: "application/json",
                      m4a: "audio/mp4",
                      ttf: "font/ttf",
                    }[path.split(".").pop()],
                  );
                  res.setHeader(
                    "Cache-Control",
                    "private, max-age=0, must-revalidate",
                  );
                  res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
                  fs.createReadStream(file).pipe(res);
                });
              },
            },
          ],
        },
      });
    },
  },
};
