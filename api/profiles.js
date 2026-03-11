const { supabaseJson, withAvatar } = require("./_lib/supabase");

module.exports = async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit, 10) || 12, 50);
    const data = await supabaseJson("profiles", {
      select:
        "id,username,slug,display_name,bio,zaddr,zcash_address,avatar_url,last_seen,updated_at,verified",
      order: "last_seen.desc.nullslast",
      limit: String(limit),
    });
    res.status(200).json(data.map(withAvatar));
  } catch (err) {
    res.status(500).json({ error: "profiles_failed" });
  }
};
