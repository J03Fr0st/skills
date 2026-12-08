---
"j03fr0st-skills": minor
---

`formal-verification` now bundles two dependency-free Node scripts that agents copy into a project:

- **`explicit-state-checker.mjs`:** runs a model over the project's real pure functions, visits every reachable state, and reports guard and refusal mismatches, failed postconditions and invariants, input mutation, deadlocks, never-enabled actions, and liveness under strong or no fairness, each with the shortest steps. Runs that hit a limit report `bounded` and leave liveness undecided.
- **`check-ledger.mjs`:** lists `verify/ledger.tsv` rows whose covered code changed since their sync commit or content hash, or that lack red evidence, without editing the ledger.

The reference now documents the model spec format with a worked example and the ledger file format.
