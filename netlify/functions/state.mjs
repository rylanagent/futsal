import { getStore } from "@netlify/blobs";

// API du tournoi : GET = lire l'état, POST = l'enregistrer (ouvert à tous)
const H = { "content-type": "application/json", "cache-control": "no-store" };
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: H });

export default async (req) => {
  const store = getStore({ name: "acg-tournoi", consistency: "strong" });
  const now = Date.now();

  if (req.method === "GET") {
    const since = Number(new URL(req.url).searchParams.get("v") ?? -1);
    const doc = await store.get("state", { type: "json" });
    if (!doc) return json({ v: 0, now, state: null });
    if (doc.v === since) return json({ v: doc.v, now, same: true });
    return json({ v: doc.v, now, state: doc.state });
  }

  if (req.method === "POST") {
    const body = await req.json().catch(() => null);
    if (!body || !body.state || typeof body.state !== "object" || !Array.isArray(body.state.m)) return json({ error: "state" }, 400);
    if (JSON.stringify(body.state).length > 500000) return json({ error: "size" }, 413);
    const cur = await store.get("state", { type: "json" });
    // Quelqu'un a modifié entre-temps : on renvoie l'état à jour au lieu d'écraser
    if (cur && typeof body.base === "number" && body.base !== cur.v) return json({ v: cur.v, now, state: cur.state }, 409);
    const v = (cur?.v || 0) + 1;
    await store.setJSON("state", { v, at: now, state: body.state });
    return json({ v, now });
  }

  return json({ error: "method" }, 405);
};

export const config = { path: "/api/state" };
