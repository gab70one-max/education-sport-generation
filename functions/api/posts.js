import { requireAdmin, sameOrigin } from "../_lib/auth.js";

const json = (data, status = 200, cache = "no-store") => Response.json(data, {
  status,
  headers: { "Cache-Control": cache },
});
const SITE_CONTENT_ID = "__site_hero_content__";

export async function onRequest({ request, env }) {
  if (!env.DB) return json({ error: "Database is not configured." }, 503);
  const method = request.method;

  // Public visitors can read posts. All changes require the admin password session.
  if (method === "GET") {
    const { results } = await env.DB.prepare(
      "SELECT id, title, category, body, created_at FROM posts WHERE id != ? ORDER BY created_at DESC",
    ).bind(SITE_CONTENT_ID).all();
    // Posts are frequently edited in the admin panel; avoid stale copies after saves.
    return json(results, 200, "no-store");
  }

  if (!["POST", "PUT", "DELETE"].includes(method)) {
    return json({ error: "Method not allowed." }, 405);
  }

  const denied = await requireAdmin(request, env);
  if (denied) return denied;
  if (!sameOrigin(request)) return json({ error: "მოთხოვნა უარყოფილია." }, 403);

  const input = await request.json().catch(() => null);
  if (!input) return json({ error: "მოთხოვნის მონაცემები ვერ წავიკითხე." }, 400);

  if (method === "POST") {
    if (!String(input.title || "").trim() || !String(input.body || "").trim()) {
      return json({ error: "სათაური და ტექსტი აუცილებელია." }, 400);
    }
    const id = crypto.randomUUID();
    await env.DB.prepare(
      "INSERT INTO posts (id, title, category, body) VALUES (?, ?, ?, ?)",
    ).bind(id, String(input.title).trim(), String(input.category ?? "").trim(), String(input.body).trim()).run();
    return json({ id }, 201);
  }

  if (!String(input.id || "").trim()) return json({ error: "პოსტის ნომერი აკლია." }, 400);

  if (method === "PUT") {
    if (!String(input.title || "").trim() || !String(input.body || "").trim()) {
      return json({ error: "სათაური და ტექსტი აუცილებელია." }, 400);
    }
    const result = await env.DB.prepare(
      "UPDATE posts SET title = ?, category = ?, body = ? WHERE id = ?",
    ).bind(String(input.title).trim(), String(input.category ?? "").trim(), String(input.body).trim(), String(input.id)).run();
    return result.meta.changes ? json({ ok: true }) : json({ error: "პოსტი ვერ ვიპოვე." }, 404);
  }

  const result = await env.DB.prepare("DELETE FROM posts WHERE id = ?").bind(String(input.id)).run();
  return result.meta.changes ? json({ ok: true }) : json({ error: "პოსტი ვერ ვიპოვე." }, 404);
}
