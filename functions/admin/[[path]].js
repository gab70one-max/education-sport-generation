import { requireAdmin } from "../_lib/auth.js";

export async function onRequest({ request, env, next }) {
  const denied = await requireAdmin(request, env);
  if (denied) return denied;
  return next();
}
