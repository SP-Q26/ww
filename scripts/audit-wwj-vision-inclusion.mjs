#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const head = fs.readFileSync(
  path.join(root, "custom-code/wwj-project-head.html"),
  "utf8",
);
let fail = 0;
const err = (m) => {
  console.error(`FAIL ${m}`);
  fail++;
};
const ok = (m) => console.log(`OK ${m}`);

if (!head.includes('localStorage.getItem("vision-mode")')) {
  err("head missing early vision-mode script");
} else ok("early vision-mode script");

if (!head.includes("wwj-vision-inclusion.css")) err("head missing vision CSS");
else ok("vision inclusion CSS linked");

if (!head.includes("wwj-vision.js")) err("head missing vision JS");
else ok("vision JS linked");

if (!head.includes('data-vision')) err("head must set data-vision");
else ok("data-vision contract");

const css = fs.readFileSync(
  path.join(root, "public/wwj-vision-inclusion.css"),
  "utf8",
);
for (const bit of [
  "wwj-cue--live",
  "wwj-cue--secondary",
  "wwj-cue--warn",
  "prefers-contrast: more",
  ":focus-visible",
]) {
  if (!css.includes(bit)) err(`vision CSS missing ${bit}`);
  else ok(`css ${bit}`);
}

const js = fs.readFileSync(path.join(root, "public/wwj-vision.js"), "utf8");
if (!js.includes('vision-mode')) err("vision JS storage key");
else ok("vision-mode storage in JS");

const wildlife = fs.readFileSync(
  path.join(root, "public/wwj-wildlife-train.js"),
  "utf8",
);
if (!wildlife.includes("wwj-cue--live")) err("wildlife engine missing live cue");
else ok("wildlife live cue");

if (!fs.existsSync(path.join(root, "docs/journal/INCLUSION.md"))) {
  err("missing docs/journal/INCLUSION.md");
} else ok("INCLUSION.md");

const tokens = fs.readFileSync(
  path.join(root, "public/wwj-design-tokens.css"),
  "utf8",
);
if (!tokens.includes("--wwj-color-kicker-contrast")) {
  err("kicker contrast token");
} else ok("kicker contrast token");

console.log(fail ? `\n${fail} failure(s)` : "\nPASS wwj-vision-inclusion audit");
process.exit(fail ? 1 : 0);