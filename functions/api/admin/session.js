import {
  clearSessionCookie,
  createAdminSession,
  hasAdminSession,
  passwordMatches,
  sameOrigin,
  sessionCookie,
} from "../../_lib/auth.js";

const json = (data, status = 200, headers = {}) => Response.json(data, {
  status,
  headers: { "Cache-Control": "no-store", ...headers },
});

export async function onRequestGet({ request, env }) {
  return json({ authenticated: await hasAdminSession(request, env) });
}

export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return json({ error: "მოთხოვნა უარყოფილია." }, 403);
  if (!env.ADMIN_PASSWORD || env.ADMIN_PASSWORD.length < 16) {
    return json({ error: "ადმინის პაროლი Cloudflare-ში ჯერ არ არის გამართული." }, 503);
  }

  const input = await request.json().catch(() => null);
  const password = typeof input?.password === "string" ? input.password : "";
  if (!password || password.length > 256 || !(await passwordMatches(password, env.ADMIN_PASSWORD))) {
    return json({ error: "პაროლი არასწორია." }, 401);
  }

  const token = await createAdminSession(env.ADMIN_PASSWORD);
  return json({ ok: true }, 200, { "Set-Cookie": sessionCookie(token) });
}

export async function onRequestDelete({ request }) {
  if (!sameOrigin(request)) return json({ error: "მოთხოვნა უარყოფილია." }, 403);
  return json({ ok: true }, 200, { "Set-Cookie": clearSessionCookie() });
}
