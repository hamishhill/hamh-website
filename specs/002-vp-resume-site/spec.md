---
id: 002
title: Interactive VP resume site
status: Approved        # Draft | Approved | In progress | In review | Shipped | Dropped
size: L                # S | M | L (set by Solution Architect)
issue: none
approved_by: Hamish (2026-11-28)
---

# Interactive VP resume site

## Problem
The HAMH website is a generic placeholder (home, about, insights). Hamish is pursuing **technical VP roles at enterprise SaaS companies and growth-stage startups**. That profile currently lives in a stand-alone prototype, the *Interactive VP Resume* artifact from the Cowork Resume project. Its content is hard-coded, with no CMS, no domain and no tests. It is also a single long page, which makes it hard to browse projects or the About story on their own.

This spec turns hamh-website into that resume site, built on the existing Next.js + Sanity + Vercel stack. The headline becomes **GTM Technology & AI Leader**, all content becomes editable in Sanity, and there are separate, easy-to-navigate Projects and About pages. The site also becomes a portfolio piece in its own right: its spec-driven, multi-agent build process is presented as a featured project.

**Source scope:** the *Interactive VP Resume* artifact (`index.html`, `data/work.json`, `data/experience.json`, retrieved 2026-11-28). It has a hero, 4 headline results, About and skills, 12 filterable case studies, a 7-role experience timeline and a contact section.

## Users and goals
- **CEO / founder at a growth-stage startup** wants to see quickly that Hamish can build GTM systems and AI from scratch and scale them, so they can decide to start a conversation.
- **CIO / CRO / CMO or a board member at an enterprise SaaS company** wants evidence of operating at scale (87-person org, governance, platform consolidation, AI in production), so they can shortlist him for a VP role.
- **Executive recruiter** wants a fast summary and a direct contact route, so they can present him to a client.
- **Technical evaluator** (CIO, CTO, engineering leader) wants to see how Hamish actually builds with AI agents, so they can judge his hands-on technical depth.
- **Hamish (site owner)** wants to update roles, results and projects in Sanity without code changes.

## User stories
1. As a visitor, I want a clear headline, *GTM Technology & AI Leader*, with a one-line value proposition, so that I know right away what he does and the level he works at.
2. As a visitor, I want a simple top navigation (Projects, About, How this site is built, Contact) that works on mobile, so that I can go straight to what I care about.
3. As a visitor, I want to browse all projects, filter them by theme, and move between project pages (next / previous, back to all), so that I can go as deep as I need without hunting.
4. As a visitor, I want an About page with the story, skills, experience timeline and education, so that I understand the career arc in one place.
5. As a technical evaluator, I want a featured project that explains how this website is built and run by AI agents, so that I can see real agentic-development practice, not just claims.
6. As Hamish, I want every piece of resume content in Sanity, so that agents and I can update it through the normal workflow.

## Acceptance criteria
- **AC-1 (Home):** Given the home page, then it shows:
  - a hero with name, the headline *GTM Technology & AI Leader*, a one-sentence value proposition and two calls to action (*View projects* → `/projects`, *Get in touch* → contact);
  - 4–6 headline metrics;
  - 3 featured projects, including *How this site is built*;
  - a short About teaser linking to `/about`;
  - the contact section.
  All content comes from Sanity.
- **AC-2 (Navigation):** Given any page, then a header shows the name (linking home) and links to Projects, About, How this site is built and Contact, with the current section marked (`aria-current`). Below 768px the links collapse into an accessible menu button (keyboard operable, focus managed, closes on Escape). A footer repeats the main links and LinkedIn.
- **AC-3 (Projects index):** Given `/projects`, then every published project shows as a card (category, title, summary, key result). Category filter buttons narrow the grid without a page reload, show a count, and keep the selection in the URL (`?category=…`). An *All* option resets the filter.
- **AC-4 (Project detail):** Given `/projects/[slug]`, then the page shows title, category, summary, problem / context, approach / scope, results (with metrics), stack tags and the related role (company and years). Breadcrumb links go back to Projects, and previous / next links follow the Projects order. An unknown slug returns 404.
- **AC-5 (About):** Given `/about`, then it shows the bio (2–3 short paragraphs), skill groups as tag lists, the experience timeline (newest first: years, company, role, one-line impact) and education, plus a contact call to action.
- **AC-6 (Agentic architecture showcase):** Given the featured project *How this site is built* (`/projects/how-this-site-is-built`, also linked from the nav), then it explains the spec-driven, multi-agent workflow behind this site. It covers:
  - the lifecycle (spec → plan → build → verify → release) and its human gates;
  - the agent roster and each agent's role;
  - the stack (GitHub, Vercel previews, Sanity, Claude Code, Playwright and axe checks);
  - a diagram of the flow, as accessible inline SVG or HTML with a text alternative;
  - real artifacts from the repo (spec 001 → PR → checks), linking to the public parts.
  Its text is kept in Sanity and drawn from `docs/agent-architecture.md`. Nothing in it reveals secrets, private repo URLs or internal IDs.
