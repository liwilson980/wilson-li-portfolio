---
description: Diagnose a reported issue, apply a minimal regression-tested fix, and have it reviewed.
---

1. Ask `debugger` to reproduce the reported failure, isolate the root cause, make a minimal fix, add a regression test, and run relevant tests.
2. Ask `reviewer` to inspect the fix against the reported behavior and run relevant tests. If the verdict is **Needs fixes**, return exact findings to the debugger for one focused correction and review again.
3. Summarize the root cause and fix in plain English, with changed files and test results. If still blocked, explain the blocker rather than claiming the issue is fixed.

Do not deploy to production or broaden the fix without approval.
