const base64url = (value) => {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  return Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
};

export async function requireAdmin(request, env) {
  const assertion = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!assertion || !env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD || !env.ADMIN_EMAIL) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    const [encodedHeader, encodedPayload, encodedSignature] = assertion.split(".");
    if (!encodedHeader || !encodedPayload || !encodedSignature) throw new Error("Malformed JWT");
    const header = JSON.parse(new TextDecoder().decode(base64url(encodedHeader)));
    const claims = JSON.parse(new TextDecoder().decode(base64url(encodedPayload)));
    if (header.alg !== "RS256" || !header.kid) throw new Error("Unsupported JWT");

    const team = env.ACCESS_TEAM_DOMAIN.replace(/^https?:\/\//, "").replace(/\/$/, "");
    const issuer = `https://${team}`;
    const keysResponse = await fetch(`${issuer}/cdn-cgi/access/certs`);
    if (!keysResponse.ok) throw new Error("Could not load Access signing keys");
    const { keys } = await keysResponse.json();
    const jwk = keys.find((key) => key.kid === header.kid);
    if (!jwk) throw new Error("Unknown signing key");

    const key = await crypto.subtle.importKey(
      "jwk",
      jwk,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["verify"],
    );
    const validSignature = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5",
      key,
      base64url(encodedSignature),
      new TextEncoder().encode(`${encodedHeader}.${encodedPayload}`),
    );
    const audience = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
    if (!validSignature || claims.iss !== issuer || !audience.includes(env.ACCESS_AUD)) {
      throw new Error("Invalid Access token");
    }
    if (!claims.exp || claims.exp <= Date.now() / 1000) throw new Error("Expired Access token");
    if ((claims.email || "").toLowerCase() !== env.ADMIN_EMAIL.toLowerCase()) {
      return new Response("Forbidden", { status: 403 });
    }
    return null;
  } catch {
    return new Response("Unauthorized", { status: 401 });
  }
}
