# Tests

End-to-end tests use [Playwright](https://playwright.dev) with [axe](https://github.com/dequelabs/axe-core-npm) for accessibility. They run against a **deployed** site (a Vercel preview or production), never a mocked one.

## Where tests live
- One file per spec: `tests/NNN-slug.spec.ts` (for example `tests/001-test-harness.spec.ts`).
- Every test name starts with the acceptance criterion it proves: `AC-n: …`. The QA Verifier maps results back to the spec using these names.
- Each test runs in Chromium and WebKit (`playwright.config.ts` projects). A failure in either fails the run.

## Writing tests
- Assert structure, not copy: status codes, headings (`main h1`), links, landmarks. Content is edited in Sanity and must not break tests.
- Accessibility: scan with `AxeBuilder` at 375px and 1280px. *Serious* and *critical* violations fail.
- Write the failing test first, then the implementation.
- **Never weaken a test to make it pass** (no skipping, loosening assertions, deleting cases, or disabling axe rules). If a test is wrong, say why in the PR and get it agreed.

## Running locally (Node 22)
```bash
npm ci
npm run lint
npm run typecheck
npx playwright install chromium webkit   # once
BASE_URL=https://hamh-website.vercel.app npm run test:e2e
```
To test a protected preview, also set `VERCEL_AUTOMATION_BYPASS_SECRET` (Vercel → Settings → Deployment Protection). Never commit it.

To test your own build: `npm run build && npx next start -p 3100`, then `BASE_URL=http://localhost:3100 npm run test:e2e`.

Open the last report with `npx playwright show-report`.

## In CI
| Check | Workflow | Runs on | What |
|---|---|---|---|
| `ci` | `.github/workflows/ci.yml` | every PR and push to `main` | `npm ci`, lint, type check, build |
| `e2e` | `.github/workflows/e2e.yml` | Vercel `deployment_status` success (Preview) | Playwright against the exact preview URL |

The `e2e` check is attached to the deployed commit (the PR's head commit). If it fails, open the workflow run and download the `playwright-report-<sha>` artifact (kept 14 days). It includes screenshots, traces and any axe violations.
