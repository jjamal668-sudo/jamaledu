// يسجّل زيارة صفحة في إحصائيات اليوم (بلا كوكيز ولا عناوين IP ولا أي بيانات شخصية).
import { getStore } from "@netlify/blobs";
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|whatsapp\/|telegrambot/i;
const empty = () => ({ v: 0, u: 0, nw: 0, p: {}, dv: {}, rf: {}, h: new Array(24).fill(0) });
const ok = () => new Response(null, { status: 204 });
export default async (req) => {
  if (req.method !== "POST") return ok();
  if (BOT.test(req.headers.get("user-agent") || "")) return ok();
  let b; try { b = JSON.parse(await req.text()); } catch { return ok(); }
  let p = String(b.p || "/").slice(0, 90).replace(/\.html$/, "").replace(/\/index$/, "/") || "/";
  if (/^\/(stats|verify)/.test(p)) return ok();
  const dv = ["phone", "tablet", "pc"].includes(b.d) ? b.d : "pc";
  const rf = String(b.r || "direct").slice(0, 40).replace(/[^a-z0-9.\-]/gi, "") || "direct";
  const now = new Date(Date.now() + 3 * 3600e3); // توقيت الكويت
  const key = "d/" + now.toISOString().slice(0, 10), hr = now.getUTCHours();
  const store = getStore("stats");
  for (let i = 0; i < 5; i++) {
    const cur = await store.getWithMetadata(key, { type: "json" });
    const d = Object.assign(empty(), cur && cur.data);
    d.v++; if (b.u) d.u++; if (b.n) d.nw++;
    d.p[p] = (d.p[p] || 0) + 1;
    d.dv[dv] = (d.dv[dv] || 0) + (b.u ? 1 : 0);
    if (b.u) d.rf[rf] = (d.rf[rf] || 0) + 1;
    d.h[hr] = (d.h[hr] || 0) + 1;
    const r = await store.setJSON(key, d, cur ? { onlyIfMatch: cur.etag } : { onlyIfNew: true });
    if (r && r.modified) break;
  }
  return ok();
};
