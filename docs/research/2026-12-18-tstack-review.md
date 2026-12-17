# `t3dotgg/tstack` review, `takeover`, and `catch-up` skill research

## Freshness fingerprint

Retrieved 2026-12-18.

| Source | Revision | Monitored paths |
| --- | --- | --- |
| [`mattpocock/skills`](https://github.com/mattpocock/skills) | `61703f8f71d6` | `skills/productivity/handoff/`, `skills/engineering/pr/` |
| [`DeadInternetStudios/100x-engineer-skill`](https://github.com/DeadInternetStudios/100x-engineer-skill) | `b0a22784465d` | `skills/100x/references/ship.md` |
| [`obra/superpowers`](https://github.com/obra/superpowers) | `522986dabe61` | `skills/` |
| [`addyosmani/agent-skills`](https://github.com/addyosmani/agent-skills) | `57d90c8b288b` | `skills/shipping-and-launch/` |
| [`cursor/plugins`](https://github.com/cursor/plugins) | `21fd23b108e6` | `cursor-team-kit/skills/review-and-ship/`, `harness/pstack/claude-code/skills/poteto-mode/playbooks/babysit.md`, `orchestrate/references/handoffs.md` |
| [`DietrichGebert/ponytail`](https://github.com/DietrichGebert/ponytail) | `c01848810e99` | `skills/` |
| [`mvanhorn/last30days-skill`](https://github.com/mvanhorn/last30days-skill) | `736e2ea715d5` | repository tree |
| [`anthropics/skills`](https://github.com/anthropics/skills) | `c82f95bc9d46` | `skills/` |
| [`trailofbits/skills`](https://github.com/trailofbits/skills) | `c8b882174a4a` | `plugins/` |
| [`EveryInc/compound-engineering-plugin`](https://github.com/EveryInc/compound-engineering-plugin) | `febc3805e2da` | `docs/guides/ce-handoff.md`, `docs/guides/ce-babysit-pr.md`, `skills/ce-babysit-pr/references/takeover.md` |
| [`garrytan/gstack`](https://github.com/garrytan/gstack) | `f734b468a282` | `bin/gstack-ship-*`, `modernize` |
| [`affaan-m/ECC`](https://github.com/affaan-m/ECC/tree/main/skills) | `9e53ecea6400` | `commands/resume-session.md`, `skills/council/` |
| [`wshobson/agents`](https://github.com/wshobson/agents) | `ec7a90c03fcb` | `plugins/incident-response/skills/on-call-handoff-patterns/` |
| [`nahid-sparktales/agent-dispatcher`](https://github.com/nahid-sparktales/agent-dispatcher) | `564c3f0e39d9` | `skills/` |
| [`humanlayer/skills`](https://github.com/humanlayer/skills) | `4d69d20f6e9b` | `plugins/` |
| [`testdouble/han`](https://github.com/testdouble/han) | `46e5499d0769` | `han-github/skills/post-code-review-to-pr/` |
| [`t3dotgg/tstack`](https://github.com/t3dotgg/tstack) | `b4260d887cf2` | `README.md`, `skills/*`, `skills/babysit-pr/scripts/pr-wait` |

## Scope and conclusion

Question: what reusable, harness- and model-agnostic practices in [`t3dotgg/tstack`](https://github.com/t3dotgg/tstack) (`b4260d887cf2`, MIT) belong in this library as new skills or updates to existing skills, and what should stay out?

Conclusion:

1. **Add two new skills:**
   - **`skills/engineering/takeover`** — owns inheriting and finishing someone else's PR, branch, or abandoned agent thread while preserving human contributor credit (independently reinforced by `EveryInc/compound-engineering-plugin`'s `ce-babysit-pr/references/takeover.md`, which adds a critical security confirmation gate before pushing fork PRs or CI-modifying commits into the base repository).
   - **`skills/productivity/catch-up`** — owns re-entering a stale thread, branch, or PR (with no handoff file) to decide **DROP** (safe handle-only resource cleanup, closing only thread-owned PRs/issues while leaving shared issues open for a teammate's open PR) vs. **CONTINUE** (freshness check, disposable-worktree rebase when dirty, and a 15-second scannable ELI5 re-entry brief).
2. **Apply targeted, low-bloat updates to five existing skills:**
   - **`babysit-pr`** (`SKILL.md`, `references/WATCH.md`, `references/TRIAGE.md`, `references/RECOVERY.md`, `scripts/watch_pr.py`): prefer native harness PR watch tools (`watch_pull_request` / `unwatch_pull_request`) with silent no-op wakes before falling back to `watch_pr.py`; add a PR-growth / scope-creep circuit breaker during review fixes; add GraphQL-to-REST rate-limit fallback; fold `leaving-pr-comments` hygiene (secret/PII scrub on replies/quotes/attachments, verify comment URL returned before resolving threads, direct conclusion-first style); detect obsolete PRs during watch and re-fetch base for `BEHIND`; and harden `watch_pr.py` with transient `gh` retries, branch-protection/ruleset required-check discovery, base-file overlap reporting, and two-poll check stability.
   - **`ship-it`** (`SKILL.md`): add the **WIP-on-pushback** protocol (convert to draft, prefix `WIP:`, verify auto-merge/merge-queue disabled before investigating/editing), pre-push auto-merge/queue disarm checks when the endpoint is `ready`, `"full send"` / `"full stop"` endpoint mapping, temporary repro-test cleanup, unwatch-before-asking on blockers, and a bounded cross-model review-fix loop (`sol-loop` / `council` loop rules: 3-round default / 5-round high-risk budget, early stop on nit/doc/cleanup rounds, wait for all parallel reviewers before editing, ID tracking, diff-growth circuit breaker).
   - **`code-review`** (`references/COUNCIL.md`): support native harness cross-provider delegation (such as `delegate_task`) alongside `scripts/council.mjs`, and state explicitly that parallel reviewers finish the round before edits start when a caller runs a review-and-fix loop.
   - **`pr-description`** (`SKILL.md`): add GraphQL-to-REST fallback for PR creation (`gh api repos/<owner>/<repo>/pulls ... -F body=@<file>`), check for an existing PR before creation, and avoid unasked follow-up PR comments. Keep our human-only attribution rule.
   - **`git-workflow`** (`SKILL.md`, `references/freshness.md`): add `"modernize"` trigger phrasing, note disposable-worktree use when dirty (`git-worktrees`), and stop to reassess (`REWORK` / `SUPERSEDED`) when conflict resolution exposes an architecture clash.
3. **Do not adopt as separate skills or conflicting defaults:**
   - Separate `full-send`, `full-stop`, `modernize`, `file-pr`, `council`, `sol-loop`, or `leaving-pr-comments` skills (would fragment existing single owners).
   - `Created with <model> in <harness>.` PR footers (conflicts with this repository's human-only PR/commit attribution policy).
   - Hardcoded models (`GPT Sol`) or hardcoded vendor review-bot policies (`Greptile`/`Macroscope` vs. `CodeRabbit`, `.macroscope/` paths).
   - Numeric `N/10` council scores by default (conflicts with our evidence-gated P0–P3 finding model; if a user explicitly asks for scores, record `no score` rather than inventing one).

## Evidence from `t3dotgg/tstack`

All inspected files come from primary upstream source at commit `b4260d887cf2` (MIT).

| Upstream skill | Key practice observed | Disposition |
| --- | --- | --- |
| `skills/takeover/SKILL.md` | Inherit someone else's PR, branch, or agent thread without defending the prior implementation; treat handoff as context, not proof; import original commits onto a replacement branch with new fixes as separate commits (or honor in-place/stacked continuation); preserve Git authorship, human co-author trailers, and squash-merge credit using verified identities; compose freshness/modernize; recheck the source PR before finishing; independently verify end-to-end; leave original PR open unless authorized. | **New skill:** `skills/engineering/takeover` (co-informed by `EveryInc/compound-engineering-plugin`'s `takeover.md` fork/CI push confirmation gate). |
| `skills/catch-up/SKILL.md` | Stale-thread triage against live GitHub and default branch (**DROP** vs. **CONTINUE**); DROP closes only thread-owned PRs/issues, leaves shared issues open for a teammate's open PR with a handoff comment, cleans up task-started processes/resources strictly by recorded handle (never by port, process name, or pattern), unwatches PR, and settles thread; CONTINUE modernizes (using a disposable worktree if dirty) and writes a 15-second ELI5 (*What this is / Where it's at / What's left / Next step*). | **New skill:** `skills/productivity/catch-up` (crisp boundary against `handoff`'s pause/transfer contract). |
| `skills/babysit-pr/SKILL.md`, `scripts/pr-wait` | Native PR watcher first (`watch_pull_request` / `unwatch_pull_request`), silent no-op wakes, GraphQL-to-REST rate-limit fallback, diff-growth circuit breaker during review fixes, explicit `git fetch` + `BEHIND` check before ready/merge, obsolete-PR detection. `pr-wait` adds ruleset/branch-protection required-check discovery, 2-poll check stability after push, base-file overlap detection, and transient `gh` backoff retries. | **Update:** `skills/engineering/babysit-pr` (`SKILL.md`, `WATCH.md`, `TRIAGE.md`, `RECOVERY.md`, `scripts/watch_pr.py`). Hardcoded Greptile/Macroscope vs. CodeRabbit bot names and `.macroscope/` paths are generalized to repository policy. |
| `skills/full-send/SKILL.md`, `skills/full-stop/SKILL.md` | Unattended delivery endpoints (`merged` vs. `ready`), WIP-on-pushback protocol (`gh pr ready --undo`, `WIP:` prefix, disarm auto-merge/merge-queue before investigating/editing), pre-push auto-merge/queue disarm on stop-at-ready, temporary repro-test cleanup, unwatch before asking a blocking question, never `--admin`. | **Update:** `skills/engineering/ship-it` (`SKILL.md`). Not split into separate skills. |
| `skills/council/SKILL.md`, `skills/sol-loop/SKILL.md` | Cross-provider native delegation (`delegate_task`) for parallel read-only reviewers; wait for all parallel reviewers to finish before editing; bounded iterative review-fix loop (3 rounds default, 5 for high-risk; hitting budget is not approval), early stop on nit/doc/cleanup rounds, ID tracking across rounds, flagging dead code/low-value tests, `git diff --shortstat` scope-creep circuit breaker. | **Update:** `skills/engineering/code-review` (`references/COUNCIL.md`) and `skills/engineering/ship-it` (`SKILL.md`). Model-agnostic; numeric `N/10` scores omitted by default. |
| `skills/file-pr/SKILL.md` | Check for an existing PR before creation, REST fallback on GraphQL rate limits, open a real PR rather than draft when ready so CI/bots run, avoid unasked follow-up PR comments. | **Update:** `skills/engineering/pr-description` (`SKILL.md`). `Created with <model>` footer explicitly excluded per local human-only attribution policy. |
| `skills/modernize/SKILL.md` | Check conceptual conflicts before rebasing (`MODERNIZE`/`REWORK`/`CLOSE`), disposable worktree when active checkout is dirty, reassess if a conflict reveals an architecture clash. | **Small update:** `skills/engineering/git-workflow` (`SKILL.md`, `references/freshness.md`). Already largely adopted in `docs/research/2026-10-26-branch-freshness.md`. |
| `skills/leaving-pr-comments/SKILL.md` | Secret/PII check on comments, quotes, and attachments; direct conclusion-first style citing code/checks; verify GitHub returned the comment/review URL before resolving a thread; structured automated-reply callout. | **Folded into:** `skills/engineering/babysit-pr/references/TRIAGE.md` (keeping one owner for PR comment replies). |

## Preferred repository dispositions for `takeover` and `catch-up`

All 17 repositories in [`docs/source-repos.md`](../source-repos.md) were consulted in preference order at the pinned revisions above:

1. **`mattpocock/skills`** (`61703f8f71d6`) — `skills/productivity/handoff` covers compacting an active session into a dated, stale-warned temp handoff file for the next agent, not inheriting another person's PR or stale-thread Drop/Continue cleanup. Informed the clean boundary between `handoff` and `catch-up`.
2. **`DeadInternetStudios/100x-engineer-skill`** (`b0a22784465d`) — `references/ship.md` covers automated delivery of own prototype branches, not third-party PR takeover or stale-thread triage. Not applicable.
3. **`obra/superpowers`** (`522986dabe61`) — no PR takeover or stale-thread catch-up skill. Not applicable.
4. **`addyosmani/agent-skills`** (`57d90c8b288b`) — `shipping-and-launch` covers release checklists and launch readiness, not PR takeover or stale-thread cleanup. Not applicable.
5. **`cursor/plugins`** (`21fd23b108e6`) — `poteto-mode/playbooks/babysit.md` enforces read-only/conflict-report discipline and drift sweeps on active stacks; `orchestrate/references/handoffs.md` covers subagent handoff envelopes. Informed clear handoff boundaries; no PR takeover or stale-thread DROP workflow.
6. **`DietrichGebert/ponytail`** (`c01848810e99`) — codebase design and audit skills. Not applicable.
7. **`mvanhorn/last30days-skill`** (`736e2ea715d5`) — web/social trend research tool. Not applicable.
8. **`anthropics/skills`** (`c82f95bc9d46`) — no PR takeover or catch-up skill; `skill-creator` conventions govern layout and progressive disclosure via `writing-for-agents`.
9. **`trailofbits/skills`** (`c8b882174a4a`) — security auditing and formal/testing plugins. Not applicable.
10. **`EveryInc/compound-engineering-plugin`** (`febc3805e2da`) — **Co-primary influence for `takeover`; boundary reference for `catch-up`.** `skills/ce-babysit-pr/references/takeover.md` independently converges on replacement-PR takeover with preserved original commits and contributor credit, and contributed three concrete safeguards: fetching from `refs/pull/<N>/head` (not a stale local ref), failing safe rather than opening an uncredited replacement, and **requiring explicit user confirmation before pushing a fork PR or any carried commit that modifies CI workflows or CI-executed code** (which would execute with repository secrets and bypass GitHub's fork-PR approval gate). `docs/guides/ce-handoff.md` confirmed keeping `handoff` focused on session snapshots distinct from `catch-up`.
11. **`garrytan/gstack`** (`f734b468a282`) — `modernize` previously informed `git-workflow/references/freshness.md` (conceptual conflicts, merge-commit rebase warning, `range-diff` hunk explanation); ship scripts are CLI-specific. No dedicated PR takeover or stale-thread DROP skill.
12. **`affaan-m/ECC`** (`9e53ecea6400`) — `commands/resume-session.md` reloads saved `~/.claude/session-data/` files, distinct from live-GitHub stale-thread Drop/Continue triage. Not applicable.
13. **`wshobson/agents`** (`ec7a90c03fcb`) — `on-call-handoff-patterns` covers operational incident shift handoffs, not Git/PR takeover or stale-thread triage. Not applicable.
14. **`nahid-sparktales/agent-dispatcher`** (`564c3f0e39d9`) — specialist role dispatcher. Not applicable.
15. **`humanlayer/skills`** (`4d69d20f6e9b`) — no takeover or catch-up skill. Not applicable.
16. **`testdouble/han`** (`46e5499d0769`) — `han-github/skills/post-code-review-to-pr` posts review comments via shell script; no PR takeover or stale-thread triage. Not applicable.
17. **`t3dotgg/tstack`** (`b4260d887cf2`) — **Primary influence** for `takeover`, `catch-up`, and all targeted updates to `babysit-pr`, `ship-it`, `code-review`, `pr-description`, and `git-workflow`. No upstream files or scripts are vendored.

## Limitations and evidence gaps

- **Verification tier:** Repository tooling and `watch_pr.py` unit tests will verify metadata, publication entries, local links, eval schemas, version sync, and helper behavior (`npm run check`, `python -m unittest`, `claude plugin validate . --strict`).
- **No live paired A/B eval run yet:** `takeover` and `catch-up` include scenario evals and trigger queries in their `evals/evals.json` files, but paired live model runs (with and without each skill, both-order blind judging) have not been executed. Trigger revisit: run paired behavioral evals via `skill-evolve` / `writing-for-agents` after real usage or before claiming measured behavioral lift.

## Outcome

1. Created `skills/engineering/takeover` (`SKILL.md`, `evals/evals.json`) and `skills/productivity/catch-up` (`SKILL.md`, `evals/evals.json`), their human-facing docs (`docs/engineering/takeover.md`, `docs/productivity/catch-up.md`), and publication entries in `README.md`, `skills/engineering/README.md`, `skills/productivity/README.md`, `docs/workflow.md`, and `.claude-plugin/plugin.json`.
2. Applied targeted updates to `babysit-pr` (`SKILL.md`, `references/WATCH.md`, `references/TRIAGE.md`, `references/RECOVERY.md`, `scripts/watch_pr.py`, `scripts/test_watch_pr.py`), `ship-it`, `code-review` (`references/COUNCIL.md`), `pr-description`, `git-workflow` (`SKILL.md`, `references/freshness.md`), and `handoff` (boundary routing), along with their corresponding docs.
3. Verification:
   - `npm run check`: 68/68 tests passed; repository validation passed (metadata, publication entries, evals, local links, version sync).
   - `python -m unittest discover -s skills/engineering/babysit-pr/scripts -p test_watch_pr.py -v`: 12/12 tests passed (including 5 new tests for transient `gh` retries, ruleset/protection required-check discovery with URL-encoded branch names, missing required checks, base-file overlap, and `--check-gates`).
   - `claude plugin validate . --strict`: discovers all 41 skills including `catch-up` and `takeover`, failing only on the two pre-existing warnings (`CLAUDE.md` at plugin root and `ICON_MISSING`).

## Follow-up: `last30days` scan on `catch-up skill` (2026-12-18)

A `last30days` v4.10.0 scan (Nov 17–Dec 17, 2026 across GitHub, Hacker News, partial Reddit/ArcticShift, and WebSearch supplements; raw capture saved at `~/Documents/Last30Days/catch-up-skill-raw-v3.md`) surfaced two complementary patterns in the community:

- **Active thread/PR triage** (`t3dotgg/tstack`, 4.9K stars) — drop obsolete work or rebase/modernize and brief.
- **Read-only git-and-planning-file recap** (`FlorianBruniaux/claude-code-ultimate-guide`, 7.7K stars, `examples/skills/catchup/SKILL.md`, and Claude Code `/clear` + `claude --from-pr` workflows) — inspect `git log`, working-tree diffs, and local planning files (`TASKS.md`, `spec.md`, `plan.md`, ADLC work items) with zero prior chat history and no mutations.
- **Fresh-context skepticism** (`r/PromptEngineering` / `r/ClaudeCode` discussions) — stale conversation reasoning biases an agent inspecting its own prior work, reinforcing that `catch-up` must treat earlier thread claims as untrusted history verified against live code and forge state.

Applied to `skills/productivity/catch-up` (`SKILL.md`, `evals/evals.json` eval #4, and `docs/productivity/catch-up.md`): added the **read-only recap** conditional mode (zero mutations, stops after the 15-second ELI5 brief with a recommended **DROP** or **CONTINUE** action), explicit inspection of local planning/continuity files verified against live code, and explicit `/clear` / zero-history resilience.

## Next action

Run paired behavioral evals for `takeover` and `catch-up` (with and without each skill, both-order blind judging) before claiming measured behavioral lift.
