import { mkdirSync, writeFileSync } from "node:fs";
import { spawn } from "node:child_process";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:4321";
const chromePath =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const screenshotDir =
  process.env.SCREENSHOT_DIR ?? "/private/tmp/portfolio-layout-review";
const debugPort = Number(process.env.CHROME_DEBUG_PORT ?? 9333);

const routes = ["/", "/about/", "/404.html", "/search/"];

const viewports = [
  { name: "small-mobile", width: 320, height: 780, mobile: true },
  { name: "mobile", width: 375, height: 844, mobile: true },
  { name: "desktop", width: 1440, height: 1000, mobile: false },
];

const themeModes = ["system", "light", "dark"];

mkdirSync(screenshotDir, { recursive: true });

function routeSlug(route) {
  return route === "/"
    ? "home"
    : route.replaceAll("/", "-").replace(/^-|-$/g, "");
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForJson(url) {
  for (let i = 0; i < 80; i += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return response.json();
    } catch {
      await wait(125);
    }
  }
  throw new Error(`Timed out waiting for ${url}`);
}

function createCdpClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  const pending = new Map();
  let id = 0;

  ws.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
    }
  });

  function send(method, params = {}) {
    id += 1;
    ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) =>
      pending.set(id, { resolve, reject }),
    );
  }

  return new Promise((resolve) => {
    ws.addEventListener("open", () => resolve({ ws, send }));
  });
}

const chrome = spawn(chromePath, [
  "--headless",
  "--disable-gpu",
  "--disable-background-networking",
  "--disable-sync",
  "--disable-component-update",
  "--no-first-run",
  "--no-default-browser-check",
  `--remote-debugging-port=${debugPort}`,
  "--user-data-dir=/private/tmp/portfolio-cdp-profile",
  "about:blank",
]);

try {
  await waitForJson(`http://127.0.0.1:${debugPort}/json/version`);
  const targets = await waitForJson(`http://127.0.0.1:${debugPort}/json/list`);
  const pageTarget = targets.find((target) => target.type === "page");
  if (!pageTarget) throw new Error("No Chrome page target found");
  const { ws, send } = await createCdpClient(pageTarget.webSocketDebuggerUrl);
  const failures = [];
  const records = [];

  await send("Page.enable");
  await send("Runtime.enable");

  for (const viewport of viewports) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile,
    });

    for (const route of routes) {
      const modes = route === "/" ? themeModes : ["system"];

      for (const mode of modes) {
        const response = await fetch(`${baseUrl}${route}`);
        const expectedStatus = 200;
        if (response.status !== expectedStatus) {
          failures.push(`${route}: HTTP ${response.status}`);
        }

        await send("Page.navigate", { url: `${baseUrl}${route}` });
        await wait(300);
        await send("Runtime.evaluate", {
          expression:
            mode === "system"
              ? `localStorage.removeItem("portfolio-theme")`
              : `localStorage.setItem("portfolio-theme", ${JSON.stringify(mode)})`,
        });
        await send("Page.reload");
        await wait(700);

        const metricsResult = await send("Runtime.evaluate", {
          returnByValue: true,
          expression: `(() => {
          const overflowing = Array.from(document.body.querySelectorAll("*"))
            .map((element) => {
              const rect = element.getBoundingClientRect();
              return {
                tag: element.tagName.toLowerCase(),
                className: element.className?.toString() ?? "",
                text: element.textContent?.trim().replace(/\\s+/g, " ").slice(0, 80) ?? "",
                left: Math.round(rect.left),
                right: Math.round(rect.right),
                width: Math.round(rect.width)
              };
            })
            .filter((item) => item.right > document.documentElement.clientWidth + 1 || item.left < -1)
            .slice(0, 8);
          return {
            h1: document.querySelector("h1")?.textContent?.trim() ?? "",
            navLabels: Array.from(document.querySelectorAll(".site-header nav a")).map((link) => link.textContent?.trim()),
            footerLinks: Array.from(document.querySelectorAll(".site-footer nav a")).map((link) => link.textContent?.trim()),
            pageLinks: Array.from(document.querySelectorAll("main a")).map((link) => link.getAttribute("href")),
            grid: document.querySelector(".site-shell")?.getAttribute("data-grid") ?? "missing",
            themeControl: Boolean(document.querySelector("[data-theme-select]")),
            resolvedTheme: document.documentElement.dataset.theme,
            themeMode: document.documentElement.dataset.themeMode,
            searchIndexEmpty: document.documentElement.innerHTML.includes("const index = [];"),
            clientWidth: document.documentElement.clientWidth,
            scrollWidth: document.documentElement.scrollWidth,
            overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            proseWidth: Math.round(document.querySelector(".prose, .prose-container")?.getBoundingClientRect().width ?? 0),
            overflowing
          };
        })()`,
        });

        const screenshotResult = await send("Page.captureScreenshot", {
          format: "png",
          fromSurface: true,
        });
        const image = `${screenshotDir}/${viewport.name}-${routeSlug(route)}-${mode}.png`;
        writeFileSync(image, Buffer.from(screenshotResult.data, "base64"));

        const metrics = metricsResult.result.value;
        records.push({
          route,
          viewport: viewport.name,
          mode,
          status: response.status,
          image,
          ...metrics,
        });

        if (!metrics.themeControl)
          failures.push(`${viewport.name} ${route}: missing theme select`);
        if (
          ["/", "/about/"].includes(route) &&
          metrics.navLabels.join(",") !== "About"
        ) {
          failures.push(
            `${viewport.name} ${route}: minimal nav should contain only About`,
          );
        }
        if (route === "/" && metrics.footerLinks.length !== 0) {
          failures.push(
            `${viewport.name} ${route}: footer should not contain links`,
          );
        }
        if (
          route === "/" &&
          metrics.pageLinks.some((href) => href?.startsWith("/"))
        ) {
          failures.push(
            `${viewport.name} ${route}: homepage links to hidden internal route`,
          );
        }
        if (route === "/about/" && metrics.grid !== "none") {
          failures.push(
            `${viewport.name} ${route}: About should not use a grid`,
          );
        }
        if (mode !== "system" && metrics.themeMode !== mode) {
          failures.push(
            `${viewport.name} ${route}: theme mode ${metrics.themeMode} did not match ${mode}`,
          );
        }
        if (metrics.overflow > 0) {
          failures.push(
            `${viewport.name} ${route}: horizontal overflow ${metrics.overflow}px`,
          );
        }
      }
    }
  }

  await send("Browser.close");
  ws.close();
  console.log(JSON.stringify(records, null, 2));

  if (failures.length) {
    console.error(failures.join("\n"));
    process.exit(1);
  }
} finally {
  chrome.kill("SIGTERM");
}
