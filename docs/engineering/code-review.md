# Code Review

`code-review` reviews a defined set of changes and reports only introduced, concrete problems that the author can act on. One public skill covers four depths so callers can ask for more evidence without learning separate review workflows.

- **Invocation:** model-invoked for working-tree, commit, branch, pull-request, pre-merge, specification-compliance, and repository-standards reviews.
- **Default:** `standard`, a bounded single-reviewer pass.
- **Posture:** read-only during review. A requested review-and-fix completes review first, then hands findings to `implement`; publishing, approving, merging, committing, and posting remote comments require separate authorization.
- **Output:** severity-ordered findings first, followed by the exact review scope, a blast-radius line at every level above `quick`, a Council line at `council`, and residual risks.

## Review levels

| Level      | Best for                              | Evidence budget                                                                                         |
| ---------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `quick`    | Small changes and fast preflight      | Complete diff, repository rules, supplied intent, and only the local context needed to prove an obvious issue |
| `standard` | Most branch and pull-request reviews  | Complete merge-base diff, nearby behavior, readily available intent, callers or tests that settle candidates, and at most a narrow targeted check |
| `deep`     | High-risk or explicitly thorough work | Independent defects, specification, and standards/architecture passes; selective history and checks; a separate candidate-validation stage |
| `council`  | Changes worth several models' scrutiny | Everything in `deep`, plus independent read-only passes from the other model families (Codex, Gemini, Claude) through their CLIs, all validated by the host before reporting |

The skill never silently escalates, and `council` runs only on an explicit request. If a standard review encounters authorization, money, destructive data work, migrations, concurrency, cross-process retries, or public compatibility, it completes the bounded review and names deep review as a residual-risk recommendation.

## Review boundary

The target may be a pull request, explicit diff, commit range, branch, staged changes, or the whole working tree. Branch and pull-request reviews use the merge base with the branch they will merge into, resolved against the remote-tracking ref when the local base is stale, so the result describes what would actually land. The reviewed branch's own upstream is never the base, because that would hide everything already pushed. Working-tree reviews include untracked files as additions, excluding ignored paths.

A base that does not resolve, or an empty range, is reported as a scope problem instead of being reviewed. A change too large to cover honestly at the selected level is never sampled in silence: the skill says so, reviews the highest-risk files in full, names the smallest coherent stage the change could land as, and lists the unreviewed files as residual risk.

Applicable `AGENTS.md`, `CLAUDE.md`, contribution guidance, and nested rules govern the changed files. A supplied issue or acceptance document supplies specification intent. Missing intent limits the specification axis but does not block a defects-and-standards review.

## Finding gate

A reportable finding must be introduced by the change, have a concrete trigger and impact, cite a precise changed cause, survive checks against surrounding evidence, imply a fix proportionate to the rigor the codebase already keeps, and give the author something discrete to fix. This filters out:

- pre-existing or intentional behavior;
- speculative future concerns, including ripple effects whose affected code cannot be named;
- personal style preferences and optional cleanup;
- raw smell or SOLID labels with no demonstrated risk;
- formatter or linter output repackaged as review insight. Compiler and test failures may still prove introduced defects.

Defects come first. Specification and standards remain distinct labels, preserving the strongest part of the two-axis review model without letting either hide correctness, security, reliability, data, compatibility, or meaningful performance regressions.

## Code-design lens

Architecture is relevant only when a changed design produces a concrete failure or maintenance risk. The reviewer checks ownership, invariants, dependency direction, caller knowledge, boundary failure, and whether tests meet the change at the seam where an assumption crosses.

The skill applies KISS, YAGNI, and DRY in that order: choose the lowest total complexity that meets current constraints, defer hypothetical machinery, then consolidate truly shared knowledge. Similar syntax alone is not duplication. SOLID principles and smell names guide investigation; they do not qualify as findings by themselves. For architecture design beyond a changed-code finding, use `codebase-design`.

## Deep review

Deep mode builds one fixed review packet, then runs independent passes for defects, specification, and standards/architecture. When parallel reviewers are available, they receive the same target and evidence packet; otherwise the passes remain isolated but sequential. Their candidates are combined only for a validation pass that searches for guards, tests, contracts, history, and intent capable of disproving each claim. Validation confirms or drops — an unconfirmed candidate never becomes a hedged finding, and agreement between passes does not substitute for evidence.

This separation gives high-risk work broader attention while keeping the default review responsive.

