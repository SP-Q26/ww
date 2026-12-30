/**
 * WWLuxe keepsake checkout · server-side SKU canon
 * Mirrors public/whispering-woods-luxe/assets/wwluxe-order.js retail prices
 */

export const WWLUXE_SITE_ORIGIN =
  process.env.WWLUXE_SITE_ORIGIN || "https://whisperingwoodsluxe.com";

/** @type {Record<string, { name: string; description?: string }>} */
/** Authoritative unit prices (cents) — client payload amounts are ignored at checkout. */
export const SKU_UNIT_CENTS = {
  "WWL-CHALET-PREORDER-1420": 142000,
  "WWL-ALBUM-HEIRLOOM-955": 95500,
  "WWL-DIGITAL-395": 39500,
  "WWL-FRAME-425": 42500,
  "WWL-RETOUCH-7-195": 19500,
  "WWL-UPGRADE-FINEART-395": 39500,
  "WWL-MINI-PARENT-345": 34500,
};

const SPREAD_BUNDLE_CENTS = 25500;
const SPREAD_UNIT_CENTS = 5500;
const SPREAD_BUNDLE_QTY = 5;

export function resolveSkuUnitCents(sku) {
  const key = String(sku || "").trim();
  if (SKU_UNIT_CENTS[key] != null) return SKU_UNIT_CENTS[key];
  const bundle = /^WWL-SPREAD-5-255×(\d+)$/.exec(key);
  if (bundle) {
    const bundles = Math.max(0, parseInt(bundle[1], 10));
    return bundles * SPREAD_BUNDLE_CENTS;
  }
  const single = /^WWL-SPREAD-1-55×(\d+)$/.exec(key);
  if (single) {
    const spreads = Math.max(0, parseInt(single[1], 10));
    return spreads * SPREAD_UNIT_CENTS;
  }
  throw new Error(`unknown_sku:${key}`);
}

export const SKU_LABELS = {
  "WWL-CHALET-PREORDER-1420": {
    name: "Chalet Collection · Estate Reservation",
    description:
      "Whispering Woods Luxe heirloom album, digital gallery, and archival framed print",
  },
  "WWL-ALBUM-HEIRLOOM-955": {
    name: "Heirloom Album 10×10",
    description: "Handcrafted layflat album · 15 spreads included",
  },
  "WWL-DIGITAL-395": {
    name: "Digital Gallery",
    description: "Full-resolution downloads · private family gallery",
  },
  "WWL-FRAME-425": {
    name: "Archival Framed Print 20×24",
    description: "Museum-quality materials · ready to hang",
  },
  "WWL-RETOUCH-7-195": {
    name: "Extra Retouches · 7 images",
    description: "Editorial retouch beyond your estate gallery set",
  },
  "WWL-UPGRADE-FINEART-395": {
    name: "Fine Art Paper Upgrade",
    description: "Museum-grade cotton and giclée papers",
  },
  "WWL-MINI-PARENT-345": {
    name: "Parent Mini Keepsake 6×6",
    description: "Paired mini album for parent and senior",
  },
};

export function lineItemFromPayloadRow(row) {
  const meta = SKU_LABELS[row.sku] || {};
  const name = row.label || meta.name || row.sku;
  const amount = resolveSkuUnitCents(row.sku);
  if (!Number.isFinite(amount) || amount < 50) {
    throw new Error(`invalid_amount:${row.sku}`);
  }
  return {
    price_data: {
      currency: "usd",
      unit_amount: Math.round(amount),
      product_data: {
        name,
        description: meta.description || undefined,
        metadata: { wwluxe_sku: row.sku },
      },
    },
    quantity: 1,
  };
}

const DEFAULT_REDIRECT_HOSTS = new Set([
  "whisperingwoodsluxe.com",
  "www.whisperingwoodsluxe.com",
  "localhost",
  "127.0.0.1",
]);

export function assertAllowedRedirectUrl(url, origin) {
  const raw = String(url || "").trim();
  if (!raw) throw new Error("missing_redirect_url");
  let parsed;
  try {
    parsed = new URL(raw.replace("{CHECKOUT_SESSION_ID}", "cs_test_placeholder"));
  } catch {
    throw new Error("invalid_redirect_url");
  }
  const host = parsed.hostname.toLowerCase();
  if (!DEFAULT_REDIRECT_HOSTS.has(host)) {
    const originHost = (() => {
      try {
        return new URL(origin).hostname.toLowerCase();
      } catch {
        return "";
      }
    })();
    if (host !== originHost) throw new Error("redirect_host_not_allowed");
  }
  return raw;
}

export function siteOriginFromRequest(req) {
  const forced = process.env.WWLUXE_SITE_ORIGIN;
  if (forced) return forced.replace(/\/$/, "");
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const proto = req.headers["x-forwarded-proto"] || "https";
  if (host) return `${proto}://${host}`.replace(/\/$/, "");
  return WWLUXE_SITE_ORIGIN;
}
