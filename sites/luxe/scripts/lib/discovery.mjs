import fs from 'node:fs';
import path from 'node:path';

export const root = process.cwd();

export function loadDiscovery() {
  return JSON.parse(fs.readFileSync(path.join(root, 'config', 'discovery.json'), 'utf8'));
}

export function loadOgRoutes() {
  return JSON.parse(fs.readFileSync(path.join(root, 'config', 'og-routes.json'), 'utf8'));
}

export function siteBase(cfg) {
  return cfg.primaryHost.replace(/\/+$/, '');
}

export function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildDiscoveryHeadBlock(cfg, route) {
  const base = siteBase(cfg);
  const pathName = route.path === '/' ? '/' : route.path.replace(/\/$/, '');
  const canon = pathName === '/' ? `${base}/` : `${base}${pathName}`;
  const imgPath = route.ogImage || loadOgRoutes().defaultImage || cfg.defaultOgImage;
  const imgRel = imgPath.startsWith('/') ? imgPath : `/${imgPath}`;
  const imgAbs = imgRel.startsWith('http') ? imgRel : `${base}${imgRel}`;
  const noindex = route.index === false;
  const robots = noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large';
  const twSite = cfg.twitterSite
    ? `<meta name="twitter:site" content="${escapeHtml(cfg.twitterSite)}" />\n`
    : '';

  const jsonLd = [];
  if (!noindex && pathName === '/') {
    jsonLd.push(webSiteJsonLd(cfg, base));
    jsonLd.push(eventJsonLd(cfg, base));
    jsonLd.push(professionalServiceJsonLd(cfg, base));
  }

  const ldScripts = jsonLd
    .map((o) => `<script type="application/ld+json">\n${JSON.stringify(o)}\n</script>`)
    .join('\n');

  return `<!-- WWL:discovery:start -->
<meta name="robots" content="${robots}" />
<meta property="og:site_name" content="${escapeHtml(cfg.publisherName)}" />
<meta property="og:locale" content="${cfg.defaultLocale || 'en_US'}" />
<link rel="canonical" href="${canon}" />
<meta property="og:url" content="${canon}" />
<meta property="og:title" content="${escapeHtml(route.title)}" />
<meta property="og:description" content="${escapeHtml(route.description)}" />
<meta property="og:type" content="${route.ogType || 'website'}" />
<meta property="og:image" content="${imgAbs}" />
<meta property="og:image:secure_url" content="${imgAbs}" />
<meta property="og:image:type" content="${cfg.ogImageType || 'image/jpeg'}" />
<meta property="og:image:width" content="${cfg.ogImageWidth || 1200}" />
<meta property="og:image:height" content="${cfg.ogImageHeight || 630}" />
<meta property="og:image:alt" content="${escapeHtml(cfg.publisherName)} — Estate Portrait Weekend May 15–16, 2027, Harvard IL" />
<meta name="twitter:card" content="summary_large_image" />
${twSite}<meta name="twitter:title" content="${escapeHtml(route.title)}" />
<meta name="twitter:description" content="${escapeHtml(route.description)}" />
<meta name="twitter:image" content="${imgAbs}" />
<link rel="alternate" type="text/plain" title="LLM briefing" href="${base}/llms.txt" />
<link rel="sitemap" type="application/xml" title="Sitemap" href="${base}/sitemap.xml" />
${ldScripts}
<!-- WWL:discovery:end -->`;
}

function webSiteJsonLd(cfg, base) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: cfg.publisherName,
    url: `${base}/`,
    inLanguage: cfg.inLanguage || 'en-US',
    publisher: {
      '@type': 'Organization',
      name: cfg.publisherName,
      url: `${base}/`,
    },
  };
}

function eventJsonLd(cfg, base) {
  const ev = cfg.event || {};
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: ev.name || 'Estate Portrait Weekend',
    description:
      cfg.home?.description ||
      'Spring estate portrait weekend — Saturday seniors, Sunday open portraits on private Harvard grounds.',
    startDate: ev.startDate || '2027-05-15',
    endDate: ev.endDate || '2027-05-16',
    image: `${base}/og-image.jpg`,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: {
      '@type': 'Place',
      name: cfg.schema?.name || 'Whispering Woods',
      address: {
        '@type': 'PostalAddress',
        addressLocality: cfg.schema?.addressLocality || 'Harvard',
        addressRegion: cfg.schema?.addressRegion || 'IL',
        addressCountry: cfg.schema?.addressCountry || 'US',
      },
    },
    organizer: {
      '@type': 'Organization',
      name: cfg.publisherName,
      url: `${base}/`,
    },
    offers: {
      '@type': 'Offer',
      price: '1420',
      priceCurrency: 'USD',
      url: `${base}/`,
    },
  };
}

function professionalServiceJsonLd(cfg, base) {
  const s = cfg.schema || {};
  return {
    '@context': 'https://schema.org',
    '@type': s.businessType || 'ProfessionalService',
    name: cfg.publisherName,
    url: `${base}/`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: s.addressLocality || 'Harvard',
      addressRegion: s.addressRegion || 'IL',
      addressCountry: s.addressCountry || 'US',
    },
  };
}

export function patchHtmlDiscovery(filePath, block) {
  const abs = path.join(root, filePath);
  let html = fs.readFileSync(abs, 'utf8');
  const re = /<!-- WWL:discovery:start -->[\s\S]*?<!-- WWL:discovery:end -->/;
  if (re.test(html)) {
    html = html.replace(re, block);
  } else if (html.includes('</head>')) {
    html = html.replace('</head>', `  ${block}\n</head>`);
  } else {
    throw new Error(`cannot inject discovery block: ${filePath}`);
  }
  fs.writeFileSync(abs, html);
}

export const ICON_BLOCK = `<!-- WWL:icons:start -->
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="icon" href="/favicon.ico" sizes="48x48" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<!-- WWL:icons:end -->`;

export function patchHtmlIcons(filePath) {
  const abs = path.join(root, filePath);
  let html = fs.readFileSync(abs, 'utf8');
  const re = /<!-- WWL:icons:start -->[\s\S]*?<!-- WWL:icons:end -->/;
  if (re.test(html)) {
    html = html.replace(re, ICON_BLOCK);
  } else {
    html = html.replace(
      /<link rel="icon"[^>]*>\s*/i,
      '',
    );
    html = html.replace('</head>', `  ${ICON_BLOCK}\n</head>`);
  }
  fs.writeFileSync(abs, html);
}