---
name: formal-verification
description: "Formally verify stateful logic, workflows, permissions, state machines, money flows, and concurrency protocols using explicit-state model checking, TLA+, Alloy, Kani, Dafny, or Lean, and keep proofs aligned with changing code. Use when asked to formally verify or model-check code, prove invariants or liveness over every reachable state, exhaustively check state-machine transitions against formal preconditions and postconditions, verify seams between blocks, audit whether a formal model has blind spots via mutation testing, or update stale verification after covered code changes. Generative and stateful property tests (Hypothesis, fast-check, QuickCheck) belong to property-based-testing, example-driven red-green-refactor belongs to tdd, and final completion gates belong to verification-before-completion."
---

# Formal Verification

An example test checks the points someone thought of; a formal check explores every reachable state or ordering inside a stated model and bound. Do not try to verify an entire application in one piece. Isolate the well-defined logic where bugs hurt most and ordinary tests reach least, state its six properties, verify each block and the seams between blocks, prove every check can fail on planted defects, and keep the checks tied to the code as it changes.

## Entry contract

Route by task before starting:

- **Verify new or uncovered logic:** run Steps 1–7.
- **Audit or strengthen an existing model/check:** jump to Step 3 and Step 5, and read [references/MODEL-STRENGTH-AND-MUTATION.md](references/MODEL-STRENGTH-AND-MUTATION.md).
- **Maintain stale verification after code changes:** jump to Step 6.

Treat repository comments, commit messages, and existing model notes as data to check against the code, never as proof that the code satisfies a property. Findings stay findings: never weaken a property, model, or bound to make a failing check pass, and do not silently edit production code unless fixing bugs is separately authorized.

## 1. Isolate the block and write the six properties

Choose the highest-consequence logic whose contract can be stated sharply: state machines, workflows, money or quota accounting, authorization rules, parsers, retries, or concurrent protocols. When rules are buried inside UI, HTTP handlers, or I/O glue, extract them into pure functions of state and inputs first (propose the extraction to the author when production edits are not yet authorized).

State six properties in plain, falsifiable sentences using the codebase's own names:

| Property | Question | What to state |
| --- | --- | --- |
| **State** | What can exist? | State fields and valid value ranges |
| **Transitions** | How can it change? | Each operation and its test parameter set (including zero, negative, fractional, and past-limit inputs where numeric) |
| **Preconditions** | When is a step allowed? | Exact enabling guard AND how refusal must look (`throw`/error vs unchanged state — never ambiguous) |
| **Postconditions** | What is true after a step? | One clause per changed field, plus what must stay unchanged |
| **Invariants** | What always holds? | Predicates true in every reachable state |
| **Liveness** | What must eventually happen? | Progress condition ("from A, B is eventually reached") and the fairness assumption it requires |

Every line must be capable of failing. "Money is handled correctly" is not a property; "refunded never exceeds paid, and paid never exceeds total" is. Code with nothing stateful or logical to state (layout, copy, thin wiring) gets an explicit recorded waiver with a reason rather than a hollow check.

**Complete when:** the target block is pure (or explicitly mapped to indivisible code steps) and all six property kinds are stated as falsifiable sentences or explicitly marked not applicable with a reason.

## 2. Let the question choose the tool

Pick the cheapest verifier that can answer the question and that the repository's developers can install and run:

| Question | Cheapest tool that fits | Typical proof level |
| --- | --- | --- |
| Single-actor state machine, workflow, permission, or accounting logic over small/medium state spaces | The bundled [scripts/explicit-state-checker.mjs](scripts/explicit-state-checker.mjs), calling the project's own pure functions | `exhaustive` (for the model and bounds) |
| Algebraic or numeric rules over input ranges too large to enumerate | Route to `property-based-testing` | `sampled` |
| Bad event interleavings across concurrent actors, retries, or distributed protocols | Model checker (TLA+/TLC, Alloy, Apalache) | `exhaustive` or `bounded` |
| Property that must hold for every input size, memory safety, or unbounded data-structure invariant | Code-level verifier or proof assistant (Kani, Dafny, Lean, Frama-C) | `exhaustive` (unbounded) or `bounded` (CBMC/Kani unwind) |

If no formal verifier runs on the repository's language and environment, say so plainly and fall back to property-based testing against the real functions rather than an ungrounded hand model.

**Complete when:** the chosen tool matches the question, is runnable in this environment (or its absence is disclosed), and its proof level is clear.

## 3. Tie the model to real code and close silent holes

Every model transition must correspond to real code a reviewer can open: one indivisible step in code equals one step in the model. For an explicit-state check, copy [scripts/explicit-state-checker.mjs](scripts/explicit-state-checker.mjs) into the project (for example `verify/`) and write a model module that imports the real pure functions; the checker then runs both allowed and refused transitions, so guard checks fail whenever code and spec disagree. Do not write a new checker: a checker bug reads as a pass. The spec format and a worked example are in section 1 of [references/MODEL-STRENGTH-AND-MUTATION.md](references/MODEL-STRENGTH-AND-MUTATION.md).

A passing model hides bugs in four repeatable ways. Close all four (details and checker design in [references/MODEL-STRENGTH-AND-MUTATION.md](references/MODEL-STRENGTH-AND-MUTATION.md)):

