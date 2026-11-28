---
description: Phase 3. Build an approved plan into a PR (Test Engineer → Implementer, Content Architect, Content Writer)
argument-hint: <spec number>
---
For spec $ARGUMENTS:
1. Confirm the plan is Approved, or `size: S`.
2. Use the test-engineer agent to write the failing tests.
3. Use the implementer agent to execute `tasks.md`. Delegate `src/sanity/**` tasks to the content-architect agent.
4. If the spec has a Content section, use the content-writer agent to create Sanity drafts, and add the draft table to the PR description.
5. Report the PR URL and anything left undone.
