#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(
  readFileSync(join(ROOT, "config/wwj-design-system.v1.json"), "utf8")
);
let fail = 0;
const err = (m) => {
  console.error(`FAIL ${m}`);
  fail++;
};
const ok = (m) => console.log(`OK ${m}`);

const tokens = readFileSync(join(ROOT, cfg.token_file), "utf8");
const head = readFileSync(join(ROOT, cfg.head_file), "utf8");

if (!head.includes("wwj-design-tokens.css")) err("project head must link wwj-design-tokens.css");
else ok("head links design tokens");

for (const v of cfg.css_vars_min) {
  if (!tokens.includes(v)) err(`missing ${v}`);
  else ok(v);
}

for (const f of cfg.fonts) {
  if (!tokens.includes(f) && !head.includes(f)) err(`font ${f} not referenced`);
  else ok(`font ${f}`);
}

const bp = cfg.breakpoints_px;
for (const m of [
  `@media (max-width: ${bp.sm_max}px)`,
  `@media (min-width: ${bp.lg_min}px)`,
]) {
  if (!tokens.includes(m)) err(`tokens missing ${m}`);
  else ok(m);
}

const shared = join(ROOT, "public/ww-style-shared-ad7b7bc9f4c5.css");
const sharedCss = readFileSync(shared, "utf8");
if (!sharedCss.includes(`max-width: ${bp.sm_max}px`)) err("shared export should use 767px sm breakpoint");
else ok("export sm breakpoint aligned");

console.log(fail ? `\n${fail} failure(s)` : "\nPASS wwj-design-system audit");
process.exit(fail ? 1 : 0);