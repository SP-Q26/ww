#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const file = path.join(process.cwd(), "public", "wwj-posts.json");
let raw = fs.readFileSync(file, "utf8");
if (!raw.includes("\u2014")) {
  console.log("[wwj-emdash] posts ok");
  process.exit(0);
}
raw = raw
  .replace(/\s\u2014\s/g, ". ")
  .replace(/\u2014/g, ". ")
  .replace(/\.\s+\./g, ".")
  .replace(/"\s*\./g, '"');
fs.writeFileSync(file, raw);
console.log("[wwj-emdash] stripped em dash from wwj-posts.json");