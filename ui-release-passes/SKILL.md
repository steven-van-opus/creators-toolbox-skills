---
name: ui-release-passes
description: Choose a linked set of release checks for a new, existing, or touch interface and verify observable behavior against a worked example.
---

# UI Release Passes

Pick the narrowest pass that covers the change.

- New surface. Sketch the normal state and hardest alternate state together. Verify task completion with either before spending time on polish. Keep a quick way to reach empty, long, slow or errored states.
- Existing surface. Replay the shortest failing path first. Make a fix at the state or layout boundary that owns the problem. Test one unaffected neighbor plus the reproduction.
- Touch surface. Use a constrained viewport and a real touch input when available. Check how the keyboard affects inputs and viewport, dismissals restore focus, and gestures interact with controls.

Record an action, observable expectation, viewport and result for each case. Check reduced motion when motion communicates a change. Retain short evidence of failures and avoid changing unrelated behavior. If a check requires a real device and you only have an emulator, say so in the result.

Use [Field Reports](examples/field-reports.html) and [the case file](examples/release-cases.json) for a runnable starting point.
