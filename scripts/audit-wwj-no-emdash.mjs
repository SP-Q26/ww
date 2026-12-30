#!/usr/bin/env node
/** Customer-facing WWJ copy must not use em dash (U+2014). */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const paths = [
  "config/wwj-landing.v1.json",
  "config/wwj-discovery.json",
  "config/wwj-og-previews.json",
  "public/llms.txt",
  "public/wwj-home-copy.v1.json",
  "public/agent/dream-wedding-program.v1.json",
  "custom-code/wwj-project-head.html",
];

const USER_STRING_FILES = [
  "public/wwj-home-shell.js",
  "public/wwj-article-seo.js",
  "public/wwj-heron-loader.js",
];

let fail = 0;
for (const rel of paths) {
  const p = path.join(root, rel);
  if (!fs.existsSync(p)) continue;
  const t = fs.readFileSync(p, "utf8");
  if (t.includes("\u2014")) {
    console.error(`FAIL em dash in ${rel}`);
    fail++;
  }
}

for (const rel of USER_STRING_FILES) {
  const p = path.join(root, rel);
  if (!fs.existsSync(p)) continue;
  const t = fs.readFileSync(p, "utf8");
  const lines = t.split("\n");
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes("\u2014") && !lines[i].trimStart().startsWith("*") && !lines[i].trimStart().startsWith("//")) {
      console.error(`FAIL em dash in ${rel}:${i + 1}`);
      fail++;
    }
  }
}

if (fail) {
  console.error(`\n${fail} file(s) with em dash`);
  process.exit(1);
}
console.log("PASS wwj-no-emdash");