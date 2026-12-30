import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import autoprefixer from 'autoprefixer';
import wewebCssLayerPlugin from './weweb-postcss-layer-plugin.cjs';
import path from 'path';
import fs from 'fs';
import { parseEnv } from 'node:util';
import handlebars from 'handlebars';
import { createSsrPageComponentLoadersPlugin } from './vitePlugins/ssrPageComponentLoaders.ts';
import { createInlineStyleMinifyFallbackPlugin } from './vitePlugins/inlineStyleMinifyFallback.ts';

const pages = {"81e5d604-f110-4cc1-b384-b2728c3bd483-en":{"outputDir":"./","lang":"en","title":"Whispering Woods Journal · Wedding & Estate Guides · Harvard, IL","cacheVersion":"22","meta":[{"name":"title","content":"Whispering Woods Journal · Wedding & Estate Guides · Harvard, IL"},{"name":"description","content":"64 editorial guides: field notes, wedding planning tips, engagement session ideas, and portrait styling across 40 private acres in Harvard, IL. Private weekend buyouts, natural ponds, and estate rituals."},{"name":"keywords","content":"whispering woods journal, whispering woods weddings, whispering woods events, harvard il wedding venue, lake geneva weddings, private estate buyout, engagement photos Harvard IL, estate engagement session Lake Geneva, engagement pictures private estate Illinois, outdoor wedding illinois, estate senior portraits"},{"name":"image","content":"https://www.whisperingwoodsweddings.com/images/og-share-home.jpg?_wwcv=22"},{"itemprop":"name","content":"Whispering Woods Journal · Wedding & Estate Guides · Harvard, IL"},{"itemprop":"description","content":"64 editorial guides: field notes, wedding planning tips, engagement session ideas, and portrait styling across 40 private acres in Harvard, IL. Private weekend buyouts, natural ponds, and estate rituals."},{"itemprop":"image","content":"https://www.whisperingwoodsweddings.com/images/og-share-home.jpg?_wwcv=22"},{"name":"twitter:card","content":"summary_large_image"},{"name":"twitter:title","content":"Whispering Woods Journal"},{"name":"twitter:description","content":"Estate wedding & portrait guides · Harvard, IL · whisperingwoodsweddings.com"},{"name":"twitter:image","content":"https://www.whisperingwoodsweddings.com/images/og-share-home.jpg?_wwcv=22"},{"property":"og:title","content":"Whispering Woods Journal · Wedding & Estate Guides · Harvard, IL"},{"property":"og:description","content":"Editorial guides: field notes, wedding planning, engagement sessions, and portrait styling across forty private acres in Harvard, IL."},{"property":"og:image","content":"https://www.whisperingwoodsweddings.com/images/og-share-home.jpg?_wwcv=22"},{"property":"og:site_name","content":"Whispering Woods Journal · Wedding & Estate Guides · Harvard, IL"},{"property":"og:type","content":"website"},{"name":"robots","content":"index, follow"}],"scripts":{"head":"<!-- WW Journal · Project Head (git SSOT) · paste same block in WeWeb Project → Custom code → Head -->\n<!-- Post catalog: public/wwj-posts.json on deploy — wwj-posts-hydrate.js only; never inline posts or counts here -->\n\n<!-- WWJ:icons:start -->\n<link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg+xml\" />\n<link rel=\"icon\" href=\"/favicon.ico\" sizes=\"any\" />\n<link rel=\"icon\" type=\"image/png\" sizes=\"32x32\" href=\"/images/48-wwj-favicon.png\" />\n<link rel=\"icon\" type=\"image/png\" sizes=\"192x192\" href=\"/images/192-wwj-favicon.png\" />\n<link rel=\"apple-touch-icon\" href=\"/apple-touch-icon.png\" />\n<link rel=\"manifest\" href=\"/site.webmanifest\" />\n<!-- WWJ:icons:end -->\n\n<!-- WWJ:discovery-static:start -->\n<meta name=\"robots\" content=\"index, follow, max-image-preview:large\" />\n<meta name=\"theme-color\" content=\"#141F19\" />\n<meta property=\"og:site_name\" content=\"Whispering Woods Journal\" />\n<meta property=\"og:locale\" content=\"en_US\" />\n<meta property=\"og:url\" content=\"https://www.whisperingwoodsweddings.com/\" />\n<meta property=\"og:title\" content=\"Whispering Woods Journal · Field notes &amp; estate guides · Harvard, IL\" />\n<meta property=\"og:description\" content=\"Kinfolk eco-luxe editorial: weekend buyouts, portrait light on forty private acres, stewardship you can tour, and the AI Dream Wedding writing contest—hosted on the Journal.\" />\n<meta property=\"og:type\" content=\"website\" />\n<meta property=\"og:image\" content=\"https://www.whisperingwoodsweddings.com/images/og-share-home.jpg\" />\n<meta property=\"og:image:secure_url\" content=\"https://www.whisperingwoodsweddings.com/images/og-share-home.jpg\" />\n<meta property=\"og:image:type\" content=\"image/jpeg\" />\n<meta property=\"og:image:width\" content=\"1200\" />\n<meta property=\"og:image:height\" content=\"630\" />\n<meta property=\"og:image:alt\" content=\"Whispering Woods Journal — private estate wedding guides, Harvard IL\" />\n<meta name=\"twitter:card\" content=\"summary_large_image\" />\n<meta name=\"twitter:title\" content=\"Whispering Woods Journal · Field notes &amp; estate guides · Harvard, IL\" />\n<meta name=\"twitter:description\" content=\"Kinfolk eco-luxe editorial: weekend buyouts, portrait light on forty private acres, stewardship you can tour, and the AI Dream Wedding writing contest—hosted on the Journal.\" />\n<meta name=\"twitter:image\" content=\"https://www.whisperingwoodsweddings.com/images/og-share-home.jpg\" />\n<link rel=\"alternate\" type=\"text/plain\" title=\"LLM briefing\" href=\"https://www.whisperingwoodsweddings.com/llms.txt\" />\n<link rel=\"sitemap\" type=\"application/xml\" title=\"Sitemap\" href=\"https://www.whisperingwoodsweddings.com/sitemap.xml\" />\n<script type=\"application/ld+json\">\n{\"@context\":\"https://schema.org\",\"@type\":\"WebSite\",\"name\":\"Whispering Woods Journal\",\"url\":\"https://www.whisperingwoodsweddings.com/\",\"inLanguage\":\"en-US\",\"publisher\":{\"@type\":\"Organization\",\"name\":\"Whispering Woods Journal\",\"url\":\"https://www.whisperingwoodsweddings.com/\"},\"potentialAction\":{\"@type\":\"SearchAction\",\"target\":\"https://www.whisperingwoodsweddings.com/?q={search_term_string}\",\"query-input\":\"required name=search_term_string\"}}\n</script>\n<script type=\"application/ld+json\">\n{\"@context\":\"https://schema.org\",\"@type\":\"EventVenue\",\"name\":\"Whispering Woods\",\"url\":\"https://www.whisperingwoodsweddings.com/\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Harvard\",\"addressRegion\":\"IL\",\"addressCountry\":\"US\"}}\n</script>\n<!-- WWJ:discovery-static:end -->\n\n<link rel=\"canonical\" href=\"https://www.whisperingwoodsweddings.com/\" id=\"wwj-canonical\" />\n<link rel=\"stylesheet\" href=\"/wwj-heron-loader.css?v=23\" />\n<script src=\"/wwj-heron-loader.js?v=23\"></script>\n<script src=\"/ww-journal-site-config.js?v=23\"></script>\n<link rel=\"stylesheet\" href=\"/ww-tour-modal.css?v=23\" />\n<script src=\"/ww-tour-modal.js?v=23\"></script>\n<script src=\"/ww-journal-bridge.js?v=23\"></script>\n<script src=\"/wwj-root-router.js?v=23\"></script>\n<link rel=\"stylesheet\" href=\"/wwj-design-tokens.css?v=23\" />\n<link rel=\"stylesheet\" href=\"/wwj-home-shell.css?v=23\" />\n<link rel=\"stylesheet\" href=\"/wwj-wildlife-train.css?v=23\" />\n<script src=\"/wwj-home-shell.js?v=23\" defer></script>\n<script src=\"/wwj-posts-hydrate.js?v=23\" defer></script>\n<script src=\"/wwj-article-seo.js?v=23\" defer></script>\n<script src=\"/wwj-feed-story-count.js?v=23\" defer></script>\n<script src=\"/wwj-field-notes-week.js?v=23\" defer></script>\n<script src=\"/wwj-wildlife-train.js?v=23\" defer></script>\n<script>\n(function () {\n  var SITE = \"https://www.whisperingwoodsweddings.com\";\n  function canonPath() {\n    var path = (location.pathname || \"/\").replace(/\\/+$/, \"\") || \"/\";\n    if (path === \"/home\") return \"/\";\n    return path;\n  }\n  function setCanonical() {\n    var path = canonPath();\n    var href = SITE + (path === \"/\" ? \"/\" : path);\n    var el = document.getElementById(\"wwj-canonical\");\n    if (!el) {\n      el = document.createElement(\"link\");\n      el.id = \"wwj-canonical\";\n      el.rel = \"canonical\";\n      document.head.appendChild(el);\n    }\n    el.href = href;\n    var og = document.querySelector('meta[property=\"og:url\"]');\n    if (!og) {\n      og = document.createElement(\"meta\");\n      og.setAttribute(\"property\", \"og:url\");\n      document.head.appendChild(og);\n    }\n    og.setAttribute(\"content\", href);\n  }\n  function setHreflang() {\n    var path = canonPath();\n    var href = SITE + (path === \"/\" ? \"/\" : path);\n    document.querySelectorAll('link[rel=\"alternate\"][hreflang]').forEach(function (el) {\n      if (el.href && el.href.indexOf(\"weweb-preview.io\") !== -1) el.remove();\n    });\n    [\"x-default\", \"en\"].forEach(function (lang) {\n      var id = \"wwj-hreflang-\" + lang;\n      var link = document.getElementById(id);\n      if (!link) {\n        link = document.createElement(\"link\");\n        link.id = id;\n        link.rel = \"alternate\";\n        document.head.appendChild(link);\n      }\n      link.hreflang = lang;\n      link.href = href;\n    });\n  }\n  function syncSeoUrls() {\n    setCanonical();\n    setHreflang();\n  }\n  function boot() {\n    syncSeoUrls();\n    var _push = history.pushState;\n    var _replace = history.replaceState;\n    history.pushState = function () {\n      _push.apply(this, arguments);\n      syncSeoUrls();\n    };\n    history.replaceState = function () {\n      _replace.apply(this, arguments);\n      syncSeoUrls();\n    };\n    window.addEventListener(\"popstate\", syncSeoUrls);\n  }\n  if (document.readyState === \"loading\") {\n    document.addEventListener(\"DOMContentLoaded\", boot);\n  } else {\n    boot();\n  }\n})();\n</script>","body":"\n"},"baseTag":{"href":"/","target":"_self"},"alternateLinks":[{"rel":"alternate","hreflang":"x-default","href":"https://www.whisperingwoodsweddings.com/"},{"rel":"alternate","hreflang":"en","href":"https://www.whisperingwoodsweddings.com/"}]},"7f21e17b-ce85-4010-b215-ce0ffb3558cf-en":{"outputDir":"./p/:param","lang":"en","title":"Whispering Woods Journal · Wedding & Estate Portrait Tips","cacheVersion":"22","meta":[{"name":"title","content":"Whispering Woods Journal · Wedding & Estate Portrait Tips"},{"name":"description","content":"Whispering Woods Journal: 64 editorial guides covering wedding planning tips, portrait styling, and private estate insights across 40 private acres in Harvard, IL."},{"name":"keywords","content":"whispering woods weddings, whispering woods events, whispering woods luxe, wedding guide, estate tips, lake geneva weddings, senior portraits"},{"name":"image","content":"https://www.whisperingwoodsweddings.com/images/og-share-home.jpg?_wwcv=22"},{"itemprop":"name","content":"Whispering Woods Journal · Wedding & Estate Portrait Tips"},{"itemprop":"description","content":"Whispering Woods Journal: 64 editorial guides covering wedding planning tips, portrait styling, and private estate insights across 40 private acres in Harvard, IL."},{"itemprop":"image","content":"https://www.whisperingwoodsweddings.com/images/og-share-home.jpg?_wwcv=22"},{"name":"twitter:card","content":"summary_large_image"},{"name":"twitter:title","content":"Whispering Woods Journal"},{"name":"twitter:description","content":"Estate wedding & portrait guides · Harvard, IL · whisperingwoodsweddings.com"},{"name":"twitter:image","content":"https://www.whisperingwoodsweddings.com/images/og-share-home.jpg?_wwcv=22"},{"property":"og:title","content":"Whispering Woods Journal · Wedding & Estate Guides · Harvard, IL"},{"property":"og:description","content":"Editorial guides: field notes, wedding planning, engagement sessions, and portrait styling across forty private acres in Harvard, IL."},{"property":"og:image","content":"https://www.whisperingwoodsweddings.com/images/og-share-home.jpg?_wwcv=22"},{"property":"og:site_name","content":"Whispering Woods Journal · Wedding & Estate Guides · Harvard, IL"},{"property":"og:type","content":"website"},{"name":"robots","content":"index, follow"}],"scripts":{"head":"<!-- WW Journal · Project Head (git SSOT) · paste same block in WeWeb Project → Custom code → Head -->\n<!-- Post catalog: public/wwj-posts.json on deploy — wwj-posts-hydrate.js only; never inline posts or counts here -->\n\n<!-- WWJ:icons:start -->\n<link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg+xml\" />\n<link rel=\"icon\" href=\"/favicon.ico\" sizes=\"any\" />\n<link rel=\"icon\" type=\"image/png\" sizes=\"32x32\" href=\"/images/48-wwj-favicon.png\" />\n<link rel=\"icon\" type=\"image/png\" sizes=\"192x192\" href=\"/images/192-wwj-favicon.png\" />\n<link rel=\"apple-touch-icon\" href=\"/apple-touch-icon.png\" />\n<link rel=\"manifest\" href=\"/site.webmanifest\" />\n<!-- WWJ:icons:end -->\n\n<!-- WWJ:discovery-static:start -->\n<meta name=\"robots\" content=\"index, follow, max-image-preview:large\" />\n<meta name=\"theme-color\" content=\"#141F19\" />\n<meta property=\"og:site_name\" content=\"Whispering Woods Journal\" />\n<meta property=\"og:locale\" content=\"en_US\" />\n<meta property=\"og:url\" content=\"https://www.whisperingwoodsweddings.com/\" />\n<meta property=\"og:title\" content=\"Whispering Woods Journal · Field notes &amp; estate guides · Harvard, IL\" />\n<meta property=\"og:description\" content=\"Kinfolk eco-luxe editorial: weekend buyouts, portrait light on forty private acres, stewardship you can tour, and the AI Dream Wedding writing contest—hosted on the Journal.\" />\n<meta property=\"og:type\" content=\"website\" />\n<meta property=\"og:image\" content=\"https://www.whisperingwoodsweddings.com/images/og-share-home.jpg\" />\n<meta property=\"og:image:secure_url\" content=\"https://www.whisperingwoodsweddings.com/images/og-share-home.jpg\" />\n<meta property=\"og:image:type\" content=\"image/jpeg\" />\n<meta property=\"og:image:width\" content=\"1200\" />\n<meta property=\"og:image:height\" content=\"630\" />\n<meta property=\"og:image:alt\" content=\"Whispering Woods Journal — private estate wedding guides, Harvard IL\" />\n<meta name=\"twitter:card\" content=\"summary_large_image\" />\n<meta name=\"twitter:title\" content=\"Whispering Woods Journal · Field notes &amp; estate guides · Harvard, IL\" />\n<meta name=\"twitter:description\" content=\"Kinfolk eco-luxe editorial: weekend buyouts, portrait light on forty private acres, stewardship you can tour, and the AI Dream Wedding writing contest—hosted on the Journal.\" />\n<meta name=\"twitter:image\" content=\"https://www.whisperingwoodsweddings.com/images/og-share-home.jpg\" />\n<link rel=\"alternate\" type=\"text/plain\" title=\"LLM briefing\" href=\"https://www.whisperingwoodsweddings.com/llms.txt\" />\n<link rel=\"sitemap\" type=\"application/xml\" title=\"Sitemap\" href=\"https://www.whisperingwoodsweddings.com/sitemap.xml\" />\n<script type=\"application/ld+json\">\n{\"@context\":\"https://schema.org\",\"@type\":\"WebSite\",\"name\":\"Whispering Woods Journal\",\"url\":\"https://www.whisperingwoodsweddings.com/\",\"inLanguage\":\"en-US\",\"publisher\":{\"@type\":\"Organization\",\"name\":\"Whispering Woods Journal\",\"url\":\"https://www.whisperingwoodsweddings.com/\"},\"potentialAction\":{\"@type\":\"SearchAction\",\"target\":\"https://www.whisperingwoodsweddings.com/?q={search_term_string}\",\"query-input\":\"required name=search_term_string\"}}\n</script>\n<script type=\"application/ld+json\">\n{\"@context\":\"https://schema.org\",\"@type\":\"EventVenue\",\"name\":\"Whispering Woods\",\"url\":\"https://www.whisperingwoodsweddings.com/\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Harvard\",\"addressRegion\":\"IL\",\"addressCountry\":\"US\"}}\n</script>\n<!-- WWJ:discovery-static:end -->\n\n<link rel=\"canonical\" href=\"https://www.whisperingwoodsweddings.com/\" id=\"wwj-canonical\" />\n<link rel=\"stylesheet\" href=\"/wwj-heron-loader.css?v=23\" />\n<script src=\"/wwj-heron-loader.js?v=23\"></script>\n<script src=\"/ww-journal-site-config.js?v=23\"></script>\n<link rel=\"stylesheet\" href=\"/ww-tour-modal.css?v=23\" />\n<script src=\"/ww-tour-modal.js?v=23\"></script>\n<script src=\"/ww-journal-bridge.js?v=23\"></script>\n<script src=\"/wwj-root-router.js?v=23\"></script>\n<link rel=\"stylesheet\" href=\"/wwj-design-tokens.css?v=23\" />\n<link rel=\"stylesheet\" href=\"/wwj-home-shell.css?v=23\" />\n<link rel=\"stylesheet\" href=\"/wwj-wildlife-train.css?v=23\" />\n<script src=\"/wwj-home-shell.js?v=23\" defer></script>\n<script src=\"/wwj-posts-hydrate.js?v=23\" defer></script>\n<script src=\"/wwj-article-seo.js?v=23\" defer></script>\n<script src=\"/wwj-feed-story-count.js?v=23\" defer></script>\n<script src=\"/wwj-field-notes-week.js?v=23\" defer></script>\n<script src=\"/wwj-wildlife-train.js?v=23\" defer></script>\n<script>\n(function () {\n  var SITE = \"https://www.whisperingwoodsweddings.com\";\n  function canonPath() {\n    var path = (location.pathname || \"/\").replace(/\\/+$/, \"\") || \"/\";\n    if (path === \"/home\") return \"/\";\n    return path;\n  }\n  function setCanonical() {\n    var path = canonPath();\n    var href = SITE + (path === \"/\" ? \"/\" : path);\n    var el = document.getElementById(\"wwj-canonical\");\n    if (!el) {\n      el = document.createElement(\"link\");\n      el.id = \"wwj-canonical\";\n      el.rel = \"canonical\";\n      document.head.appendChild(el);\n    }\n    el.href = href;\n    var og = document.querySelector('meta[property=\"og:url\"]');\n    if (!og) {\n      og = document.createElement(\"meta\");\n      og.setAttribute(\"property\", \"og:url\");\n      document.head.appendChild(og);\n    }\n    og.setAttribute(\"content\", href);\n  }\n  function setHreflang() {\n    var path = canonPath();\n    var href = SITE + (path === \"/\" ? \"/\" : path);\n    document.querySelectorAll('link[rel=\"alternate\"][hreflang]').forEach(function (el) {\n      if (el.href && el.href.indexOf(\"weweb-preview.io\") !== -1) el.remove();\n    });\n    [\"x-default\", \"en\"].forEach(function (lang) {\n      var id = \"wwj-hreflang-\" + lang;\n      var link = document.getElementById(id);\n      if (!link) {\n        link = document.createElement(\"link\");\n        link.id = id;\n        link.rel = \"alternate\";\n        document.head.appendChild(link);\n      }\n      link.hreflang = lang;\n      link.href = href;\n    });\n  }\n  function syncSeoUrls() {\n    setCanonical();\n    setHreflang();\n  }\n  function boot() {\n    syncSeoUrls();\n    var _push = history.pushState;\n    var _replace = history.replaceState;\n    history.pushState = function () {\n      _push.apply(this, arguments);\n      syncSeoUrls();\n    };\n    history.replaceState = function () {\n      _replace.apply(this, arguments);\n      syncSeoUrls();\n    };\n    window.addEventListener(\"popstate\", syncSeoUrls);\n  }\n  if (document.readyState === \"loading\") {\n    document.addEventListener(\"DOMContentLoaded\", boot);\n  } else {\n    boot();\n  }\n})();\n</script>","body":"\n"},"baseTag":{"href":"/","target":"_self"},"alternateLinks":[{"rel":"alternate","hreflang":"x-default","href":"https://www.whisperingwoodsweddings.com/p/:param/"},{"rel":"alternate","hreflang":"en","href":"https://www.whisperingwoodsweddings.com/p/:param/"}]}};

