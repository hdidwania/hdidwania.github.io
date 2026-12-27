// Fast integration test of the actual narrative and score. No browser, speaker or GPU.
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import vm from "node:vm";
import { setImmediate as flush } from "node:timers/promises";
const dir = process.argv[2] || ".astro/concert-site";
const read = (n) => readFileSync(dir + "/_cw/" + n, "utf8");
const { states, crowds } = JSON.parse(read("data.json"));
const { shots } = JSON.parse(read("gallery.json"));
assert.equal(shots.length, 202);
assert.equal(shots.filter((s) => s.tier === "S").length, 53);
assert.equal(new Set(shots.map((s) => s.id)).size, 202);
assert.equal(crowds.length, 18);
assert.equal(crowds.filter((c) => c.attendance).length, 7);
for (const s of shots)
  for (const suffix of ["", "-sm"])
    assert(existsSync(dir + "/_cw/" + s.id + suffix + ".webp"));
const ids = states.map((s) => s.sceneId);
const noop = () => {};
class Node {
  dataset = {};
  style = {};
  classList = { toggle: noop };
  handlers = {};
  addEventListener(k, f) {
    this.handlers[k] = f;
  }
  getContext() {
    return { drawImage: noop };
  }
  cloneNode() {
    return new Node();
  }
  animate() {
    return { cancel: noop };
  }
  append() {}
  replaceChildren() {}
  remove() {}
  focus() {}
  closest() {
    return null;
  }
  play() {
    assert(existsSync(dir + this.src));
    return Promise.resolve();
  }
  pause() {}
  removeAttribute() {}
  load() {}
}
class Image {
  decode() {
    assert(existsSync(dir + this.src));
    return Promise.resolve();
  }
}
const node = () => ({
  connect: noop,
  disconnect: noop,
  start: noop,
  stop: noop,
  gain: {
    setValueAtTime: noop,
    linearRampToValueAtTime: noop,
    cancelScheduledValues: noop,
  },
});
const pcm = new Map();
class AudioContext {
  state = "running";
  currentTime = 0;
  sampleRate = 8000;
  createGain = node;
  createBufferSource = node;
  createAnalyser = node;
  resume() {
    this.state = "running";
  }
  suspend() {
    this.state = "suspended";
  }
  createBuffer(numberOfChannels, length, sampleRate) {
    const data = new Float32Array(length);
    return {
      numberOfChannels,
      length,
      sampleRate,
      duration: length / sampleRate,
      getChannelData: () => data,
    };
  }
  decodeAudioData(bytes) {
    if (!pcm.has(bytes.length)) {
      const raw = execFileSync(
        "ffmpeg",
        [
          "-v",
          "error",
          "-i",
          "pipe:0",
          "-ac",
          "1",
          "-ar",
          "8000",
          "-f",
          "f32le",
          "pipe:1",
        ],
        { input: bytes, maxBuffer: 8e6 },
      );
      pcm.set(bytes.length, raw);
    }
    const raw = pcm.get(bytes.length),
      buffer = this.createBuffer(1, raw.length / 4, 8000);
    buffer
      .getChannelData()
      .set(new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4));
    return buffer;
  }
}
async function run(mode) {
  const elements = new Map(),
    $ = (k) => {
      if (!elements.has(k)) elements.set(k, new Node());
      return elements.get(k);
    };
  const main = $("main"),
    events = {},
    seen = [],
    warnings = [];
  let now = 0,
    frame,
    update;
  const env = {
    console: {
      ...console,
      warn: (...a) => warnings.push(a),
      error: (...a) => warnings.push(a),
    },
    URL,
    location: { search: "", reload: noop },
    performance: { now: () => now },
    AudioContext,
    Image,
    innerWidth: 390,
    innerHeight: 844,
    devicePixelRatio: 3,
    document: {
      body: { dataset: { page: "concert-2026" } },
      querySelector: $,
      createElement: () => new Node(),
      fonts: { load: async () => [] },
      addEventListener: noop,
    },
    requestAnimationFrame: (f) => {
      frame = f;
      return 1;
    },
    cancelAnimationFrame: () => (frame = null),
    setTimeout: noop,
    clearTimeout: noop,
    setInterval: (f) => (update = f),
    addEventListener: (k, f) => (events[k] = f),
    matchMedia: () => ({ matches: mode === "reduced" }),
    fetch: async (url) => ({
      ok: true,
      json: async () => JSON.parse(read("data.json")),
      arrayBuffer: async () => readFileSync(dir + url),
    }),
  };
  env.window = env;
  vm.runInNewContext(read("engine.js"), env);
  vm.runInNewContext(read("paint.js"), env);
  env.concertArt.paint = () => [];
  const score = env.deck.score;
  const mainBundle = readdirSync(dir + "/_astro").find(
    (n) => n.startsWith("Page.astro_") && n.endsWith(".js"),
  );
  const src = readFileSync(dir + "/_astro/" + mainBundle, "utf8");
  assert(!src.includes("Review scene"));
  await vm.runInNewContext(src, env);
  const wait = async () => {
    await flush();
    update();
    const s = main.dataset.scene;
    if (seen.at(-1) !== s) seen.push(s);
    assert.deepEqual(warnings, []);
    assert.equal($("output").hidden, true);
  };
  const tick = async (ms) => {
    for (let n = 0; n < ms; n += 50) {
      now += 50;
      if (score.ctx?.state === "running") score.ctx.currentTime += 0.05;
      const f = frame;
      frame = null;
      f?.(now);
      if (main.dataset.scene !== seen.at(-1)) await wait();
    }
    await wait();
  };
  const wheel = () =>
    events.wheel({ target: main, deltaX: 0, deltaY: 80, deltaMode: 0 });
  await wait();
  if (mode === "guided" || mode === "reduced") {
    $("#begin").onclick();
    await wait();
    await tick(280000);
    assert.equal(main.dataset.scene, ids[29]);
    assert.equal(score.getState().nowPlaying, null);
    assert.equal(score.getState().totalStarts, 8);
    wheel();
    await tick(600);
    assert(!score.getState().encoreArmed);
    $("#wait").onclick();
    await wait();
    await tick(28000);
    assert.equal(score.getState().totalStarts, 9);
    assert.equal($("#outro").hidden, false);
  } else {
    $("#silent").onclick();
    await wait();
    for (let i = 1; i < 35; i++) {
      if (i === 30) $("#wait").onclick();
      else if (mode === "wheel") {
        wheel();
        wheel();
      } else if (mode === "swipe") {
        main.handlers.touchstart({
          target: main,
          touches: [{ clientX: 190, clientY: 500 }],
        });
        main.handlers.touchend({
          changedTouches: [{ clientX: 190, clientY: 100 }],
        });
        main.handlers.click({ target: main, clientX: 300 });
      } else $("#forward").onclick();
      await wait();
      await tick(300);
      assert.equal(main.dataset.scene, ids[i]);
    }
  }
  assert.deepEqual(seen, ids);
  assert.equal(score.getState().error, null);
  console.log(
    mode,
    seen.length,
    "states",
    score.getState().totalStarts,
    "starts",
  );
}
for (const mode of ["guided", "reduced", "tap", "wheel", "swipe"])
  await run(mode);
