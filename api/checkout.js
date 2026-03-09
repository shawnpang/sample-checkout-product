import crypto from "crypto";

// Simple in-memory rate limiter: max requests per IP within a time window
const rateLimit = new Map();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimit.get(ip);

  if (!entry || now - entry.start > RATE_LIMIT_WINDOW_MS) {
    rateLimit.set(ip, { start: now, count: 1 });
    return false;
  }

  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.socket?.remoteAddress ||
    "unknown";

  if (isRateLimited(ip)) {
    return res.status(429).json({ error: "Too many requests, try again shortly" });
  }

  const { amount, message, supporter_name } = req.body;

  if (!amount || amount <= 0 || amount > 10000) {
    return res.status(400).json({ error: "Invalid amount" });
  }

  // TODO: Integrate with payment provider (e.g. Allscale)
  // For now, return a stub response
  const intentId = `intent_${Date.now()}_${crypto.randomUUID().slice(0, 8)}`;

  return res.status(200).json({
    checkout_url: null,
    intent_id: intentId,
    message: "Payment integration not yet configured. Connect a payment provider to enable checkout.",
  });
}