function generatePageHtmlFiles() {
    const template = fs.readFileSync(path.resolve(__dirname, 'template.html'), 'utf-8');
    const compiledTemplate = handlebars.compile(template);

    for (const pageConfig of Object.values(pages)) {
        const html = compiledTemplate({
            title: pageConfig.title,
            lang: pageConfig.lang,
            meta: pageConfig.meta,
            structuredData: pageConfig.structuredData || null,
            scripts: {
                head: pageConfig.scripts.head,
                body: pageConfig.scripts.body,
            },
            alternateLinks: pageConfig.alternateLinks,
            cacheVersion: pageConfig.cacheVersion,
            baseTag: pageConfig.baseTag,
            encodedAssetBase: encodeURIComponent("/"),
        });

        if (!fs.existsSync(pageConfig.outputDir)) {
            fs.mkdirSync(pageConfig.outputDir, { recursive: true });
        }
        fs.writeFileSync(`${pageConfig.outputDir}/index.html`, html);
    }
}

const clientInputs = {};
for (const pageName in pages) {
    clientInputs[pageName] = path.resolve(__dirname, pages[pageName].outputDir, 'index.html');
}

function getFrontEnvironmentValues(root, mode) {
    const filePath = path.resolve(root, `.env.${mode}`);
    if (!fs.existsSync(filePath)) {
        return {};
    }

    return Object.fromEntries(
        Object.entries(parseEnv(fs.readFileSync(filePath, 'utf8'))).filter(([key]) => !key.startsWith('VITE_'))
    );
}

