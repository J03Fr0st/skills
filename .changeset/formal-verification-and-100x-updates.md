---
"j03fr0st-skills": minor
---

Add the `formal-verification` engineering skill and apply targeted updates from reviewing `DeadInternetStudios/100x-engineer-skill`:

- **`formal-verification` (new):** six-property specification (state, transitions, preconditions with refusal semantics, postconditions with field pinning, invariants, liveness), formal tool ladder (dependency-free explicit-state model checking, `property-based-testing`, TLA+/Alloy/Apalache, Kani/Dafny/Lean/Frama-C), seam and system-model composition, single-edit mutation strength checks, honest proof levels (`exhaustive`, `bounded`, `sampled`), and stale-verification drift upkeep.
- **`verification-before-completion`:** proof-level honesty, unviewed-screenshot honesty, and blind A/B eval hygiene (both-order judging with flip rates, leak scrubbing, calibration controls, honest denominators).
- **`code-review`:** suspicion-first probing and clean-pass rechecking for same-model deep passes, steelman-before-rejection in candidate validation, and ran-model plus non-empty output checks in `council`.
- **`property-based-testing` & `implement`:** route formal state-space/liveness verification to `formal-verification`; add refusal-contract/field-pinning checks for stateful property models and an explicit untrusted-data boundary in `implement`.
- **`skill-evolve` & `writing-for-agents`:** order-swap blind judging, label/marker scrubbing, and known-bad plus identical judge controls.
- **`grilling`:** one-line tangent parking and concrete default restatement on uncertain replies.
