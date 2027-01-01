# Workflow

Start from the question or outcome you have. Most skills can be selected by the agent from the request. The ADLC commands remain explicitly invoked by the user.

| Your request | Entry point | Result |
| --- | --- | --- |
| Build a clear, bounded change | [implement](engineering/implement.md) | A coherent change with fresh verification |
| Drive a behavior change test-first | [tdd](engineering/tdd.md) | Red, green, and refactor evidence with behavioral coverage |
| Prove a completion, fix, or benchmark claim | [verification-before-completion](engineering/verification-before-completion.md) | Fresh, scope-matched evidence and an honest verdict |
| Route independent work among native agents and models | [orchestrate](engineering/orchestrate.md) | Bounded assignments, reconciled ownership, and verified integration |
| Find why something is failing | [diagnosing-bugs](engineering/diagnosing-bugs.md) | Cause, evidence, and remaining uncertainty |
| Plan dependent work across sessions | [planning-and-task-breakdown](engineering/planning-and-task-breakdown.md) | Verifiable slices, dependencies, and ready frontier |
| Plan a team sprint, backlog points, or tickets | [sprint-planning](engineering/sprint-planning.md) | Sprint goal, capacity, stories and spikes, and reference-anchored points |
| Research an API, approach, or current practice | [research](engineering/research.md) | Cited findings and evidence limits |
| Design a new feature before building it | [feature-design](product/feature-design.md) | A design doc with flow, states, scope, measures, and acceptance criteria |
| Judge or improve how a feature feels to use | [feature-feel](product/feature-feel.md) | Ranked rough moments with measurements, fixes re-tested, and a human check |
| Research competitors, customers, or a product's UX | [product-research](product/product-research.md) | A graded decision brief with a flip condition and next check |
| Stress-test a consequential decision | [grilling](productivity/grilling.md) | Confirmed understanding and owned unknowns |
| Name a rough problem or find expert domain vocabulary | [reframe](productivity/reframe.md) | Ranked canonical lexicon, neighboring-field analogies, blind spots, and rewritten brief |
| Audit or fix UI accessibility (WCAG 2.2 AA) | [accessibility-engineering](engineering/accessibility-engineering.md) | WCAG-mapped violations, root fixes, and honest manual-AT verification gaps |
| Test invariants across many generated inputs | [property-based-testing](engineering/property-based-testing.md) | Strong properties, generators, and triaged counterexamples |
| Formally verify stateful logic, seams, or protocols | [formal-verification](engineering/formal-verification.md) | Six properties, model/mutation checks, honest proof levels, and sync ledger |
| Record or prune a lesson worth keeping | [compound-learnings](engineering/compound-learnings.md) | One durable lesson, or a refreshed lesson store |
| Improve a skill from what went wrong in a session | [skill-evolve](authoring/skill-evolve.md) | Candidate edits tested against the current skill, applied after approval |
| Try an uncertain design or feasibility idea | [prototype](engineering/prototype.md) | A reproducible experiment and observation |
| Design a module or responsibility boundary | [codebase-design](engineering/codebase-design.md) | An explicit interface and ownership decision |
| Simplify working code | [simplify](engineering/simplify.md) | Lower complexity with behavior-preservation evidence |
| Review changes | [code-review](engineering/code-review.md) | Evidence-backed findings at the requested depth |
| Commit, branch, rebase, stack, or recover Git state | [git-workflow](engineering/git-workflow.md) | Clean history, verified freshness, and safe recovery |
| Create, prepare, or retire an isolated checkout | [git-worktrees](engineering/git-worktrees.md) | Isolated worktree without displacing another task's work |
| Open or update a pull request title and body | [pr-description](engineering/pr-description.md) | Diff-grounded PR description with evidence and merge-danger notes |
| Capture, privacy-check, and attach PR/issue images | [pr-images](engineering/pr-images.md) | Clean before/after screenshots uploaded and refreshed on head changes |
| Carry an open PR through CI, review, and merge | [babysit-pr](engineering/babysit-pr.md) | Resolved feedback, green checks, and verified readiness or merge |
| Inherit and finish someone else's PR, branch, or abandoned thread | [takeover](engineering/takeover.md) | Reworked continuation, preserved human credit, verified replacement PR |
| Ship finished changes | [ship-it](engineering/ship-it.md) | A verified PR, merge, or deployment endpoint |
| Apply or define coding conventions | [coding-standards](engineering/coding-standards.md) | Project-first rules for the affected code domain |
| Run a dedicated security audit | [security-review](engineering/security-review.md) | Scoped threat model, findings, and closing checks |
| Write or revise skills, `AGENTS.md`, or `CLAUDE.md` | [writing-for-agents](authoring/writing-for-agents.md) | Predictable agent instructions and eval coverage |
| Draft or edit human-facing prose | [writing-for-humans](authoring/writing-for-humans.md) | Clear, natural, meaning-preserved prose in the right genre |
| Build a standalone visual HTML write-up | [html-writeup](authoring/html-writeup.md) | Self-contained HTML document with browser verification |
| Pause, resume, or move work | [handoff](productivity/handoff.md) | Current state and the next executable check |
| Re-enter a stale thread or PR to drop or continue it | [catch-up](productivity/catch-up.md) | Clean drop with safe handle-only cleanup, or modernized 15-second ELI5 brief |
| Summarize a meeting, call, or recording | [meeting-summary](productivity/meeting-summary.md) | Decisions, owned actions, and open questions traced to the record |
| Plan or deliver work with review proportional to risk | [adlc-flow](adlc/adlc-flow.md) | One combined review for a standard feature, then authorized delivery |

