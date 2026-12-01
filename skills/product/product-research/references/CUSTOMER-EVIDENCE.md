# Customer evidence

Use this branch to establish whether a problem is real, for whom, and how badly: pain points, demand, objections, and whether something is worth building.

## Recover the problem

A request often arrives as a solution ("add a dashboard"). Write the request verbatim, then the problem under it: who is trying to do what, on what occasion, and what happens today instead. If you cannot write the problem from what you have, that gap is the first finding.

Name who is not affected too. A problem everyone supposedly has usually belongs to nobody in particular.

## Demand questions

Answer each from evidence, or mark it open:

- **Status quo**: what do people do today instead, and what does it cost them?
- **Specific person**: who has this problem badly enough to change what they do? Name the role and occasion.
- **Real or hypothetical**: is there evidence of actual pain (time lost, money spent, workarounds built), or only "people would want"?
- **Narrowest wedge**: what is the smallest version someone would switch to or pay for?

## Harvest existing evidence first

Read what already exists before proposing new research: the user's own tickets, support logs, analytics, sales notes, and feature requests; public reviews (app stores, review sites); community threads; competitors' issue trackers and changelogs; job posts describing the workflow.

For recent community signal, use `last30days` when it is installed and follow its own instructions. Read its source outcomes: a partial, rate-limited, blocked, or unconfigured source is incomplete coverage, never evidence that people are quiet.

## Build themes

Group the evidence into five to eight themes. Keep four kinds apart: **pain** (what goes wrong), **desired outcome** (what they want to be true), **objection** (why they would not switch or pay), and **alternative** (what they use now). For each theme record:

- representative quotes, each linked to its own source;
- the number of independent sources, with single-source themes marked;
- severity and frequency, from what the sources show;
- counterexamples: people who do not have the problem or are satisfied.

When an AI tool did the first pass of synthesis, reread a sample of raw sources against each theme and correct the theme where they disagree.

## State the load-bearing assumption

Write the one assumption that, if wrong, makes the idea pointless, as a sentence that can fail: "support agents abandon refunds because the audit log is on another screen", not "agents want a better experience". Name the cheapest check that could return "no", such as a query on existing data, a count of matching tickets, five real cases traced end to end, or a fake-door test, with its cost.

## Interviews and surveys

Draft the guide; do not send it. Ask about past behaviour and specifics ("tell me about the last time you..."), never hypotheticals ("would you use...") or a pitch. Include recruiting criteria tied to the named person and occasion. Reaching any person is the user's call.

**Complete when:** the problem is written separately from the request, each demand question is answered or open, every theme has linked quotes, an independent-source count, and a counterexample search, the load-bearing assumption is falsifiable, and the cheapest check is named with its cost.
