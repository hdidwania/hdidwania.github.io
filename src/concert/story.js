const $ = (s) => document.querySelector(s);
const main = $("main"),
  dialog = $("dialog"),
  page = document.body.dataset.page;
function details(html) {
  $("article").innerHTML = html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector("button").focus({ preventScroll: true });
}
async function init() {
  if (page === "gallery")
    return (await import("./gallery.js")).gallery(main, dialog);
  const { crowds, acts, states, months, hist } = await (
    await fetch("/_cw/data.json")
  ).json();
  function artist(i) {
    const a = acts[i];
    details(
      `<small>${a.origin.join(" · ")}${a.formed ? " · formed " + a.formed : ""}</small><h2>${a.name}</h2>${a.wiki?.startsWith("https://") ? `<a href="${a.wiki}" target="_blank" rel="noopener">Wikipedia ↗</a>` : ""}<p>${a.styles.join(" · ")}</p>${a.shows.map((s) => `<p>${s.date} · ${s.status}<br>${s.place}</p>${s.url?.startsWith("https://") ? `<a href="${s.url}" target="_blank" rel="noopener">Setlist ↗</a>` : ""}`).join("")}`,
    );
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (b) artist(+b.dataset.act);
  });
  const { paint, selected } = window.concertArt;
  const solo = page === "lineup",
    story = selected.map((i) => states[i]),
    gate = selected.indexOf(29);
  const { score, audio, view, disc, listening } = window.deck || {};
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const review =
    import.meta.env.DEV &&
    !solo &&
    new URLSearchParams(location.search).has("review");
  main.innerHTML = `<h1 class="sr">Concert Wrapped 2026</h1><canvas aria-hidden="true"></canvas><div id="hits"></div><div class="sr" aria-live="polite"></div>
  <div id="entry"><button id="begin">Begin with sound</button><button id="self">Self-paced</button><button id="silent">Silent</button></div>
  <button id="wait" hidden>Wait for encore</button>
  <div id="outro" hidden><button id="replay">Replay</button><a href="/wrapped/concert-2026/lineup/">Lineup</a><a href="/wrapped/concert-2026/gallery/">Gallery</a></div>
  <nav hidden><button id="back" aria-label="Previous scene">‹</button><button id="guide">Guide</button><button id="pause">Pause</button><button id="notes">Details</button><button id="forward" aria-label="Next scene">›</button></nav>
  <aside hidden><div id="more" hidden><p></p><progress aria-label="Playback"></progress><a target="_blank" rel="noopener">Listen ↗</a></div><button id="song" aria-expanded="false"></button><button id="mute"></button></aside>
  <output hidden></output>`;
  const canvas = $("canvas"),
    ctx = canvas.getContext("2d"),
    hits = $("#hits"),
    cache = new Map();
  const load = (path) => {
    const id = path.split("/").pop().split(".")[0];
    if (!cache.has(id)) {
      if (cache.size >= 6) cache.delete(cache.keys().next().value);
      const image = new Image();
      image.src = "/_cw/scene-" + id + ".webp";
      cache.set(
        id,
        image
          .decode()
          .then(() => [id.replace(/^(\d+)s$/, "$1"), image])
          .catch((error) => {
            cache.delete(id);
            throw error;
          }),
      );
    }
    return cache.get(id);
  };
  const assets = async (scene) =>
    Object.fromEntries(await Promise.all(scene.media.map(load)));
  const videos = new Map();
  function clearVideos() {
    for (const v of videos.values()) {
      v.pause();
      v.removeAttribute("src");
      v.load();
    }
    videos.clear();
  }
  function syncVideos() {
    if (scene?.canvasId !== 19 || reduced.matches) {
      clearVideos();
      return;
    }
    for (const name of scene.clips) {
      let v = videos.get(name);
      if (!v) {
        v = document.createElement("video");
        v.loop = true;
        v.playsInline = true;
        v.muted = true;
        v.src = "/_cw/" + name;
        videos.set(name, v);
      }
      if (paused || document.hidden || dialog.open) v.pause();
      else v.play().catch(() => {});
    }
  }
  dialog.addEventListener("close", syncVideos);
  dialog.addEventListener("toggle", syncVideos);
  const font = document.fonts.load("40px Ritual").catch(() => []);
  let index = -1,
    scene,
    time = 0,
    media,
    serial = 0,
    started = solo,
    guided = false,
    paused = false,
    ready = false,
    frame,
    last,
    offset = 0,
    fade,
    preload;
  const resize = () => {
    const scale = Math.min(
      devicePixelRatio || 1,
      2,
      2400 / Math.max(innerWidth, innerHeight),
    );
    canvas.width = Math.round(innerWidth * scale);
    canvas.height = Math.round(innerHeight * scale);
    if (ready) draw(true);
  };
  resize();
  addEventListener("resize", resize);
  function draw(bind = false) {
    let age = time;
    if (score && guided && [0, 21, 29, 26].includes(scene.canvasId)) {
      const voice = score.getState().nowPlaying;
      if (
        voice?.cueId === scene.cueId &&
        !voice.sustaining &&
        Math.abs(voice.elapsedSeconds - offset - time) < 0.55
      )
        age = voice.elapsedSeconds - offset;
    }
    const layers = { ...media };
    for (const [name, v] of videos)
      if (v.readyState >= 2) layers[name.split(".")[0]] = v;
    const boxes = paint(
      ctx,
      layers,
      scene.canvasId,
      age,
      false,
      reduced.matches,
    );
    if (bind) {
      hits.replaceChildren();
      for (const { x, y, w, h, i, label, body } of boxes) {
        const b = document.createElement("button");
        b.ariaLabel = label || acts[i].name;
        Object.assign(b.style, {
          left: x * 100 + "%",
          top: y * 100 + "%",
          width: w * 100 + "%",
          height: h * 100 + "%",
        });
        b.onclick = () => {
          if (label) details(`<h2>${label}</h2><p>${body}</p>`);
          else {
            if (!guided) {
              time = Math.max(time, 14);
              draw();
            }
            artist(i);
          }
        };
        hits.append(b);
      }
    }
  }
  function setGuide(on) {
    guided = on;
    $("#guide").textContent = on ? "Manual" : "Guide";
    $("#guide").ariaPressed = String(on);
  }
  function pause(v) {
    paused = v;
    score?.setPaused(v);
    syncVideos();
    $("#pause").textContent = v ? "Resume" : "Pause";
    if (fade?.playState === "running" && v) fade.pause();
    else if (!v && fade?.playState === "paused") fade.play();
    if (!v) startClock();
  }
  function controls() {
    const id = scene.canvasId,
      hidden =
        [25, 36, 27, 28].includes(id) ||
        (id === 26 && time < 1.55 && !reduced.matches);
    $("#entry").hidden = started;
    $("header").hidden = started && !solo;
    $("nav").hidden = !started || id === 25 || id === 37;
    $("nav").classList.toggle("discreet", hidden);
    $("#notes").hidden = hidden;
    $("#wait").hidden = id !== 25;
    $("#outro").hidden = id !== 37 || (!reduced.matches && time < 2.35);
    $("#notes").textContent = { 18: "Venues", 30: "Crowds" }[id] || "Details";
    $("#back").disabled = index === 0;

    for (const s of ["#guide", "#forward", "#back"]) $(s).hidden = solo;
    $("aside").hidden = !score || solo || hidden || !started || id === 37;
    if (hidden) {
      $("#more").hidden = true;
      $("#song").ariaExpanded = "false";
    }
    if (review && $("#pick")) $("#pick").value = scene.sceneId;
  }
  function startClock() {
    cancelAnimationFrame(frame);
    last = performance.now();
    if (ready && !paused) frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    if (!ready || paused) return;
    if (now - last >= 30) {
      if (!dialog.open) time += Math.min(0.1, (now - last) / 1000);
      last = now;
      if (
        !reduced.matches &&
        (time < 14.15 || scene.canvasId === 19) &&
        !dialog.open
      )
        draw();
      if (
        (scene.canvasId === 26 && $("aside").hidden && time >= 1.55 && score) ||
        (scene.canvasId === 37 && $("#outro").hidden && time >= 2.35)
      )
        controls();
      if (guided && !dialog.open) {
        const v = score?.getState().nowPlaying;
        const accent =
          scene.canvasId === 28 &&
          time > 3.4 &&
          v?.cueId === scene.cueId &&
          !v.sustaining &&
          v.elapsedSeconds >= 15.66;
        if (time >= scene.seconds || accent) {
          go(index + 1, "timer");
          return;
        }
      }
    }
    if (guided || (!reduced.matches && (time < 14.1 || scene.canvasId === 19)))
      frame = requestAnimationFrame(tick);
  }
  async function go(to, reason = "manual") {
    if (to < 0 || to >= story.length || dialog.open || (solo && to !== 2))
      return;
    if (
      index <= gate &&
      to > gate &&
      !(index === gate && reason === "advance" && to === gate + 1)
    )
      return;
    if (reason !== "timer") setGuide(false);
    if (to === index && reason !== "start") return;
    const token = ++serial;
    clearVideos();
    cancelAnimationFrame(frame);
    clearTimeout(preload);
    fade?.cancel();
    $(".out")?.remove();
    let out;
    if (
      ready &&
      started &&
      !reduced.matches &&
      index !== gate &&
      to !== index
    ) {
      out = canvas.cloneNode();
      out.className = "out";
      out.getContext("2d").drawImage(canvas, 0, 0);
      main.append(out);
    }
    ready = false;
    hits.replaceChildren();
    index = to;
    scene = story[to];
    time = 0;
    $("output").hidden = true;
    if (paused) pause(false);
    if (to === gate || to === story.length - 1) setGuide(false);
    if (audio && started && !solo) {
      const voice = score.getState().nowPlaying;
      offset = voice?.cueId === scene.cueId ? voice.elapsedSeconds : 0;
      audio
        .navigate(scene.sceneId, { reason, userInitiated: reason !== "timer" })
        .catch(console.warn);
    }
    controls();
    main.dataset.scene = scene.sceneId;
    document.body.dataset.canvas = scene.canvasId;
    $(".sr").textContent = scene.title + ". " + scene.words.join(" · ");
    if (to === gate) $("#wait").focus({ preventScroll: true });
    try {
      const [images] = await Promise.all([assets(scene), font]);
      if (token !== serial) return;
      media = images;
      ready = true;
      syncVideos();
      draw(true);
      if (out) {
        fade = out.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: { 25: 1400, 24: 2200, 26: 540 }[scene.canvasId] || 850,
          easing: "ease-in-out",
        });
        fade.onfinish = () => out.remove();
      }
      if (!solo && to !== gate && story[to + 1])
        preload = setTimeout(
          () => assets(story[to + 1]).catch(console.warn),
          700,
        );
      startClock();
    } catch (error) {
      if (token !== serial) return;
      out?.remove();
      $("output").hidden = false;
      $("output").textContent = "Scene unavailable. ";
      const retry = document.createElement("button");
      retry.textContent = "Retry";
      retry.onclick = () => go(index, "start");
      $("output").append(retry);
      console.error(error);
    }
  }
  function begin(mode) {
    started = true;
    go(0, "start");
    if (audio && mode !== "silent")
      audio.enable(scene.sceneId).catch(console.warn);
    setGuide(mode === "guided");
  }
  if (!audio) {
    $("#begin").textContent = "Begin";
    $("#self").hidden = true;
  }
  $("#begin").onclick = () => begin("guided");
  $("#self").onclick = () => begin("manual");
  $("#silent").onclick = () => begin("silent");
  function step(dir) {
    if (solo || !started || dialog.open) return;
    if (index === gate && dir > 0) return;
    go(index + dir);
  }
  $("#wait").onclick = () => {
    if (index === gate && ready) {
      go(gate + 1, "advance");
      setGuide(true);
    }
  };
  $("#replay").onclick = () => {
    score?.stop();
    location.reload();
  };
  $("#wait").onkeydown = (e) => {
    if (e.repeat) e.preventDefault();
  };
  $("#guide").onclick = () => {
    setGuide(!guided);
    if (guided && time >= scene.seconds) time = Math.max(0, scene.seconds - 2);
    pause(false);
  };
  $("#pause").onclick = () => pause(!paused);
  $("#back").onclick = () => step(-1);
  $("#forward").onclick = () => step(1);
  $("#notes").onclick = () => {
    if (scene.canvasId === 6) {
      details(
        "<h2>Artist origins</h2>" +
          [...new Set(acts.flatMap((a) => a.origin))]
            .map(
              (country) =>
                `<h3>${country}</h3><p>${acts
                  .filter((a) => a.origin.includes(country))
                  .map((a) => a.name)
                  .join(" · ")}</p>`,
            )
            .join("") +
          '<p>Map geometry from <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a></p>',
      );
      return;
    }
    if (scene.canvasId === 7) {
      details(
        "<h2>Genre fingerprint</h2>" +
          [...new Set(acts.map((a) => a.genre))]
            .map(
              (g) =>
                `<h3>${g}</h3><p>${acts
                  .filter((a) => a.genre === g)
                  .map((a) => a.name)
                  .join(" · ")}</p>`,
            )
            .join(""),
      );
      return;
    }
    if (scene.canvasId === 2 || scene.canvasId === 13) {
      const month = scene.canvasId === 2;
      const values = month ? months : hist;
      details(
        "<h2>" +
          scene.title +
          "</h2><table><thead><tr><th>" +
          (month ? "Month" : "Duration in minutes") +
          "</th><th>" +
          (month ? "Concert dates" : "Recordings") +
          "</th></tr></thead><tbody>" +
          values
            .map(
              (v, i) =>
                `<tr><th scope="row">${month ? new Date(2026, i).toLocaleString("en", { month: "long" }) : 2 * i + " to under " + (2 * i + 2)}</th><td>${v}</td></tr>`,
            )
            .join("") +
          "</tbody></table>",
      );
      return;
    }
    if ([18, 30].includes(scene.canvasId)) {
      details(
        "<h2>18 dates · 12 venues</h2><p>Seven dates have crowd estimates. Attendance and venue capacity are separate.</p>" +
          crowds
            .map(
              (c) =>
                `<details><summary>${c.date} · ${c.show} · ${Array.isArray(c.attendance) ? c.attendance.join("–") : (c.attendance ?? "Unknown")}</summary><p>${c.venue} · Confidence: ${c.confidence}</p></details>`,
            )
            .join("") +
          "<p>" +
          scene.words.join(" · ") +
          "</p>",
      );
      return;
    }
    details(
      "<h2>" +
        scene.title +
        "</h2>" +
        (scene.canvasId === 21
          ? acts
              .map((a, i) => `<button data-act="${i}">${a.name}</button>`)
              .join("")
          : scene.words.map((w) => "<p>" + w + "</p>").join("")) +
        (scene.canvasId === 0
          ? '<a href="/_cw/credits.txt" target="_blank" rel="noopener">Credits</a>'
          : ""),
    );
  };
  const interactive = (e) =>
    dialog.open || e.target.closest("button,a,select,aside,dialog,nav,header");
  let touch,
    blockClick = 0,
    wheel = 0,
    wheelAt = 0,
    fired = false;
  main.addEventListener("click", (e) => {
    if (interactive(e) || performance.now() < blockClick || !started) return;
    step(e.clientX < innerWidth * 0.22 ? -1 : 1);
  });
  main.addEventListener(
    "touchstart",
    (e) => {
      touch = e.touches.length === 1 && !interactive(e) ? e.touches[0] : null;
    },
    { passive: true },
  );
  main.addEventListener("touchcancel", () => (touch = null));
  main.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length !== 1) touch = null;
    },
    { passive: true },
  );
  main.addEventListener(
    "touchend",
    (e) => {
      if (!touch) return;
      const dx = touch.clientX - e.changedTouches[0].clientX,
        dy = touch.clientY - e.changedTouches[0].clientY;
      touch = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) > 45) {
        blockClick = performance.now() + 450;
        step(Math.sign(Math.abs(dx) > Math.abs(dy) ? dx : dy));
      }
    },
    { passive: true },
  );
  addEventListener(
    "wheel",
    (e) => {
      if (
        dialog.open ||
        e.ctrlKey ||
        e.target.closest("aside,select,dialog") ||
        Math.abs(e.deltaY) < Math.abs(e.deltaX)
      )
        return;
      const now = performance.now();
      if (now - wheelAt > 190) {
        wheel = 0;
        fired = false;
      }
      wheelAt = now;
      wheel +=
        e.deltaY *
        (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
      if (!fired && Math.abs(wheel) >= 34) {
        fired = true;
        step(Math.sign(wheel));
      }
    },
    { passive: true },
  );
  addEventListener("keydown", (e) => {
    if (
      dialog.open ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.target.closest("select,input") ||
      e.repeat
    )
      return;
    if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) step(-1);
    else if (
      ["ArrowRight", "ArrowDown", "PageDown"].includes(e.key) ||
      (e.key === " " && !interactive(e))
    ) {
      e.preventDefault();
      step(1);
    }
  });
  if (import.meta.env.DEV && review) {
    main.insertAdjacentHTML(
      "beforeend",
      '<select id="pick" aria-label="Review scene">' +
        story
          .slice(0, gate + 1)
          .map((s) => `<option value="${s.sceneId}">${s.title}</option>`)
          .join("") +
        "</select>",
    );
    $("#pick").onchange = (e) => {
      started = true;
      go(
        story.findIndex((s) => s.sceneId === e.target.value),
        "start",
      );
    };
  }
  let widgetTimer;
  if (!solo && score) {
    $("#song").onclick = () => {
      $("#more").hidden = !$("#more").hidden;
      $("#song").ariaExpanded = String(!$("#more").hidden);
    };
    $("#mute").onclick = () => {
      const s = score.getState();
      if (!s.ready) audio.enable(scene.sceneId).catch(console.warn);
      else score.setMute(!s.muted);
    };
    function update() {
      const s = score.getState(),
        ui = view(s),
        actual =
          ui.cueId && !(ui.cueId === "LB-TALA-02" && index < story.length - 2);
      $("#song").textContent = actual
        ? ui.artist.slice(0, 2).toUpperCase() +
          " · " +
          ui.title +
          " — " +
          ui.artist +
          " ▴"
        : ui.status;
      $("#mute").textContent = !s.ready
        ? "Sound on"
        : s.muted
          ? "Unmute"
          : "Mute";
      $("#more p").textContent = actual
        ? [
            ...disc[ui.cueId],
            ui.status,
            s.nowPlaying.sustaining ? "Sustaining" : "",
            ui.elapsed + " / " + ui.duration,
          ]
            .filter(Boolean)
            .join(" · ")
        : ui.status;
      $("#more progress").value = ui.progress || 0;
      $("#more a").hidden = !actual;
      if (actual) $("#more a").href = listening[ui.cueId];
    }
    update();
    widgetTimer = setInterval(update, 200);
  }
  reduced.onchange = () => {
    syncVideos();
    if (ready) {
      draw();
      controls();
    }
    startClock();
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && started) pause(true);
  });
  addEventListener("pageshow", (e) => {
    if (e.persisted) syncVideos();
  });
  addEventListener("pagehide", (e) => {
    clearVideos();
    if (!e.persisted) {
      cancelAnimationFrame(frame);
      clearInterval(widgetTimer);
      clearTimeout(preload);
      cache.clear();
      score?.dispose();
    }
  });
  await go(solo ? 2 : 0);
}
init().catch((e) => {
  console.error(e);
  main.textContent = "Unable to load Concert Wrapped. Please reload the page.";
});
