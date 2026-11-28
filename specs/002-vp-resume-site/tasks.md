# Tasks: Interactive VP resume site

<!-- Ordered. One task ≈ one commit. Each task lists the criteria it satisfies. -->
<!-- T1–T13 can run before spec 001 merges; T14 onward needs this branch rebased on main with #3 merged. -->

**Content model**
- [x] T1 (AC-8): Add `@sanity/orderable-document-list`. Add schema types `metric`, `skillGroup`, `role`, `project` (orderRank), `profile` singleton, and the `architectureDiagram` block.
- [x] T2 (AC-8): Update Studio structure (Profile singleton, orderable Projects, Experience, Archive for Pages/Insights). Hide `profile` from "Create new".
- [x] T3 (AC-1, AC-3, AC-4, AC-5, AC-7): Add GROQ queries and TS types for profile, projects (with prev/next), project slugs and roles.

**Tests first**
- [x] T4 (AC-1–AC-7, AC-9–AC-12): Write failing `tests/002-vp-resume-site.spec.ts` with `AC-n:` tests per the plan's test plan.

**Build**
- [x] T5 (AC-2, AC-7, AC-11): Theme tokens, Fraunces + Inter via `next/font`, `Reveal` with reduced-motion handling. Site layout with skip link, `SiteHeader` + `MobileMenu`, `ContactSection`, `SiteFooter`.
- [x] T6 (AC-1, AC-9): Home page: hero, `MetricGrid`, featured `ProjectCard`s, about teaser, `Person` JSON-LD, metadata.
- [x] T7 (AC-3): `/projects` index with the `ProjectFilter` client island (`aria-pressed`, counts, `?category=` sync, no-JS fallback).
- [x] T8 (AC-4): `/projects/[slug]` detail: sections, metrics, stack, role, breadcrumb, prev/next, `notFound()`, metadata, `generateStaticParams`.
- [x] T9 (AC-5): `/about`: bio, `SkillTags`, `Timeline`, education, CTA, metadata.
- [x] T10 (AC-6): `ArchitectureDiagram` (inline SVG, `role="img"`, title/desc + visible text alternative). `RichText` renders the `architectureDiagram` block.
- [x] T11 (AC-12): Delete the `[slug]` and `insights` routes; remove the unused page/post queries and types.
- [x] T12 (AC-9): Sitemap (home, about, projects, all projects) and default `opengraph-image`.

**Content**
- [x] T13 (AC-8, AC-6): Content Writer seeds Sanity **drafts**: profile, metrics, skill groups, 7 roles, 13 projects including *How this site is built* (no repo links, secrets or IDs). List draft IDs and content gaps in the PR.

**Integrate and verify**
- [ ] T14 (AC-10, AC-12): Rebase on `main` once spec 001 is merged. Rewrite the spec 001 smoke tests for retired routes (`/insights` → `/projects`, first insight → first project) with the reasons in the PR. Extend axe coverage to the new pages.
- [ ] T15 (all): `npm run lint`, `typecheck`, `build`. Local e2e against `next start` with published-preview content.
- [ ] T16: Open PR `[002] Interactive VP resume site` with draft IDs, content gaps and the Gate D → Gate C order.
- [ ] T17 (AC-8, AC-11): QA Verifier: Studio checks (create, edit, reorder, unpublish), Lighthouse mobile on the preview, `qa.md` with evidence.
