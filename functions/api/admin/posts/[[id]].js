import { requireAdmin, sameOrigin } from "../../../_lib/auth.js";

const json = (data, status = 200) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store" } });

export async function onRequest({ request, env, params }) {
  const denied = await requireAdmin(request, env);
  if (denied) return denied;
  if (!env.DB) return json({ error: "Database is not configured." }, 503);

  const method = request.method;
  const id = params.id;
  if (["POST", "PUT", "DELETE"].includes(method) && !sameOrigin(request)) {
    return json({ error: "მოთხოვნა უარყოფილია." }, 403);
  }
  if (method === "GET" && !id) {
    const { results } = await env.DB.prepare(
      "SELECT id, title, category, body, created_at FROM posts ORDER BY created_at DESC",
    ).all();
    return json(results);
  }

  if (method === "POST" && !id) {
    const input = await request.json().catch(() => null);
    if (!input || !String(input.title || "").trim() || !String(input.body || "").trim()) {
      return json({ error: "Title and text are required." }, 400);
    }
    const postId = crypto.randomUUID();
    await env.DB.prepare(
      "INSERT INTO posts (id, title, category, body) VALUES (?, ?, ?, ?)",
    ).bind(postId, String(input.title).trim(), String(input.category || "სტატია").trim(), String(input.body).trim()).run();
    return json({ id: postId }, 201);
  }

  if (id && method === "PUT") {
    const input = await request.json().catch(() => null);
    if (!input || !String(input.title || "").trim() || !String(input.body || "").trim()) {
      return json({ error: "Title and text are required." }, 400);
    }
    const result = await env.DB.prepare(
      "UPDATE posts SET title = ?, category = ?, body = ? WHERE id = ?",
    ).bind(String(input.title).trim(), String(input.category || "სტატია").trim(), String(input.body).trim(), id).run();
    return result.meta.changes ? json({ ok: true }) : json({ error: "Post not found." }, 404);
  }

  if (id && method === "DELETE") {
    const result = await env.DB.prepare("DELETE FROM posts WHERE id = ?").bind(id).run();
    return result.meta.changes ? json({ ok: true }) : json({ error: "Post not found." }, 404);
  }

  return json({ error: "Method not allowed." }, 405);
}
