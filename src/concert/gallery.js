export async function gallery(main, dialog) {
  const { shots } = await (await fetch("/_cw/gallery.json")).json();
  const date = (s) =>
    new Date(s.date + "T12:00:00").toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  main.innerHTML = `<section><small>Photography by Himansu Didwania · <a href="https://www.instagram.com/hd.shreds/" target="_blank" rel="noreferrer">@hd.shreds</a></small><h1>Through my lens.</h1><p>202 photographs · 17 concert dates · India and Japan</p><button id="ed">Editorial</button> <button id="sheet">By concert</button><div class="grid"></div></section>`;
  const grid = main.querySelector(".grid"),
    article = dialog.querySelector("article");
  dialog.setAttribute("aria-label", "Photo viewer");
  article.innerHTML =
    '<img alt=""><p aria-live="polite"></p><button aria-label="Previous photo">←</button> <button aria-label="Next photo">→</button>';
  const image = article.querySelector("img");
  let list, index, touch;
  function view(i) {
    index = (i + list.length) % list.length;
    const s = list[index];
    image.src = "/_cw/" + s.id + ".webp";
    image.alt = s.credit;
    article.querySelector("p").textContent = [
      index + 1 + " / " + list.length,
      s.credit,
      date(s),
      s.venue,
      s.event,
      "© Himansu Didwania",
    ].join(" · ");
    if (!dialog.open) dialog.showModal();
  }
  function layout(ed) {
    list = [...shots];
    if (ed)
      list.sort(
        (a, b) => a.date.localeCompare(b.date) || b.tier.localeCompare(a.tier),
      );
    main.querySelector("#ed").ariaPressed = String(ed);
    main.querySelector("#sheet").ariaPressed = String(!ed);
    grid.classList.toggle("sheet", !ed);
    grid.innerHTML = list
      .map((s, i) => {
        const title =
          !ed && s.date !== list[i - 1]?.date
            ? `<h2>${s.event}<small>${date(s)} · ${s.venue}</small></h2>`
            : "";
        return (
          title +
          `<button class="${s.tier === "S" ? "hero" : i % 5 === 0 ? "wide" : ""}"><img loading="lazy" decoding="async" src="/_cw/${s.id}-sm.webp" alt="${s.credit}"><span>${date(s)}<strong>${s.credit}</strong>${s.venue}</span></button>`
        );
      })
      .join("");
    grid
      .querySelectorAll("button")
      .forEach((b, i) => (b.onclick = () => view(i)));
  }
  main.querySelector("#ed").onclick = () => layout(true);
  main.querySelector("#sheet").onclick = () => layout(false);
  const [prev, next] = article.querySelectorAll("button");
  prev.onclick = () => view(index - 1);
  next.onclick = () => view(index + 1);
  dialog.onkeydown = (e) => {
    if (e.key === "ArrowLeft") prev.click();
    if (e.key === "ArrowRight") next.click();
  };
  image.ontouchstart = (e) =>
    (touch = e.touches.length === 1 ? e.touches[0] : null);
  image.ontouchcancel = () => (touch = null);
  image.ontouchend = (e) => {
    if (!touch || e.touches.length) return;
    const end = e.changedTouches[0],
      dx = touch.clientX - end.clientX;
    if (
      Math.abs(dx) > 48 &&
      Math.abs(dx) > Math.abs(touch.clientY - end.clientY)
    )
      view(index + Math.sign(dx));
    touch = null;
  };
  layout(true);
}
