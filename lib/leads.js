// Richieste (lead): chi chiede disponibilità dal sito o dalle pagine di nicchia, e chi inizia il pagamento senza finirlo.
// Si tengono al massimo 12 mesi (come scritto nei termini), poi spariscono da sole. Niente dati di carte né documenti.
import { getJSON, putJSON } from "./store.js";

const KEY = "leads";
const MAX = 600;
const ANNO = 365 * 864e5;
export const NICCHIE = ["sito", "lavoratori", "cane", "ciampino", "roma", "matrimoni", "papa", "assistente"];
export const EXTRA = ["transfer", "spesa", "piu_posti", "lungo", "fattura", "colazione"];
export const STATI = ["nuovo", "contattato", "preventivo", "prenotato", "perso"];
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const clean = (s, n) => String(s || "").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
const day = (s) => (ISO.test(s || "") ? Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) : NaN);

// temperatura: caldo = date vicine e contatto, o pagamento iniziato; tiepido = date ma lontane o incomplete; freddo = solo informazioni
export function temperatura(l, ora = Date.now()) {
  if (l.stato === "prenotato") return "prenotato";
  if (l.tipo === "checkout") return "caldo";
  const a = day(l.arrivo), giorni = (a - ora) / 864e5;
  const contatto = Boolean(l.tel || l.email);
  if (Number.isFinite(a) && contatto && giorni >= -1 && giorni <= 45) return "caldo";
  if (Number.isFinite(a) && contatto) return "tiepido";
  return "freddo";
}

export async function leggi(env) {
  const L = (await getJSON(env, KEY, [])) || [];
  const ora = Date.now();
  return L.filter((l) => ora - l.ts < ANNO);
}
async function scrivi(env, L) { await putJSON(env, KEY, L.slice(0, MAX)); }

export function pulisci(b, extra = {}) {
  const l = {
    id: crypto.randomUUID().slice(0, 12),
    ts: Date.now(),
    tipo: extra.tipo || "richiesta",
    nicchia: NICCHIE.includes(b.nicchia) ? b.nicchia : "sito",
    lang: ["it", "en", "fr", "de", "es", "pt", "pl", "nl", "zh", "ja", "ko", "ru", "uk"].includes(b.lang) ? b.lang : "it",
    nome: clean(b.nome, 60),
    tel: clean(b.tel, 30),
    email: /^[^@\s]{1,64}@[^@\s]{1,120}\.[a-z]{2,24}$/i.test(String(b.email || "").trim()) ? String(b.email).trim().slice(0, 190) : "",
    arrivo: ISO.test(b.arrivo || "") ? b.arrivo : "",
    partenza: ISO.test(b.partenza || "") ? b.partenza : "",
    ospiti: Math.max(0, Math.min(20, Math.round(+b.ospiti || 0))),
    messaggio: clean(b.messaggio, 500),
    extra: (Array.isArray(b.extra) ? b.extra : []).filter((x) => EXTRA.includes(x)).slice(0, EXTRA.length),
    fonte: clean(b.fonte, 120),
    offerte: b.offerte === true, // consenso separato a ricevere offerte più avanti
    stato: "nuovo",
    nota: "",
    ...extra,
  };
  return l;
}

export async function aggiungi(env, l) {
  const L = await leggi(env);
  // stessa persona, stesse date, nelle ultime 48 ore: si aggiorna invece di duplicare
  const tel = l.tel.replace(/\D/g, "");
  const i = L.findIndex((x) => tel && x.tel.replace(/\D/g, "") === tel && x.arrivo === l.arrivo && l.ts - x.ts < 2 * 864e5 && x.stato !== "prenotato");
  if (i >= 0) {
    const old = L[i];
    L[i] = { ...old, ...l, id: old.id, stato: old.stato, nota: old.nota, tipo: l.tipo === "checkout" || old.tipo === "checkout" ? "checkout" : l.tipo,
      extra: [...new Set([...(old.extra || []), ...l.extra])], visto: false };
    L.unshift(L.splice(i, 1)[0]);
  } else L.unshift(l);
  await scrivi(env, L);
  return L[0];
}

export async function segnaPrenotato(env, sessionId) {
  if (!sessionId) return;
  const L = await leggi(env);
  const x = L.find((l) => l.session === sessionId);
  if (x && x.stato !== "prenotato") { x.stato = "prenotato"; x.prenotatoTs = Date.now(); await scrivi(env, L); }
}

export async function modifica(env, id, b) {
  const L = await leggi(env);
  const x = L.find((l) => l.id === id);
  if (!x) return null;
  if (STATI.includes(b.stato)) x.stato = b.stato;
  if (typeof b.nota === "string") x.nota = clean(b.nota, 500);
  if (b.visto === true) x.visto = true;
  await scrivi(env, L);
  return x;
}
export async function togli(env, id) {
  const L = await leggi(env);
  const n = L.filter((l) => l.id !== id);
  if (n.length !== L.length) await scrivi(env, n);
  return n.length !== L.length;
}

// limite anti-spam: al massimo 8 richieste all'ora per indirizzo IP
export async function troppe(env, ip) {
  if (!env.PX || !ip) return false;
  const k = "lead_ip:" + ip + ":" + Math.floor(Date.now() / 36e5);
  const n = +(await env.PX.get(k)) || 0;
  if (n >= 8) return true;
  await env.PX.put(k, String(n + 1), { expirationTtl: 7200 });
  return false;
}
