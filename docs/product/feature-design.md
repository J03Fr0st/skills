# Feature design

Use `feature-design` to work out how a new feature should behave before anyone builds it. It is model-invoked.

The result is a design doc sized to the feature: a short design in chat for a small change, or a saved document for a new flow. It covers who has the problem and how strong the evidence is, the options considered, the user flow, every screen's states, feedback and recovery for each action, key wording, accessibility requirements, permissions and data, a first release with non-goals, a success measure with a guardrail, acceptance criteria that can fail, and open questions with owners.

## How it works

1. It reads the current product first, then writes the request, the underlying problem, the outcome, and what is decided or still open. It asks only questions that change the design.
2. It grades the problem's evidence and runs `product-research` when the decision is costly and evidence is thin.
3. It lays out two or three options, including the smallest version, and asks you to choose when the choice changes cost, scope, or audience.
4. It designs the flow, states, feedback, wording, accessibility, and cross-cutting needs.
5. It cuts the first release and writes the measures, criteria, and open questions.
6. It rereads the design as the builder would, then offers the next step.

## Example

"Customers keep asking for recurring invoices. Design the feature."

Expect the demand to be marked as reported rather than proven, a choice between scheduled copies and full subscriptions, a flow that lets the owner pause or skip an upcoming invoice, states for failed sends, and criteria such as "given a schedule for the 1st, when the 1st arrives, the customer receives the invoice and the owner sees it marked sent".

## Composition and design basis

Evidence on competitors and customers comes from `product-research`. An approved design moves to `planning-and-task-breakdown` or `implement`; an unsettled interaction to `prototype`; a contested decision to `grilling`.

The [feature design skill research](../research/2026-12-01-feature-design.md) records all fifteen preferred repositories. agent-dispatcher's `prd-and-stories` shaped the flow, states, and acceptance criteria; Superpowers' `brainstorming` shaped reading before asking and choosing options before detail; Every's `ce-brainstorm` shaped sizing the design to the work. No upstream skill file is vendored.
