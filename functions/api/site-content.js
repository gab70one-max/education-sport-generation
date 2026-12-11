import { requireAdmin, sameOrigin } from "../_lib/auth.js";

const CONTENT_ID = "__site_hero_content__";
const DEFAULT_CONTENT = {
  title: "მოძრაობა ბავშვობიდან ცხოვრების წესამდე",
  description: "გამარჯობა, მე გაბრიელი ვარ, ფიზიკური აღზრდისა და სპორტის მასწავლებელი. აქ ნახავ ჩემს გაკვეთილებსა და სტატიებს, რომლებსაც გამოცდილების მიხედვით გაგიზიარებ.",
  button: "წაიკითხე ბლოგი",
};
const json = (data, status = 200, cache = "no-store") => Response.json(data, {
  status,
  headers: { "Cache-Control": cache },
});

export async function onRequest({ request, env }) {
  if (!env.DB) return json({ error: "Database is not configured." }, 503);

  if (request.method === "GET") {
    const row = await env.DB.prepare("SELECT body FROM posts WHERE id = ?")
      .bind(CONTENT_ID).first();
    if (!row) return json(DEFAULT_CONTENT);
    try {
      const content = JSON.parse(row.body);
      return json(content);
    } catch {
      return json({ error: "მთავარი გვერდის ტექსტის წაკითხვა ვერ მოხერხდა." }, 500);
    }
  }

  if (request.method !== "PUT") return json({ error: "Method not allowed." }, 405);
  const denied = await requireAdmin(request, env);
  if (denied) return denied;
  if (!sameOrigin(request)) return json({ error: "მოთხოვნა უარყოფილია." }, 403);

  const input = await request.json().catch(() => null);
  if (!input) return json({ error: "მოთხოვნის მონაცემები ვერ წავიკითხე." }, 400);
  const content = {
    title: String(input.title || "").trim(),
    description: String(input.description || "").trim(),
    button: String(input.button || "").trim(),
  };
  if (!content.title || !content.description || !content.button) {
    return json({ error: "შეავსე სათაური, ტექსტი და ღილაკის წარწერა." }, 400);
  }
  if (content.title.length > 160 || content.description.length > 1200 || content.button.length > 80) {
    return json({ error: "ერთ-ერთი ველი დასაშვებზე გრძელია." }, 400);
  }

  await env.DB.prepare(
    "INSERT INTO posts (id, title, category, body) VALUES (?, ?, ?, ?) " +
    "ON CONFLICT(id) DO UPDATE SET title = excluded.title, category = excluded.category, body = excluded.body",
  ).bind(CONTENT_ID, "მთავარი გვერდის ტექსტი", "", JSON.stringify(content)).run();
  return json({ ok: true });
}
