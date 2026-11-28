# Tasks: Test harness and CI checks

<!-- Ordered. One task ≈ one commit. Each task lists the criteria it satisfies. -->
- [ ] T1 (AC-7): Add dev dependencies and scripts (`lint`, `test:e2e`); run `npm install` on Node 22; commit `package-lock.json`; update `.gitignore`
- [ ] T2 (AC-6): Add `eslint.config.mjs` (Next.js flat config)
- [ ] T3 (AC-1, AC-6): Fix any existing lint or type errors without disabling rules; `npm run lint && npm run typecheck && npm run build` pass locally
- [ ] T4 (AC-5, AC-6, AC-9): Add `playwright.config.ts` (BASE_URL, Chromium + WebKit, traces and screenshots on failure, bypass headers)
- [ ] T5 (AC-3): Write smoke tests `AC-3: …` in `tests/001-test-harness.spec.ts`; run against production and the preview locally
- [ ] T6 (AC-4): Write axe tests `AC-4: …` at 375px and 1280px; run locally
- [ ] T7 (AC-4): Fix any serious or critical accessibility violations found by T6 (site code only, no copy changes)
- [ ] T8 (AC-1, AC-7): Add `.github/workflows/ci.yml` (job `ci`, `npm ci`, lint, typecheck, build)
- [ ] T9 (AC-2, AC-5, AC-9): Add `.github/workflows/e2e.yml` (job `e2e` on `deployment_status` Preview success, bypass secret, report artifact kept 14 days)
- [ ] T10 (AC-8): Write `tests/README.md`; link it from `AGENTS.md`; update the tools table in `docs/agent-architecture.md`
- [ ] T11 (AC-1, AC-2): Push, confirm `ci` and `e2e` checks appear and pass on the PR
- [ ] T12 (AC-5): Verify failure evidence with a throwaway failing commit, then revert it; note the run link in `qa.md`
