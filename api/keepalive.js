// Daily ping so the free Supabase project is never paused for inactivity.
// Scheduled in vercel.json → "crons". Uses the public anon key + the
// public.ping() function from supabase/schema.sql (returns only the time).
export default async function handler(req, res) {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return res.status(200).json({ ok: false, reason: "supabase not configured" });
  try {
    const r = await fetch(`${url}/rest/v1/rpc/ping`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: "{}",
    });
    return res.status(200).json({ ok: r.ok, status: r.status, at: await r.text() });
  } catch (e) {
    return res.status(500).json({ ok: false, error: String(e) });
  }
}
