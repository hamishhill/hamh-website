# HAMH website: agent guide

You are working on the HAMH company website. Changes ship through **pull requests**: every PR gets a Vercel preview URL, and merging to `main` deploys to production.

## Stack
- **Next.js 16** (App Router, TypeScript, Tailwind CSS v4), hosted on **Vercel**.
- **Sanity** (project `or0k2x89`, dataset `production`) holds all copy. Studio is embedded at `/studio`.
- Content is fetched at request time with tag-based caching (`src/sanity/client.ts`). A Sanity webhook calls `/api/revalidate` with the document `_type` on publish.

## Layout
```
sanity.config.ts              Studio config (basePath /studio)
src/sanity/schemaTypes/       Content model (siteSettings, page, post, seo, blockContent)
src/sanity/queries.ts         All GROQ queries (defineQuery)
src/sanity/types.ts           Hand-written result types; keep in sync with queries
src/app/(site)/               Public site: layout, home (page slug "home"), [slug], insights
src/app/(studio)/studio/      Embedded Studio route (no site chrome)
src/app/api/revalidate/       Webhook endpoint
src/components/               Shared React components
```

## Rules for agents
1. **Never push to `main`.** Create a branch named `agent/<short-description>`, commit, and open a PR using the template.
2. **Code vs content:** copy, headlines, posts, and nav items live in Sanity, not in code. If a request is only a wording change, say so and change the Sanity document instead of hardcoding text.
3. **Schema changes are additive.** Never delete or rename a field that holds data. Deprecate it (`deprecated`, `readOnly`, `hidden`) and migrate. Update the query, the type in `types.ts`, and the component together.
4. Use `defineType`, `defineField`, and `defineArrayMember`. Import icons from subpaths, e.g. `@sanity/icons/Cog`.
5. Strip stega and draft data from metadata. Use `useCdn: false` only for `generateStaticParams`.
6. Keep pages accessible: semantic headings, alt text, sufficient contrast, and working layouts at 375px wide.
7. No new dependencies without saying why in the PR description.
8. **Verify before asking for review.** Wait for the Vercel preview to reach READY, open the pages you touched on the preview URL, and paste that URL in the PR.
9. Never commit secrets. Environment variables are managed in Vercel (see `.env.example`).

## Environment variables (Vercel)
| Key | Purpose |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | `or0k2x89` |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `SANITY_API_READ_TOKEN` | Reserved for draft preview (not used yet) |
| `SANITY_REVALIDATE_SECRET` | Shared secret for the Sanity → `/api/revalidate` webhook |

## Spec-driven workflow
All non-trivial changes follow [docs/agent-architecture.md](docs/agent-architecture.md): **spec → plan → build → verify → release**, with human gates. No code without an approved `specs/NNN-slug/spec.md`. Agent definitions live in `.claude/agents/`; phase commands are `/specify`, `/plan`, `/build`, `/verify`, `/release`.

## Tests
Conventions are in [tests/README.md](tests/README.md): one file per spec (`tests/NNN-slug.spec.ts`), test names start with `AC-n:`, and tests run against a deployed URL with `BASE_URL=<url> npm run test:e2e`. Before pushing, run `npm run lint` and `npm run typecheck`. **Never weaken, skip or delete a test to make it pass.**