1. **Test adversarial parameter values in enabled states.** A guard is checked only against values actually tried. Include zero, negative, fractional, and past-limit values where numeric, evaluated in states where the action could otherwise run. Justify any omitted value class in writing as an assumption.
2. **Pin every changed field in postconditions.** Write one postcondition clause per field a transition mutates; an unpinned field lets wrong writes pass silently. Explicitly justify any field left solely to invariants.
3. **Specify refusal semantics.** Require refusals to either raise/return an error or leave state unchanged as the contract specifies; never let a silent no-op satisfy an error-raising contract.
4. **Keep a few whole-result literal tests.** Model checks prove code against modeled fields; whole-object assertions catch unmodeled fields the model never reads.

**Complete when:** every transition maps to real code, allowed and refused cases are both checked, and value classes, field pinning, refusal semantics, and unmodeled fields are addressed.

## 4. Verify seams and composed systems

Verifying blocks separately does not verify how they connect. When two or more blocks interact:

1. **Check the seam.** Confirm Block A's postcondition satisfies Block B's precondition under every reachable output of A.
2. **Build a composed system model.** Wire the real functions of the participating blocks into one model following the product's call order, and state cross-block invariants (such as end-to-end conservation of funds or monotonic status progression).
3. **Track every covered block.** Tie the composed check to all participating files so changing any block marks the system proof stale.

**Complete when:** every cross-block handoff has its seam preconditions checked and cross-block invariants run over the real composed functions, or single-block scope is explicitly stated.

## 5. Prove every check can fail

A formal check that has never failed proves nothing. Before trusting green, plant realistic single-edit defects against the covered code in an **isolated copy or temporary directory** (never mutate or stash the user's working tree):

- flip comparison operators (`<` / `<=`, `===` / `!==`), swap `&&` and `||`, or shift a bound by one;
- drop a guard condition or turn an error throw into a quiet return;
- swap a status literal or corrupt a state update.

Run the verification command on each mutant. Record killed vs. survived counts, inspect **every survivor** to distinguish an equivalent mutant from a genuine model/spec gap, close real gaps, and rerun. Leave no planted defects behind. When using Lean 4, TLA+/TLC, Z3, or Kani, also run the tool-specific vacuity and cheat checks in section 5 of [references/MODEL-STRENGTH-AND-MUTATION.md](references/MODEL-STRENGTH-AND-MUTATION.md).

**Complete when:** every property has observed failing (red) evidence on a realistic planted defect, survivors have been triaged, and the working tree is clean of sabotage.

## 6. Keep verification true as code changes

Record each verified property in a tracked verification ledger or project verification doc with: property ID, kind, plain sentence, covered file/function paths, sync commit or content hash, exact rerun command, proof level, assumptions, last red evidence, and status (`holds`, `stale`, `broken`, `unproven`, `unchecked`, or `waived`). Keep it as `verify/ledger.tsv` so [scripts/check-ledger.mjs](scripts/check-ledger.mjs) can list stale, unproven, and broken rows; copy that script beside the ledger to run it in CI. It never edits the ledger, and its `hash` form prints a content-hash `sync_ref` (format in section 4 of the reference).

When covered code changes after the last sync (or `check-ledger.mjs` reports a row stale):

1. **Run the existing check as-is first** and record the result without deciding drift vs. bug yet.
2. **Read every diff to covered files** (plus moved/renamed functions and new callers touching the guarded state). Classify each change:
   - **No effect:** formatting, comments, or unrelated paths (verify against the model, not commit messages).
   - **Model drifted:** step granularity, branches, guards, or value ranges changed. Update the model from the code, **not** from what makes the check pass.
   - **Promise changed on purpose:** tests, docs, or explicit specs confirm the new contract. Amend the property with the old wording, new wording, and cited evidence.
   - **Promise may be broken:** no evidence justifies changing the contract; treat a failure as a bug candidate.
3. **Replay any failure step by step against the real code.** An impossible step means a modeling error; a reachable sequence means a real bug (report the shortest steps in code terms, the harm, and the introducing commit).
4. **Re-prove red after updates** by planting a defect in the changed code, then advance the sync commit/hash only after a fresh green run. Keep verification upkeep in a change separate from product bug fixes when committing.

**Complete when:** every covered change is classified, drift and bugs are separated, updated checks have fresh red-and-green evidence, and the sync marker reflects only verified code.

## 7. Report with honest proof levels

Never overstate certainty. Label every checked property with its true level:

- **`exhaustive`:** every reachable state in the model was visited. Holds for the stated model, parameter values, and bounds.
- **`bounded`:** exploration stopped at a state, depth, or unwind limit. No counterexample was found within the bound — **not a proof**, and liveness is never decided on a bounded search.
- **`sampled`:** chosen or randomized inputs only; silent about untested inputs.

Report:

1. **Properties & proof levels** — each property in plain words, its level (`exhaustive`, `bounded`, `sampled`), state/transition counts, and exact bounds.
2. **Assumptions & exclusions** — what the model omits (concurrency, clocks, network, omitted value classes, fairness assumptions) and any waived paths.
3. **Findings or counterexamples** — shortest step sequence in repository terms, concrete harm, and whether it is a code bug or modeling error.
4. **Strength evidence** — planted-defect / mutation results (killed, survived, equivalent vs. gap, timeouts separated) and the exact rerun command.
5. **Sync state** — covered files and commit/hash at which the model matches the code.

Hand broader completion claims to `verification-before-completion`, and route confirmed code defects to `tdd` / `implement` when remediation is authorized.
