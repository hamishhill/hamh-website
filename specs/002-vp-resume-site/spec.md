---
id: 002
title: Interactive VP resume site
status: Draft          # Draft | Approved | In progress | In review | Shipped | Dropped
size: TBD              # S | M | L (set by Solution Architect)
issue: none
approved_by: 
---

# Interactive VP resume site

## Problem
The HAMH website is a generic placeholder (home, about, insights). Hamish is pursuing **technical VP roles at enterprise SaaS companies and growth-stage startups**. That profile currently lives in a stand-alone prototype, the *Interactive VP Resume* artifact from the Cowork Resume project, which has hard-coded content, no CMS, no domain and no tests. Its positioning ("GTM Technology & Revenue Operations Leader") also undersells the technical depth and 0→1 growth record that the target roles look for.

This spec turns hamh-website into that resume site, built on the existing Next.js + Sanity + Vercel stack. All content becomes editable in Sanity, and the positioning is updated for the target roles.

**Source scope:** the *Interactive VP Resume* artifact (`index.html`, `data/work.json`, `data/experience.json`, retrieved 2026-11-28). It has a hero, 4 headline results, About and skills, 12 filterable case studies, a 7-role experience timeline and a contact section.

## Users and goals
- **CEO / founder at a growth-stage startup** (Series B–D) wants to see within 30 seconds that Hamish can build GTM systems and teams from scratch and scale them, so they can decide to start a conversation.
- **CIO / CRO / CMO or a board member at an enterprise SaaS company** wants evidence of operating at scale (org size, governance, platform consolidation, AI in production), so they can shortlist him for a VP role.
- **Executive recruiter** wants a fast summary, a downloadable résumé and a direct contact route, so they can present him to a client.
- **Hamish (site owner)** wants to update roles, results and case studies in Sanity without code changes, and tailor emphasis per audience.

## User stories
1. As a visitor, I want a clear headline and positioning statement for a technical VP of GTM / revenue technology, so that I know immediately what role he's targeting.
2. As a startup founder, I want to see the growth-stage evidence (0→$12M practice launch, $25M→$45M revenue contribution, PLG motion), so that I know he can build, not just run.
3. As an enterprise executive, I want to see scale and governance evidence (87-person org, 85+ projects, $500K+ savings, AI council), so that I trust him with a large function.
4. As any visitor, I want to filter case studies by theme and open one for problem, approach, result and stack, so that I can go as deep as I need.
5. As a recruiter, I want a one-click PDF résumé and contact links, so that I can act right away.
6. As Hamish, I want every piece of resume content in Sanity, so that agents and I can update it through the normal workflow.

## Acceptance criteria
- **AC-1 (Positioning):** Given the home page, then the hero shows a name, a role headline, a one-sentence value proposition and two calls to action ("View work" and "Contact"), all from Sanity. The default copy targets *Technical VP, GTM & Revenue Technology, for enterprise SaaS and growth-stage startups*.
- **AC-2 (Audience lens):** Given the home page, when a visitor picks *Enterprise SaaS* or *Growth-stage*, then the headline results, About emphasis and case-study order switch to the items tagged for that audience. *All* is the default, and the choice is kept in the URL (`?lens=enterprise|growth`) so it can be shared.
- **AC-3 (Headline results):** Given the home page, then 4–6 headline metrics (value + label) show, each editable in Sanity and tagged by audience.
- **AC-4 (Case studies):** Given the Work section, then every published case study shows as a card (category, title, summary, result). Filter buttons by category narrow the grid without a page reload. Each card links to `/work/[slug]`, which shows problem, approach / scope, results, stack tags and the related role.
- **AC-5 (Experience):** Given the Experience section, then roles show newest first with dates, company, title and a one-line impact statement, plus education.
- **AC-6 (Skills):** Given the About section, then skill groups (for example Leadership & operating model, GTM AI, Revenue & marketing systems, Data & insight) show as tag lists from Sanity.
- **AC-7 (Contact & résumé):** Given the Contact section, then there are an email link, a LinkedIn link and a *Download résumé (PDF)* link served from a file uploaded in Sanity. All open correctly.
- **AC-8 (CMS):** Given Sanity Studio, then editors can create, edit, reorder and unpublish case studies, roles, metrics, skill groups and the profile (hero, about, contact, résumé file) without code changes. Content is migrated from the source artifact.
- **AC-9 (SEO & sharing):** Given any page, then it has a unique title and meta description, Open Graph tags with a social image, and `/work/*` pages appear in `sitemap.xml`. The home page includes `Person` JSON-LD (name, job title, sameAs LinkedIn).
- **AC-10 (Quality):** Given the e2e suite from spec 001, then new tests cover AC-1 to AC-7 and AC-9. Axe passes (no serious or critical issues) on home and a case-study page at 375px and 1280px. All interactions (lens, filters, cards) work by keyboard alone.
- **AC-11 (Motion & performance):** Given a visitor who has `prefers-reduced-motion` set, then scroll and reveal animations are turned off. Given a mobile Lighthouse run of the home page on the preview, then Performance ≥ 90 and Accessibility ≥ 95.

