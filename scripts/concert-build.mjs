import { execFileSync } from "node:child_process";
const run = (...args) =>
  execFileSync(process.execPath, args, {
    stdio: "inherit",
    env: {
      ...process.env,
      ASTRO_TELEMETRY_DISABLED: "1",
      CONCERT_BUILD: "candidate",
    },
  });
run("scripts/concert-check.mjs");
run("scripts/concert-pack.mjs");
run("node_modules/astro/astro.js", "check");
run("node_modules/astro/astro.js", "build");
run("scripts/assert-production-content.mjs");
run("scripts/concert-simulate.mjs");
