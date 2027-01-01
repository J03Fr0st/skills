# Changelog

## 0.25.1

### Patch Changes

- [#118](https://github.com/J03Fr0st/skills/pull/118) [`45fb8c5`](https://github.com/J03Fr0st/skills/commit/45fb8c5177cf8b18e9e04651a50ced3aad9c5998) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Improve feature-feel reviews by separating feedback from readiness, testing interrupted actions, and scoping browser reaction measurements to the relevant element. Probe reports now omit control labels and IDs.

## 0.25.0

### Minor Changes

- [#116](https://github.com/J03Fr0st/skills/pull/116) [`217b1d2`](https://github.com/J03Fr0st/skills/commit/217b1d2d7341cb83d074118581a7c97da711eb69) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add `feature-feel`, a skill that judges and improves how a feature feels to use: it sets a feel target, uses the feature for a first time, a tenth time, and a bad day, logs measured moments against six qualities, removes friction before adding polish, and ends with a human check. Includes a browser probe for input reaction, layout movement, and lost focus. `product-research` and `feature-design` now route to it.

## 0.24.3

### Patch Changes

- [#110](https://github.com/J03Fr0st/skills/pull/110) [`eb91400`](https://github.com/J03Fr0st/skills/commit/eb9140004d07fc037de050b075ba4bd9107f1f86) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Strengthen `writing-for-humans` triggering for Microsoft Teams messages (including casual send/ping/reply/DM/channel requests and tool sends), route message requests directly to `references/MESSAGE-LAYOUT.md` without shortcut summaries, enforce the explicit empty line after greetings in Step 5, and add a Teams ping eval scenario.

## 0.24.2

### Patch Changes

- [#108](https://github.com/J03Fr0st/skills/pull/108) [`1fd81a7`](https://github.com/J03Fr0st/skills/commit/1fd81a710f4da8f2d494699af53a93d9948736ae) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Update `writing-for-humans` editorial lenses, evals, and documentation from the December 2026 `Wikipedia:Signs of AI writing` field guide (including superficial `-ing` analyses, vague `associated with` phrasing, corrective hedging disclaimers, copula avoidance, reversed `Y rather than X` pivots, production residue, punctuation flattening, and human-syntax false-positive safeguards).

## 0.24.1

### Patch Changes

- [#105](https://github.com/J03Fr0st/skills/pull/105) [`1fcef5d`](https://github.com/J03Fr0st/skills/commit/1fcef5df14b62331e17ffd49c93fca134b236ef1) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Keep skill references within the published library. Describe research and evaluation steps directly when no bundled skill covers them.

## 0.24.0

### Minor Changes

- [#104](https://github.com/J03Fr0st/skills/pull/104) [`fb5b2bf`](https://github.com/J03Fr0st/skills/commit/fb5b2bf50db2378f92931bc99ec63910fa6f1459) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add the `takeover` and `catch-up` skills from the `t3dotgg/tstack` review (co-informed by `EveryInc/compound-engineering-plugin` and a `last30days` community scan), and apply targeted updates to `babysit-pr` (including `watch_pr.py` `--check-gates` and transient retries), `ship-it` (WIP-on-pushback and bounded cross-model review-fix loops), `code-review` (native cross-provider council delegation), `pr-description` (GraphQL-to-REST fallback), `git-workflow`, and `handoff`.

## 0.23.0

### Minor Changes

- [#102](https://github.com/J03Fr0st/skills/pull/102) [`2c83a06`](https://github.com/J03Fr0st/skills/commit/2c83a0643db689e655c089025120977dd2ea75a3) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Use one combined ADLC review for standard features, add an intent review for complex work, and preserve separate approvals for high-risk and existing staged work.

## 0.22.0

### Minor Changes

- [#97](https://github.com/J03Fr0st/skills/pull/97) [`488e7b7`](https://github.com/J03Fr0st/skills/commit/488e7b79328b146413aab8eab5af825078f52b46) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add two new skills (`reframe` and `accessibility-engineering`) and apply Tier 1 and Tier 2 updates across 24 existing skills from the 2026-12-09 preferred source repositories sweep:
  
  - **`reframe` (new):** upfront vague-problem disambiguation, ranked canonical lexicon tied to quoted user wording with prompt unlocks and verified primary links, neighboring-field analogies with explicit break points, blind spots, and rewritten framing.
  - **`accessibility-engineering` (new):** WCAG 2.2 AA audit and remediation workflow with a WCAG 2.2 checklist (`24x24` AA vs `44x44` AAA touch targets, focus not obscured, dragging alternatives, redundant entry, accessible auth), tool-failure vs. clean-pass honesty, SC-mapped findings separated from recommendations, and explicit `manual-required` assistive-technology reporting.
  - **Tier 1 updates:** `writing-for-agents`, `skill-evolve`, `formal-verification`, `code-review`, `security-review`, `verification-before-completion`, and `handoff` (code-over-prose & harness auditing, prose read-back, Leak F / ITT / negative-control / ablation eval rigor, `skills.sh` scanner hygiene, Lean/TLA+/Z3/Kani vacuity checks, guard-loosening human escalation, OWASP 2025 / SSRF TOCTOU / untrusted-repo security hygiene, baseline spread floor & evidence-tiered measurement labels, handoff timestamps & reversals).
  - **Tier 2 refinements:** targeted low-bloat updates across `diagnosing-bugs`, `grilling`, `orchestrate`, `git-workflow`, `babysit-pr`, `ship-it`, `pr-description`, `compound-learnings`, `codebase-design`, `coding-standards`, `research`, `product-research`, `feature-design`, `adlc-spec`, `adlc-plan`, `planning-and-task-breakdown`, `implement`, `prototype`, `tdd`, and `pr-images`.

## 0.21.0

### Minor Changes

- [#96](https://github.com/J03Fr0st/skills/pull/96) [`bc609f0`](https://github.com/J03Fr0st/skills/commit/bc609f03816b089dfd97d73cc358e879eeba948f) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - `formal-verification` now bundles two dependency-free Node scripts that agents copy into a project:
  
  - **`explicit-state-checker.mjs`:** runs a model over the project's real pure functions, visits every reachable state, and reports guard and refusal mismatches, failed postconditions and invariants, input mutation, deadlocks, never-enabled actions, and liveness under strong or no fairness, each with the shortest steps. Runs that hit a limit report `bounded` and leave liveness undecided.
  - **`check-ledger.mjs`:** lists `verify/ledger.tsv` rows whose covered code changed since their sync commit or content hash, or that lack red evidence, without editing the ledger.
  
  The reference now documents the model spec format with a worked example and the ledger file format.

## 0.20.0

### Minor Changes

- [#94](https://github.com/J03Fr0st/skills/pull/94) [`c9dbdc6`](https://github.com/J03Fr0st/skills/commit/c9dbdc6e973319fe5762b19f6d17091e8a84c1b8) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add the `formal-verification` engineering skill and apply targeted updates from reviewing `DeadInternetStudios/100x-engineer-skill`:
  
  - **`formal-verification` (new):** six-property specification (state, transitions, preconditions with refusal semantics, postconditions with field pinning, invariants, liveness), formal tool ladder (dependency-free explicit-state model checking, `property-based-testing`, TLA+/Alloy/Apalache, Kani/Dafny/Lean/Frama-C), seam and system-model composition, single-edit mutation strength checks, honest proof levels (`exhaustive`, `bounded`, `sampled`), and stale-verification drift upkeep.
  - **`verification-before-completion`:** proof-level honesty, unviewed-screenshot honesty, and blind A/B eval hygiene (both-order judging with flip rates, leak scrubbing, calibration controls, honest denominators).
  - **`code-review`:** suspicion-first probing and clean-pass rechecking for same-model deep passes, steelman-before-rejection in candidate validation, and ran-model plus non-empty output checks in `council`.
  - **`property-based-testing` & `implement`:** route formal state-space/liveness verification to `formal-verification`; add refusal-contract/field-pinning checks for stateful property models and an explicit untrusted-data boundary in `implement`.
  - **`skill-evolve` & `writing-for-agents`:** order-swap blind judging, label/marker scrubbing, and known-bad plus identical judge controls.
  - **`grilling`:** one-line tangent parking and concrete default restatement on uncertain replies.

## 0.19.0

### Minor Changes

- [#89](https://github.com/J03Fr0st/skills/pull/89) [`22dfaf5`](https://github.com/J03Fr0st/skills/commit/22dfaf50162d708f6790cce411f4f7c7c1537f2d) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - New `meeting-summary` skill in the `productivity` bucket. It turns transcripts, captions, notes, chat logs, Teams meetings, or recordings into a record of decisions, action items with owners and due dates, open questions, and disagreements. Each item cites a location in the source:
  
  - Owners and dates appear only when the source states them; otherwise they read `unassigned` or `not stated`.
  - Hedged ideas stay proposals.
  - A script confirms every quote appears word for word in the source.
  
  References cover Teams transcript retrieval through the Microsoft 365 connector and Microsoft Graph, and turning a video into a transcript plus slide screenshots. Tickets and recaps are drafted for confirmation, never created automatically.

## 0.18.0

### Minor Changes

- [#86](https://github.com/J03Fr0st/skills/pull/86) [`d69a961`](https://github.com/J03Fr0st/skills/commit/d69a9618ec93fccfb7c46b2c56b40c9ebd7999b5) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - New `feature-design` skill in the `product` bucket. It designs a new feature before it is built: grounding the request in the current product, grading the problem's evidence (calling `product-research` when needed), weighing options, and specifying the user flow, per-screen states, feedback and recovery, wording, accessibility, and permissions. It ends with a first release, non-goals, a success measure with a guardrail, acceptance criteria that can fail, and open questions with owners, in a design doc sized to the feature.

- [#86](https://github.com/J03Fr0st/skills/pull/86) [`d69a961`](https://github.com/J03Fr0st/skills/commit/d69a9618ec93fccfb7c46b2c56b40c9ebd7999b5) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - New `product-research` skill in a `product` bucket. It researches what already exists for a product idea, compares competitors and substitutes, builds customer-evidence themes, and reviews interfaces, competitor flows, and feature plans against UX practice. Every claim is graded by provenance, and the result is a decision brief with a flip condition and the cheapest next check. Outward-facing steps such as interviews, trial sign-ups, and published comparisons are drafted for the user rather than performed. `research` now routes product, market, customer, and UX questions to it.

## 0.17.0

### Minor Changes

- [#84](https://github.com/J03Fr0st/skills/pull/84) [`986080e`](https://github.com/J03Fr0st/skills/commit/986080e050199997710b4304c2ed815078f476e7) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - `orchestrate` now keeps work with the root by default and delegates only for a fresh, discardable context (parallel work or context-heavy reading), an independent review or check, or a user or repository requirement. Slices are split by context rather than role, so chained steps that consume each other's output go to one worker; dependent workers receive artifacts ahead of reports; and the worker contract gains a shared return shape.

## 0.16.0

### Minor Changes

- [#82](https://github.com/J03Fr0st/skills/pull/82) [`56d36c1`](https://github.com/J03Fr0st/skills/commit/56d36c1be3e0e85700c00ecb0c77210c10d422c4) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - `code-review` gains a fourth level, `council`: a deep review plus independent read-only passes from the other model families (Codex, Gemini or Antigravity, Claude) run through `scripts/council.mjs`. External candidates are validated by the host before they are reported, repository rules against sending code to external AI services are honoured, and the review scope reports each reviewer's status in a Council line.

## 0.15.2

### Patch Changes

- [#80](https://github.com/J03Fr0st/skills/pull/80) [`3c640ee`](https://github.com/J03Fr0st/skills/commit/3c640eea45d44bf35f2823bc8da5985b71549989) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - `writing-for-humans` now places Teams `@mentions` inline inside the greeting using the person's first name (with matching `mentionText` and full `displayName` metadata), forbids trailing mentions or names at the bottom of chat messages, and falls back to a plain first-name greeting when a Teams wrapper or MCP tool can only append mentions to the end of the body.

## 0.15.1

### Patch Changes

- [#78](https://github.com/J03Fr0st/skills/pull/78) [`f9e3f96`](https://github.com/J03Fr0st/skills/commit/f9e3f96cbf4774afbf1820f05c27188cdb980b92) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Apply per-skill enhancements across all 33 skills, supporting scripts, eval
  suites, and repository validation: add `verify-chain.mjs` and tighten
  `content-hash.mjs` in `adlc-gate`, harden `check_preservation.py`,
  `check_html.py`, `watch_pr.py`, `git-kit.mjs`, and `install-agents.mjs`,
  extract `MESSAGE-LAYOUT.md` in `writing-for-humans`, resolve guidance gaps
  and contradictions across all 33 skills, add checkable `expectations` to every
  skill's `evals/evals.json`, and enforce non-empty `expectations` in
  `scripts/validate-repo.mjs`.

## 0.15.0

### Minor Changes

- [#71](https://github.com/J03Fr0st/skills/pull/71) [`b1ec751`](https://github.com/J03Fr0st/skills/commit/b1ec751f34178f67b67604a4d522df20b486bbc8) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - `writing-for-humans` now sets the bold ask alone on its line, in each target's own bold syntax, with each context line directly under it, opens list items with bold labels, writes an explicit empty line after the greeting, and before an email's sign-off, in emails, Teams, and Slack, and @mentions the person who acts with the markup and metadata Teams and Slack need, or as plain `@Name` for the author to retype in Outlook.

## 0.14.0

### Minor Changes

- [#74](https://github.com/J03Fr0st/skills/pull/74) [`845b4c0`](https://github.com/J03Fr0st/skills/commit/845b4c0a43713b6077fc3e9ecf32e99fdd65aa19) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add the `pr-images` skill: capture, privacy-check, and attach before/after screenshots to GitHub PRs, issues, and comments with `gh --attach`, retake them after later commits, and say why when no upload path exists. `pr-description` and `babysit-pr` now hand screenshot work to it.

## 0.13.1

### Patch Changes

- [#72](https://github.com/J03Fr0st/skills/pull/72) [`c401482`](https://github.com/J03Fr0st/skills/commit/c401482255af6dfd46d89fdea7e41ee5f2f63546) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Fold the 2026-11 source-repository sweep into 29 skills: root-cause and
  always-on-signal rules in `diagnosing-bugs`, a revert arm and eval checks in
  `verification-before-completion`, consequence-based review depth and race
  checks in `code-review`, fresh-context workers and capped fix loops in
  `orchestrate`, a one-pull-request default and an evidence gate in
  `planning-and-task-breakdown`, and smaller updates across the engineering,
  ADLC, productivity, and authoring skills.

## 0.13.0

### Minor Changes

- [#69](https://github.com/J03Fr0st/skills/pull/69) [`1921a02`](https://github.com/J03Fr0st/skills/commit/1921a0274c236a7c3b56be1c3d54386423b21357) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add the `sprint-planning` skill: plan a team sprint with a goal, measured capacity, stories and timeboxed spikes, and Fibonacci points anchored to reference stories and sized by done-cost for AI-assisted teams.

## 0.12.0

### Minor Changes

- [#67](https://github.com/J03Fr0st/skills/pull/67) [`c85a60b`](https://github.com/J03Fr0st/skills/commit/c85a60b7163b1676d882d723db2dab47579f7fb6) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - `writing-for-humans` now separates every paragraph and list with a blank line
  while keeping one thought in one paragraph, and gives chat, email, status
  updates, documentation and reports, and announcements their own shape. Chat
  messages such as Teams and Slack end on the ask or the last fact with no
  sign-off or signature; email keeps its sign-off.

## 0.11.0

### Minor Changes

- [#65](https://github.com/J03Fr0st/skills/pull/65) [`b266cc7`](https://github.com/J03Fr0st/skills/commit/b266cc7af23bedbc24bbed4cde57bf223b432777) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - `babysit-pr` now keeps the branch up to date: when the base moves ahead, it
  merges the base into the branch as a new commit, verifies it and pushes
  normally, without rebasing or force-pushing. Asking it to babysit a PR now
  authorizes the final merge once required checks and approvals are in. It never
  approves the PR itself. Say you will merge, or ask to stop at merge-ready, to
  withhold the merge.

## 0.10.0

### Minor Changes

- [#63](https://github.com/J03Fr0st/skills/pull/63) [`093237b`](https://github.com/J03Fr0st/skills/commit/093237b3cf20b4fbf1177eb64afc4978c331350d) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - `git-workflow` can now split a one-way-door PR (expand/contract). It finds the
  steps a revert cannot undo, such as a destructive migration or a removed
  contract. Everything else goes into a reversible expand PR behind a feature
  flag that is off by default, verified with the flag off and on. The
  irreversible steps go into a contract PR stacked on top, which waits until the
  expand PR has been observed in production.

## 0.9.0

### Minor Changes

- [#61](https://github.com/J03Fr0st/skills/pull/61) [`9560abf`](https://github.com/J03Fr0st/skills/commit/9560abfe7ac66ada990ef06985618cfa59d99fb8) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - `git-workflow` now checks branch freshness. Asked whether a branch is up to
  date or its fixes already landed in an incoming PR, it finds where each commit
  went, including squash merges, and what landing the branch would still change.
  It then gives a verdict (current, partial, landed, superseded, or rework)
  before syncing, so it does not rebase work that is already on the base or
  bring back something the base removed.

## 0.8.0

### Minor Changes

- [#59](https://github.com/J03Fr0st/skills/pull/59) [`d4dd743`](https://github.com/J03Fr0st/skills/commit/d4dd743fdd2d81b04b75517f05d9638b8529c908) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add `skill-evolve`, which turns evidence from real sessions into candidate
  skill edits. Each candidate is run against a snapshot of the current skill,
  including a case rebuilt from the original failure, and is kept only when it
  wins without regressing. Nothing is applied until the user approves it.

## 0.7.0

### Minor Changes

- [#57](https://github.com/J03Fr0st/skills/pull/57) [`0282467`](https://github.com/J03Fr0st/skills/commit/028246752eac74a7a36041bb4606fc8bde14aaa1) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - `writing-for-humans` now lays out chat messages and emails for scanning: greeting and sign-off on their own lines, the ask in its own paragraph, short one-idea paragraphs, and three or more parallel facts as a list, mapped to HTML or plain text for the target. Dense message paragraphs are a named shape problem, the final check covers layout, and a new eval covers a condensed Teams approval request.

## 0.6.0

### Minor Changes

- [#55](https://github.com/J03Fr0st/skills/pull/55) [`6e3b976`](https://github.com/J03Fr0st/skills/commit/6e3b976c9e31bcdf004bb0521c45b66481f3736c) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - `babysit-pr` now has explicit stop conditions. Without a user deadline a run
  is capped at 5 repair waves and 8 hours of active watch time, kept across
  resumes. A fix that keeps coming back on later heads is parked as
  non-convergence, five consecutive failed GitHub reads pause the run, and
  product, design, architecture, security, auth, billing, data and migration
  feedback is escalated by name. Replies are marked as automated; reviews, draft
  and open state, and threads other people joined are left alone; hooks always
  run and pushed commits are not amended. The final report leads with a status
  line and states budget use and dismissed findings. The watcher skips
  unsubmitted pending reviews, and behavior-changing repairs refresh the PR
  description through `pr-description`. When several reviewers have commented,
  `references/TRIAGE.md` sorts the feedback. It drops bot noise, merges duplicate
  findings across bots, takes human comments first, gives each finding a Fix,
  Dismiss or Escalate outcome, and keeps a ledger so no comment is handled
  twice.

- [#55](https://github.com/J03Fr0st/skills/pull/55) [`6e3b976`](https://github.com/J03Fr0st/skills/commit/6e3b976c9e31bcdf004bb0521c45b66481f3736c) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - pr-description: refresh an open PR's title and body after material follow-up commits; let changes with no runtime behavior skip before/after evidence and ban pasted logs; add screenshot integrity, privacy, and one-way-when-unsure door rules; cut diff-restating and agent-process wording; add a breaking contract example and a stricter closing-keyword rule.

## 0.5.1

### Patch Changes

- [#50](https://github.com/J03Fr0st/skills/pull/50) [`589278b`](https://github.com/J03Fr0st/skills/commit/589278bbcf87f940be1e6c93cb4a0843fc0c30af) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Remove duplicated guidance between skills: `tdd` now points to `property-based-testing` for property design instead of restating it, and `code-review` and `coding-standards` defer to `codebase-design` for the KISS -> YAGNI -> DRY sequence. `scripts/list-skills.sh` now lists only `skills/`, ignoring stale worktree copies.

## 0.5.0

### Minor Changes

- [#48](https://github.com/J03Fr0st/skills/pull/48) [`1b38fcf`](https://github.com/J03Fr0st/skills/commit/1b38fcff8517cabdc71b1b54f168b8f8ff4b1d2b) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - `pr-description` now writes PR bodies as a brief summary with the smallest
  useful visual (pseudocode, a call, component, or file tree, Mermaid, or a diff
  sketch), before/after evidence, optional review notes, and a merge-danger
  section with separate door and blast-radius fields. Adapted from Matt Pocock's
  `pr` skill and Dex Horthy's `show-me`. Repository PR templates stay
  authoritative.

## 0.4.0

### Minor Changes

- [#46](https://github.com/J03Fr0st/skills/pull/46) [`4ffeb90`](https://github.com/J03Fr0st/skills/commit/4ffeb90f9943dff771d329ce736f49ec75045490) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Split `git-workflow` into three model-invoked skills so each request type
  triggers on its own:
  
  - `pr-description` writes PR titles and bodies from the final diff, closing with
    a merge-danger line.
  - `git-worktrees` owns selecting, preparing, retiring, and recovering isolated
    checkouts.
  - `git-workflow` keeps commits, branches, rebases, stacks, backports, local
    integration, policy, and recovery. Merging a PR on its forge now belongs only
    to `babysit-pr`.
  
  `git-kit.mjs` drops the `pr-context` command and PR templates; `pr-description`
  uses plain Git commands and its own assets instead.

## 0.3.1

### Patch Changes

- [#43](https://github.com/J03Fr0st/skills/pull/43) [`e6257aa`](https://github.com/J03Fr0st/skills/commit/e6257aaf1e6504291eacb61aa1d1dec397c07e29) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Make `git-workflow` trigger on everyday PR requests. Its description now names the words people use ("create/open/raise a PR", `gh pr create`, commit, push) and tells the agent to load it before writing any PR title or body, so harness PR defaults no longer replace the skill's title and description rules. `ship-it` now routes plain "create a PR" requests to `git-workflow`, and two trigger evals were added.

## 0.3.0

### Minor Changes

- [#28](https://github.com/J03Fr0st/skills/pull/28) [`6e7c084`](https://github.com/J03Fr0st/skills/commit/6e7c08458882a8b99f23b27827f130b30e039d44) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Strengthen `tdd` with guidance from all preferred source repositories: property-test selection, compile-then-runtime red for typed languages, surprising-red triage, reporting every observed failure, a "testing addressed" gate, risk-based slice selection, plan input handled as data, and a new test-quality reference with two added evals.

## 0.2.2

### Patch Changes

- [#31](https://github.com/J03Fr0st/skills/pull/31) [`4ad305f`](https://github.com/J03Fr0st/skills/commit/4ad305fb0e60639742067e98c125d82b864943e0) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Fold selected Cursor pstack principles into existing skills:
  
  - `coding-standards` adds a Types rule: tagged unions, exhaustive handling, branded identifiers, and schema-derived types.
  - `codebase-design` flags scattered domain conditionals and phase-named modules, and deletes internal-only legacy shapes in the same change as the caller migration.
  - `implement` routes repeated mechanical changes through a rerunnable codemod kept in the diff.
  - `writing-for-agents` promotes repeatedly restated rules into checks.

## 0.2.1

### Patch Changes

- [#38](https://github.com/J03Fr0st/skills/pull/38) [`c6a7335`](https://github.com/J03Fr0st/skills/commit/c6a73358417a07c103025b29293908f11bef90e0) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Strengthen the five ADLC skills with a shared portable content-hash helper,
  full upstream approval-chain checks, revision-bound decisions and delivery
  evidence, explicit conditional approval handling, and declared delivery endpoints.
  Preserve existing authorization and progress across turns and plan revisions;
  add regression checks and scenario fixtures for the lifecycle boundaries.

- [#40](https://github.com/J03Fr0st/skills/pull/40) [`45dc9ee`](https://github.com/J03Fr0st/skills/commit/45dc9eeac03b14730b4364d02db4105c031a6b9b) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Fold the 2026-10 source-repository sweep into eight engineering skills:
  structural prevention for recurring root causes in `diagnosing-bugs`, a
  "build what was asked" rule in `implement`, agent-proof design red flags in
  `codebase-design`, a ranked mechanism ladder in `compound-learnings`, a test
  value bar in `tdd` and `code-review`, file-based worker results in
  `orchestrate`, and a measured-claims reference in
  `verification-before-completion`.

## 0.2.0

### Minor Changes

- [#30](https://github.com/J03Fr0st/skills/pull/30) [`62dece2`](https://github.com/J03Fr0st/skills/commit/62dece20175d79e9d052329c5d7cd478b244e18f) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add the user-invoked ADLC (agentic development lifecycle) suite:

  - `adlc-intent` interviews the human and records problem, outcome, non-goals, and success signal in `intent.md`.
  - `adlc-spec` turns approved intent into observable behavior and numbered acceptance criteria in `spec.md`.
  - `adlc-plan` composes `planning-and-task-breakdown` and adds acceptance coverage, separate verifiers, and rollback in `plan.md`.
  - `adlc-gate` self-checks exit criteria and records a named human decision against the artifact's content hash, so any later edit makes the approval stale.
  - `adlc-flow` routes work from its evidenced stage to the next command or the existing engineering delivery skills.

- [#9](https://github.com/J03Fr0st/skills/pull/9) [`c4da30c`](https://github.com/J03Fr0st/skills/commit/c4da30cfe228961a15ec5f6a7651419dee809e2d) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add the `code-review` skill with quick, standard, and deep levels. Standard is
  a bounded single-reviewer default; deep review adds independent defects,
  specification, and standards/architecture passes plus evidence-based candidate
  validation. All levels share a defect-first finding gate, merge-base scope,
  repository-rule awareness, and concise findings-first output.

- [#18](https://github.com/J03Fr0st/skills/pull/18) [`7405922`](https://github.com/J03Fr0st/skills/commit/7405922c950b68942ba09d04add24b46cc85adeb) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add coding-standards with a project-first shared baseline, conditional backend
  and frontend references, documentation, and paired evaluation scenarios.

- [`bd4a7b5`](https://github.com/J03Fr0st/skills/commit/bd4a7b56db0effb22c131e5121ca7a6e20db3a86) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add four composable engineering execution skills:

  - `implement` coordinates authorized repository changes while preserving dirty state and external-action boundaries.
  - `tdd` requires observable red, green, and refactor evidence with bounded, explicit exceptions.
  - `diagnosing-bugs` separates read-only root-cause investigation from later remediation.
  - `verification-before-completion` maps final claims to fresh, scope-matched evidence and honest terminal states.

  The suite includes revision-pinned research, adversarial eval cases, human-facing documentation, review handoffs, and plugin publication metadata.

- [`bd4a7b5`](https://github.com/J03Fr0st/skills/commit/bd4a7b56db0effb22c131e5121ca7a6e20db3a86) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add `grilling`, a model-invoked productivity skill for dependency-aware, live stress-testing of consequential plans, decisions, and ideas.

- [#32](https://github.com/J03Fr0st/skills/pull/32) [`041a04f`](https://github.com/J03Fr0st/skills/commit/041a04f677912e95aa0b6479b78ba9b54ca2d851) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add ship-it to coordinate finished changes through review, verification, PR publication and the requested delivery endpoint using existing workflow skills.

- [`bd4a7b5`](https://github.com/J03Fr0st/skills/commit/bd4a7b56db0effb22c131e5121ca7a6e20db3a86) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add a scoped, behavior-preserving simplify skill with contract checks, runnable
  evaluation fixtures, documentation, and implementation/design routing.

- [#34](https://github.com/J03Fr0st/skills/pull/34) [`f659326`](https://github.com/J03Fr0st/skills/commit/f659326d8f56f804f26a8afc8ac476cdd07c167d) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add compound-learnings and property-based-testing skills, and fold findings from
  the 2026-09 preferred-source sweep into code-review, git-workflow,
  verification-before-completion, tdd, security-review, orchestrate, planning,
  research, and ADLC skills. link-skills.sh no longer deletes directories it did
  not create.

- [`bd4a7b5`](https://github.com/J03Fr0st/skills/commit/bd4a7b56db0effb22c131e5121ca7a6e20db3a86) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add planning-and-task-breakdown, research, security-review, prototype, and handoff.
  Connect their ownership boundaries to implementation, document
  the workflow, and add focused blast-radius and project-verification guidance.

- [`82e32e8`](https://github.com/J03Fr0st/skills/commit/82e32e89e5151fdefda11c3dc934905bd1123ed9) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add babysit-pr with a resumable GitHub watch loop, explicit completion endpoints, and scoped recovery guidance.

- [`78c22f7`](https://github.com/J03Fr0st/skills/commit/78c22f77130d30f3ad79361d80bb4b7b5e77c79f) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add the `codebase-design` skill for designing cohesive modules and explicit relationships. It expands the deep-module vocabulary with evidence-gated DRY, KISS, and YAGNI guidance, dependency direction, communication contracts, SOLID trade-offs, distributed reliability, seam-aligned testing, production evidence, architecture enforcement, and progressive deepening and alternative-design workflows.

- [#29](https://github.com/J03Fr0st/skills/pull/29) [`e1af4df`](https://github.com/J03Fr0st/skills/commit/e1af4df870ac789e8840989f6dfd2a5617adc8d2) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add git-workflow for repository-aware branching, worktree lifecycle, PR titles and descriptions, and verified integration.

  Include policy decisions, common recipes, recovery, PR examples, integration pitfalls, environment setup, and scenario/mechanics evaluations.

  Provide directly runnable Git context helpers and PR/commit draft templates with exclusive file creation.

- [#30](https://github.com/J03Fr0st/skills/pull/30) [`62dece2`](https://github.com/J03Fr0st/skills/commit/62dece20175d79e9d052329c5d7cd478b244e18f) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add a portable orchestrate skill for native Codex and Claude Code subagents,
  with bounded assignments, recovery of interrupted writers, and verification
  of integrated results.

  Bundle five native roles for each host, register the Claude plugin agents,
  and provide a conflict-safe project installer for standalone setup.

  Make role-specific skill loading explicit and allow Claude agents to invoke
  skills while retaining their existing tool and ownership boundaries.

- [#11](https://github.com/J03Fr0st/skills/pull/11) [`5f82174`](https://github.com/J03Fr0st/skills/commit/5f82174f4f41a2e636a67ae11ca9fbba5c47f596) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add the `writing-for-agents` skill for the documents agents consume: skills,
  `AGENTS.md`, `CLAUDE.md`, and reference files reached by a pointer. It carries
  the two-loads model, context pointers, the information hierarchy, completion
  criteria, leading words, and a pruning discipline in the body, with three
  branch references for skill mechanics, instruction files, and verification.

  The skill merges three upstream lines of work and resolves where they conflict.
  Descriptions open with bounded identity, list trigger branches pushily, and never
  summarize the process, which reconciles the shortcut evidence against the
  undertriggering evidence. Verification is a proportionate tier rather than a
  universal baseline requirement, with a discipline document still gated on a
  documented baseline failure before it ships.

- [#8](https://github.com/J03Fr0st/skills/pull/8) [`7ecaaf3`](https://github.com/J03Fr0st/skills/commit/7ecaaf39b827cd2dc91711c8c32598999e76deb7) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add the `writing-for-humans` skill for clear, specific, genre-aware prose with
  separate writing, diagnosis, editing, rewriting, and sample-grounded voice
  modes. It includes meaning-preservation guardrails, false-positive-aware
  editorial lenses, a deterministic literal and Markdown-structure checker, and
  evaluation cases for accuracy, restraint, cleanup, voice transfer, and
  leaving a sound draft alone.

### Patch Changes

- [#33](https://github.com/J03Fr0st/skills/pull/33) [`e0f63b5`](https://github.com/J03Fr0st/skills/commit/e0f63b5df6db134338b1b34c652f72309efe1be4) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Route quick explanations and known-cause fixes away from the full `diagnosing-bugs` investigation while preserving the evidence-led workflow for unresolved causes.

- [#36](https://github.com/J03Fr0st/skills/pull/36) [`a5bcb88`](https://github.com/J03Fr0st/skills/commit/a5bcb884f1aa322e90ed4acb544e8b0b3c4ea2d0) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Teach `orchestrate` to track changes across parallel writers. In Claude Code, a concurrent writer gets an isolated worktree only when that worktree's base contains the slice's prerequisites. The root records each writer's change set and integrates change sets one at a time with checks after each. Slice state and evidence go to the plan's delivery record, such as an ADLC `progress.md`.

- [#35](https://github.com/J03Fr0st/skills/pull/35) [`7b74173`](https://github.com/J03Fr0st/skills/commit/7b7417333b8fc39e51faef232b9b7759d57d8f8d) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Refine the ADLC suite from its first field use. Add a living `progress.md` delivery record that `adlc-flow` routes from, and add `/adlc-gate slice <id>` for sign-offs during delivery. Open items now carry a `decide by` stage. Spec and plan gates require the human to reply to the draft, and plan approvals list each decision the plan makes. Gates show ready-to-send decision lines, allow an opt-in sole approver, and describe commit attestation accurately. The hash now has a PowerShell equivalent and an LF `.gitattributes` rule, and intent interviews record the problem and why-now in the human's own words.

- [#19](https://github.com/J03Fr0st/skills/pull/19) [`9970739`](https://github.com/J03Fr0st/skills/commit/9970739dd3e8720ce3ee2b31ef5ac6a6a4199bc6) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Synchronize plugin metadata during releases and add repository validation,
  cross-platform checks, dependency maintenance, and contribution guidance.

## 0.1.0

### Minor Changes

- [`4750653`](https://github.com/J03Fr0st/skills/commit/4750653426f4dfa0decf57e330efcbe6838c3f2d) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add the `html-writeup` skill: deliver findings as a single self-contained HTML document — prose at a readable measure, plus tables, diagrams, code, callouts and stat rows — then verify it in a real browser before handing it over.

  - Document shell using `color-scheme: light dark` with `light-dark()` tokens, a measure-based grid with a wide-escape column for tables and diagrams, fluid `clamp()` type, and print rules.
  - Component vocabulary: callouts, tables, stat rows, code blocks, badges, collapsible detail, footnotes, contents.
  - Mermaid loaded through an import map pinned to an exact version, with optional SRI `integrity`.
  - A craft reference covering hierarchy dimensions, tight-then-generous rhythm, restraint, and writing — headings state their conclusion so the argument survives skimming.
  - Space-aware navigation: contents list, sticky scrollspy rail, or ARIA tabs, chosen by measured page length and by whether sections are read in sequence or instead of each other. Tabs are a progressive upgrade over plain sections, so diagrams size themselves before any panel is hidden, printing shows every panel, and deep links open the right tab.
  - Verification step covering both silent failure modes — a syntax error card and raw diagram source left by a blocked module — plus overflow, heading order, and a squint test on the rendered page.

- [`0ba158a`](https://github.com/J03Fr0st/skills/commit/0ba158a1bdc16c2217f6bffe357c755ebb05ba8e) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Add Codex metadata alongside each skill's Claude Code frontmatter so the set works in both harnesses without generated copies.

  - Add an `agents/openai.yaml` beside every `SKILL.md` with Codex UI metadata (`interface.display_name`, `interface.short_description`).
  - Mark every user-invoked skill with `policy.allow_implicit_invocation: false`, the Codex analog of `disable-model-invocation: true`, so Codex excludes it from implicit invocation while explicit `$skill` invocation still works.
  - Document the dual-harness invocation model in `.agents/invocation.md`, `CLAUDE.md`, and the promoted-bucket READMEs.
  - Add `AGENTS.md` as a symlink to `CLAUDE.md` so Codex reads the same repo instructions.

### Patch Changes

- [`5ec3e33`](https://github.com/J03Fr0st/skills/commit/5ec3e33e6b445baa995aa5d490cfdee44dcf92e8) Thanks [@J03Fr0st](https://github.com/J03Fr0st)! - Pin the transitive `js-yaml` dependency branches used by Changesets to patched,
  major-compatible releases.

All notable changes to this skills library will be documented here.
