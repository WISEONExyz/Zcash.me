const { supabaseJson } = require("./_lib/supabase");

module.exports = async (req, res) => {
  try {
    const name = String(req.query.name || "").trim().toLowerCase();
    if (name.length < 3) return res.status(200).json({ taken: false });
    const data = await supabaseJson("profiles", {
      select: "username,slug",
      or: `username.ilike.${name},slug.ilike.${name}`,
      limit: "1",
    });
    res.status(200).json({ taken: Boolean(data && data.length) });
  } catch (err) {
    res.status(500).json({ error: "check_failed" });
  }
};
