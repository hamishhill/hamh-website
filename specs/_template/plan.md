---
spec: NNN
size: S                # S skips Gate B
status: Draft          # Draft | Approved
---

# Plan: <Title>

## Approach
<Two to five sentences on the technical approach and why.>

## Files and components
| Path | Change |
|---|---|
| `src/...` | <new / modified: what> |

## Content model (Content Architect)
- Schema changes: <none | additive changes, listed>
- Queries/types: <changed queries and types>
- Migration: <none | steps>

## Risks
- <Risk> → <mitigation>

## Test plan
| Criterion | Test | Type |
|---|---|---|
| AC-1 | `tests/NNN-slug.spec.ts › AC-1: …` | e2e |

## Rollout
- Merge → production. Content drafts published at Gate D. Rollback: revert PR.
