---
id: 001
title: Test harness and CI checks
status: In review       # Draft | Approved | In progress | In review | Shipped | Dropped
size: M                # S | M | L (set by Solution Architect)
issue: none
approved_by: Hamish (2026-11-28)
---

# Test harness and CI checks

## Problem
The spec-driven workflow assumes every acceptance criterion is checked by an automated test, and that every PR gets automatic checks before a person merges it. Today nothing runs except the Vercel build. There is no linting, no type check separate from the build, no end-to-end tests, and no accessibility checks. The Test Engineer and QA Verifier agents have nothing to run, so Gate C (merge) relies only on manual review.

## Users and goals
- **Site owner (Hamish)** wants each PR to show clear pass/fail checks so that merging is a quick, safe decision.
- **Agents (Test Engineer, QA Verifier, Code Reviewer)** need a test runner, conventions, and CI jobs, so that they can turn acceptance criteria into tests and report results on PRs.
- **Visitors** benefit from pages that stay reachable and accessible as the site changes.

## User stories
1. As the site owner, I want every PR to run lint, type and build checks automatically, so that broken code is caught before I review it.
2. As the site owner, I want end-to-end tests to run against each PR's Vercel preview, so that I know the real deployed pages work before I merge.
3. As the Test Engineer agent, I want a standard place and pattern for tests (`tests/NNN-slug.spec.ts`, names starting `AC-n:`), so that later specs can add tests without new setup.
4. As the QA Verifier agent, I want test reports with screenshots and traces kept with each run, so that I can cite evidence on the PR.
5. As a developer with Node installed, I want the same checks to run locally with one command each, so that I can reproduce CI failures.

## Acceptance criteria
- **AC-1:** Given a pull request is opened or updated, when CI runs, then lint, type check and production build each run, and the PR shows a check named `ci` that fails if any of them fails.
- **AC-2:** Given a PR's Vercel preview deployment has succeeded, when the end-to-end workflow runs, then Playwright runs against that exact preview URL (passing Vercel deployment protection), and the PR's latest commit shows a check named `e2e` with the result.
- **AC-3:** Given the end-to-end suite runs against any deployment, then it includes smoke tests confirming that `/`, `/about`, `/insights`, the first listed insight, `/sitemap.xml` and `/robots.txt` return 200 and show their main heading or content, that an unknown path returns 404, and that `/studio` loads the Studio shell.
- **AC-4:** Given the smoke-test pages, when they are scanned with axe at 375px and 1280px widths, then no *serious* or *critical* accessibility violations are reported. Any found fail the `e2e` check and are listed in the report.
- **AC-5:** Given an `e2e` run fails, then an HTML report with screenshots and traces of the failing tests is attached to the workflow run and kept for at least 14 days.
- **AC-6:** Given a developer with Node.js 22, when they run `npm ci` and then `npm run lint`, `npm run typecheck`, and `BASE_URL=<url> npm run test:e2e`, then each command runs the same checks as CI.
- **AC-7:** Given the repository, then `package-lock.json` is committed, CI installs with `npm ci`, and the Vercel build still succeeds.
- **AC-8:** Given the test conventions, then `AGENTS.md` (or `tests/README.md`) documents where tests live, the `AC-n:` naming rule, how to run them against a preview, and that tests must never be weakened to pass.
- **AC-9:** Given the end-to-end suite (AC-3 and AC-4), then it runs in both Chromium and WebKit (Safari engine), and a failure in either browser fails the `e2e` check.

## Content
- None. No Sanity content changes.

## Non-functional requirements
- No change to how the public site looks or behaves.
- Combined CI time per PR under 10 minutes, with both browsers.
- No secrets in the repository. The Vercel bypass value is read from a GitHub Actions secret.
- Tests must not depend on placeholder copy wording, so they keep passing when copy is edited in Sanity.

## Dependencies (human actions)
- **Before build starts:** install Node.js 22 LTS on the Mac (nodejs.org), so the lockfile (AC-7) is generated locally and checks can run before pushing.
- **Before AC-2 can pass:**
- Vercel → Project → Settings → Deployment Protection: generate **Protection Bypass for Automation**.
- GitHub → Settings → Secrets → Actions: add it as `VERCEL_AUTOMATION_BYPASS_SECRET`.

## Out of scope
- Enforced protection rules on `main` (needs GitHub Pro; separate decision).
- Claude Code GitHub Action / `@claude` automation.
- Lighthouse performance budgets and visual regression screenshots.
- Sanity TypeGen and schema deploy in CI.
- Scheduled tests against production.

## Open questions
- [x] **Accessibility strictness:** serious/critical axe violations fail the `e2e` check from day one (AC-4). *Decided by Hamish, 2026-11-28.*
- [x] **Lockfile:** Hamish installs Node.js 22 locally; the lockfile is generated there (see Dependencies). *Decided 2026-11-28.*
- [x] **Browsers:** Chromium and WebKit (AC-9). *Decided 2026-11-28.*