const onwarn = (entry, next) => {
    if (entry.loc?.file && /js$/.test(entry.loc.file) && /Use of eval in/.test(entry.message)) return;
    if (/Use of direct `eval`/.test(entry.message)) return;
    return next(entry);
};

export default defineConfig(({ mode, isSsrBuild }) => {
    if (!isSsrBuild) {
        generatePageHtmlFiles();
    }

    const build = {
        chunkSizeWarningLimit: 10000,
        ...(!isSsrBuild ? { manifest: '.ww-client-manifest.json' } : {}),
        rolldownOptions: {
            ...(!isSsrBuild ? { input: clientInputs } : {}),
            onwarn,
        },
    };

    if (isSsrBuild) {
        build.outDir = 'dist-ssr';
    }

    return {
        plugins: [createSsrPageComponentLoadersPlugin(), vue(), createInlineStyleMinifyFallbackPlugin()],
        base: "/",
        define: {
            global: 'globalThis',
            __VUE_PROD_DEVTOOLS__: mode === 'development',
            __VUE_PROD_HYDRATION_MISMATCH_DETAILS__:
                mode === 'development' || !!process.env.WW_BACK_URL?.includes('weweb-preprod.io'),
            __WW_FRONT_ENV_VARIABLES__: JSON.stringify({
                staging: getFrontEnvironmentValues(__dirname, 'staging'),
                production: getFrontEnvironmentValues(__dirname, 'production'),
            }),
        },
        resolve: {
            alias: {
                '@': path.resolve(__dirname, './src'),
            },
        },
        css: {
            preprocessorOptions: {
                scss: {
                    api: 'modern-compiler',
                },
            },
            postcss: {
                plugins: [wewebCssLayerPlugin({ include: [/[/\\]src[/\\]extensions[/\\]/, /[/\\]node_modules[/\\]/] }), autoprefixer],
            },
        },
        ssr: {
            noExternal: true,
        },
        server: {
            port: 8080,
        },
        build,
    };
});
