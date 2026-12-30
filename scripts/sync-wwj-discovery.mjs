#!/usr/bin/env node
/**
 * Regenerate robots.txt, discovery block in Project Head, and llms.txt host lines from config.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'config', 'wwj-discovery.json'), 'utf8'));
const host = cfg.primaryHost.replace(/\/+$/, '');
const ogPath = cfg.defaultOgImage.startsWith('/') ? cfg.defaultOgImage : `/${cfg.defaultOgImage}`;
const ogAbs = `${host}${ogPath}`;
const home = cfg.home;

const robots = `# Whispering Woods Journal — ${host}
User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: meta-externalagent
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: facebookexternalhit
Allow: /

Sitemap: ${host}/sitemap.xml
`;

fs.writeFileSync(path.join(root, 'public', 'robots.txt'), robots);

const twitterSiteLine = cfg.twitterSite
  ? `<meta name="twitter:site" content="${cfg.twitterSite}" />\n`
  : '';

const keywordsLine = home.keywords
  ? `<meta name="keywords" content="${escapeHtml(home.keywords)}" />\n`
  : '';
const ogAlt = home.ogImageAlt || 'Whispering Woods Journal — estate guides, Harvard IL';

const discoveryBlock = `<!-- WWJ:discovery-static:start -->
<meta name="robots" content="index, follow, max-image-preview:large" />
<meta name="theme-color" content="#141F19" />
${keywordsLine}<meta property="og:site_name" content="${cfg.publisherName}" />
<meta property="og:locale" content="${cfg.locale}" />
<meta property="og:url" content="${host}/" />
<meta property="og:title" content="${escapeHtml(home.title)}" />
<meta property="og:description" content="${escapeHtml(home.description)}" />
<meta property="og:type" content="${home.ogType || 'website'}" />
<meta property="og:image" content="${ogAbs}" />
<meta property="og:image:secure_url" content="${ogAbs}" />
<meta property="og:image:type" content="${cfg.ogImageType}" />
<meta property="og:image:width" content="${cfg.ogImageWidth}" />
<meta property="og:image:height" content="${cfg.ogImageHeight}" />
<meta property="og:image:alt" content="${escapeHtml(ogAlt)}" />
<meta name="twitter:card" content="summary_large_image" />
${twitterSiteLine}<meta name="twitter:title" content="${escapeHtml(home.title)}" />
<meta name="twitter:description" content="${escapeHtml(home.description)}" />
<meta name="twitter:image" content="${ogAbs}" />
<link rel="alternate" type="text/plain" title="LLM briefing" href="${host}/llms.txt" />
<link rel="sitemap" type="application/xml" title="Sitemap" href="${host}/sitemap.xml" />
<script type="application/ld+json">
${JSON.stringify(webSiteJsonLd(cfg))}
</script>
<script type="application/ld+json">
${JSON.stringify(eventVenueJsonLd(cfg))}
</script>
<!-- WWJ:discovery-static:end -->`;

const headPath = path.join(root, 'custom-code', 'wwj-project-head.html');
let head = fs.readFileSync(headPath, 'utf8');
const re = /<!-- WWJ:discovery-static:start -->[\s\S]*?<!-- WWJ:discovery-static:end -->/;
if (!re.test(head)) {
  console.error('[wwj-discovery] missing discovery markers in wwj-project-head.html');
  process.exit(1);
}
head = head.replace(re, discoveryBlock);
fs.writeFileSync(headPath, head);

console.log('[wwj-discovery] robots.txt + head discovery block', { host });

function webSiteJsonLd(c) {
  const base = c.primaryHost.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: c.publisherName,
    url: `${base}/`,
    inLanguage: c.inLanguage,
    publisher: {
      '@type': 'Organization',
      name: c.publisherName,
      url: `${base}/`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${base}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

function eventVenueJsonLd(c) {
  const base = c.primaryHost.replace(/\/+$/, '');
  const s = c.schema || {};
  return {
    '@context': 'https://schema.org',
    '@type': s.businessType || 'EventVenue',
    name: s.name || 'Whispering Woods',
    url: `${base}/`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: s.addressLocality || 'Harvard',
      addressRegion: s.addressRegion || 'IL',
      addressCountry: s.addressCountry || 'US',
    },
  };
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
}