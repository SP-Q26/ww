#!/usr/bin/env node
/** config/wwj-landing.v1.json → public mirror + legacy home-copy shape for audits. */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const landingPath = path.join(root, "config", "wwj-landing.v1.json");
const landing = JSON.parse(fs.readFileSync(landingPath, "utf8"));

fs.writeFileSync(
  path.join(root, "public", "wwj-landing.v1.json"),
  JSON.stringify(landing, null, 2) + "\n",
);

const homeCopy = {
  version: landing.version,
  voice: landing.voice,
  siteHeader: landing.siteHeader,
  hero: landing.hero,
  contestPin: landing.contestNote,
  replacePatterns: landing.replacePatterns || [],
};

for (const file of ["config/wwj-home-copy.v1.json", "public/wwj-home-copy.v1.json"]) {
  fs.writeFileSync(path.join(root, file), JSON.stringify(homeCopy, null, 2) + "\n");
}

console.log("[wwj-landing] synced public + home-copy mirrors");