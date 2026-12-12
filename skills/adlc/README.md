# ADLC

Use `/adlc-flow` with a task to carry it through the authorized steps. Ask for status or routing to get a read-only answer. A typo needs a diff check. A small reversible fix needs a brief and test. A standard feature gets one combined plan review, even across components. Add a short intent review when a consequential open question changes the plan. High-risk work and existing unmarked chains keep the separate stages.

See [review paths and example](adlc-gate/references/WORKFLOW.md).

## User-invoked

- [`adlc-flow`](adlc-flow/SKILL.md) — select the review path and carry out authorized work or return the next step.
- [`adlc-intent`](adlc-intent/SKILL.md) — capture the problem, outcome and success signal in the plan or a separate intent.
- [`adlc-spec`](adlc-spec/SKILL.md) — define observable behavior and numbered acceptance checks in the plan or a strict spec.
- [`adlc-plan`](adlc-plan/SKILL.md) — prepare a combined or staged plan with checks, assignments, rollback and a delivery endpoint.
- [`adlc-gate`](adlc-gate/SKILL.md) — self-check an artifact's exit criteria and record a named human sign-off against its content hash, or on a delivery slice in `progress.md`.

## Strict flow

```text
/adlc-intent -> /adlc-gate intent -> /adlc-spec -> /adlc-gate spec
  -> /adlc-plan -> /adlc-gate plan -> implement | orchestrate
  -> code-review -> verification-before-completion -> declared delivery endpoint
```

Build, test, review, and delivery reuse the engineering skills; the ADLC bucket adds only the artifacts and gates in front of them.

## Strict artifacts

The suite writes to an existing spec, plan, or tracker convention when the project has one. Otherwise it uses:

```text
docs/adlc/<slug>/
|-- intent.md
|-- spec.md
|-- plan.md
`-- progress.md
```

Each gated artifact carries `status` frontmatter and a final `## Approvals` table.
The shared [approval contract](adlc-gate/references/APPROVALS.md) and portable hash
helper bind decisions to reviewed content. Downstream stages verify the full
chain, including source hashes and conditions. Changed content needs renewed
review; reapproving upstream does not refresh downstream automatically.

`progress.md` is the exception: a living delivery record bound to the approved
plan hash, with code revisions, review/test receipts, decisions, and carried
items. It is never hashed. Conditions carry an ID, owner, and deadline, and due
decisions block dependent work. The [progress contract](adlc-plan/references/PROGRESS.md)
defines freshness, combined acceptance, and completion at the declared local,
PR, merge, or deployment endpoint. Legacy plans retain `done = merged` until
explicitly revised. Product outcome observation can remain pending after delivery.
