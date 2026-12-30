#!/usr/bin/env node
/**
 * WWL hub share card — cream canvas, forest card, gold pill CTAs, embedded DM Sans + Cormorant.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const brand = JSON.parse(fs.readFileSync(path.join(root, 'config', 'og-brand.json'), 'utf8'));
const { canvas, colors, geometry, type, copy, output } = brand;

const FONT_DIR = path.join(root, 'public/fonts');
const FONT_SOURCES = {
  dm600: {
    url: 'https://fonts.gstatic.com/s/dmsans/v17/rP2Yp2ywxg089UriI5-g4vlH9VoD8Cmcqbu6-K6z9mXgjU0.woff2',
    file: 'dm-sans-latin-600.woff2',
    family: type.sans,
    weight: 600,
  },
  dm500: {
    url: 'https://fonts.gstatic.com/s/dmsans/v17/rP2Yp2ywxg089UriI5-g4vlH9VoD8Cmcqbu0-K6z9mXg.woff2',
    file: 'dm-sans-latin-500.woff2',
    family: type.sans,
    weight: 500,
  },
  dm400: {
    url: 'https://fonts.gstatic.com/s/dmsans/v17/rP2Yp2ywxg089UriI5-g4vlH9VoD8Cmcqbu0-K6z9mXg.woff2',
    file: 'dm-sans-latin-400.woff2',
    family: type.sans,
    weight: 400,
  },
  cg600: {
    url: 'https://fonts.gstatic.com/s/cormorantgaramond/v21/co3umX5slCNuHLi8bLeY9MK7whWMhyjypVO7abI26QOD_iE9KnTOitk9IfqxUQ.woff2',
    file: 'cormorant-latin-600.woff2',
    family: type.serif,
    weight: 600,
  },
};

async function ensureFont(key) {
  const spec = FONT_SOURCES[key];
  fs.mkdirSync(FONT_DIR, { recursive: true });
  const dest = path.join(FONT_DIR, spec.file);
  if (!fs.existsSync(dest)) {
    const res = await fetch(spec.url);
    if (!res.ok) throw new Error(`font fetch ${spec.url}: ${res.status}`);
    fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
    console.log(`build-og-hub-card · fetched ${spec.file}`);
  }
  return { b64: fs.readFileSync(dest).toString('base64'), ...spec };
}

function b64Font(family, weight, b64) {
  return `@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${b64}) format('woff2');}`;
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/"/g, '&quot;');
}

function chip(x, y, label, c) {
  const padX = 18;
  const h = 40;
  const fs = 15;
  const w = Math.round(label.length * 8.4 + padX * 2 + 22);
  return `<g>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${c.chipBg}" stroke="${c.chipBorder}" stroke-width="1"/>
  <circle cx="${x + 16}" cy="${y + h / 2}" r="4" fill="${c.sage}"/>
  <text x="${x + 28}" y="${y + 26}" font-family="'${type.sans}'" font-size="${fs}" font-weight="500" fill="${c.text}">${esc(label)}</text>
</g>`;
}

function pillButton(x, y, label, variant, c, geom) {
  const padY = geom.buttonPaddingY;
  const padX = geom.buttonPaddingX;
  const fs = 16;
  const display = label.toUpperCase();
  const w = Math.round(display.length * 9.8 + padX * 2);
  const h = padY * 2 + fs;
  const rx = h / 2;
  if (variant === 'primary') {
    return `<g>
  <defs>
    <linearGradient id="wwl-gold-btn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${c.goldBright}"/>
      <stop offset="0.55" stop-color="${c.gold}"/>
      <stop offset="1" stop-color="${c.goldDeep}"/>
    </linearGradient>
  </defs>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#wwl-gold-btn)" stroke="${c.goldDeep}" stroke-width="1"/>
  <text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-family="'${type.sans}'" font-size="${fs}" font-weight="600" letter-spacing="0.08em" fill="${c.ink}">${esc(display)}</text>
</g>`;
  }
  return `<g>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="none" stroke="${c.ghostBorder}" stroke-width="1.5"/>
  <text x="${x + w / 2}" y="${y + h / 2 + 6}" text-anchor="middle" font-family="'${type.sans}'" font-size="${fs}" font-weight="500" letter-spacing="0.06em" fill="${c.text}">${esc(display)}</text>
</g>`;
}

function chipRowWidth(chips) {
  let x = 0;
  for (const label of chips) {
    const w = Math.round(label.length * 8.4 + 36 + 22);
    x += w + 14;
  }
  return x - 14;
}

async function main() {
  const fonts = await Promise.all([ensureFont('dm600'), ensureFont('dm500'), ensureFont('dm400'), ensureFont('cg600')]);

  const icon = fs.readFileSync(path.join(root, 'public/whispering-woods-luxe/assets/favicon.svg'), 'utf8');
  const iconInner = icon.replace(/<svg[^>]*>/, '').replace(/<\/svg>/, '');

  const W = canvas.width;
  const H = canvas.height;
  const m = geometry.outerMargin;
  const cardX = m;
  const cardY = m;
  const cardW = W - m * 2;
  const cardH = H - m * 2;
  const pad = geometry.cardPadding;

  const titleX = cardX + pad + 76;
  const brandY = cardY + pad;
  const dividerY = brandY + 168;
  const chipsY = dividerY + geometry.sectionGap;
  const chipW = chipRowWidth(copy.chips);
  const chipStartX = cardX + pad;

  const chips = copy.chips
    .map((label, i) => {
      let ox = chipStartX;
      for (let j = 0; j < i; j++) {
        ox += Math.round(copy.chips[j].length * 8.4 + 36 + 22) + 14;
      }
      return chip(ox, chipsY, label, colors);
    })
    .join('\n');

  const ctaY = chipsY + 40 + geometry.sectionGap;
  const primary = pillButton(cardX + pad, ctaY, copy.primaryCta, 'primary', colors, geometry);
  const primaryW = Math.round(copy.primaryCta.toUpperCase().length * 9.8 + geometry.buttonPaddingX * 2);
  const secondary = pillButton(
    cardX + pad + primaryW + geometry.ctaGap,
    ctaY,
    copy.secondaryCta,
    'ghost',
    colors,
    geometry,
  );

  const fontCss = fonts
    .map((f) => b64Font(f.family, f.weight, f.b64))
    .filter((v, i, a) => a.indexOf(v) === i)
    .join('\n      ');

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(copy.title)} — ${esc(copy.subtitle)}">
  <defs>
    <style>
      ${fontCss}
    </style>
    <linearGradient id="wwl-canvas" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${colors.canvas}"/>
      <stop offset="0.55" stop-color="${colors.canvasDeep}"/>
      <stop offset="1" stop-color="${colors.canvas}"/>
    </linearGradient>
    <linearGradient id="wwl-card-glow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1a2e25"/>
      <stop offset="1" stop-color="${colors.card}"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#wwl-canvas)"/>
  <rect x="${cardX}" y="${cardY}" width="${cardW}" height="${cardH}" rx="${geometry.cardRadius}" fill="url(#wwl-card-glow)" stroke="${colors.cardBorder}" stroke-width="1.5"/>
  <g transform="translate(${cardX + pad}, ${brandY + 6}) scale(2.1)">
    ${iconInner}
  </g>
  <text x="${titleX}" y="${brandY + 34}" font-family="'${type.sans}'" font-size="14" font-weight="600" fill="${colors.gold}" letter-spacing="0.14em">${esc(copy.eyebrow)}</text>
  <text x="${titleX}" y="${brandY + 92}" font-family="'${type.serif}'" font-size="56" font-weight="600" fill="${colors.text}">${esc(copy.title)}</text>
  <text x="${titleX}" y="${brandY + 136}" font-family="'${type.sans}'" font-size="26" font-weight="500" fill="${colors.textMuted}">${esc(copy.subtitle)}</text>
  <path d="M${cardX + pad} ${dividerY} H${cardX + cardW - pad}" stroke="${colors.cardBorder}" stroke-width="1.5"/>
  ${chips}
  ${primary}
  ${secondary}
  <text x="${cardX + pad}" y="${ctaY + 62}" font-family="'${type.sans}'" font-size="17" font-weight="400" fill="${colors.textDim}">${esc(copy.tagline)}</text>
  <text x="${cardX + cardW - pad}" y="${cardY + cardH - pad + 10}" text-anchor="end" font-family="'${type.sans}'" font-size="15" font-weight="500" fill="${colors.gold}">${esc(copy.footerNote)}</text>
</svg>
`;

  const hubPath = path.join(root, output.hubSvg);
  const ogPath = path.join(root, output.defaultOg);
  fs.mkdirSync(path.dirname(hubPath), { recursive: true });
  fs.mkdirSync(path.join(root, 'public/data/seo'), { recursive: true });
  fs.writeFileSync(hubPath, svg);
  fs.writeFileSync(ogPath, svg);
  fs.writeFileSync(
    path.join(root, 'public/data/seo/og-hub-card.synced_at'),
    `${new Date().toISOString().slice(0, 10)}\n`,
  );
  console.log(
    `PASS build-og-hub-card → ${output.hubSvg} + ${output.defaultOg} (${chipW}px chips · ${copy.primaryCta} / ${copy.secondaryCta})`,
  );
}

main().catch((e) => {
  console.error('FAIL build-og-hub-card', e);
  process.exit(1);
});