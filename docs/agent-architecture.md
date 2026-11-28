# Multi-agent, spec-driven development

How changes to the HAMH website are specified, built, verified and shipped by a team of AI agents with human approval at defined points.

## Principles

1. **The spec is the source of truth.** No code is written without an approved `spec.md`. Code, tests, and content are derived from it; when they disagree, the spec wins (or the spec is amended first).
2. **Acceptance criteria are executable.** Every criterion in a spec is written as Given/When/Then and maps to at least one automated test.
3. **One agent, one job.** Each agent has a narrow role, a fixed set of inputs and outputs, and the least tool access it needs.
4. **Humans own the gates.** Agents propose; people approve specs, merges, and content publishing.
5. **Everything is in Git.** Specs, plans, task lists, agent definitions, and decisions live in this repo, so any agent (or person) can pick up work cold.

## Lifecycle

```
Request ──► 1 SPECIFY ──► [Gate A: spec approved] ──► 2 PLAN ──► [Gate B: plan approved*]
        ──► 3 BUILD (implement + tests + content drafts) ──► PR + Vercel preview
        ──► 4 VERIFY (review + QA on preview) ──► [Gate C: merge] ──► production
        ──► [Gate D: publish Sanity drafts] ──► 5 OBSERVE ──► spec status: Shipped
```
\* Gate B can be skipped for changes the plan marks `size: S`.

| Phase | Agent(s) | Input | Output | Exit criterion |
|---|---|---|---|---|
| 1 Specify | Spec Writer | GitHub issue / chat request | `specs/NNN-slug/spec.md` | Gate A: human approves the spec PR or comments "approved" |
| 2 Plan | Solution Architect, Content Architect | Approved spec | `plan.md`, `tasks.md` | Every acceptance criterion maps to ≥1 task and ≥1 test |
| 3 Build | Implementer, Test Engineer, Content Writer | `tasks.md` | Commits on `agent/NNN-slug`, Playwright tests, Sanity drafts | All tasks checked, build green |
| 4 Verify | Code Reviewer, QA Verifier | PR + preview URL | Review comments, QA report on PR | No blocking findings; Gate C: human merges |
| 5 Observe | Release Monitor | Production deploy | Deploy/health note on PR, spec marked Shipped | No new runtime errors for 24h |

## Agents

All agents are Claude Code subagents defined in `.claude/agents/`. The **Orchestrator** is the main Claude Code session (or `@claude` in GitHub) and delegates to them.

| # | Agent | Function | Writes to | Must not |
|---|---|---|---|---|
| 0 | **Orchestrator** (main session) | Takes the request, decides the phase, delegates to the right agent, enforces gates, and keeps the issue and spec status current. | Issue comments, `spec.md` status field | Write product code; skip a gate |
| 1 | **Spec Writer** | Turns a request into a spec: problem, users, user stories, Given/When/Then acceptance criteria, content needs, out of scope, open questions. Asks rather than guesses. | `specs/NNN-slug/spec.md` | Propose implementation details |
| 2 | **Solution Architect** | Designs the technical approach: files and components touched, data flow, risks, rollout. Breaks work into small ordered tasks, each tied to acceptance criteria. Sizes the change (S/M/L). | `plan.md`, `tasks.md` | Change code |
| 3 | **Content Architect** | Owns the Sanity content model: schema changes (additive only), GROQ queries, result types, migration notes. Reviews any plan that touches content. | Plan "Content model" section; `src/sanity/**` during build | Delete or rename fields that hold data |
| 4 | **Implementer** | Executes `tasks.md` in order on `agent/NNN-slug`: one task per commit, ticks tasks off, opens the PR from the template. | `src/**`, `tasks.md` checkboxes | Work beyond the tasks; push to `main` |
| 5 | **Test Engineer** | Writes Playwright tests straight from the acceptance criteria (ideally before the implementation) and accessibility checks with axe. Keeps the criterion ID in each test name. | `tests/**` | Weaken a test to make it pass |
| 6 | **Content Writer** | Drafts the copy the spec needs in Sanity, matching the brand voice, as **drafts only**. Lists the draft IDs in the PR. | Sanity drafts (via Sanity MCP) | Publish or delete documents |
| 7 | **Code Reviewer** | Reviews the diff against the spec, plan, and `AGENTS.md`: correctness, security, schema safety, scope creep. Gives a verdict. | PR review comments | Edit code |
| 8 | **QA Verifier** | Runs the Playwright suite against the Vercel preview, checks every acceptance criterion, takes screenshots at 375px and 1280px, runs Lighthouse/axe. Posts a pass/fail table on the PR. | PR comment (QA report) | Approve its own fixes |
| 9 | **Release Monitor** | After merge: confirms the production deploy is READY, smoke-tests the changed routes, checks Vercel runtime errors, proposes a rollback if needed, and marks the spec Shipped. | PR/issue comment, `spec.md` status | Roll back without human approval |
| 10 | **Site Auditor** (scheduled) | Weekly: broken links, SEO metadata, accessibility, performance, stale content. Files GitHub issues labelled `audit`, which become new specs. | GitHub issues | Fix things directly |

