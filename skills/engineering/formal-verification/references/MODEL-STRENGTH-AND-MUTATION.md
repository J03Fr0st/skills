# Model Strength, Explicit-State Checking, and Verification Ledgers

Reference guide for [`formal-verification`](../SKILL.md). Load when writing an explicit-state model, auditing a model for silent blind spots, running mutation strength checks, or maintaining a verification ledger.

## 1. The bundled explicit-state checker

For a single-actor state machine, workflow, permission model, or money flow with up to a few hundred thousand reachable states, use [`scripts/explicit-state-checker.mjs`](../scripts/explicit-state-checker.mjs). It has no dependencies and needs Node 18 or newer. Copy it into the project, for example as `verify/explicit-state-checker.mjs`, so the team and CI can rerun the check without this skill installed. Do not write a new checker for each project: a bug in a checker reads as a pass, and this one is tested against planted defects.

A model is a module that imports the real functions and default-exports a spec:

```js
// verify/order.model.mjs
import { pay, ship, cancel } from '../src/order.js';

export default {
  name: 'order',
  init: { status: 'open', total: 3, paid: 0 },
  refuses: 'throw', // or 'unchanged'; an action may override it
  limits: { maxStates: 100000 }, // also maxDepth and maxOffModel
  actions: {
    pay: {
      params: [0, -1, 0.5, 1, 2, 4], // zero, negative, fractional, valid, past-limit
      pre: (s, amount) => s.status === 'open' && Number.isInteger(amount) && amount > 0 && s.paid + amount <= s.total,
      apply: pay,
      post: {
        paid: (before, after, amount) => after.paid === before.paid + amount,
        status: (before, after) => after.status === (after.paid === after.total ? 'paid' : 'open'),
        total: (before, after) => after.total === before.total,
      },
    },
    ship: {
      pre: (s) => s.status === 'paid',
      apply: ship,
      post: { status: (b, a) => a.status === 'shipped', paid: (b, a) => a.paid === b.paid, total: (b, a) => a.total === b.total },
    },
    cancel: {
      pre: (s) => s.status === 'open' && s.paid === 0,
      apply: cancel,
      post: { status: (b, a) => a.status === 'cancelled', paid: (b, a) => a.paid === b.paid, total: (b, a) => a.total === b.total },
    },
  },
  invariants: { paidWithinTotal: (s) => s.paid >= 0 && s.paid <= s.total },
  terminal: (s) => s.status === 'shipped' || s.status === 'cancelled',
  liveness: {
    settles: { from: (s) => s.status === 'open', to: (s) => s.status === 'shipped' || s.status === 'cancelled', fairness: 'strong' },
  },
};
```

Run it with `node verify/explicit-state-checker.mjs verify/order.model.mjs --require-exhaustive`, and add `--json` for machine-readable output. It exits 0 with no violations, 1 on a violation (or a bounded run under `--require-exhaustive`), and 2 when the model itself is invalid. Use the same command as the ledger's `command` and as the mutation-check command, so a mutant that turns an exhaustive run into a bounded one counts as killed.

What it checks, and the name each violation is reported under:

- **States are data.** States must be plain objects, arrays, strings, finite numbers, booleans, and null; keys are sorted so equal states are visited once. `NaN`, `undefined`, and class instances are model errors (`unserializable:<action>` when the code returns one).
- **Predicates return booleans.** A `pre`, `post`, invariant, `terminal`, or liveness predicate that returns anything but `true` or `false` (usually a forgotten `return`) is a model error, never a pass. Limits are validated the same way.
- **Allowed steps.** When `pre` is true, `apply` must not throw (`enabled-threw:<action>`) and every named `post` clause must hold (`post:<action>:<clause>`).
- **Refused steps.** When `pre` is false, `apply` must refuse as `refuses` says: `throw` raises, `unchanged` returns an equal state (`refusal:<action>`). Code that accepts a forbidden step is `guard:<action>`; up to `maxOffModel` states past it are followed so invariants show the harm.
- **Pure transitions.** A transition that changes the state it was given is `mutates-input:<action>`.
- **Whole-graph checks.** Every invariant on every reachable state (`invariant:<name>`), any non-terminal state with nothing enabled (`deadlock`), and, on an exhaustive run, any action never enabled anywhere (`never-enabled:<action>`).
- **Shortest steps.** Exploration is breadth-first, so each violation prints the shortest step sequence from the initial state.
- **Liveness under named fairness, exhaustive runs only.** A run that hit `maxStates`, `maxDepth`, or `maxOffModel` reports `bounded` and every liveness property as `not decided (bounded)`. Under **strong fairness** (a step enabled infinitely often is eventually taken), liveness holds when every state reachable from a `from` state along paths that avoid `to` can still reach `to`, so no terminal state or trap reachable that way avoids `to`. Checking only that each `from` state can reach `to` is not enough: one branch may lead to `to` while another enters a trap. Under **no fairness**, any cycle among those `to`-avoiding states is also a violation, since an execution can loop there forever even when an exit exists.

