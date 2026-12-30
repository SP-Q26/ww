#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
let fail = 0;
const err = (m) => {
  console.error(`FAIL ${m}`);
  fail++;
};
const ok = (m) => console.log(`OK ${m}`);

const discovery = JSON.parse(
  readFileSync(join(ROOT, "config/wwj-discovery.json"), "utf8")
);
const landing = JSON.parse(
  readFileSync(join(ROOT, "config/wwj-landing.v1.json"), "utf8")
);
const homeCopy = landing;
const head = readFileSync(join(ROOT, "custom-code/wwj-project-head.html"), "utf8");
const llms = readFileSync(join(ROOT, "public/llms.txt"), "utf8");

if (!/Field notes/.test(discovery.home.title)) err("discovery title should lead with Field notes voice");
else ok("discovery title voice");

if (!/Journal/.test(discovery.home.description) && !/contest/i.test(discovery.home.description)) {
  err("discovery description should mention Journal/contest");
} else ok("discovery description");

if (!landing.contestNote?.title) err("landing missing contest note title");
else ok("contest note copy");

if (!readFileSync(join(ROOT, "public/wwj-landing.v1.json"), "utf8").includes("contestNote")) {
  err("run sync-wwj-landing — public landing mirror missing");
} else ok("landing json public mirror");

if (llms.includes("whisperingwoodsevents.com/api/dream-wedding")) {
  err("llms must not point contest POST at Events");
} else ok("llms contest on Journal");

if (!head.includes("wwj-heron-loader.js")) err("head missing heron loader");
else ok("heron loader in head");

if (!head.includes('href="/images/Heron.gif"')) err("head must preload Heron.gif");
else ok("heron preload");

if (!head.includes("wwj-home-shell.js")) err("head missing home shell");
else ok("home shell in head");

if (!head.includes("wwj-build-stamp.js")) err("head missing build stamp");
else ok("build stamp in head");

if (landing.contestNote.placement !== "wildlife-ledger") {
  err("contest note should mount under wildlife ledger");
} else ok("contest placement");

if (!/Journal only/i.test(landing.contestNote.dek || "")) {
  err("contest note should say intake is Journal only");
} else ok("contest lane copy");

if (!discovery.home.keywords) err("discovery home.keywords missing");
else ok("discovery keywords");

console.log(fail ? `\n${fail} failure(s)` : "\nPASS wwj-copy audit");
process.exit(fail ? 1 : 0);