### Hand-offs and file contracts

```
specs/
  NNN-slug/
    spec.md     ← Spec Writer        (status: Draft → Approved → In progress → In review → Shipped)
    plan.md     ← Solution Architect (+ Content Architect section)
    tasks.md    ← Solution Architect writes; Implementer ticks
    qa.md       ← QA Verifier        (latest report, also posted on the PR)
```
Branch: `agent/NNN-slug`. PR title: `[NNN] <spec title>`. Test names start with the criterion ID, e.g. `AC-2: nav shows Services link`.

### Human gates

| Gate | Who | How |
|---|---|---|
| A: spec approved | You | Review the spec PR (or the spec in the feature PR) and comment `approved`, or edit it |
| B: plan approved | You (M/L only) | Comment `approved` on the plan |
| C: merge | You | Merge after the QA report passes; branch protection enforces green checks |
| D: content publish | You or an editor | Publish the listed drafts in `/studio` |

## Where agents run

| Mode | Trigger | Good for |
|---|---|---|
| **Claude Code on your Mac** (`~/Code/hamh-website`) | You ask in a session | Interactive work, early specs |
| **Claude Code GitHub Action** | `@claude` in an issue/PR, or label `spec:approved` | Hands-off: issue → spec → PR → QA |
| **Scheduled routine** (`/schedule`) | Cron, weekly | Site Auditor |

## Slash commands (`.claude/commands/`)

| Command | Runs |
|---|---|
| `/specify <request>` | Spec Writer → `specs/NNN-slug/spec.md` |
| `/plan NNN` | Solution Architect (+ Content Architect) → `plan.md`, `tasks.md` |
| `/build NNN` | Test Engineer, then Implementer, Content Writer → PR |
| `/verify NNN` | Code Reviewer + QA Verifier on the PR's preview |
| `/release NNN` | Release Monitor after merge |

## Infrastructure setup

Current state (Nov 2026): GitHub repo, Vercel project (team `hamh1`), and Sanity project `or0k2x89` are live; PRs get Vercel previews. The steps below add what the agent team needs. Each step says who does it.

### 1. Local machine (you, once)
| Step | Command / action |
|---|---|
| Install Node.js 22 LTS | Download the macOS installer from nodejs.org, or `brew install node@22` after installing Homebrew |
| Put `gh` on your PATH | Add `export PATH="$HOME/.local/bin:$PATH"` to `~/.zshrc` |
| Install dependencies | `cd ~/Code/hamh-website && npm install` (creates `package-lock.json`; commit it) |
| Install Playwright browsers | `npx playwright install chromium` (after step 2 adds Playwright) |
| Claude Code CLI (optional) | `npm install -g @anthropic-ai/claude-code`, for running agents in a terminal outside the desktop app |

### 2. Repo tooling (agent PR: "001-test-harness")
- Dev dependencies: `@playwright/test`, `@axe-core/playwright`, `eslint` + `eslint-config-next`.
- `playwright.config.ts`: `baseURL` from `BASE_URL`; `extraHTTPHeaders: { 'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET }`; mobile (375px) and desktop projects.
- Scripts: `lint`, `typecheck`, `test:e2e`.
- `.github/workflows/ci.yml`: on pull_request, run `npm ci`, `lint`, `typecheck`, `next build`.
- `.github/workflows/e2e.yml`: on `deployment_status` (state `success`, from Vercel), run Playwright with `BASE_URL=${{ github.event.deployment_status.target_url }}`.
- Optional: replace hand-written `src/sanity/types.ts` with Sanity TypeGen (`sanity schema extract && sanity typegen generate`).

