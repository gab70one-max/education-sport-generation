import { requireAdmin, sameOrigin } from "../_lib/auth.js";

const CONTENT_ID = "__site_hero_content__";
const DEFAULT_CONTENT = {
  title: "მოძრაობა ბავშვობიდან ცხოვრების წესამდე",
  description: "გამარჯობა, მე გაბრიელი ვარ, ფიზიკური აღზრდისა და სპორტის მასწავლებელი. აქ ნახავ ჩემს გაკვეთილებსა და სტატიებს, რომლებსაც გამოცდილების მიხედვით გაგიზიარებ.",
  button: "წაიკითხე ბლოგი",
  aboutTitle: "ჩემ შესახებ",
  aboutDescription: "გამარჯობა! მე გაბრიელი ვარ, ფიზიკური აღზრდისა და სპორტის მასწავლებელი 1-დან მე-12 კლასამდე. ჩემი მიზანია, მოსწავლეებს მოძრაობა შეუყვარდეთ.",
  postsTitle: "ბოლო პოსტები",
  postsDescription: "აქ გამოჩნდება ადმინის პანელიდან დამატებული უახლესი პოსტები.",
  contactTitle: "კონტაქტი",
  contactEmail: "gab70one@gmail.com",
  contactFacebookLabel: "ჩემი Facebook გვერდი",
  contactFacebookUrl: "https://www.facebook.com/gabriel.qurasbediani",
  copyrightText: "© განათლება სპორტი და თაობა",
  logoDataUrl: "",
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
      return json({ ...DEFAULT_CONTENT, ...content });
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
  const fields = ["title", "description", "button", "aboutTitle", "aboutDescription", "postsTitle", "postsDescription", "contactTitle", "contactEmail", "contactFacebookLabel", "contactFacebookUrl", "copyrightText", "logoDataUrl"];
  if (!fields.some((field) => Object.prototype.hasOwnProperty.call(input, field))) {
    return json({ error: "შესანახი ტექსტი ვერ ვიპოვე." }, 400);
  }
  const row = await env.DB.prepare("SELECT body FROM posts WHERE id = ?")
    .bind(CONTENT_ID).first();
  let content = { ...DEFAULT_CONTENT };
  if (row) {
    try {
      content = { ...content, ...JSON.parse(row.body) };
    } catch {
      return json({ error: "არსებული ტექსტის წაკითხვა ვერ მოხერხდა." }, 500);
    }
  }
  for (const field of fields) {
    if (Object.prototype.hasOwnProperty.call(input, field)) {
      content[field] = String(input[field] ?? "").trim();
    }
  }
  const limits = { title: 160, description: 1200, button: 80, aboutTitle: 120, aboutDescription: 1600, postsTitle: 100, postsDescription: 500, contactTitle: 80, contactEmail: 254, contactFacebookLabel: 100, contactFacebookUrl: 2048, copyrightText: 180, logoDataUrl: 1400000 };
  for (const field of fields) {
    if (field !== "logoDataUrl" && !content[field]) return json({ error: "შეავსე ყველა შესაბამისი ტექსტის ველი." }, 400);
    if (content[field].length > limits[field]) return json({ error: "ერთ-ერთი ველი დასაშვებზე გრძელია." }, 400);
  }
  if (Object.prototype.hasOwnProperty.call(input, "logoDataUrl") && content.logoDataUrl && !/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+=*$/.test(content.logoDataUrl)) {
    return json({ error: "ლოგო აირჩიე PNG, JPG, WEBP ან GIF ფორმატით." }, 400);
  }
  if (Object.prototype.hasOwnProperty.call(input, "contactEmail") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(content.contactEmail)) {
    return json({ error: "შეიყვანე ელფოსტის სწორი მისამართი." }, 400);
  }
  if (Object.prototype.hasOwnProperty.call(input, "contactFacebookUrl")) {
    try {
      const url = new URL(content.contactFacebookUrl);
      if (url.protocol !== "https:") throw new Error("invalid protocol");
    } catch {
      return json({ error: "Facebook-ის ბმული უნდა იწყებოდეს https://-ით." }, 400);
    }
  }

  await env.DB.prepare(
    "INSERT INTO posts (id, title, category, body) VALUES (?, ?, ?, ?) " +
    "ON CONFLICT(id) DO UPDATE SET title = excluded.title, category = excluded.category, body = excluded.body",
  ).bind(CONTENT_ID, "მთავარი გვერდის ტექსტი", "", JSON.stringify(content)).run();
  return json({ ok: true });
}
