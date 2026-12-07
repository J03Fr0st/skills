# Model Strength, Explicit-State Checking, and Verification Ledgers

Reference guide for [`formal-verification`](../SKILL.md). Load when building a dependency-free explicit-state checker, auditing a model for silent blind spots, running mutation strength checks, or maintaining a verification ledger.

## 1. Designing a lightweight explicit-state model checker

When the logic is a single-actor state machine, workflow, permission model, or money flow with a few dozen to a few hundred thousand reachable states, a small zero-dependency BFS checker calling the project's own pure functions gives exhaustive coverage without heavy toolchain setup.

Core architecture:

1. **Canonical state serialization:** represent states as plain JSON-compatible data with sorted object keys so visited states deduplicate deterministically in a `Set` / `Map`. Reject non-serializable values up front.
2. **Bounded BFS with parent pointers:** start from `init()`, expand every `(action, param)` pair, and record parent pointers so the first violation prints the **shortest counterexample trace** without storing full paths on every node.
3. **Guard checking on both allowed and refused transitions:**
   - When `pre(state, param)` is true, `apply(state, param)` must succeed (not throw) and satisfy every `post(before, after, param)` clause.
   - When `pre(state, param)` is false, `apply(state, param)` must refuse according to `refuses` (`'throw'` raises an error; `'unchanged'` returns a state equal to `before`).
   - If `apply` accepts a step that `pre` forbids, flag `guard:<action>`, and optionally follow a bounded number of off-model states (`MAX_OFF_MODEL`) so invariants expose the downstream harm without infinite loops.
4. **Invariants, deadlocks, and coverage:** check every invariant on every reachable state; flag any non-terminal state with zero enabled actions as a deadlock; flag any action that was never enabled anywhere in the state graph as unreachable.
5. **Liveness under named fairness (exhaustive runs only):**
   - Never decide liveness if exploration hit `MAX_STATES`, `MAX_DEPTH`, or `MAX_OFF_MODEL` — report `not decided (bounded)`.
   - Under **strong fairness** (a step enabled infinitely often is eventually taken), liveness holds when every state reachable from a `from` state along paths that avoid `to` can still reach `to`. Equivalently, no terminal state and no closed set of states (bottom strongly connected component) reachable that way avoids `to`. Checking only that each `from` state can reach `to` is not enough: one branch may lead to `to` while another enters a trap.
   - Under **no fairness**, also report any cycle among those `to`-avoiding states, since an execution can loop there forever even when an exit transition exists.
6. **Hardened limits:** validate numeric limits (`MAX_STATES`, `MAX_DEPTH`, `MAX_OFF_MODEL`) strictly so a typo never silently turns a limit into `NaN` or unbounded execution.

## 2. Closing the four silent model holes

A model that passes with zero errors can still miss straightforward bugs. Check all four surfaces:

| Silent hole | How a defect slips through | Concrete defense |
| --- | --- | --- |
| **Missing value classes** | `pay(state, amount)` drops `Number.isInteger(amount)`, but `params` only tries `[1, 2, 3]`, so the missing guard is never exercised. | For numeric parameters, include zero, negative, fractional, and past-limit values in `params` — and verify they are tried in **enabled** states (a refusal in a state where nothing is allowed tests nothing about the parameter). Record a written assumption for any class intentionally omitted. |
| **Unpinned changed fields** | A step mutates `state.status` and `state.paid`, but `post` only checks `paid`, so corrupting `status` still passes. | Write one postcondition clause for every field a transition modifies. Spot-check pinning by perturbing each changed field to neighbour/domain values and confirming at least one postcondition or invariant fails. Explicitly justify any field left solely to invariants. |
| **Ambiguous refusal contract** | Code silently returns the unchanged state when the contract requires throwing an error (or vice versa), and the checker accepts either. | Declare refusal behavior explicitly per model and per action (`throw` vs `unchanged`). Silent no-ops fail a `throw` contract immediately. |
| **Unmodeled fields** | The real function returns extra fields (timestamps, audit metadata, secondary flags) that no model invariant or postcondition inspects. | Pair the model check with a small set of whole-result literal unit tests comparing the complete returned object against an expected value. |

