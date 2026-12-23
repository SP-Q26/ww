#!/usr/bin/env node
/**
 * Copy apple-touch-icon + ensure favicon block markers exist in Project Head SSOT.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const pub = path.join(root, 'public');
const src192 = path.join(pub, 'images', '192-wwj-favicon.png');
const apple = path.join(pub, 'apple-touch-icon.png');

if (fs.existsSync(src192)) {
  fs.copyFileSync(src192, apple);
  console.log('[wwj-icons] apple-touch-icon.png');
} else {
  console.warn('[wwj-icons] missing', src192);
}

const headPath = path.join(root, 'custom-code', 'wwj-project-head.html');
if (!fs.readFileSync(headPath, 'utf8').includes('WWJ:icons:start')) {
  console.error('[wwj-icons] head missing WWJ:icons markers — run discovery:sync');
  process.exit(1);
}
console.log('[wwj-icons] ok');