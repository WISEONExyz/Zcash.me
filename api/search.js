const { supabaseJson } = require("./_lib/supabase");

module.exports = async (req, res) => {
  try {
    const q = String(req.query.q || "").trim();
    if (q.length < 2) return res.status(200).json({ found: false });
    const data = await supabaseJson("profiles", {
      select: "id",
      or: `username.ilike.%${q}%,display_name.ilike.%${q}%`,
      limit: "1",
    });
    res.status(200).json({ found: Boolean(data && data.length) });
  } catch (err) {
    res.status(500).json({ error: "search_failed" });
  }
};