The checker cannot know which parameter values are missing from `params` or which changed field has no `post` clause; section 2 covers those holes.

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

To prevent verified properties from silently rotting as code evolves, track them in version control alongside the code. The bundled ledger checker reads `verify/ledger.tsv`: a tab-separated file whose header row names these columns (in any order; extra columns are allowed, and lines starting with `#` are comments):

| Column | Purpose |
| --- | --- |
| `id` | Stable property identifier |
| `kind` | `state`, `transition`, `precondition`, `postcondition`, `invariant`, `liveness`, `seam`, or `waiver` |
| `property` | One plain falsifiable sentence |
| `covers` | Covered files relative to the repository root, separated by commas or semicolons; `src/refund.ts#refund` names a function, but the whole file is compared |
| `sync_ref` | Commit SHA, or `sha256:` content hash of `covers`, at the last verified sync |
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

Check freshness with [`scripts/check-ledger.mjs`](../scripts/check-ledger.mjs), copied beside the ledger when the team wants it in CI:

```bash
node verify/check-ledger.mjs [--ledger verify/ledger.tsv] [--root .] [--json]
node verify/check-ledger.mjs hash src/refund.ts src/ledger.ts
```

The first form lists every row that is not a fresh `holds` or a valid waiver: covered code that changed since `sync_ref` (compared with `git` for a commit, or by content hash), missing files, no red evidence, no sync, or a status other than `holds`. It exits 0 when every row is fresh, 1 when a row needs attention, and 2 when the ledger cannot be read. It never edits the ledger. The `hash` form prints the content hash to record as `sync_ref`; the hash ignores line endings, so it survives Windows checkouts. Use it, or the current commit SHA, only after the check has failed on a planted defect and passed again on the current code.

Never edit a property sentence in place to silence a failure; record intentional contract amendments with the old wording, new wording, and cited evidence (commit, spec, or test).

## 5. Tool-specific vacuity and cheat detection

When climbing the tool ladder beyond an explicit-state checker, verify that the proof or model check is not vacuously green or silently weakened:

- **Lean 4:** a closed proof may depend only on the standard axiom whitelist `{propext, Classical.choice, Quot.sound}` (confirmed via `#print axioms`). Flag `sorry`, `admit`, `native_decide` / `Lean.ofReduceBool`, `#exit`, open goals, or any custom axiom as audit failures, never as proved. When generating a plain-English proof view or dependency summary, enforce three soundness invariants: (1) never hide the target theorem, `sorry`, failing steps, custom axioms, native-code tactics, or anything depending on them; (2) never alter trust classes or mark unproven branches green; (3) collapsing a clean supporting lemma must preserve transitive dependency edges and all axioms. Treat visualization/explanation extraction separately from standalone `lake build` + axiom verification.
- **TLA+ / TLC:** reject `-simulate` runs or `-depth` caps as `exhaustive` (they are `sampled` or `bounded` at best); flag 0-state explorations as invalid; reject stdout `PrintT` messages spoofing completion banners.
- **Z3 / SMT:** statically inspect scripts before running for fabricated `(echo ...)` passes, `(assert false)` contradictions, or unbalanced `push`/`pop` assumption stacks that make subsequent checks vacuously `unsat`.
- **Kani / CBMC:** flag `kani::assume(false)`, 0 generated checks, and `UNREACHABLE` assertions as vacuous rather than verified; distinguish loop-unwind bounds (`bounded`) from genuine counterexamples.
- **Input integrity & distinct mutants:** hash-pin the spec and covered source before and after a run so mid-run mutations invalidate the receipt, and require vacuity checks to produce a real counterexample on a distinct-byte mutant of the spec or code.
