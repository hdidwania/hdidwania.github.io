import { prepare } from "./concert-assets.mjs";
import { readFileSync, statSync } from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
const files = await prepare();
const read = (n) => readFileSync(files.get("/_cw/" + n));
const ctx = {
  console,
  structuredClone,
  URL,
  location: { href: "http://localhost/" },
  performance,
  setTimeout,
  clearTimeout,
};
ctx.window = ctx;
vm.runInNewContext(read("engine.js").toString(), ctx);
const { score, audio } = ctx.deck;
const data = JSON.parse(read("data.json"));
assert.equal(
  data.states.reduce((a, s) => a + s.seconds, 0),
  300,
);
assert.equal(data.acts.length, 34);
assert.equal(new Set(data.acts.map((a) => a.genre)).size, 22);
const cues = new Set(
  data.states.map((s) => s.cueId).filter((c) => c !== "SILENCE"),
);
assert.equal(cues.size, 9);
for (const id of cues) {
  const c = ctx.ConcertWrappedCueRegistry.cues[id];
  assert.equal(
    createHash("sha256").update(read(c.fileName)).digest("hex"),
    c.sha256,
  );
}
const go = (i, advance = false) =>
  audio.navigate(data.states[i].sceneId, {
    reason: advance ? "advance" : "jump",
    userInitiated: advance,
  });
await go(30);
assert(!score.getState().encoreArmed);
for (const i of [0, 1, 2, 3, 8, 13, 14, 15, 19, 8, 0, 29]) await go(i);
assert.equal(score.getState().requestedCueId, "SILENCE");
await go(30, true);
assert(score.getState().encoreArmed);
await go(33);
assert(score.getState().encoreArmed);
await go(0);
assert(!score.getState().encoreArmed);
console.log("Score routing and hashes passed", files.size, "assets");
for (const n of ["scene-arena.webp", "engine.js", "data.json", "gothic.ttf"])
  console.log(n, statSync(files.get("/_cw/" + n)).size);
