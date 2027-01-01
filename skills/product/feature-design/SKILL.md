---
name: feature-design
description: "Design a new product feature from idea to a buildable design doc - the problem and who has it, evidence it is worth building, options weighed, the chosen user flow, screens and their states, interaction feedback, accessibility, edge cases, scope cut, and success measures. Use when asked to design, shape, scope, or think through a new feature, flow, or screen before it is built, to turn a feature request or idea into a design doc, PRD, or spec, or to work out how a feature should behave for its users. Gathering competitor and customer evidence, and reviewing an interface that already exists, belong to product-research; code and module architecture belongs to codebase-design; slicing an approved design into tasks belongs to planning-and-task-breakdown. Creating a new visual style is outside scope."
---

# Feature design

A feature design is finished when two people could build from it independently, produce the same behaviour, and a third could tell whether they did. Polish and length are not the goal. The design earns its keep by settling, before anyone builds, the questions that are expensive to settle afterwards: who it is for, what happens in every state, and what is deliberately left out.

## Size the design first

Length is a cost to the builder and the reviewer: every extra section is something they must read to find the decisions. Decide the size before writing anything, from what the feature changes, not from how hard it is.

- **Short design**: the feature changes how something that already exists behaves, on screens that already exist, without new permissions or money movement. Replacing a confirmation with undo, adding a filter, changing a default. Hard edge cases such as offline use, sync across devices, or concurrency make a design harder, not longer: cover them in the edge-case list.
- **Full design doc**: the feature adds a new flow or screen, new stored data, new roles or permissions, money, or messages sent to other people.

A short design is one message or file of roughly 500 to 1,000 words with exactly these parts: the problem and assumptions in a few lines; the options in a sentence each and the choice; the behaviour as one compact list covering the flow, states, feedback, and accessibility; edge cases as one-line rules; five to eight acceptance criteria; and open questions with owners. It skips the design doc template, web research, prior-art write-ups, analytics event catalogues, rollout plans, data-model sketches, and risk registers; mention any of those in one line as a next step if they matter. Steps 1 to 5 below still apply, at that depth.

Write the size you chose and the reason in the first lines, so the user can ask for the other one.

## 1. Ground the request

Read before asking. Look at the current product where the feature will live: the screens and routes, the data model, permissions, the design system or component library, and any brief, ticket, or earlier design the user points to. Existing conventions are usually load-bearing, and a design that contradicts what exists costs more to discover in review than here.

Write down:

- **The request, verbatim**, and under it **the problem**: who is trying to do what, on what occasion, and what happens today instead. Requests usually arrive as solutions ("add recurring invoices"); the problem is what lets you judge alternatives.
- **The outcome**: what a user can do after this ships that they cannot do now, as behaviour rather than an artifact ("a bookkeeper's monthly invoices go out without them touching each one", not "a recurring invoices page").
- **Decided and open**: what the user has already settled, and what is still open.

Ask only questions whose answer changes the design and that the product or conversation cannot answer, one at a time, at most three before you draft. Proceed on everything else as a labelled assumption the user can correct.

**Complete when:** the problem, outcome, decided points, open points, and assumptions are written, and the current product has been read or its absence stated.

## 2. Check the evidence and the prior art

Grade the problem the way `product-research` does: `observed`, `reported`, or `assumed`. A feature resting only on "customers keep asking" is `reported`; say so, because the design should then make the cheapest way to confirm demand part of the plan.

For a short design, record the evidence grade and the cheapest check, and do no research. For a full design whose evidence is thin, run `product-research` for customer evidence and for how competitors and adjacent products handle the same job. When it is cheap, record the gap and the check instead of researching. Either way, note how the product itself already handles similar jobs, so the new feature reuses those patterns.

**Complete when:** the problem carries an evidence grade, prior art inside and outside the product is noted, and any research skipped is recorded with the check that would replace it.

## 3. Weigh options

Lay out two or three genuinely different ways to deliver the outcome, including the smallest version and, where honest, extending something that already exists or not building it. For each give the user experience in a sentence, what it costs to build and to maintain, and what it gives up. Recommend one and say why.

When the choice changes cost, scope, or who the feature serves, ask the user to choose before designing in detail; designing the wrong option in full is the most expensive mistake this skill can make. When one option clearly dominates, say so and continue. For an interaction with no precedent in the product, propose low-fidelity prototypes of the competing options and hand that to `prototype`.

