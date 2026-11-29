// POST /api/lead: richiesta di disponibilità dalle pagine del sito (anche quelle di nicchia).
// Si salva solo con il consenso alla privacy; un campo nascosto ("sito") ferma i programmi automatici.
import { pulisci, aggiungi, troppe } from "../../lib/leads.js";

const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export async function onRequestPost({ request, env }) {
  if ((request.headers.get("content-length") || 0) > 8000) return J({ error: "troppo" }, 413);
  const o = request.headers.get("Origin");
  if (o && new URL(o).host !== new URL(request.url).host) return J({ error: "origin" }, 403);
  let b;
  try { b = await request.json(); } catch { return J({ error: "bad_request" }, 400); }
  if (b.sito) return J({ ok: true }); // trappola per i programmi automatici: si risponde ok e non si salva
  if (b.consenso !== true) return J({ error: "consenso" }, 400);
  const l = pulisci(b);
  if (!l.nome || (!l.tel && !l.email)) return J({ error: "campi" }, 400);
  if (await troppe(env, request.headers.get("CF-Connecting-IP"))) return J({ error: "troppe" }, 429);
  await aggiungi(env, l);
  return J({ ok: true });
}
