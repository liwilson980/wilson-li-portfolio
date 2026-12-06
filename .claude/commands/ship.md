---
description: Run final acceptance and security checks, then wait for explicit production approval before deployment.
---

1. Ask `reviewer` to verify the release against `docs/PRD.md` and run relevant tests.
2. Ask `security-auditor` to review sensitive flows and release-relevant changes.
3. If either review is **Needs fixes** or **Blocked**, stop and report exact findings. Do not deploy.
4. If checks are ready, summarize the release contents, test results, deployment target, expected costs, and rollback plan. Pause and wait for the founder's explicit approval to deploy to production.
5. Only after explicit approval, ask `deployer` to perform the approved deployment and verify the result.

Never infer production approval from a request to prepare, review, or ship. Never deploy without the explicit approval in this conversation.