When a reviewer on a different model or harness is available and permitted, deep mode can add it as one more read-only pass. It never blocks the review, and its candidates face the same validation. Dedicated threat modeling belongs to [security-review](security-review.md).

## Council review

Council mode is a deep review with outside reviewers. After building the deep packet, the host checks repository instructions for rules against sending code to external AI services, removes secret-bearing files from what leaves the machine, and selects every model family other than its own. `scripts/council.mjs` then runs those reviewers in parallel and read-only: `codex exec` in its read-only sandbox, `gemini` in default approval mode or `agy` (Antigravity) in its sandbox, and `claude -p` limited to read tools. Each reviewer gets the same brief and answers in a fixed candidate format; a missing CLI, failure, or timeout is reported rather than hidden.

External candidates join the host's own and face the same reasoning-blind validation. The host is the only judge: a candidate raised by one model is neither discounted nor favoured, agreement between models is not confirmation, and an external fix suggestion is never passed on until validation confirms the problem it fixes. The review scope ends with a Council line naming each reviewer's status, candidates raised, and confirmed findings. When no other family can run, the review completes as `deep` and says why.

## Blast radius

At every level above `quick`, the reviewer names the one fact the change's safety depends on and reports how far it was proven: asserted, cited line, walked through, ran a script or test, or reproduced live. A fact that never reached a run is labelled `unproven` rather than presented as safe. Deep review also maps affected consumers and the invariant protecting each, and pushes the fact to a runtime check where it can; missing proof is a coverage gap, not a speculative finding.

## Attribution and design basis

The skill keeps the Standards and Spec distinction from Matt Pocock's MIT-licensed [`code-review`](https://github.com/mattpocock/skills/tree/main/skills/engineering/code-review). Its original workflow adds a defect-first gate and three review levels. Merge-base and surrounding-code review patterns were informed by [`openai/codex`](https://github.com/openai/codex); the deep independent-pass and candidate-validation shape was informed by [`anthropics/claude-code`](https://github.com/anthropics/claude-code). The blast-radius proof ladder and the optional cross-model second opinion come from the [2026-09 source sweep](../research/2026-09-27-source-repos-sweep.md), drawing on Cursor pstack `blast-radius` and Trail of Bits `second-opinion`. No upstream skill instructions are vendored.

The cost condition for missing I/O error handling comes from EveryInc's `ce-code-review`, and the rule for tests that would pass with the behavior removed or that add a test-only seam comes from gstack's test value bar, both from the [2026-10 source sweep](../research/2026-10-06-source-repos-sweep.md).

The [2026-11 source sweep](../research/2026-11-16-source-repos-sweep.md) adds: searching for every standards file, with the nearer file deciding a conflict (Matt Pocock's and EveryInc's `code-review`); a caller check when a signature or behavior changes, and a stated load for scale findings (Ponytail's rewritten `ponytail-review`); latent defects a change exposes (Trail of Bits' `regression-hunt`, Addy Osmani's `code-review-and-quality`); a race test and lifecycle-state check, `deep` recommended only for a stated material failure scenario, and no `quick` review of verification mechanisms (EveryInc's `ce-code-review`); and run-proven, reasoning-blind validation in deep review (Cursor pstack's `interrogate`, Trail of Bits' `patching-bugs`).

The `council` level comes from the [2026-11 council research](../research/2026-11-24-code-review-council.md): the reviewer CLI invocations follow Trail of Bits' `second-opinion`, the host-only validation and per-model calibration follow published comparisons of Claude and Codex reviews.

The [2026-12 `100x-engineer-skill` review](../research/2026-12-07-100x-engineer-skill-review.md) adds suspicion-first probing and clean-pass rechecking for same-model sequential deep passes (`solo.md`), steelman-before-rejection during candidate validation (`100x-judge`), and ran-model verification plus no-summary-substitution for missing reviewer output in `council`.

The [2026-12 `tstack` review](../research/2026-12-18-tstack-review.md) adds native harness cross-provider delegation alongside `council.mjs`, guidance to flag dead guards and low-value tests without demanding tests for narrow fixes, waiting for every parallel reviewer to finish before editing in review-fix loops, and explicit `no score` honesty if a user requests numeric council scores.

The [2026-12-21 source sweep](../research/2026-12-21-source-repos-sweep.md) checks the values just below, at, and just above every changed limit (ponytail), adds interleavings for stateful changes, and rejects finding quotas and forced disagreement (gstack).
