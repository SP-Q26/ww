#!/usr/bin/env node
/** Copy sites/luxe/public apex assets into repo public/ for Vite → dist. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "sites", "luxe", "public");
const dest = path.join(root, "public");

const files = [
  "favicon.svg",
  "favicon.ico",
  "apple-touch-icon.png",
  "site.webmanifest",
  "og-image.jpg",
  "og-image.png",
  "og-image.svg",
  "robots.txt",
  "llms.txt",
  "sitemap.xml",
];

for (const name of files) {
  const from = path.join(src, name);
  if (!fs.existsSync(from)) continue;
  fs.mkdirSync(dest, { recursive: true });
  fs.copyFileSync(from, path.join(dest, name));
}

const wk = path.join(src, ".well-known");
if (fs.existsSync(wk)) {
  fs.cpSync(wk, path.join(dest, ".well-known"), { recursive: true });
}

console.log("sync-luxe-apex-to-public: ok");