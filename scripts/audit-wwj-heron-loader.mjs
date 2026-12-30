#!/usr/bin/env node
/** Heron loader: 3s wipe, teardown unlocks scroll, single init. */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const js = fs.readFileSync(path.join(root, "public/wwj-heron-loader.js"), "utf8");
const css = fs.readFileSync(path.join(root, "public/wwj-heron-loader.css"), "utf8");
let fail = 0;
const err = (m) => {
  console.error(`FAIL ${m}`);
  fail++;
};

if (!js.includes("WIPE_MS = 3000")) err("heron JS must use WIPE_MS 3000");
if (!js.includes("unlockScroll")) err("heron JS must unlockScroll on teardown");
if (!js.includes("__wwjHeronLoaderInit")) err("heron JS must single-init guard");
if (!js.includes("WATCHDOG_MS")) err("heron JS must watchdog finish");
if (js.includes('addEventListener("load", mount')) err("heron JS must not remount on window.load");

if (!css.includes("--wwj-heron-wipe-duration: 3s")) err("heron CSS must define 3s duration");
if (!css.includes("is-teardown")) err("heron CSS must hide teardown state");
if (css.includes("will-change")) err("heron CSS should avoid will-change (freeze risk)");

const head = fs.readFileSync(
  path.join(root, "custom-code/wwj-project-head.html"),
  "utf8",
);
if (!head.includes("wwj-heron-loader.js")) err("head missing heron script");

console.log(fail ? `\n${fail} failure(s)` : "PASS wwj-heron-loader audit");
process.exit(fail ? 1 : 0);