- **AC-7 (Contact):** Given the contact section on every page, then it shows an email link (`mailto:`) and a LinkedIn link, plus a short line on availability for VP roles, all from Sanity.
- **AC-8 (CMS):** Given Sanity Studio, then editors can create, edit, reorder (drag-and-drop order) and unpublish projects, roles, metrics and skill groups. They can also edit the profile (hero, value proposition, about, contact, availability line) and choose the featured projects, all without code changes. Content is migrated from the source artifact, naming SolarWinds and its figures as in the source.
- **AC-9 (SEO & sharing):** Given any page, then it has a unique title and meta description, plus Open Graph and Twitter tags with a default social image. `/about`, `/projects` and every `/projects/*` page appear in `sitemap.xml`. The home page includes `Person` JSON-LD (name, jobTitle "GTM Technology & AI Leader", sameAs LinkedIn).
- **AC-10 (Quality):** Given the e2e suite from spec 001, then new `AC-n:` tests cover AC-1 to AC-7 and AC-9. Axe passes (no serious or critical issues) on home, `/projects`, a project page and `/about` at 375px and 1280px, in Chromium and WebKit. Navigation, the mobile menu and filters work by keyboard alone.
- **AC-11 (Motion & performance):** Given a visitor who has `prefers-reduced-motion` set, then reveal animations are turned off. Given a mobile Lighthouse run of the home page on the preview, then Performance ≥ 90 and Accessibility ≥ 95.
- **AC-12 (Retire placeholders):** Given the new site, then the placeholder home and About content are replaced. *Insights* is removed from navigation and the sitemap, and `/insights` returns 404, until a later spec brings it back. Existing Sanity post documents are kept, not deleted.

## Content
Migrated from the source artifact, then revised for the new headline by the Content Writer as Sanity drafts (published at Gate D):
- **Profile:** name, location (Seattle area), headline *GTM Technology & AI Leader*, value proposition, home About teaser, full About bio, contact email, LinkedIn URL, availability line ("Open to VP-level GTM Technology and AI roles"). SolarWinds is named.
- **Headline metrics (4–6):** 87-person org; $500K+ annual savings; 85+ GTM projects; $25M → $45M revenue contribution; optionally 6 weeks → 6 days campaign launch and $0 → $12M US practice launch.
- **Projects (13):**
  - The 12 from the source: AI SDR; knowledge layer and seller agents; AI content factory; AI web chat and winback; account review play; sub-$5K conversion; Gong rollout; GTM data foundation; 5-pillar operating model; RevOps rebuild; lead lifecycle and web platform; channel and customer ops.
  - **New: *How this site is built*** (category GTM AI / Agentic development), written from `docs/agent-architecture.md`, spec 001 and PR evidence.
  - Each project is expanded into problem / approach / results where the source has enough detail. Gaps are listed in the PR for Hamish to fill.
- **Roles (7):** SolarWinds, DataRobot, Cisco CX, Skytap, Google, Intergen North America, Intergen. Plus education (BSc, Information Science).
- **Skill groups (4):** Leadership & operating model; GTM AI; Revenue & marketing systems; Data & insight.

## Non-functional requirements
- WCAG 2.2 AA; works from 375px; no horizontal scroll.
- Visual direction follows the prototype (serif display headings + Inter body, generous whitespace, cards). Fonts are self-hosted through `next/font` (no third-party font requests).
- Pages are static with tag-based revalidation (existing pattern), and Sanity publishes appear within a minute once the revalidation webhook is set up.
- No contact form, trackers or analytics in this spec.
- Existing spec 001 checks (`ci`, `e2e`) must stay green. Smoke tests for retired routes are updated deliberately in this spec, not weakened.

## Out of scope
- Résumé PDF download, headshot photo.
- Audience lens / per-audience views (one narrative only).
- Insights / blog (hidden by AC-12; a future spec can bring it back).
- Contact form, booking or CRM capture; analytics and consent banner.
- Custom domain DNS cutover (tracked separately).

## Open questions
- [x] **Current employer:** name SolarWinds and its figures publicly. *Decided by Hamish, 2026-11-28.*
- [x] **Headline:** "GTM Technology & AI Leader". *Decided 2026-11-28.*
- [x] **Audience lens:** no; one combined narrative. *Decided 2026-11-28.*
- [x] **Extras:** add clear navigation for Projects and About, plus an agentic-architecture showcase project; no PDF, headshot or Insights. *Decided 2026-11-28.*
- [x] **Showcase openness:** the repo is private. Should the *How this site is built* page link to anything on GitHub (for example by making `specs/` and `docs/` public in a separate public repo), or describe it with screenshots and diagrams only? *Decided 2026-11-28: diagrams and excerpts only, no repo links.*
