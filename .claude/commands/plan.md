---
description: Phase 2. Plan and break down an approved spec (Solution Architect + Content Architect)
argument-hint: <spec number, e.g. 002>
---
For spec $ARGUMENTS in `specs/`:
1. Confirm `spec.md` has `status: Approved`. If not, stop.
2. Use the solution-architect agent to write `plan.md` and `tasks.md`.
3. If the plan touches content or `src/sanity/`, use the content-architect agent to complete the Content model section.
4. Show me the size, the task list, and the AC coverage table. For sizes M and L, ask for Gate B approval.
