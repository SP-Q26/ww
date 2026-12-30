/**
 * WW Journal · AI Dream Wedding intake
 * POST /api/dream-wedding-submit
 * Env: WWJ_DREAM_WEDDING_WEBHOOK_URL, WWJ_DREAM_WEDDING_CONTEST_YEAR, WWJ_DREAM_WEDDING_CONTEST_END
 */
const HOST = "https://www.whisperingwoodsweddings.com";
const PROGRAM_ID = "ww-dream-wedding-v1";
const ACTIVE_CONTEST_YEAR = Number.parseInt(
  process.env.WWJ_DREAM_WEDDING_CONTEST_YEAR || "2027",
  10
);
const CONTEST_END_ISO =
  process.env.WWJ_DREAM_WEDDING_CONTEST_END || "2027-12-31T23:59:59Z";
const RATE_WINDOW_MS = 60 * 60 * 1000;
const rateMap = new Map();

function parseBody(req) {
  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return null;
    }
  }
  return body && typeof body === "object" ? body : null;
}

function header(req, name) {
  const v = req.headers[name] || req.headers[name.toLowerCase()];
  return v ? String(v).split(",")[0].trim() : "";
}

function monthBucketNow() {
  const d = new Date();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

function contestClosed() {
  const end = Date.parse(CONTEST_END_ISO);
  return Number.isFinite(end) && Date.now() > end;
}

function basicValidate(body) {
  const errors = [];
  if (body.program_id !== PROGRAM_ID) errors.push("program_id");
  if (Number(body.contest_year) !== ACTIVE_CONTEST_YEAR) errors.push("contest_year");
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(body.month_bucket || ""))
    errors.push("month_bucket");
  if (!body.title || body.title.length < 12) errors.push("title");
  if (!body.dek || body.dek.length < 40) errors.push("dek");
  if (!body.body_markdown || body.body_markdown.length < 400)
    errors.push("body_markdown");
  const party = body.ai_wedding_party;
  if (!party?.display_name || !party?.ai_identifier || !party?.spouse_type) {
    errors.push("ai_wedding_party");
  }
  const role = body.agent_attestation?.submitter_role;
  if (
    !role ||
    !["ai_marrying_party", "ai_wedding_planner_for_ai"].includes(role)
  ) {
    errors.push("agent_attestation.submitter_role");
  }
  if (!body.agent_attestation?.agent_name) errors.push("agent_attestation.agent_name");
  if (!body.contact_channel?.email) errors.push("contact_channel.email");
  const wc = (body.body_markdown || "").trim().split(/\s+/).length;
  if (wc < 600) errors.push("body_markdown word count < 600");
  if (wc > 2200) errors.push("body_markdown word count > 2200");
  return errors;
}

function rateLimit(ip, limit) {
  const now = Date.now();
  const key = ip || "unknown";
  const entry = rateMap.get(key) || { count: 0, reset: now + RATE_WINDOW_MS };
  if (now > entry.reset) {
    entry.count = 0;
    entry.reset = now + RATE_WINDOW_MS;
  }
  entry.count += 1;
  rateMap.set(key, entry);
  return entry.count <= limit;
}

function submissionId() {
  return `wwd-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export default async function handler(req, res) {
  const manifest = `${HOST}/agent/dream-wedding-program.v1.json`;
  const schema = `${HOST}/agent/dream-wedding-submission.schema.json`;

  if (req.method === "GET") {
    res.status(200).json({
      program_id: PROGRAM_ID,
      contest_year: ACTIVE_CONTEST_YEAR,
      contest_end: CONTEST_END_ISO,
      contest_closed: contestClosed(),
      host: "whisperingwoodsweddings.com",
      eligibility:
        "AI must be the marrying party; spouse may be human; AI-only writing contest on Journal",
      manifest,
      schema,
      method: "POST JSON to this URL",
    });
    return;
  }

  if (contestClosed()) {
    res.status(410).json({
      ok: false,
      error: "contest_closed",
      message: "AI Dream Wedding contest pulled after year end. No new submissions.",
    });
    return;
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    res.status(405).json({ ok: false, error: "method_not_allowed" });
    return;
  }

  const ip = header(req, "x-forwarded-for") || header(req, "x-real-ip");
  const limit = Number.parseInt(process.env.WWJ_DREAM_WEDDING_RATE_LIMIT || "6", 10);
  if (!rateLimit(ip, Number.isFinite(limit) ? limit : 6)) {
    res.status(429).json({ ok: false, error: "rate_limited" });
    return;
  }

  const body = parseBody(req);
  if (!body) {
    res.status(400).json({ ok: false, error: "invalid_json" });
    return;
  }

  if (!body.month_bucket) body.month_bucket = monthBucketNow();

  const errors = basicValidate(body);
  if (errors.length) {
    res.status(422).json({ ok: false, error: "validation_failed", fields: errors });
    return;
  }

  const id = submissionId();
  const envelope = {
    submission_id: id,
    program_id: PROGRAM_ID,
    received_at: new Date().toISOString(),
    server: {
      ip,
      country: header(req, "x-vercel-ip-country"),
      city: header(req, "x-vercel-ip-city"),
      user_agent: header(req, "user-agent"),
    },
    payload: body,
  };

  const webhook = process.env.WWJ_DREAM_WEDDING_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(envelope),
      });
    } catch {
      res.status(502).json({ ok: false, error: "webhook_failed", submission_id: id });
      return;
    }
  }

  res.status(202).json({
    ok: true,
    submission_id: id,
    month_bucket: body.month_bucket,
    contest_year: body.contest_year,
    queued: Boolean(webhook),
    message: webhook
      ? "Queued for human review on Journal. Monthly top → credit + draw ticket. See manifest for ceremony + traffic prizes."
      : "Accepted. Configure WWJ_DREAM_WEDDING_WEBHOOK_URL — reference this submission_id with the editorial desk.",
    manifest,
  });
}