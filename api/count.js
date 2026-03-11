const { ensureConfig } = require("./_lib/supabase");

module.exports = async (_req, res) => {
  try {
    const cfg = ensureConfig();
    if (!cfg.ok) return res.status(500).json(cfg);

    const SUPABASE_URL = process.env.SUPABASE_URL;
    const SUPABASE_ANON = process.env.SUPABASE_ANON;
    const url = `${SUPABASE_URL}/rest/v1/profiles?select=id`;
    const r = await fetch(url, {
      headers: {
        apikey: SUPABASE_ANON,
        Authorization: `Bearer ${SUPABASE_ANON}`,
        Prefer: "count=exact",
        Range: "0-0",
      },
    });
    if (!r.ok) throw new Error(`Supabase ${r.status}`);
    const range = r.headers.get("content-range");
    const total = range ? parseInt(range.split("/")[1], 10) : null;
    res.status(200).json({ count: Number.isFinite(total) ? total : null });
  } catch (err) {
    res.status(500).json({ error: "count_failed" });
  }
};
