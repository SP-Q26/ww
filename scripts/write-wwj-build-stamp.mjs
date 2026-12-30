#!/usr/bin/env node
/** Exposed in prod as /wwj-build-stamp.js for deploy smoke. */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const sha = process.env.VERCEL_GIT_COMMIT_SHA || "local";
const ref = process.env.VERCEL_GIT_COMMIT_REF || "journal";
const body = `window.WWJ_BUILD_STAMP=${JSON.stringify({
  sha: sha.slice(0, 12),
  ref,
  built_at: new Date().toISOString(),
})};\n`;
fs.writeFileSync(path.join(root, "public", "wwj-build-stamp.js"), body);
console.log("[wwj-stamp]", sha.slice(0, 12), ref);