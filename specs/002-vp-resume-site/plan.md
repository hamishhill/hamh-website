---
spec: 002
size: L                # S skips Gate B
status: Draft          # Draft | Approved
---

# Plan: Interactive VP resume site

## Approach
Replace the generic page / insight site with purpose-built routes driven by three new Sanity types:
- a `profile` singleton (hero, metrics, bio, skills, contact, featured projects);
- `project` documents, ordered by drag-and-drop;
- `role` documents, sorted newest first.

Routes are `/`, `/projects`, `/projects/[slug]` and `/about`. They are static Server Components using the existing `sanityFetch` and tag revalidation. The only client code is two small islands: the mobile menu and the project category filter. The filter reads and writes `?category=` and works without reloading.

The *How this site is built* project is a normal `project` document. Its body can embed an `architectureDiagram` block that renders an accessible inline-SVG flow diagram from code, so the words stay in Sanity and the diagram stays version-controlled.

The visual style follows the prototype: Fraunces + Inter through `next/font`, plus cards and a timeline in Tailwind v4. Insights and the generic `[slug]` route are retired, but no content is deleted.

## Dependency
- **Spec 001 must merge first** ([PR #3](https://github.com/hamishhill/hamh-website/pull/3), Gate C). This branch then rebases on `main` to pick up the test harness. The spec 001 smoke tests for `/insights` and the first insight are **deliberately rewritten** in T14 (AC-12 retires those routes). The change is recorded in the PR, not done silently.

## Files and components
| Path | Change |
|---|---|
| `package.json` | add `@sanity/orderable-document-list@^2.0.31` |
| `src/sanity/schemaTypes/profile.ts` | **new** singleton: identity, hero, metrics[], about, skillGroups[], education, contact, featuredProjects[] (max 3 refs), seo, ogImage |
| `src/sanity/schemaTypes/project.ts` | **new** document: title, slug, category (list), summary, keyResult, problem / approach / results (blockContent), metrics[], stack[], role (ref), body (blockContent incl. diagram), seo, orderRank |
| `src/sanity/schemaTypes/role.ts` | **new** document: company, title, startYear, endYear (empty = Present), blurb |
| `src/sanity/schemaTypes/metric.ts`, `skillGroup.ts` | **new** reusable objects |
| `src/sanity/schemaTypes/blockContent.ts` | modified: add `architectureDiagram` object (caption) |
| `src/sanity/schemaTypes/index.ts` | register new types (`page` and `post` kept so existing docs remain) |
| `src/sanity/structure.ts` | Profile singleton, Projects (orderable), Experience; Pages and Insights moved under "Archive" |
| `sanity.config.ts` | hide `profile` from "Create new"; no other change |
| `src/sanity/queries.ts`, `types.ts` | new PROFILE, PROJECTS, PROJECT (with prev/next), PROJECT_SLUGS, ROLES queries + types; remove page and post queries no longer used |
| `src/app/(site)/layout.tsx` | fonts, new `SiteHeader` / `SiteFooter`, contact section on every page, skip link |
| `src/app/(site)/page.tsx` | rewritten: hero, metrics, featured projects, about teaser, `Person` JSON-LD |
| `src/app/(site)/projects/page.tsx` | **new** index + `ProjectFilter` client island |
| `src/app/(site)/projects/[slug]/page.tsx` | **new** detail, breadcrumb, prev/next, `notFound()` |
| `src/app/(site)/about/page.tsx` | **new** bio, skills, timeline, education, CTA |
| `src/app/(site)/[slug]/`, `src/app/(site)/insights/` | **deleted** (unknown paths → 404) |
| `src/components/` | **new** `SiteHeader` (with `MobileMenu` client island), `SiteFooter`, `ContactSection`, `MetricGrid`, `ProjectCard`, `ProjectFilter` (client), `Timeline`, `SkillTags`, `ArchitectureDiagram` (SVG + text alternative), `Reveal` (CSS-only, respects reduced motion); `RichText` modified to render the diagram |
| `src/app/(site)/globals.css` | theme tokens (light/dark), font variables, reveal animation inside `prefers-reduced-motion: no-preference` |
| `src/app/sitemap.ts` | `/`, `/about`, `/projects`, `/projects/*`; drop pages and insights |
| `src/app/opengraph-image.tsx` | **new** default social image (name + headline, generated with `next/og`) |
| `tests/002-vp-resume-site.spec.ts` | **new** AC tests |
| `tests/001-test-harness.spec.ts` | modified (T14): `/insights` and first-insight smoke tests → `/projects` and first project, with reasons in the PR |
| `docs/agent-architecture.md` | unchanged; it is the source text for the showcase content |

## Content model (Content Architect)
- **Schema changes (all additive):** new `profile`, `project`, `role`, `metric`, `skillGroup`; `architectureDiagram` added to `blockContent`. No fields are removed or renamed. `page` and `post` stay for existing docs.
- **Queries / types:** see Files. `PROJECT_QUERY` returns `prev` and `next` by `orderRank`. Featured projects are resolved by reference from `profile`.
- **Migration / seeding (Content Writer, T13):** create drafts from the source artifact:
  - the profile;
  - 4–6 metrics;
  - 4 skill groups;
  - 7 roles;
  - 13 projects (the 12 from the source, plus *How this site is built* written from `docs/agent-architecture.md` and spec 001 evidence; no repo links, secrets or IDs).
  All are created as **drafts**, and their IDs are listed in the PR for Gate D. Existing `page` (home, about) and `post` docs are left alone. After Gate D they can be unpublished.
- **Schema deploy:** not needed for the embedded Studio. Deploy the schema only if the Sanity MCP needs it for validation while seeding.

## Design details
- **Navigation (AC-2):** Projects `/projects`, About `/about`, How this site is built `/projects/how-this-site-is-built`, Contact `#contact`. `aria-current="page"` comes from the pathname, in a small client component. Below `md` there's a `<button aria-expanded aria-controls>` menu with focus moved into the menu, Escape to close, and focus returned to the button.
- **Filter (AC-3):** the server renders all cards; the client island hides and shows them using a `data-category` attribute. Buttons are `aria-pressed` with counts. `useSearchParams` + `router.replace` keeps `?category=` in sync, wrapped in `<Suspense>` so the page stays static. Without JavaScript, all cards show.
- **Contact (AC-7):** `<section id="contact">` is rendered in the site layout above the footer, so it appears on every page.
- **JSON-LD (AC-9):** `<script type="application/ld+json">` on home only, with Person: name, jobTitle, address locality, sameAs LinkedIn, url.
- **Lighthouse (AC-11):** measured by the QA Verifier with `npx lighthouse <preview>/ --preset=perf --form-factor=mobile` (plus accessibility) using the bypass header. Results go in `qa.md`. Not a CI gate in this spec.

## Risks
- **Spec 001 not merged yet** → this branch is blocked at T14 until #3 merges. Earlier tasks can go ahead.
- **Removing Insights breaks spec 001 smoke tests** → the tests are rewritten deliberately in T14, the change is named in the PR, and the reasoning is recorded in `qa.md`.
- **The new routes need published content, or the preview and production show empty states** → publish the seeded content (Gate D) *before* merging (Gate C). This is safe because the current production site doesn't read the new types. Pages still show tidy empty states if content is missing.
- **Thin case-study detail** (the source has a summary, result and scope only) → the first release shows what exists and lists the gaps in the PR for Hamish to fill. Nothing gets invented. The Content Writer only rephrases the source facts.
- **Accuracy of public claims about SolarWinds** → copy comes only from the source artifact, and Hamish reviews every draft at Gate D.
- **Fonts from Google at build time** (`next/font/google` downloads during build and self-hosts the files) → no runtime third-party requests. If the build network fails, fall back to local font files.
- **Lighthouse Performance ≥ 90 on mobile** → static pages, no client JavaScript except two small islands, and fonts with `display: swap`.

## Test plan
| Criterion | Test | Type |
|---|---|---|
| AC-1 | `AC-1: home shows hero h1, headline, value prop, CTAs, 4–6 metrics, 3 featured projects incl. showcase, about teaser` | e2e |
| AC-2 | `AC-2: header nav links + aria-current on each section`; `AC-2: mobile menu opens/closes by keyboard (375px), Escape returns focus`; `AC-2: footer links` | e2e |
| AC-3 | `AC-3: /projects lists all cards`; `AC-3: category filter narrows, shows counts, updates ?category=, All resets`; `AC-3: ?category= deep link pre-filters` | e2e |
| AC-4 | `AC-4: project page shows sections, stack, role, breadcrumb`; `AC-4: prev/next navigate`; `AC-4: unknown project slug → 404` | e2e |
| AC-5 | `AC-5: /about shows bio, skill groups, timeline newest-first, education, CTA` | e2e |
| AC-6 | `AC-6: showcase page has lifecycle, agent roster, stack, diagram with text alternative; no github.com links` | e2e |
| AC-7 | `AC-7: contact section on every page with mailto and LinkedIn links` | e2e |
| AC-8 | Studio check: create, edit, reorder, unpublish each type; drafts seeded (IDs in PR) | QA / manual |
| AC-9 | `AC-9: unique title + description + og tags per page`; `AC-9: sitemap lists /about, /projects, all /projects/*`; `AC-9: home Person JSON-LD` | e2e |
| AC-10 | `AC-10: axe on /, /projects, a project, /about at 375/1280`; keyboard tests above; both browsers | e2e |
| AC-11 | `AC-11: reduced motion disables reveal animation` (e2e, `reducedMotion: 'reduce'`); Lighthouse numbers in `qa.md` | e2e + QA |
| AC-12 | `AC-12: /insights → 404; nav and sitemap have no insights` | e2e |

## Rollout
1. Previews read *published* content, so the seeded drafts are **published at Gate D before merge**. That's safe because production doesn't use the new types until the merge.
2. Order: Gate D (publish the seeded content) → re-run `e2e` on the preview → Gate C merge → production.
3. Rollback: revert the PR. The old `page` and `post` content is still published, so the old site comes back intact.
4. After release: optionally unpublish the old `page` docs (home, about) once the new site is confirmed.
