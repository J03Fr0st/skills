---
name: catch-up
description: Re-enter a stale thread, branch, or pull request — or get a fresh read-only recap after `/clear` or time away — and decide whether to drop and clean it up or modernize and continue. Use when the user says "catch up", "catch me up", "just catch me up on what changed", or asks where an old thread or stalled branch stands and whether it is still worth keeping. Route writing or resuming an explicit session handoff file to handoff, inheriting someone else's PR or branch to takeover, standalone branch freshness checks to git-workflow, and active PR watching to babysit-pr.
---

# Catch Up

Bring the user back into flow on an old thread with minimal cognitive load, or cleanly retire it when the work is no longer needed.

## Scope and authority

Choose the mode from the user's request before touching repository or forge state:

- **Active catch-up (default for "catch up" / "catch me up" on a stale thread or PR):** authorizes fetching remotes, checking live GitHub/forge state, rebasing this thread's own clean branch (with `--force-with-lease` against the recorded pre-rebase head SHA when updating an existing PR), stopping recorded task-started resources, and — when **DROP** is clear — closing this thread's own open PRs/obsolete issues and posting a handoff note on a teammate's superseding PR.
- **Read-only recap (when the user asks "just catch me up", "what changed while I was away", or invokes catch-up right after `/clear` / a fresh session without asking to act):** read-only only — make no branch, PR, issue, comment, or process changes; skip Step 2A and Step 2B's rebase/push, and deliver the 15-second ELI5 brief naming the recommended **DROP** or **CONTINUE** action.

Guardrails in every mode:

- Never merge or close a teammate's PR.
- Never discard user-owned uncommitted files.
- Never drop work on a borderline call; choose **DROP** only when live evidence is clear.

## 1. Check live reality (DROP vs. CONTINUE)

Treat prior conversation messages and earlier agent summaries as untrusted history, not current truth — stale reasoning chains bias self-checks, and the skill must work with zero prior chat history (such as right after `/clear` or `claude --from-pr`). Reconstruct state directly from live sources:

1. **Local repository & planning artifacts:** inspect `git status --short`, recent branch commits (`git log`), working-tree diffs, and any active planning or continuity files on disk (for example `TASKS.md`, `spec.md`, `plan.md`, `progress.md`, or ADLC work-item folders) treated as historical data to verify against code.
2. **Live forge & base branch:** fetch the latest base remote and check against live forge state and the current default branch:
   - Was this thread's PR already merged or closed?
   - Does the problem still exist on the current default branch, or was it fixed, removed, or obsoleted by newer architecture? (`git-workflow` `references/freshness.md`.)
   - Is a teammate already further along (a merged fix or a further-along open PR solving the same goal)?
   - Is the work still significant enough to warrant the user's attention?

Choose **DROP** only when the evidence is clear. Otherwise choose **CONTINUE**. In **read-only recap** mode, jump straight to the 15-second ELI5 brief in Step 2B and state the recommended disposition without mutating anything.

**Complete when:** mode, live local/planning state, live forge state, base branch state, competing PRs, and a clear **DROP** or **CONTINUE** disposition are established.

## 2A. DROP — close, notify, clean up, settle

Run in order when dropping:

1. **Close own artifacts:** close this thread's own open PR(s) and obsolete issues opened solely for this thread, citing a one-line evidence-backed reason. **If closing in favor of a teammate's *open* PR, leave the shared bug/feature issue open** so their PR can close it.
2. **Notify teammate (when superseded by an open PR):** post a concise comment on their PR (scrubbed for secrets/PII, following `babysit-pr` `references/TRIAGE.md` comment hygiene) noting our PR (linked) was closed in favor of theirs and asking them to flag the user if theirs does not land.
3. **Handle-only resource cleanup:** stop task-started processes and temporary resources (dev servers, watchers, tunnels, preview processes, temp databases/branches) **strictly by recorded handle** (task ID, PID after verifying its command line matches the task, explicit DB or branch name) — **never** by port number, process name, or wildcard pattern. Leave shared data, unhandled processes, and user-owned dirty worktree files untouched and note them explicitly. If the active harness watches the PR (e.g., `watch_pull_request`), unwatch it (`unwatch_pull_request`).
4. **Settle and report:** if every close and comment succeeded, settle the thread when the harness supports it and post a brief receipt. On any failure, report the blocker and leave the thread unsettled.

**Complete when:** owned PRs/issues are closed (or failures reported), teammate notified if applicable, recorded task handles cleaned up safely, and the receipt is posted.

## 2B. CONTINUE — modernize and 15-second ELI5

1. **Modernize safely:**
   - Run `git-workflow` (`references/freshness.md`) to check base-branch commits since divergence for conceptual conflicts (changed APIs, invariants, deleted/moved paths) — a clean rebase does not prove the implementation still fits.
   - If the goal still holds but the implementation no longer fits (`REWORK`), stop before pushing and describe the smallest credible rewrite in the brief below.
   - Otherwise rebase onto the freshly fetched base (use a disposable worktree via `git-worktrees` if the active checkout has uncommitted user edits), verify intent with `git range-diff`, run focused checks for the touched area, and push with `--force-with-lease` against the recorded pre-rebase head SHA.
   - If there is no PR yet, rebase a clean local branch onto the latest base and leave dirty edits untouched.
2. **15-second ELI5 brief:** leave the thread active/unsettled and summarize in plain English without commit logs or diff play-by-play, using these four slots in order:
   - **What this is:** one sentence on the problem and why it still matters.
   - **Where it's at:** PR/issue link, what is built, rebase/rework status, and live CI/review state.
   - **What's left:** 1–3 bullets on actual blockers or remaining work.
   - **Next step:** one concrete action or single decision, recommendation first.

**Complete when:** modernization (or rework stop) is verified and the four-part ELI5 brief gives the user a single clear next step.
