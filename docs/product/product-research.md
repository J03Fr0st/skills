# Product research

Use `product-research` when a product decision needs evidence: what already exists for an idea, how competitors compare, whether customers actually have the problem, or whether an interface or feature plan follows UX practice. It is model-invoked.

The result is a decision brief. It states the answer, lists findings with a grade and source for each, names what would change the answer and the cheapest check that could, and says which sources were searched, partial, or untested.

## Branches

The skill frames the decision first, then runs the branches it needs:

- **Landscape**: competitors, substitutes, the status quo, pricing at your scale, positioning, and market size when the decision needs it. Every matrix cell is marked with how it was established and when.
- **Customer evidence**: recovering the problem behind a request, demand questions, themes built from reviews, tickets, and community threads with independent-source counts and counterexamples, and a falsifiable load-bearing assumption.
- **UX review**: walking the primary task of a real interface or competitor flow through fixed lenses (hierarchy, language, feedback, states, recovery, density, accessibility basics, consistency), or checking a plan's prototype fidelity, states, and success measure.

## Evidence grades

Each claim is `observed`, `documented`, `reported`, `vendor claim`, or `assumed`. Positioning and pricing are fetched during the run rather than recalled. Citations are checked against the claim they support, not only for a working link.

## What it will not do on its own

Contacting people (interviews, surveys, community posts), signing up for trials, paying for tools, and publishing comparisons that name competitors are drafted and handed to you. Recent community signal comes from `last30days` when it is installed, and any blocked or unconfigured source is reported as incomplete coverage.

## Example

"I want to build a meal-planning app for shift workers. What's out there, and is it worth building?"

The brief should compare direct competitors, substitutes, and the current workaround, group real complaints from shift workers into themes, state the assumption the idea depends on, and propose the cheapest check that could prove it wrong.

## Composition and design basis

Technical API, version, and repository questions go to `research`. A validated decision moves to `planning-and-task-breakdown` or `implement`; a plan that needs stress-testing goes to `grilling`; a shareable HTML brief goes to `html-writeup`.

The [product research skill research](../research/2026-12-01-product-research.md) records all fifteen preferred repositories. agent-dispatcher's `product-discovery`, `competitive-analysis`, and `ui-audit` shaped the evidence grades, comparison discipline, and four-part UX findings; ECC's `market-research` shaped the quality gate and market sizing; gstack's office hours shaped the demand questions; han's UX designer agent shaped the assumption log and heuristic cross-check; last30days supplies recent community evidence. No upstream skill file is vendored.
