// Reenvía la ficha del TEST (domicoaching.vercel.app/test) al setter en el VPS.
// Va por servidor para evitar el aviso de ngrok y CORS en el navegador.
const DEST = "https://lithely-camailed-brielle.ngrok-free.dev/webhook/domicoaching-test-ficha";
const CAMPOS = ["nombre", "email", "instagram", "id", "nota", "objetivo", "entrenando", "fallos", "consejos", "tipo", "cuando", "pago", "whatsapp", "_gotcha"];

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};
  if (b._gotcha) return res.status(200).json({ ok: true });
  const d = {};
  for (const k of CAMPOS) if (b[k] != null) d[k] = String(b[k]).slice(0, 300);
  try {
    const r = await fetch(DEST, {
      method: "POST",
      headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "1" },
      body: JSON.stringify(d),
      signal: AbortSignal.timeout(8000),
    });
    return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
  } catch {
    return res.status(502).json({ ok: false });
  }
}
