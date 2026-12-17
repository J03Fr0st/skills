# Catch Up

`catch-up` brings you back into flow on a stale thread, branch, or pull request — or gives a fresh read-only recap after `/clear` or time away — by verifying live repository, planning-file, and forge state to either retire obsolete work cleanly (**DROP**) or modernize it into a 15-second plain-English brief (**CONTINUE**).

- **Invocation:** model-invoked when the user says "catch up", "catch me up", "just catch me up on what changed", or asks where an old thread or stalled branch stands and whether it should still exist.
- **Modes:** **active catch-up** (default — drops obsolete own work or modernizes and summarizes) or **read-only recap** (no mutations; stops after the 15-second ELI5 brief with a recommended **DROP** or **CONTINUE** action, useful right after `/clear` or `claude --from-pr`).
- **Grounding:** treats prior conversation messages and local planning files (`TASKS.md`, `spec.md`, `plan.md`, `progress.md`, ADLC folders) as history to verify against live Git and forge state rather than trusting stale context.
- **Output:** either a clean **DROP** receipt (closed owned PRs/issues, teammate notification if superseded by an open PR, safe handle-only cleanup) or a four-part 15-second ELI5 brief (*What this is / Where it's at / What's left / Next step*).

## Two paths

### DROP (clear obsolete or superseded evidence)
1. Close this thread's own open PR(s) and obsolete issues opened solely for it, with a one-line reason. When closing in favor of a teammate's *open* PR, **leave the shared issue open** for their PR to close.
2. Post a concise handoff comment on the teammate's open PR linking ours and asking them to flag the user if theirs does not land. Never merge or close a teammate's PR.
3. Stop task-started processes and temp resources (dev servers, watchers, tunnels, preview processes, temp DBs/branches) **strictly by recorded handle** (task ID, PID after checking its command line, explicit DB/branch name) — never by port, process name, or wildcard pattern. Leave shared data and user-owned dirty files untouched.
4. Unwatch any watched PR, settle the thread when supported, and post a brief receipt.

### CONTINUE (still needed or borderline)
1. Check base-branch changes since divergence for conceptual conflicts via [`git-workflow`](../engineering/git-workflow.md) (`references/freshness.md`). If the goal holds but the implementation no longer fits, stop before pushing and describe the smallest credible rewrite.
2. Otherwise rebase onto the freshly fetched base (using a disposable worktree via [`git-worktrees`](../engineering/git-worktrees.md) when the active checkout has uncommitted edits), verify with `git range-diff` and focused checks, and push with `--force-with-lease` against the pre-rebase head SHA.
3. Leave the thread active and summarize in four scannable parts (no commit play-by-play): **What this is**, **Where it's at**, **What's left**, and **Next step** (recommendation first).

## Composition and boundaries

- [`handoff`](handoff.md) owns creating or resuming explicit session handoff documents across pauses, context limits, or transfers.
- [`takeover`](../engineering/takeover.md) owns inheriting and finishing *someone else's* PR, branch, or abandoned thread while preserving contributor credit.
- [`git-workflow`](../engineering/git-workflow.md) owns standalone branch freshness checks and local Git operations.
- [`babysit-pr`](../engineering/babysit-pr.md) owns active PR monitoring through CI and reviews.

## Attribution and design basis

This original skill was created from the [2026-12 `tstack` review](../research/2026-12-18-tstack-review.md), consulting all seventeen preferred repositories in [`docs/source-repos.md`](../source-repos.md), and refined with a 2026-12 community scan (`last30days` on `catch-up skill`). Its primary influence is [`t3dotgg/tstack`](https://github.com/t3dotgg/tstack) (`b4260d887cf2`, MIT, `skills/catch-up`), which contributed the live-reality DROP-vs-CONTINUE split, preserving shared issues for a teammate's open PR, strict handle-only resource cleanup, disposable-worktree modernization, and the four-part 15-second ELI5 format. The community scan added the **read-only recap** branch for `/clear` and time-away re-entry, inspecting local planning files (`TASKS.md`, `spec.md`, `plan.md`, ADLC artifacts) alongside Git and forge state (`FlorianBruniaux/claude-code-ultimate-guide` `examples/skills/catchup/SKILL.md`), and treating stale conversation reasoning as untrusted history (`r/PromptEngineering` fresh-context review discussions). No upstream skill file is vendored. See the [skill instructions](../../skills/productivity/catch-up/SKILL.md).
