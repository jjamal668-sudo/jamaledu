// يعرض الإحصائيات لصاحب المنصة فقط (يتحقق من الرمز السري STATS_KEY).
import { getStore } from "@netlify/blobs";
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
export default async (req) => {
  const want = process.env.STATS_KEY;
  if (!want) return J({ error: "nokey" }, 503);
  if ((req.headers.get("x-key") || "") !== want) { await new Promise((r) => setTimeout(r, 600)); return J({ error: "auth" }, 401); }
  const store = getStore("stats");
  const days = Math.min(90, Math.max(1, parseInt(new URL(req.url).searchParams.get("days") || "60", 10)));
  const out = {};
  const now = Date.now() + 3 * 3600e3;
  await Promise.all(Array.from({ length: days }, (_, i) => {
    const k = new Date(now - i * 864e5).toISOString().slice(0, 10);
    return store.get("d/" + k, { type: "json" }).then((d) => { if (d) out[k] = d; }).catch(() => {});
  }));
  return J({ today: new Date(now).toISOString().slice(0, 10), days: out });
};
