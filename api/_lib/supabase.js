const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON = process.env.SUPABASE_ANON;
const IMG_BASE = SUPABASE_URL
  ? `${SUPABASE_URL}/storage/v1/object/public/zcashme`
  : null;

function ensureConfig() {
  if (!SUPABASE_URL || !SUPABASE_ANON) {
    return {
      ok: false,
      error: "Missing SUPABASE_URL or SUPABASE_ANON",
    };
  }
  return { ok: true };
}

async function supabaseJson(pathname, params = {}, headers = {}) {
  const cfg = ensureConfig();
  if (!cfg.ok) throw new Error(cfg.error);

  const url = new URL(`${SUPABASE_URL}/rest/v1/${pathname}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url, {
    headers: {
      apikey: SUPABASE_ANON,
      Authorization: `Bearer ${SUPABASE_ANON}`,
      ...headers,
    },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Supabase ${res.status}: ${body}`);
  }
  return res.json();
}

function withAvatar(profile) {
  if (!profile) return profile;
  if (profile.avatar_url || !IMG_BASE || !profile.id) return profile;
  return { ...profile, avatar_url: `${IMG_BASE}/avatars/${profile.id}_zmp.png` };
}

module.exports = {
  ensureConfig,
  supabaseJson,
  withAvatar,
};
