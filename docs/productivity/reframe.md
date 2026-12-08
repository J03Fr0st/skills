# Reframe

`reframe` translates an everyday, vague, or roundabout description of a problem, system, or feature into the established vocabulary practitioners use — along with neighboring-field analogies, concrete blind spots, and a rewritten framing ready for specs or agent prompts.

- **Invocation:** model-invoked when the user asks what a pattern or problem is called, wants expert terminology for what they are building, or describes a known domain concept in plain words without naming it.
- **Default:** read-only inspection of supplied files or text, followed by a structured vocabulary reframe.
- **Output:** upfront disambiguation (when vague), ranked canonical lexicon with prompt unlocks and verified references, 2–3 neighboring-field analogies with break points, unmentioned blind spots, and a tight rewritten description.

## How it works

1. **Read the real material first:** inspect supplied code, notes, or specs rather than working from a summary. When a description could match multiple distinct problem shapes, disambiguate 2–3 candidates upfront with their canonical names and distinguishing signs.
2. **Ranked lexicon:** select 6–10 terms ranked by how much each changes what gets built, tying each term to quoted user words, a concrete prompt/decision unlock, and a directly opened, verified reference link (never treating a search snippet as an opened page).
3. **Neighboring fields:** pull 2–3 structural analogies from adjacent domains, explicitly naming both what transfers and where the analogy breaks.
4. **Blind spots & rewrite:** surface recurring practitioner concerns missing from the user's description, then rewrite the description in canonical terms.

## Composition and boundaries

`reframe` stays read-only and hands off naturally:

- [`grilling`](grilling.md) — stress-test contested trade-offs by live interview;
- [`feature-design`](../product/feature-design.md) — turn a settled problem into screens, states, and acceptance criteria;
- [`codebase-design`](../engineering/codebase-design.md) — design module boundaries and contracts;
- [`research`](../engineering/research.md) — investigate a specific library, RFC, or version-dependent API in depth.

## Attribution and design basis

This original skill was created from the [2026-12 preferred source sweep](../research/2026-12-09-source-repos-sweep.md), reflecting an independent convergence across two preferred repositories:

- [`cursor/plugins`](https://github.com/cursor/plugins) (`faa9c56d0f80`, `pstack/skills/reframe`) — primary influence: upfront vague-problem disambiguation, ranked canonical lexicon with prompt unlocks, neighboring-field analogies with break points, blind spots, rewritten brief, and live link verification.
- [`EveryInc/compound-engineering-plugin`](https://github.com/EveryInc/compound-engineering-plugin) (`ae7c28d91644`, `ce-brainstorm` Domain Vocabulary Lens) — co-primary influence: quoting user words mapped to established terms and explicitly excluding search snippets from opened-page verification.

No upstream skill file is vendored. See the [skill instructions](../../skills/productivity/reframe/SKILL.md).
