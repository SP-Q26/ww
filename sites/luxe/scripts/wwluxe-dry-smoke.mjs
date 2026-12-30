#!/usr/bin/env node
/**
 * WWLuxe dry smoke — no Stripe charges. Exit 0 = pass, 1 = fail.
 * Usage: node scripts/wwluxe-dry-smoke.mjs [origin]
 */
const ORIGIN = (process.argv[2] || "https://whisperingwoodsluxe.com").replace(/\/$/, "");
const XANO = "https://xfog-zdyr-rbyx.n7e.xano.io/api:E6ai6f3e";

const checks = [];
function ok(name, pass, detail = "") {
  checks.push({ name, pass, detail });
  const mark = pass ? "PASS" : "FAIL";
  console.log(`${mark}  ${name}${detail ? ` — ${detail}` : ""}`);
}

async function main() {
  const routes = ["/", "/terms", "/privacypolicy", "/booked", "/heirloom", "/order"];
  for (const path of routes) {
    try {
      const res = await fetch(ORIGIN + path, { redirect: "follow" });
      ok(`GET ${path}`, res.status === 200, String(res.status));
    } catch (e) {
      ok(`GET ${path}`, false, e.message);
    }
  }

  try {
    const r = await fetch(`${XANO}/wwl/roster?session_code=2027-May`);
    const j = await r.json();
    ok("Xano roster", r.ok && typeof j.open === "number", `open=${j.open}`);
  } catch (e) {
    ok("Xano roster", false, e.message);
  }

  try {
    const r = await fetch(`${ORIGIN}/api/wwluxe/keepsake-checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contact: { name: "Dry Smoke", email: "dry-smoke@example.com" },
        lines: [{ sku: "WWL-ALBUM-HEIRLOOM-955", label: "x", amount_cents: 100 }],
        total_cents: 100,
        success_url: "https://evil.example/ok",
        cancel_url: "https://evil.example/cancel",
      }),
    });
    const j = await r.json().catch(() => ({}));
    const blocked =
      r.status === 400 &&
      (j.error === "total_mismatch" ||
        j.error === "redirect_host_not_allowed" ||
        String(j.error || "").includes("redirect"));
    ok("Keepsake tamper blocked", blocked, `${r.status} ${j.error || ""}`);
  } catch (e) {
    ok("Keepsake tamper blocked", false, e.message);
  }

  try {
    const r = await fetch(`${ORIGIN}/booked`);
    const html = await r.text();
    ok(
      "/booked gated copy",
      html.includes("Confirming payment") && html.includes("session_id"),
      "default + session gate"
    );
  } catch (e) {
    ok("/booked gated copy", false, e.message);
  }

  try {
    const r = await fetch(`${ORIGIN}/api/wwluxe/waitlist`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "dry-smoke@example.com", session_code: "2027-May" }),
    });
    ok(
      "Waitlist route",
      r.status === 200 || r.status === 503,
      `status ${r.status} (503 until Xano ships wwl/waitlist)`
    );
  } catch (e) {
    ok("Waitlist route", false, e.message);
  }

  const failed = checks.filter((c) => !c.pass);
  console.log(`\n${checks.length - failed.length}/${checks.length} passed`);
  if (failed.length) process.exit(1);
}

main();