# Enable the admin panel

The panel is at `/admin/`. Cloudflare Access and a Pages Function both enforce access for the single allowed email `gab70one@gmail.com`. Blog posts are stored in Cloudflare D1. No password or secret is stored in browser code.

## Cloudflare setup

1. Use this `outputs` directory as the Cloudflare Pages project root/build output so Pages can deploy its `functions/` directory.
2. Create a D1 database named `education-sport-generation`. Put its ID in `wrangler.toml` as `database_id`, then apply the migration with `npx wrangler d1 migrations apply education-sport-generation --remote`.
3. In Cloudflare Zero Trust, create a Self-hosted Access application for `/admin*`. Add one Allow policy for `gab70one@gmail.com`; choose Email OTP or an identity provider linked to that account.
4. Create a second Access application for `/api/admin*` with the same single-email policy. Keep `/api/posts` public; it only returns published blog posts for the homepage.
5. Set `ACCESS_TEAM_DOMAIN` and `ACCESS_AUD` in `wrangler.toml` to your Zero Trust team domain and the `/admin` application's AUD. Add the same variables to the Pages production environment. `ADMIN_EMAIL` is already set.
6. Deploy to Cloudflare Pages and open `/admin/`. Access should admit only that email. Posts created, edited, or deleted in the panel will appear on the public homepage.

## Files

- `admin/index.html` — create, edit, and delete posts.
- `functions/admin/[[path]].js` — protects admin routes with an Access JWT check.
- `functions/api/admin/posts/[[id]].js` — protected post-management API.
- `functions/api/posts.js` — public read-only blog feed.
- `functions/_lib/auth.js` — verifies JWT signature, issuer, audience, expiry, and email.
- `migrations/0001_posts.sql` — D1 schema.

This site is not connected to a Cloudflare account or deployed domain yet. The Access applications, D1 database ID, team domain, and AUD must be set in Cloudflare before online login can work.
