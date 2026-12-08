# Formal Verification

`formal-verification` pulls checkable formal properties out of stateful or high-consequence code, checks each block and the seams between blocks with the cheapest tool that can fail, proves every check can catch planted defects, and keeps proofs aligned with the code as it changes.

- **Invocation:** model-invoked for requests to formally verify or model-check code, prove invariants or liveness, verify state machines, workflows, permissions, money flows, or concurrent protocols, audit a model's strength via mutation testing, or update stale verification after covered code changes.
- **Default:** isolate pure logic, state six properties, verify with the cheapest runnable tool (starting with the bundled dependency-free explicit-state checker over real functions), and report honest proof levels.
- **Output:** falsifiable properties, executable checks, planted-defect / mutation evidence, seam coverage, sync metadata, and an honest proof-level report (`exhaustive`, `bounded`, or `sampled`).

## The six properties

Rather than trying to prove an entire application at once, the skill isolates the well-defined logic where bugs hurt most and states six properties in plain sentences using repository names:

1. **State:** what can exist and valid ranges.
2. **Transitions:** how state changes and which parameter values are tried (including zero, negative, fractional, and past-limit values where numeric).
3. **Preconditions:** when a step is allowed and how refusals must behave (`throw`/error vs. unchanged state).
4. **Postconditions:** one clause per changed field, plus what stays unchanged.
5. **Invariants:** predicates true in every reachable state.
6. **Liveness:** what must eventually happen, under a named fairness assumption.

## Tool ladder

The question chooses the cheapest tool the team can actually install and run:

- **Explicit-state model checker** calling the project's real pure functions — default for single-actor workflows, permissions, state machines, and accounting rules with finite reachable state spaces.
- **`property-based-testing`** — for algebraic or numeric rules over input ranges too large to enumerate (`sampled`).
- **Concurrency model checkers (TLA+/TLC, Alloy, Apalache)** — for multi-actor interleavings, retries, leases, and distributed protocols.
- **Code-level verifiers and proof assistants (Kani, Dafny, Lean, Frama-C)** — for unbounded proofs, memory safety, or every-input invariants.

## Closing silent model holes and proving strength

A passing model check can still hide real defects when adversarial values are never tried, changed fields lack postconditions, silent no-ops pass as refusals, or unmodeled fields go unchecked. The skill closes all four holes, checks seams and composed multi-block models, and runs single-edit mutation checks in an isolated copy — requiring every surviving mutant to be triaged as either an equivalent mutant or a verification gap.

## Honest proof levels and drift upkeep

Every checked property is labeled `exhaustive`, `bounded` (never a proof and never decides liveness), or `sampled` (silent about untested inputs), alongside its exact bounds and assumptions.

Properties stay tied to covered files via a tracked ledger or verification record with a sync commit or hash. When covered code changes, the check goes `stale` and every diff is classified as *no effect*, *model drifted*, *intentional promise change* (with cited evidence), or *broken promise*. Updates are written from the code rather than shaped to pass, findings stay findings, and checks must prove red again before the sync marker advances.

## Bundled scripts

Two dependency-free Node scripts ship with the skill. The agent copies them into the project (for example `verify/`) so the team and CI can rerun checks without the skill installed:

- **`explicit-state-checker.mjs`** runs a model that imports the project's real functions, visits every reachable state, and prints the shortest steps to each violation: guard and refusal mismatches, failed postconditions and invariants, input mutation, deadlocks, never-enabled actions, and liveness under strong or no fairness. A run that hits a limit is reported as `bounded`, and liveness is then left undecided.
- **`check-ledger.mjs`** reads `verify/ledger.tsv` and lists rows whose covered code changed since their sync commit or content hash, along with rows that have no red evidence or are not `holds`. It never edits the ledger.

Both scripts are covered by `npm test`, and those tests were checked against single-edit bugs planted in the scripts.

## Composition and design basis

Generative and stateful property tests (Hypothesis, fast-check, QuickCheck) belong to [`property-based-testing`](property-based-testing.md), example-driven red-green-refactor belongs to [`tdd`](tdd.md), and broader completion verdicts belong to [`verification-before-completion`](verification-before-completion.md).

This original skill was created from the [2026-12 `100x-engineer-skill` review and formal-verification research](../research/2026-12-07-100x-engineer-skill-review.md), which consulted all sixteen preferred repositories in [`docs/source-repos.md`](../source-repos.md):

- [`DeadInternetStudios/100x-engineer-skill`](https://github.com/DeadInternetStudios/100x-engineer-skill) (`c14a9a6d9400`, MIT) is a primary influence: the six-property model, explicit-state checking directly over real pure functions, the three model-gap defenses (value classes in enabled states, postcondition field pinning, explicit refusal semantics), whole-result literal tests, blocks + seams + system composition, honest proof levels (`exhaustive`/`bounded`/`sampled`), single-edit mutation strength checks, and git-tracked verification ledgers.
- [`cursor/plugins`](https://github.com/cursor/plugins) (`ab87fbc2134c`, `pstack/create-formal-verification-skill` and `maintain-formal-verification-skill`) is a co-primary influence: target selection, question-chooses-the-tool, one-indivisible-step fidelity, findings-stay-findings, and the four-way stale-drift classification ("update from the code, not from the result").
- [`trailofbits/skills`](https://github.com/trailofbits/skills) (`149d7b21f406`, `mutation-testing`, `property-based-testing`, `writing-lean-proofs`) informed surviving-mutant triage (equivalent mutants vs. gaps) and the upper tool-ladder boundaries.

No upstream skill files or scripts are vendored; the bundled scripts are original implementations of the checker and ledger ideas. See the [skill instructions](../../skills/engineering/formal-verification/SKILL.md) and [model strength and mutation reference](../../skills/engineering/formal-verification/references/MODEL-STRENGTH-AND-MUTATION.md).
