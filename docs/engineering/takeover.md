# Takeover

`takeover` inherits and finishes someone else's pull request, branch, or abandoned agent thread while preserving the original contributors' credit.

- **Invocation:** model-invoked when asked to take over a PR, continue a contributor's stalled branch, replace an unpushable or fork PR, or finish an incomplete agent thread.
- **Default:** fetch the authoritative source head onto a replacement branch (keeping original commits and authors), check freshness against base, rework or simplify as needed, recheck the source PR, verify end-to-end, and hand off to `pr-description` + `babysit-pr`.
- **Output:** inherited source & head SHA, rework summary, independent verification evidence (and gaps), credit preservation record, and next decision.

## Key safeguards

1. **No sunk-cost defense:** prior thread summaries, PR descriptions, and mocked tests are treated as context, not proof. The skill inspects actual code, live head state, review comments, and later user corrections.
2. **Human contributor credit preserved:** for replacement PRs, commits are fetched from `refs/pull/<N>/head` so Git `Author:` metadata and human `Co-Authored-By` trailers remain intact, with new fixes added as separate commits. On squash-merge repositories, verified human identities (never guessed emails) are carried into the merge commit, and the replacement PR links the source PR.
3. **Fork and CI push confirmation gate:** before pushing a replacement branch into the base repository, the skill requires explicit user confirmation whenever the source comes from a fork or any carried commit edits CI workflows or code executed by CI — because pushing into the base repository runs that code with repository secrets and without GitHub's fork-PR approval gate.
4. **Source PR recheck:** before publishing, the skill rechecks the source PR for late commits or review feedback added while rework was underway, and leaves the original PR open unless closing was explicitly authorized.

## Composition and boundaries

- [`git-workflow`](git-workflow.md) (`references/freshness.md`) checks whether the inherited work still fits the current base or is already landed/superseded.
- [`git-worktrees`](git-worktrees.md) isolates the takeover when the active checkout is dirty.
- [`verification-before-completion`](verification-before-completion.md) proves the fix end-to-end.
- [`pr-description`](pr-description.md) and [`babysit-pr`](babysit-pr.md) handle filing and following through on the replacement PR.
- Pausing or resuming your own session state stays with [`handoff`](../productivity/handoff.md); stale-thread drop-or-continue triage stays with [`catch-up`](../productivity/catch-up.md).

## Attribution and design basis

This original skill was created from the [2026-12 `tstack` review](../research/2026-12-18-tstack-review.md), consulting all seventeen preferred repositories in [`docs/source-repos.md`](../source-repos.md):

- [`t3dotgg/tstack`](https://github.com/t3dotgg/tstack) (`b4260d887cf2`, MIT, `skills/takeover`) is the primary influence: zero sunk-cost defense of inherited code, replacement vs. in-place/stacked continuation, preserving Git authorship and squash-merge human credit, rechecking the source PR, and end-to-end verification.
- [`EveryInc/compound-engineering-plugin`](https://github.com/EveryInc/compound-engineering-plugin) (`febc3805e2da`, `skills/ce-babysit-pr/references/takeover.md`) is a co-primary influence: fetching from `refs/pull/<N>/head`, failing safe rather than opening an uncredited replacement, and requiring explicit confirmation before pushing fork PRs or CI-modifying commits into the base repository.

No upstream skill files are vendored. See the [skill instructions](../../skills/engineering/takeover/SKILL.md).
