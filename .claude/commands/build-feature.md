---
description: Implement and review the next planned vertical slice, with a capped fix loop and focused security review.
---

Read only the relevant slice in `docs/PLAN.md` and its acceptance criteria in `docs/PRD.md`. If there is no clear next slice, ask the founder-liaison to clarify the blocker before implementation.

1. Ask `builder` to implement and test the selected slice.
2. Ask `reviewer` to check the slice. If the verdict is **Needs fixes**, return the exact findings to the builder and repeat the review. Allow at most 3 builder/reviewer rounds total for this slice. After round 3, stop and ask `founder-liaison` to summarize unresolved blockers for the founder.
3. If the slice touches authentication, sensitive data or data isolation, input validation, or payments, ask `security-auditor` for a focused review before treating it as ready.
4. Ask `founder-liaison` to update `docs/STATUS.md` with the result, tests, and remaining decisions.

Do not expand the selected slice or deploy to production.
