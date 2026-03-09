export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const intentId = req.query.intent_id;
  if (!intentId) {
    return res.status(400).json({ error: "Missing intent_id" });
  }

  // TODO: Integrate with payment provider (e.g. Allscale)
  // For now, return a stub response
  return res.status(200).json({
    status: 1, // CREATED
    message: "Payment integration not yet configured.",
  });
}