## 3. Single-edit mutation strength checks

Proving a check can fail on one hand-picked edit is a floor; systematic single-edit mutation reveals gaps the author did not anticipate.

### Core mutation operators

Apply one edit at a time to copies of the covered code (never the live working tree):

- **Relational flip:** `<` <-> `<=`, `>` <-> `>=`, `===` <-> `!==`
- **Logical operator swap:** `&&` <-> `||`
- **Boundary shift:** integer constant `n` -> `n + 1` or `n - 1`
- **Guard removal / branch forcing:** drop one condition in a compound check, or force an `if` condition to `true` or `false`
- **Refusal weakening:** delete a `throw` statement or replace it with a quiet `return state`
- **Domain literal swap:** swap one quoted status/role string for another string used in the same module

### Interpreting mutation results

- **Killed:** the verification command exits non-zero, prints a `FAIL` verdict, or downgrades an expected `exhaustive` run to `bounded`.
- **Timeout:** count timeouts separately alongside the headline score so a slow machine cannot inflate kill rate; gate quality floors on the non-timeout score.
- **Invalid:** the mutant fails to parse or compile; exclude it from the denominator and report the count.
- **Survived:** every survivor must be read by a human or reviewer and classified into one of two buckets:
  1. **Equivalent mutant:** changes nothing observable (for example `>=` vs `>` where equality is impossible by upstream invariants). Document why it is equivalent.
  2. **Verification gap:** a real behavioral defect slipped past the model or assertions. Strengthen the property, parameter values, or postconditions and rerun.

Mutation counts cover only the single-edit operators applied (and any sample cap/seed); they never prove a model states the *right* product requirement or catch multi-edit defects.

## 4. Verification ledger and stale-code upkeep

To prevent verified properties from silently rotting as code evolves, track them in version control alongside the code (for example `verify/ledger.tsv` or a project verification table):

| Column | Purpose |
| --- | --- |
| `id` | Stable property identifier |
| `kind` | `state`, `transition`, `precondition`, `postcondition`, `invariant`, `liveness`, `seam`, or `waiver` |
| `property` | One plain falsifiable sentence |
| `covers` | Exact covered file or function paths |
| `sync_ref` | Commit SHA or content hash of `covers` at the last verified sync |
| `command` | Single reproducible command to run the check |
| `level` | `exhaustive`, `bounded`, or `sampled` |
| `assumptions` | Explicit bounds, fairness, and omitted dimensions |
| `red_evidence` | Pointer to the planted-defect / mutation failure proving the check can fail |
| `status` | `holds`, `stale`, `broken`, `unproven`, `unchecked`, or `waived` |

Status rules:

- **`holds`:** fresh green run, `covers` matches `sync_ref`, and red evidence exists for the current command.
- **`stale`:** any file in `covers` changed after `sync_ref`. A green run alone does **not** clear `stale` — read the diff, classify the change (no effect / model drifted / promise changed on purpose / promise may be broken), update from the code if needed, re-prove red, and only then advance `sync_ref` with a short note.
- **`broken`:** last run failed. Replay the counterexample against the real code to distinguish a modeling error from a real bug.
- **`unproven`:** green, but never observed failing on a planted defect.
- **`unchecked`:** recorded, but the current command has never run (a new row or a changed command). It is not evidence either way.
- **`waived`:** only for rows of kind `waiver`. The `property` column explains why a non-logical path (copy, layout, static assets) has no formal property; no command or red evidence is required.

Never edit a property sentence in place to silence a failure; record intentional contract amendments with the old wording, new wording, and cited evidence (commit, spec, or test).
