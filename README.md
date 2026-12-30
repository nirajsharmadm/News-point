# News Point 24 — Phase 1
Independent Hindi news portal for Kushinagar. Astro SSR + TypeScript, Cloudflare Workers, D1 and R2. No real articles are seeded, no client phone or credentials are included, and the launch illustration is AI-generated and explicitly labelled.

## Local development
Node 24; npm ci; npm run types; npm run db:local; npm run dev.
Create an ignored .dev.vars file (see .dev.vars.example). Set unique editor/reporter passwords of at least 12 characters, and a random session secret of at least 32 characters. Without secrets, logins are disabled. In development login via /admin; reporters save drafts or submit for review; editors publish, feature, mark breaking, or return to draft.

## Cloudflare setup (not deployed)
Create a D1 database and R2 bucket under the client's account or agreed project ownership. Replace the placeholder D1 ID in wrangler.jsonc. Apply migration with `npx wrangler d1 migrations apply DB --remote` after reviewing the intended account. Set SESSION_SECRET, EDITOR_PASSWORD, REPORTER_PASSWORD via `wrangler secret put`. Configure login rate limiting and ideally Cloudflare Access for /admin; do not expose shared role credentials in public; per-person accounts, audit trail, and recovery are follow-up work. Confirm all editorial, corrections, privacy, source contact and grievance information before publishing publicly. Verify domain, canonical URL, backup procedures and costs. See Cloudflare free tier limits; no guarantee of zero operating expense.
`npm run check` and `npm run build` before deployment. `npx wrangler deploy` only after approval. The website currently uses a launch/empty state, not fabricated news.

## Included
- Homepage, category and article pages, bounded search, Hindi navigation and share links
- D1 news storage and reporter/editor workflow, R2 image upload and published-only media delivery
- YouTube privacy-enhanced embed, sitemap and news sitemap, NewsArticle schema
- Responsive layout; placeholder policy/contact content requires client review
- No ads or push notifications at launch.