## Delivery path

```mermaid
flowchart TD
    A[Clear requested outcome] --> B{Needs technical decomposition?}
    B -->|Yes| P[planning-and-task-breakdown]
    B -->|No| I[implement]
    P -->|Ready slice and implementation authorized| I
    I --> C[Run relevant slice checks]
    C -->|Pass| S{Cleanup authorized and useful?}
    C -->|Task defect| I
    S -->|Yes| SC[simplify current-task changes]
    SC --> VC[Rerun contract checks]
    VC -->|Pass| R{Review requested or required?}
    VC -->|Cleanup regression| SC
    S -->|No| R
    R -->|Yes| CR[code-review or security-review]
    CR --> F{Confirmed finding in authorized scope?}
    F -->|Yes| I
    F -->|No| V[verification-before-completion]
    R -->|No| V
    V --> E{Evidence supports completion?}
    E -->|Yes| O[Deliver outcome and evidence]
    E -->|Task defect| I
    E -->|Unavailable check| G[Report exact gap and next check]
```

`implement` selects `tdd` for useful behavioral checks and `codebase-design` for material module decisions. Uncertain external facts go to `research`; a needed experiment goes to `prototype`. Their results return to the current task. A review or planning request alone finishes with its requested artifact. A request to plan and build proceeds through both within the existing authorization.

When native delegation is useful, `orchestrate` selects agents and models for ready slices while the root retains integration ownership. It composes the workflow doing the work: `implement` still owns implementation discipline and `verification-before-completion` owns completion evidence. Claude Code uses Claude-native agents, Codex uses Codex-native agents, and other harnesses with native subagent tools use their own native delegation primitives. Small localized work stays with its current owner.

During planning and design, consider whether an existing owner or suitable native facility already solves the problem. This applies Ponytail's reuse-first guidance before new complexity is introduced.

When cleanup is requested or included in the authorized workflow, `implement` selects `simplify` after the relevant slice checks pass and before review and final verification. Keep the pass scoped to current-task changes, preserve observable behavior, and rerun the contract checks afterward. Resolve or undo cleanup regressions before review; report unavailable checks as evidence gaps. Skip the pass when no useful simplification is evident.

`implement` retains delivery coordination, `simplify` owns cleanup, and `codebase-design` owns consequential architecture decisions. Ponytail's guidance is incorporated into `simplify`, rather than adding a separate workflow stage. `simplify` can also run standalone; it is not an automatic phase after every feature.

## Task continuity

Keep the project's existing issue, plan, or cycle record authoritative. Use `handoff` at an actual pause or transfer boundary, with evidence pointers and the ready frontier. Routine progress and final summaries stay with the workflow doing the work.

Commits, PRs, releases, and deployments follow the user's authorization and the project's tools. They are separate from proving the local result.

For finished work, `ship-it` coordinates delivery using `code-review`,
`verification-before-completion`, `git-workflow`, `pr-description`, and `babysit-pr`.
Bare "ship it" targets a merge-ready PR; an explicit publication, merge or deployment
request sets that endpoint instead. Local implementation remains owned by `implement`,
Git transitions by `git-workflow`, isolated checkouts by `git-worktrees`, PR text by
`pr-description`, screenshots on PRs and issues by `pr-images`, and the remote repair
loop and PR merge by `babysit-pr`.

## Agentic development lifecycle

Use `/adlc-flow` with the task. Ask for status or routing alone for a read-only answer.
An authorized typo needs a diff check. A small reversible fix needs a brief and test.
For a standard feature, review the outcome, acceptance checks and delivery together
in one plan. Add a short intent review only when an open decision changes the plan.
High risk, mandatory sign-offs, explicit staged requests and existing unmarked
chains retain separate intent, spec and plan decisions.

The [review paths](../skills/adlc/adlc-gate/references/WORKFLOW.md) include a worked
example. `/adlc-gate` records the decision against the reviewed revision. Each
required approval, source link and condition must stay current. Authorized delivery hands the plan to
`implement` or `orchestrate`, with mutable progress and revision-specific evidence
kept separately. The plan declares the delivery endpoint; `ship-it` handles
remote delivery, and combined acceptance is checked before completion. An outcome
observation that is not yet possible stays pending; a new need returns to intent.

## Authoring and design basis

Use [writing-for-agents](authoring/writing-for-agents.md) for skills and agent instructions, [skill-evolve](authoring/skill-evolve.md) to improve a skill from session evidence, [writing-for-humans](authoring/writing-for-humans.md) for prose, and [html-writeup](authoring/html-writeup.md) for a visual HTML document.

The [preferred-source research](research/preferred-skill-repositories-workflow-gap-research.md) records the six inspected repositories, revisions, influences, and decisions behind these additions. The [2026-09-27 sweep](research/2026-09-27-source-repos-sweep.md) covers all thirteen preferred repositories and adds `compound-learnings` and `property-based-testing`.
