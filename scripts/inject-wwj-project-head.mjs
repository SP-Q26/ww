/**
 * Bake git Project Head into WeWeb export (vite.config pages scripts.head + production hreflang).
 * Canvas Head may drift; Vercel build always uses custom-code/wwj-project-head.html.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const headFile = path.join(root, 'custom-code', 'wwj-project-head.html');
const viteFile = path.join(root, 'vite.config.js');
const SITE = 'https://www.whisperingwoodsweddings.com';

if (!fs.existsSync(headFile)) {
  console.error('[wwj-head-inject] missing', headFile);
  process.exit(1);
}

const head = fs.readFileSync(headFile, 'utf8').trim();
if (head.includes('Slim head') || /\d+\s+posts/i.test(head)) {
  console.error('[wwj-head-inject] head must not encode post counts — use wwj-posts-hydrate.js only');
  process.exit(1);
}

let src = fs.readFileSync(viteFile, 'utf8');
const headEscaped = JSON.stringify(head).slice(1, -1);

function replaceHeadStrings(content, escapedHead) {
  const marker = '"scripts":{"head":"';
  let out = '';
  let i = 0;
  while (i < content.length) {
    const start = content.indexOf(marker, i);
    if (start === -1) {
      out += content.slice(i);
      break;
    }
    out += content.slice(i, start + marker.length);
    const valueStart = start + marker.length;
    let j = valueStart;
    while (j < content.length) {
      if (content[j] === '\\') {
        j += 2;
        continue;
      }
      if (content[j] === '"' && content.slice(j, j + 10) === '","body":"') {
        break;
      }
      j++;
    }
    if (j >= content.length) {
      console.error('[wwj-head-inject] could not find end of scripts.head string');
      process.exit(1);
    }
    out += escapedHead;
    i = j;
  }
  return out;
}

src = replaceHeadStrings(src, headEscaped);

src = src.replace(
  /"href":"https:\/\/49bf8d2b-9224-4aa4-803a-5b74f1a83f30\.weweb-preview\.io\/p\/:param\/"/g,
  `"href":"${SITE}/p/:param/"`,
);
src = src.replace(
  /"href":"https:\/\/49bf8d2b-9224-4aa4-803a-5b74f1a83f30\.weweb-preview\.io\/"/g,
  `"href":"${SITE}/"`,
);

fs.writeFileSync(viteFile, src);
console.log('[wwj-head-inject] ok', { headBytes: Buffer.byteLength(head, 'utf8') });