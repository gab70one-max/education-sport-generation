export async function onRequestGet({ env }) {
  if (!env.DB) return Response.json({ error: "Database is not configured." }, { status: 503 });
  const { results } = await env.DB.prepare(
    "SELECT id, title, category, body, created_at FROM posts ORDER BY created_at DESC",
  ).all();
  return Response.json(results, { headers: { "Cache-Control": "public, max-age=60" } });
}
