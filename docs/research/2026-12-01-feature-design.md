# Feature design skill research

## Freshness fingerprint

Retrieved 2026-12-01. Revisions match the [product research skill research](2026-12-01-product-research.md) survey of the same day.

| Source | Revision | Monitored paths |
| --- | --- | --- |
| [`mattpocock/skills`](https://github.com/mattpocock/skills) | `fe3b143d813e` | `skills/engineering/to-spec/`, `skills/productivity/grilling/` |
| [`obra/superpowers`](https://github.com/obra/superpowers) | `22f0b463e7a5` | `skills/brainstorming/` |
| [`addyosmani/agent-skills`](https://github.com/addyosmani/agent-skills) | `e997ac5b9a74` | `skills/spec-driven-development/`, `skills/interview-me/` |
| [`cursor/plugins`](https://github.com/cursor/plugins) | `eb55343ae3a4` | `pstack/skills/principle-exhaust-the-design-space/` |
| [`DietrichGebert/ponytail`](https://github.com/DietrichGebert/ponytail) | `ebd8654c2c62` | `skills/` |
| [`mvanhorn/last30days-skill`](https://github.com/mvanhorn/last30days-skill) | installed 4.6.0 | UX and product design run, 2026-11-01 to 2026-12-01 |
| [`anthropics/skills`](https://github.com/anthropics/skills) | `e4bb5d960d87` | `skills/frontend-design/`; skill-creator (installed) |
| [`trailofbits/skills`](https://github.com/trailofbits/skills) | `149d7b21f406` | `plugins/spec-to-code-compliance/` |
| [`EveryInc/compound-engineering-plugin`](https://github.com/EveryInc/compound-engineering-plugin) | `fee989473c03` | `skills/ce-brainstorm/` |
| [`garrytan/gstack`](https://github.com/garrytan/gstack) | `1be3d56d091b` | `plan-design-review/`, `office-hours/` |
| [`affaan-m/ECC`](https://github.com/affaan-m/ECC/tree/main/skills) | `4adeee6732a1` | `.agents/skills/product-capability/` |
| [`wshobson/agents`](https://github.com/wshobson/agents) | `c96b5f6552db` | `plugins/multi-platform-apps/agents/ui-ux-designer.md` |
| [`nahid-sparktales/agent-dispatcher`](https://github.com/nahid-sparktales/agent-dispatcher) | `564c3f0e39d9` | `skills/product/prd-and-stories/`, `skills/product/product-discovery/` |
| [`humanlayer/skills`](https://github.com/humanlayer/skills) | `4d69d20f6e9b` | `plugins/design-control-loop/` |
| [`testdouble/han`](https://github.com/testdouble/han) | `abba73a77352` | `han-core/agents/user-experience-designer.md` |

## Scope and conclusion

Question: should designing a new feature live inside `product-research` or in its own skill, and what should it produce?

Conclusion (the user chose a separate skill): add `feature-design` to the `product` bucket. It grounds the request in the current product, grades the problem's evidence and calls `product-research` when the decision is costly and evidence is thin, weighs two or three options, designs the flow, per-screen states, feedback and recovery, words, accessibility, and cross-cutting needs, then scopes a first release with non-goals, a success measure and guardrail, failing-capable acceptance criteria, and owned open questions. Output is a design doc sized to the feature. Slicing into tasks stays with `planning-and-task-breakdown`.

## Preferred repository dispositions

1. **`mattpocock/skills`** - `to-spec` synthesizes a spec (problem, solution, user stories, implementation and testing decisions, out of scope) from the conversation without interviewing. Influence: the design writes decided and open points separately and keeps implementation decisions as labelled preferences; the long user-story list is not adopted because flows and states carry the same content more checkably.
2. **`obra/superpowers`** - `brainstorming` reads context before asking, lays out approaches for the human to pick, and writes a design doc before implementation. Influence: steps 1 and 3 (read first, one question at a time, options chosen before detail).
3. **`addyosmani/agent-skills`** - `spec-driven-development` gates specify, plan, tasks, and records boundaries and open questions. Influence: the hand-off to planning after the design; its tech-stack and commands sections belong to engineering specs, not feature design.
4. **`cursor/plugins`** - pstack `principle-exhaust-the-design-space`. Influence: competing low-fidelity prototypes for unprecedented interactions, routed to `prototype`.
5. **`DietrichGebert/ponytail`** - codebase audit skills. Not applicable.
6. **`mvanhorn/last30days-skill`** - the UX and product design run found the pending-versus-optimistic debate, continuous discovery practice, and complaints that AI-drafted artefacts look finished while being wrong. Influence: the feedback rule for consequential actions and the builder's reread before hand-off.
7. **`anthropics/skills`** - `frontend-design` owns visual direction (boundary); skill-creator supplied the test-case method used to evaluate this skill.
8. **`trailofbits/skills`** - `spec-to-code-compliance` checks code against a spec after the fact. Not applicable to design; a possible later consumer of the acceptance criteria.
9. **`EveryInc/compound-engineering-plugin`** - `ce-brainstorm` sizes work into tiers, keeps lightweight work in chat, and writes requirements-only plans. Influence: sizing the design to the feature, with the larger size when unsure.
10. **`garrytan/gstack`** - `plan-design-review` rates a plan 0-10 per design dimension with mockups; office hours' builder mode acts as a design partner. Influence: the design dimensions informed step 4's order. The rating ritual, telemetry, and mockup binaries are not adopted.
11. **`affaan-m/ECC`** - `product-capability` exposes constraints, invariants, interfaces, and unresolved decisions before multi-service work. Influence: cross-cutting needs (permissions, data, notifications) and open questions with owners.
12. **`wshobson/agents`** - `ui-ux-designer` agent lists design-system, research, and accessibility capabilities. Influence: reuse of existing components and accessibility as requirements; the capability catalogue is not copied.
13. **`nahid-sparktales/agent-dispatcher`** - `prd-and-stories` (outcome as behaviour, read the current surface, numbered flow, unhappy states, failing-capable criteria, non-goals, cross-cutting requirements, stories by shippable slice, open questions with owners) and `product-discovery`. Strongest influence on steps 4 and 5; wording is original.
14. **`humanlayer/skills`** - `design-control-loop` designs agent loops. Not applicable.
15. **`testdouble/han`** - the UX designer's question bank (access, goal, usage, failure and recovery, exit) informed the states and feedback checklist.

## Limitations

- Evaluated with three test prompts, each run with and without the skill, in iteration 1. Results live outside the repository in the session workspace; a summary belongs in the PR.
- The skill cannot inspect a real product in the tests, because none was supplied.
