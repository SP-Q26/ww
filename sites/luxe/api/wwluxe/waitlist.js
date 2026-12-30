/**
 * Waitlist proxy — WeWeb modal → Xano wwl/waitlist (until Xano group ships the route).
 */

function parseBody(req) {
  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return null;
    }
  }
  return body;
}

const XANO_WAITLIST =
  "https://xfog-zdyr-rbyx.n7e.xano.io/api:E6ai6f3e/wwl/waitlist";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const body = parseBody(req);
  const email = String(body?.email || "")
    .trim()
    .toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "invalid_email" });
  }

  const payload = {
    email,
    session_code: body?.session_code || "2027-May",
    source: body?.source || "weweb_modal",
  };

  try {
    const upstream = await fetch(XANO_WAITLIST, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    let data = {};
    try {
      data = await upstream.json();
    } catch {
      data = {};
    }
    if (upstream.ok) {
      return res.status(200).json({ ok: true, ...data });
    }
    const status =
      upstream.status === 404 ? 503 : upstream.status >= 400 ? upstream.status : 502;
    return res.status(status).json({
      ok: false,
      error: "waitlist_upstream",
      code: data.code,
      message: data.message || data.error,
    });
  } catch (err) {
    console.error("wwluxe waitlist proxy", err);
    return res.status(502).json({ error: "waitlist_failed" });
  }
}