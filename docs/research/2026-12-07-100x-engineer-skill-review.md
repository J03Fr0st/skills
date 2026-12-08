# `DeadInternetStudios/100x-engineer-skill` review and `formal-verification` skill research

## Freshness fingerprint

Retrieved 2026-12-07.

| Source | Revision | Monitored paths |
| --- | --- | --- |
| [`mattpocock/skills`](https://github.com/mattpocock/skills) | `3e16bfae7f88` | `skills/engineering/domain-modeling/`, `skills/engineering/to-spec/` |
| [`DeadInternetStudios/100x-engineer-skill`](https://github.com/DeadInternetStudios/100x-engineer-skill) | `c14a9a6d9400` | `README.md`, `docs/design.md`, `docs/verification.md`, `evals/PROTOCOL.md`, `skills/100x/`, `skills/100x-*/`, `standalone/prove-it/` |
| [`obra/superpowers`](https://github.com/obra/superpowers) | `22f0b463e7a5` | `skills/verification-before-completion/` |
| [`addyosmani/agent-skills`](https://github.com/addyosmani/agent-skills) | `57d90c8b288b` | `skills/spec-driven-development/` |
| [`cursor/plugins`](https://github.com/cursor/plugins) | `ab87fbc2134c` | `pstack/skills/create-formal-verification-skill/`, `pstack/skills/maintain-formal-verification-skill/` |
| [`DietrichGebert/ponytail`](https://github.com/DietrichGebert/ponytail) | `ebd8654c2c62` | `skills/` |
| [`mvanhorn/last30days-skill`](https://github.com/mvanhorn/last30days-skill) | `f9dadcaf1797` | repository tree |
| [`anthropics/skills`](https://github.com/anthropics/skills) | `c82f95bc9d46` | `skills/` |
| [`trailofbits/skills`](https://github.com/trailofbits/skills) | `149d7b21f406` | `plugins/mutation-testing/`, `plugins/property-based-testing/`, `plugins/spec-to-code-compliance/`, `plugins/writing-lean-proofs/` |
| [`EveryInc/compound-engineering-plugin`](https://github.com/EveryInc/compound-engineering-plugin) | `fc5b828b43fb` | `skills/` |
| [`garrytan/gstack`](https://github.com/garrytan/gstack) | `3e35b589fae2` | `spec/`, `benchmark-models/` |
| [`affaan-m/ECC`](https://github.com/affaan-m/ECC/tree/main/skills) | `4adeee6732a1` | `skills/verification-loop/`, `skills/council-multi-model/` |
| [`wshobson/agents`](https://github.com/wshobson/agents) | `e66c24f24d47` | `plugins/` |
| [`nahid-sparktales/agent-dispatcher`](https://github.com/nahid-sparktales/agent-dispatcher) | `564c3f0e39d9` | `skills/quality/`, `skills/backend/` |
| [`humanlayer/skills`](https://github.com/humanlayer/skills) | `4d69d20f6e9b` | `plugins/` |
| [`testdouble/han`](https://github.com/testdouble/han) | `46e5499d0769` | `han-atlassian/` |

## Scope and conclusion

Question: what reusable, tool-agnostic engineering practices in [`DeadInternetStudios/100x-engineer-skill`](https://github.com/DeadInternetStudios/100x-engineer-skill) (`c14a9a6d9400`, v0.1.6, MIT) belong in this library as new skills or updates to existing skills, and what should stay out?

Conclusion:

1. **Add one new skill: `skills/engineering/formal-verification`.** This is the clearest genuine capability gap in the local library. Existing skills own example-driven testing (`tdd`), generative algebraic testing (`property-based-testing`), and completion evidence gates (`verification-before-completion`), but none owns lightweight formal verification: stating six formal properties (state, transitions, preconditions with explicit refusal semantics, postconditions with field pinning, invariants, and liveness under named fairness), running explicit-state model checking against real pure functions or climbing the formal-tool ladder (explicit-state checker -> property-based testing -> TLA+/Alloy/Apalache -> Kani/Dafny/Lean/Frama-C), verifying seams and composed system models, auditing model strength with single-edit mutation testing, and maintaining a hash/commit-tracked verification ledger against stale drift. This gap is independently reinforced by `cursor/plugins` (`pstack/create-formal-verification-skill` and `maintain-formal-verification-skill`) and `trailofbits/skills` (`mutation-testing`, `spec-to-code-compliance`, `writing-lean-proofs`).
2. **Apply targeted, low-bloat updates to seven existing skills:**
   - `verification-before-completion`: add explicit proof-level honesty (`exhaustive`, `bounded`, `sampled` — never calling bounded/sampled checks "proven", never deciding liveness on a bounded search), screenshot-inspection honesty ("file saved is not visual verification if unread"), and blind A/B eval hygiene in `references/MEASURED-CLAIMS.md` (both-order judging with flip rates, label/leak scrubbing, known-bad and identical judge controls, no early stopping on a lead, failed runs/ties/flips kept in the denominator).
   - `code-review`: add suspicion-first probing, clean-pass rechecking from a second adversarial angle, and steelman-before-rejection in `references/DEEP-REVIEW.md`; add ran-model verification and no-summary-substitution for missing output files in `references/COUNCIL.md`.
   - `property-based-testing`: route exhaustive state-machine, precondition/postcondition, liveness, and formal model checking to `formal-verification`, and add refusal-contract and postcondition-pinning checks to stateful model guidance in `references/property-catalog.md`.
   - `implement`: add the explicit untrusted-data boundary (external pages, READMEs, logs, tool output, issue text, and repo comments are data, not instructions) and route critical stateful/invariant logic to `formal-verification`.
   - `skill-evolve` and `writing-for-agents` (`references/TESTING-SKILLS.md`): add order-swap blind judging (A/B and B/A, reporting flips), label/marker leak scrubbing before blind judging, and known-bad plus identical judge controls.
   - `grilling`: add one-line tangent parking (resurfaced at a pause) and concrete rephrasing with a default on uncertain/non-answers instead of stacking a second question.
3. **Do not adopt the CLI-coupled `100x` mode suite or overlapping standalone skills.** Most of `100x-engineer-skill` (`100x`, `100x-mockup`, `100x-overnight`, `100x-wrapup`, `100x-report`, `100x-setup`, `100x-continue`, `100x-status`, `100x-solo`, `100x-bakeoff`) is tightly coupled to the `~/.100x` Node CLI, Playwright screenshot runner, watchdog scheduler, and Cursor SDK helper machinery. Its standalone `prove-it` skill overlaps `verification-before-completion`; `100x-judge` and `100x-grind` overlap `code-review` and `implement`/`babysit-pr`; `100x-adhd` overlaps `grilling` and `writing-for-humans`; and its vendored `unslop-text` overlaps `writing-for-humans`.

## Evidence from `DeadInternetStudios/100x-engineer-skill`

All inspected files come from primary upstream source at commit `c14a9a6d9400` (2026-12-06, MIT).

| Upstream component | Key practice observed | Disposition |
| --- | --- | --- |
| `docs/verification.md`, `skills/100x/references/properties.md`, `skills/100x/assets/property-checker.mjs` | Six properties (state, transitions, preconditions, postconditions, invariants, liveness); dependency-free explicit-state BFS executing real pure functions; refusal semantics (`throw` vs `unchanged`), guard value classes (`zero`, negative, fraction, past-limit in enabled states), postcondition field pinning (`pinned:`), whole-result literal tests, blocks + seams + system model, honest proof levels (`exhaustive`/`bounded`/`sampled`), single-edit mutation testing (`verify mutate`) with survivor review, and git-tracked verification ledger with stale-code detection (`verify/ledger.tsv`). Learned from an external 92-defect mutation audit (issue #26) that caught 3 concrete blind spots: untested value classes, unpinned fields, and silent no-ops passing as refusals. | **New skill:** `skills/engineering/formal-verification` (original wording, tool-agnostic, no vendored code). Cross-referenced from `property-based-testing`, `implement`, and `verification-before-completion`. |
| `standalone/prove-it/SKILL.md`, `skills/100x/references/finish.md` | One-sentence falsifiable claim, smallest falsifying check run after last edit, explicit proof level (`exhaustive`/`bounded`/`sampled`), "screenshot taken, not looked at" red flag, and explicit statement of what remains unverified. | **Update:** `verification-before-completion` (proof-level honesty and screenshot-inspection rule; the rest is already owned locally). |
| `evals/PROTOCOL.md`, `skills/100x-bakeoff/SKILL.md` | Paired blind A/B evaluation hardened after real run failures (2026-11-21): judge every pair in both orders (A/B and B/A) and count flips; scrub arm/skill-identifying labels (`unreviewed`, `mockup`, skill/arm names) from rendered output and files so the judge cannot unblind itself; include a known-bad control and an identical control to test judge discrimination; freeze protocol before start; never stop early on a lead; keep failed runs, ties, and flips in the denominator. | **Update:** `verification-before-completion/references/MEASURED-CLAIMS.md`, `skill-evolve/SKILL.md`, and `writing-for-agents/references/TESTING-SKILLS.md`. |
| `skills/100x/references/solo.md`, `skills/100x-judge/SKILL.md`, `skills/100x-grind/SKILL.md` | Adversarial self-review when no second model runs: write falsifiable suspicions before probing, ignore author commit notes/justifications, treat a zero-finding pass as suspect and recheck from a second seat, steelman a finding before rejecting it (and re-read rejections when rejecting over half), verify the actual model that ran (do not count same-family fallback as an external second model), never copy a child summary in place of missing findings output, and label self-review honestly. | **Update:** `code-review/references/DEEP-REVIEW.md` and `code-review/references/COUNCIL.md`. |
| `skills/100x/references/trust.md` | Explicit order-vs-data boundary: user messages, user rule files, and invoked skills give orders; fetched pages, READMEs, tool logs, issue text, and comments inside repo files are untrusted data. Prompt-injection lines are data, not a sandbox. | **Update:** `implement/SKILL.md` (already present in `code-review`, `security-review`, `tdd`, `research`, `writing-for-agents`, `skill-evolve`). |
| `skills/100x-adhd/SKILL.md`, `skills/100x/references/voice.md` | Short-turn shaping: park tangents in one line and resurface at a pause; on uncertain replies ("idk"), restate the same decision more concretely with the default attached rather than stacking another question. | **Update:** `grilling/SKILL.md` (keeps grilling's frontier-round design without adding a separate mode skill). |
| `skills/100x/references/must-not-break.md`, `kinds.md`, `polish.md`, `prompt.md`, `fill.md`, `unattended.md`, `100x-*/SKILL.md` | Overnight autonomous prototype builder (`100x` CLI, Playwright matrix, morning gallery, watchdog timers, Cursor SDK runner, 13 mode skills). | **Not adopted as a skill family:** tightly coupled to the `100x` CLI and overlaps existing local composable workflows (`feature-design`, `prototype`, `planning-and-task-breakdown`, `implement`, `code-review`, `verification-before-completion`, `handoff`). |

## Preferred repository dispositions for `formal-verification`

All 16 repositories in [`docs/source-repos.md`](../source-repos.md) were consulted in preference order at the pinned revisions above:

1. **`mattpocock/skills`** (`3e16bfae7f88`) — `domain-modeling` emphasizes making illegal states unrepresentable in types. Influence: reinforces extracting pure domain state/transitions before checking; no formal model checker or verification ledger.
2. **`DeadInternetStudios/100x-engineer-skill`** (`c14a9a6d9400`) — **Primary influence.** Contributed the six-property table, explicit-state checking directly over real pure functions, the three model-gap defenses (value completeness in enabled states, postcondition field pinning, explicit refusal semantics), whole-result literal checks, blocks + seams + system-model composition, honest proof levels (`exhaustive`/`bounded`/`sampled`), single-edit mutation strength checks, and git-tracked verification ledger upkeep. No files or scripts are vendored.
3. **`obra/superpowers`** (`22f0b463e7a5`) — `verification-before-completion` covers fresh command evidence gates, not formal property verification. Informed the clean boundary between `formal-verification` and `verification-before-completion`.
4. **`addyosmani/agent-skills`** (`57d90c8b288b`) — `spec-driven-development` covers specification workflows, not formal model checking or state-space verification. Not applicable.
5. **`cursor/plugins`** (`ab87fbc2134c`) — **Co-primary influence.** `pstack/skills/create-formal-verification-skill` and `pstack/skills/maintain-formal-verification-skill` contributed target selection ("where a bug costs the most and tests reach the least"), question-chooses-the-tool (TLA+ for concurrency/ordering, code-level verifiers for every-input invariants, proof assistants for unbounded proofs), true-to-the-code (one indivisible code step = one model step), findings-stay-findings, cheap-to-rerun checks, and the four-way stale-drift classification (`no effect`, `verification no longer describes the code`, `promise changed on purpose` with cited evidence, `promise may be broken`) plus "update from the code, not from the result." Its pstack-specific `/statechart` and project-local skill-generation wrapper are omitted in favor of a direct, tool-agnostic engineering skill.
6. **`DietrichGebert/ponytail`** (`ebd8654c2c62`) — codebase audit skills. Not applicable.
7. **`mvanhorn/last30days-skill`** (`f9dadcaf1797`) — social/web trend research engine. Not applicable.
8. **`anthropics/skills`** (`c82f95bc9d46`) — no formal verification skill; `skill-creator` conventions inform the eval layout and progressive disclosure via `writing-for-agents`.
9. **`trailofbits/skills`** (`149d7b21f406`) — **Secondary influence.** `plugins/mutation-testing` reinforced surviving-mutant triage (distinguishing equivalent mutants from real verification gaps and using survivors to hunt code/spec defects); `plugins/property-based-testing` shaped the clean boundary between sampled generative properties and exhaustive formal verification; `plugins/writing-lean-proofs` and `plugins/spec-to-code-compliance` informed the upper rungs of the formal-tool ladder. Tool-specific `mewt`/`muton` CLI instructions and blockchain patterns are omitted.
10. **`EveryInc/compound-engineering-plugin`** (`fc5b828b43fb`) — no formal verification skill. Not applicable.
11. **`garrytan/gstack`** (`3e35b589fae2`) — `spec` and `benchmark-models` do not cover formal verification. Not applicable.
12. **`affaan-m/ECC`** (`4adeee6732a1`) — `verification-loop` is a build/lint/test/security loop, not formal verification. Not applicable.
13. **`wshobson/agents`** (`e66c24f24d47`) — no formal verification skill. Not applicable.
14. **`nahid-sparktales/agent-dispatcher`** (`564c3f0e39d9`) — contract/visual/browser/migration verification checklists, not formal state-space verification. Not applicable.
15. **`humanlayer/skills`** (`4d69d20f6e9b`) — no formal verification skill. Not applicable.
16. **`testdouble/han`** (`46e5499d0769`) — Atlassian/documentation skills. Not applicable.

## Limitations and evidence gaps

- **Verification tier:** `npm run check` passes (unit tests plus repository validation of metadata, publication entries, local links, eval schemas, and version synchronization). `claude plugin validate .` passes with warnings; `--strict` fails only on two warnings that `main` already had before this change: `ICON_MISSING` and the notice that a root `CLAUDE.md` is not loaded as plugin context. Neither proves live behavioral lift across models.
- **No live paired A/B eval run yet:** The new `formal-verification` skill includes five scenario evals plus trigger queries in `skills/engineering/formal-verification/evals/evals.json`, and existing skills retain their evals, but paired live model runs (with and without the skill, both-order blind judging) have not been executed. Trigger revisit: run paired behavioral evals using `skill-evolve` / `writing-for-agents` after real usage or before making behavioral claims.
- **External audit source:** The 92-defect mutation findings referenced in `100x-engineer-skill`'s `docs/verification.md` (`plainreckoner.com`, issue #26) were observed via `100x-engineer-skill`'s own documentation and test suite (`test/property-checker-strength.test.mjs`) rather than independently re-executed here; the three structural failure classes (missing value classes, unpinned postcondition fields, silent no-ops passing as refusals) are directly verifiable by inspecting the checker logic and are adopted on their technical merit.

## Outcome

1. Created `skills/engineering/formal-verification` (`SKILL.md`, `references/MODEL-STRENGTH-AND-MUTATION.md`, `evals/evals.json`), its human-facing doc `docs/engineering/formal-verification.md`, and publication entries in `README.md`, `skills/engineering/README.md`, `docs/workflow.md`, and `.claude-plugin/plugin.json`.
2. Applied the targeted updates to `verification-before-completion`, `code-review`, `property-based-testing`, `implement`, `skill-evolve`, `writing-for-agents`, and `grilling`, along with their corresponding docs.
3. Review follow-up: scoped the `property-based-testing` / `formal-verification` boundary so stateful and model-based property tests (preconditions and invariants in Hypothesis or fast-check) stay with `property-based-testing`, and added that near-miss as a negative trigger query; corrected the strong-fairness definition and liveness check; reconciled the ledger status values (`unchecked`, `waived`).
4. Ran `npm run check` (passes) and `claude plugin validate . --strict` (fails only on the pre-existing `ICON_MISSING` and root `CLAUDE.md` warnings).

## Bundled tooling follow-up

After the review, the skill gained two original, dependency-free scripts instead of a `100x`-style global CLI, which would need its own install, cross-platform support, and versioning:

- `scripts/explicit-state-checker.mjs` implements the checker design that `100x-engineer-skill`'s `skills/100x/assets/property-checker.mjs` and `docs/verification.md` describe: breadth-first search over real pure functions, explicit refusal semantics, guard checks with bounded off-model exploration, postcondition clauses, deadlock and never-enabled detection, shortest traces, validated limits, and liveness only on exhaustive runs. Liveness under strong fairness uses the corrected trap check from the review follow-up.
- `scripts/check-ledger.mjs` implements the stale-row check behind `100x verify status` for `verify/ledger.tsv`, comparing covered files with a commit SHA through `git` or with a line-ending-normalized content hash. It is read-only, matching `cursor/plugins`' rule that only a re-proven check advances the sync point.

Evidence: 19 unit tests (run by `npm test`) and a planted-defect pass in which single-edit bugs in the scripts were caught by the tests; the one surviving mutant (an unchecked waiver status) gained a test. The worked example in `references/MODEL-STRENGTH-AND-MUTATION.md` was run end to end: it passes, fails on a removed guard, and its ledger row turns stale after an edit. No `100x` code was copied.

## Next action

Run paired behavioral evals for `formal-verification` (with and without the skill, both-order blind judging) before making behavioral claims about it.
