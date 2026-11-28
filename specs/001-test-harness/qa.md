# QA: Test harness and CI checks (spec 001)

Verified 2026-11-28 on PR #3.

| Criterion | Result | Evidence |
|---|---|---|
| AC-1 | ✅ Pass | `ci` check: lint, typecheck, build. Run 46192033013 (1m00s). |
| AC-2 | ✅ Pass | `e2e` check triggered by Vercel `deployment_status`, ran against `https://hamh-website-nlwodt824-hamh1.vercel.app` through deployment protection. Run 46192059981. |
| AC-3 | ✅ Pass | 8 smoke tests pass in both browsers (same run). |
| AC-4 | ✅ Pass | 8 axe scans (4 pages × 375px/1280px) pass in both browsers. The scans found a real issue first: the home page had no `<title>` (serious, `document-title`). Fixed in T7. |
| AC-5 | ✅ Pass | Deliberate failing test (commit 04af1c2, reverted): run 46192303924 failed `e2e`; artifact `playwright-report-04af1c2…` holds screenshots and `trace.zip` per browser and retry; expires 2026-12-12 (14 days). |
| AC-6 | ✅ Pass | Run locally on Node 22.23.5: `npm ci`, `npm run lint`, `npm run typecheck`, `BASE_URL=… npm run test:e2e` (32 passed against production and a local build). |
| AC-7 | ✅ Pass | `package-lock.json` committed; `ci.yml` uses `npm ci`; Vercel preview builds green. |
| AC-8 | ✅ Pass | `tests/README.md`; `AGENTS.md` "Tests" section. |
| AC-9 | ✅ Pass | Every test runs in `chromium` and `webkit` projects (32 = 16 × 2). |

Non-functional: CI time per PR ≈ 1m `ci` + 2m `e2e` (well under 10 minutes). No secrets in the repo. Tests assert structure, not copy.

Infrastructure change made by Hamish during build: enabled Vercel → Settings → Git → `deployment_status` Events.

Notes for follow-up (not in scope): `npm audit` reports 19 dependency advisories (17 moderate, 2 high) in transitive packages.