**Complete when:** the options and their trade-offs are written, and one is chosen by the user or recommended with a reason they can overrule.

## 4. Design the experience

Work through these in order; each depends on the one before.

1. **Entry points.** How users arrive at the feature, and how they discover it exists.
2. **Primary flow.** Numbered steps from entry to the moment the user knows it worked, with each decision point. If a step needs data the system does not have, name it now; it is the most common hidden dependency.
3. **Screens and components.** Each screen or panel touched, reusing existing components and patterns; name any genuinely new component.
4. **States.** For every screen, the intended behaviour when empty, loading, failed, partially permitted, and at the boundaries: zero, one, very many, very long, duplicate, and two people acting at once (including worst-case schema/API limits so UI and backend limits agree). Unspecified states are not neutral: somebody will invent them during the build, and reviewers will have nothing to check against.
5. **Feedback and recovery.** Every action acknowledges itself. Consequential actions (money, messages sent to other people, deletion, anything scheduled) show as pending until the system confirms them, and offer cancel, undo, or confirmation. Optimistic success with rollback suits only low-stakes, reversible actions. For motion: omit animation on shortcut-opened or high-frequency (`100+/day`) UI, keep exit transitions shorter than enter, anchor origin at the trigger, and honor `prefers-reduced-motion`.
6. **Words.** The labels, button text, and error messages that carry meaning, in the user's vocabulary. An error says what happened and what to do next.
7. **Accessibility.** Keyboard reach for every new control, visible focus, labelled controls, text contrast of at least 4.5:1, and targets of at least 24 by 24 CSS pixels, written as requirements rather than later fixes.
8. **Cross-cutting needs.** Who may do this (roles, tenancy); what data is stored, shown, logged, or must not be; notifications or messages it sends; the analytics events that will show it working. Write the ones that apply and mark the rest not applicable.

**Complete when:** the flow runs from entry to confirmed outcome, every screen has its states specified, every consequential action has its feedback and recovery, and accessibility and cross-cutting needs are written or marked not applicable.

## 5. Scope and measure

- **First release.** The smallest slice that delivers the outcome end to end for one real case. Split by what a user can do, never by layer; "build the API" is not a slice anyone can check.
- **Non-goals.** The adjacent things a reasonable reader would assume are included (the admin view, bulk actions, the other platform, migrating old data). Naming them stops silent scope growth.
- **Success measure.** The behaviour that shows the feature works, how it will be observed, and a target explicitly separated into **measured baseline**, **proposed target**, and **approved target** (silence is never approval; mark unapproved targets and downstream alerts/SLOs as `proposed` until someone explicitly agrees). Add a guardrail: the metric that must not get worse.
- **Acceptance criteria.** One observable, checkable statement each ("given an invoice scheduled for the 1st, when the 1st arrives, the customer receives it and the owner sees it marked sent"). Check the converse on one-way rules ("only when X") so edge behavior is unambiguous. A criterion that cannot fail is a description; sharpen or delete it.
- **Risks and open questions.** Each open question gets an owner and is marked blocking or non-blocking. Write the question rather than inventing an answer: an invented detail is indistinguishable from a decided one by the time it reaches a builder.

**Complete when:** the first release, non-goals, success measure with guardrail, failing-capable acceptance criteria, and owned open questions are all written.

## 6. Write and hand off

For a full design doc, follow [references/DESIGN-DOC.md](references/DESIGN-DOC.md). For a short design, use the six parts from "Size the design first" and not the template. Save either where the repository keeps designs or specs, the path the user gave, or `docs/features/<date>-<feature>.md`; a short design may stay in chat when the user did not ask for a file.

Before handing over, perform a **cold-consumer reread** as a builder who never saw the chat: write the target system's settled state (strip "as we discussed" or session chronology), confirm every state has a behaviour, every criterion can fail, decided and open are kept apart, and any implementation preference is labelled a preference. Fix what fails.

Then offer the next step rather than taking it: `planning-and-task-breakdown` to slice the design into tasks, `implement` for a small approved design, `prototype` for an unsettled interaction, `feature-feel` once it runs to check how it feels in use, `grilling` to stress-test a contested decision, or `product-research` to run the evidence check the design depends on. In a repository that uses the ADLC commands, the design can seed `/adlc-intent`.

**Complete when:** the design exists in the agreed place, the builder's reread found nothing unresolved that is not listed as open, and the next step is offered.