## Content
Migrated from the source artifact, then revised for the new positioning by the Content Writer as Sanity drafts:
- **Profile:** name, location (Seattle area), headline, value proposition, About copy (2 short paragraphs, one per audience lens), contact email, LinkedIn URL, résumé PDF.
- **Headline metrics (≥ 6, audience-tagged):** 87-person org; $500K+ savings; 85+ projects; $25M→$45M revenue contribution; $0→$12M US practice launch; 6 weeks → 6 days campaign launch.
- **Case studies (12):** AI SDR, knowledge layer and seller agents, AI content factory, AI web chat and winback, account review play, sub-$5K conversion, Gong rollout, GTM data foundation, 5-pillar operating model, RevOps rebuild, lead lifecycle and web platform, channel and customer ops. Each is tagged by category and audience.
- **Roles (7):** SolarWinds, DataRobot, Cisco CX, Skytap, Google, Intergen North America, Intergen. Plus education (BSc, Information Science).
- **Skill groups (4).**

## Non-functional requirements
- WCAG 2.2 AA; works from 375px; no horizontal scroll.
- Visual direction follows the prototype (serif display headings + Inter body, generous whitespace). Fonts are self-hosted through `next/font` (no third-party font requests).
- Pages are static with tag-based revalidation (existing pattern), and Sanity publishes appear within a minute after the webhook is set up.
- No contact form or third-party trackers in this spec.

## Out of scope
- Contact form, booking (Calendly) or CRM capture.
- Blog / Insights redesign. Existing Insights pages stay, linked from the footer only. *(See open questions.)*
- Custom domain DNS cutover (tracked separately).
- Analytics and consent banner.
- Per-company tailored landing pages (a possible follow-up using the audience lens).

## Open questions
- [ ] **Confidentiality:** some figures and the "open to VP roles" line refer to Hamish's **current employer (SolarWinds)**. Can these be public, or should current-employer metrics be anonymised ("a public enterprise software company") and the availability line softened?
- [ ] **Positioning title:** is "Technical VP, GTM & Revenue Technology" the right headline, or prefer e.g. "VP, GTM Technology & AI" / "VP, Revenue Operations & Systems"?
- [ ] **Audience lens (AC-2):** keep the Enterprise / Growth toggle, or show one combined narrative?
- [ ] **Résumé PDF (AC-7):** which file? The latest Drive version is "Hamish Hill Resume 2026 - GTM Systems". Should a public version leave out phone and address?
- [ ] **Insights:** keep the Insights section (footer link) or remove it until there are posts?
- [ ] **Headshot:** include a photo in the hero?
- [ ] **Domain:** will the site go live on `hamh.com` (or another domain) after this ships?