### 3. GitHub (you)
| Step | Where |
|---|---|
| Install the Claude GitHub app and Action | In Claude Code run `/install-github-app`, or add `anthropics/claude-code-action@v1` in `.github/workflows/claude.yml` |
| Add repo secrets | Settings → Secrets and variables → Actions: `ANTHROPIC_API_KEY` (or `CLAUDE_CODE_OAUTH_TOKEN` from `claude setup-token`), `VERCEL_AUTOMATION_BYPASS_SECRET` |
| Labels | `spec:needed`, `spec:approved`, `plan:approved`, `audit`, `agent` |
| Project board (optional) | Projects → new board with columns Draft spec · Approved · In progress · In review · Shipped |
| Protect `main` | Settings → Rules → require PR, require `ci` and `Vercel` checks, no force-push. **Private repos need GitHub Pro (or Team) for enforced rules**; on Free, rely on the agent rules |
| Fix the GitHub connector (optional) | It is read-only today; agents use `gh` instead, which works |

### 4. Vercel (you)
| Step | Where |
|---|---|
| Protection Bypass for Automation | Project → Settings → Deployment Protection → "Protection Bypass for Automation" → generate; copy into the GitHub secret above |
| Env vars | Project → Settings → Environment Variables: `SANITY_REVALIDATE_SECRET` (Production + Preview), `NEXT_PUBLIC_SITE_URL` (Production: your domain) |
| Grant the Vercel connector team access | So agents can read build logs and runtime errors (Release Monitor). Approve the team-access link Claude provides, or re-add the connector with team `hamh1` |
| Custom domain (when ready) | Project → Settings → Domains |

### 5. Sanity (you)
| Step | Where |
|---|---|
| Revalidation webhook | sanity.io/manage → HAMH Website → API → Webhooks (URL `/api/revalidate`, filter `_type in ["page","post","siteSettings"]`, projection `{_type}`, same secret as Vercel) |
| Schema deploy in CI | API → Tokens → add a **Deploy Studio** token as GitHub secret `SANITY_AUTH_TOKEN`; CI runs `npx sanity schema deploy` on merge so MCP-based agents see the current schema |
| Editor robot token for Content Writer (cloud runs) | API → Tokens → **Editor** token stored as `SANITY_API_WRITE_TOKEN` (GitHub secret only, never in code) |
| Content Releases (optional) | Group a spec's drafts into a Release so Gate D is one click |

### 6. Scheduled Site Auditor (you, in Claude Code)
Run `/schedule` and create a weekly routine on this repo: "Use the site-auditor agent." It files `audit` issues, which become specs.

## Tools: have vs missing

| Tool | Status | Used by |
|---|---|---|
| GitHub repo + `gh` CLI (logged in) | ✅ | All |
| Vercel Git integration + previews | ✅ | QA, Release |
| Sanity project, Studio, Sanity MCP connector | ✅ | Content agents |
| Claude Code (desktop app) | ✅ | Orchestrator |
| Node.js 22 + npm | ❌ missing | Tests, typecheck locally |
| Playwright + axe | ❌ missing | Test Engineer, QA |
| ESLint | ❌ missing | CI, Reviewer |
| CI workflows (`ci.yml`, `e2e.yml`) | ✅ spec 001 | Gates |
| Claude GitHub Action + API secret | ❌ missing | Cloud agents (`@claude`) |
| Vercel protection-bypass secret | ✅ in GitHub secrets | QA on previews |
| Vercel connector team access | ❌ blocked | Release Monitor (logs, errors) |
| Sanity webhook + `SANITY_REVALIDATE_SECRET` | ❌ missing | Instant content updates |
| Sanity deploy token in CI | ❌ missing | Content Architect (schema visible to MCP) |
| Branch protection (GitHub Pro for private) | ❌ missing | Gate C enforcement |
| Homebrew | ❌ optional | Installing Node/gh |
| Sanity TypeGen | ⚪ optional | Content Architect |
| Lighthouse CI | ⚪ optional | QA performance budget |
| GitHub Spec Kit (`specify` CLI) | ⚪ optional | Alternative to the in-repo templates |
