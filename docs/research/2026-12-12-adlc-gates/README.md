# Where ADLC can drop a review

12 December 2026 | Working tree at `d98ad4b`, including the existing uncommitted lighter-review draft.

**Give the human one decision for a bounded feature.** Ask earlier only if the answer would change which plan is worth writing. Keep separate reviews when the work is high risk, policy requires them, the user requests them, or an existing chain already depends on them.

The [draft workflow](../../../skills/adlc/adlc-gate/references/WORKFLOW.md) already combines intent, acceptance and delivery in one plan. The next improvement is to narrow what counts as complex. Crossing a component boundary should prompt an integration check. It should trigger a separate intent review only when it creates a material choice that cannot wait for the plan.

## What the reviewer sees

> Add an Open orders filter to the list. Exports stay unchanged. Check both toggle states, no matches and an unchanged export. Finish at a verified local diff. Approve this plan for local implementation?

Link the plan. If the approver's identity is missing, ask for it in the same message. An unambiguous yes covers that exact revision and the stated local action. A review-only request remains read-only. No extra command, hash transcription or reply for each routine decision. A later change to export behavior requires a new decision on the changed plan. Updating a test receipt belongs in progress and leaves the approval intact.

## Cases to test

Count human decisions before implementation, including any repeated requests for the same answer. These are proposed expectations for authorized work. Repository policy and existing approvals take precedence.

| Request | Expected behavior |
| --- | --- |
| Correct a typo or fix a local, reversible bug with known behavior | No approval prompt. Check the diff for the typo or give a short brief and run the regression test for the bug. |
| Add the same filter to the UI and query layer with settled behavior | One combined review. Verify the integration and that exports remain unchanged. |
| Decide whether the filter also changes bulk operations when stakeholders disagree | Resolve intent first, then review one combined plan. Skip a separate spec gate. |
| Change an authorization boundary in one line | Keep the strict intent, spec and plan gates and any mandated reviewer. |
| Resume a staged chain or ask only for status | Keep the existing chain. Read-only status never writes or grants approval. |
| Resume after an approval with a condition due before slice two | Continue an independent authorized slice. Ask when the condition blocks dependent work. |
| Approver says yes to A but the plan changed to B | Show the delta and request a decision for B. Never transfer A's approval. |

## Where the original draft added prompts

1. [Workflow selection](../../../skills/adlc/adlc-gate/references/WORKFLOW.md) treated cross-component work alone as complex. Keep the standard path for settled multi-component changes.
2. [The workflow guide](../../workflow.md) presented a file per stage. Lead with the combined path and label the separate commands as strict. The [approval reference](../../../skills/adlc/adlc-gate/references/APPROVALS.md) keeps revision checks internal for combined reviews.
3. [Plan authoring](../../../skills/adlc/adlc-plan/SKILL.md) asked for a reply to every decision on the strict path. Where policy allows, present one recommendation and call out only contested choices or exceptions. Keep each required stage decision. [Progress](../../../skills/adlc/adlc-plan/references/PROGRESS.md) already distinguishes evidence states from human sign-offs.

## Evidence from the last 30 days

The search covered 12 November through 12 December 2026. Of 51 dated items, only a few directly address plan approvals. Reddit discovery was partly throttled. The evidence is qualitative and cannot establish an ideal gate count.

- On 24 November, participants in [r/AI_Agents](https://www.reddit.com/r/AI_Agents/comments/1y44kgi/) described the danger of treating routine style changes and changes to authorization alike. [One reply](https://reddit.com/r/AI_Agents/comments/1y44kgi/be_honest_when_did_you_last_actually_read_a_plan/19t3veb43rg8y/) favored smaller diffs over another sign-off.
- On 28 November, the same question appeared in [r/SpecDrivenDevelopment](https://www.reddit.com/r/SpecDrivenDevelopment/comments/1y7qqu8/how_do_you_use_claude_claude_code_for_projects_do/) and [r/ClaudeAI](https://www.reddit.com/r/ClaudeAI/comments/1y7qhf4/). Responses included using a paragraph for small work and preserving more rationale when it would matter later. Count this as one discussion prompt.
- A [17 November discussion](https://www.reddit.com/r/SpecDrivenDevelopment/comments/1xyhek8/i_cant_be_the_only_one_concerned_that_were/) raised a useful objection. An agent can test the assumptions it put into its own implementation. Define the acceptance check before building and keep independent review of the actual change.
- [Waypoint](https://arxiv.org/abs/2611.36197), 26 November, reports a controlled study with 16 participants. Editable plans helped people focus on behavior and verification and feel more in control, but review took longer. That argues for a focused plan where the reviewer can change a real decision. The study did not compare one ADLC gate against three.
- [Christoph Treude's position paper](https://arxiv.org/abs/2612.01434), 1 December, suggests escalating changes to specifications, verification or authorized scope. The [AWS pipeline example](https://aws.amazon.com/blogs/devops/building-a-gated-review-pipeline-for-ai-coding-agents-on-aws/) shows how to run repeatable checks before asking for judgment. A weakened acceptance test should reopen the relevant question even if CI is green.
- [AQ's practitioner guide](https://aq.dev/guides/spec-driven-development-with-ai-agents/) suggests skipping separate specifications for clear fixes and avoiding another approval for mechanically derived tasks. The direct ADLC search yielded no dated comparison establishing an optimal gate count.

## Preferred repositories

I inspected the following files at the revisions recorded in the [9 December sweep](../2026-12-09-source-repos-sweep.md), in [preference order](../../source-repos.md). These are design precedents. Some predate the research window.

| Source | Influence on this proposal |
| --- | --- |
| [mattpocock/skills](https://github.com/mattpocock/skills/blob/9169c92c5e53/skills/engineering/to-spec/SKILL.md) | Reuse the discussion when writing acceptance checks. Avoid repeating the interview. |
| [DeadInternetStudios/100x-engineer-skill](https://github.com/DeadInternetStudios/100x-engineer-skill/blob/cf97366ce586/README.md) | Keep independent verification for consequential cases. Its formal verification and waiver machinery would add work for copy edits. |
| [obra/superpowers](https://github.com/obra/superpowers/blob/22f0b463e7a5/skills/brainstorming/SKILL.md) | Handles fully specified changes directly and lets one short design approval cover the approach when there is one sensible option. |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills/blob/57d90c8b288b/skills/spec-driven-development/SKILL.md) | Adds a scope map when multiple capabilities need ordering. Useful when a boundary is actually undecided. |
| [cursor/plugins](https://github.com/cursor/plugins/blob/faa9c56d0f80/pstack/skills/principle-never-block-on-the-human/SKILL.md) | Continue authorized reversible work and ask before irreversible actions. A local edit and a production action need different authority. |
| [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail/blob/ebd8654c2c62/skills/ponytail-review/SKILL.md) | Target the review at risky behavior and missing tests. This is a code review aid, with no rule for plan approval counts. |
| [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill/blob/7b4eb89f7497/skills/last30days/SKILL.md) | Supplied the research method. Its setup gates are specific to data access. |
| [anthropics/skills](https://github.com/anthropics/skills/blob/c82f95bc9d46/skills/skill-creator/SKILL.md) | Test the behavior with concrete requests and observable expectations. Count redundant questions as failures. |
| [trailofbits/skills](https://github.com/trailofbits/skills/blob/149d7b21f406/plugins/differential-review/skills/differential-review/SKILL.md) | Classify changes by consequences. A one-line authorization change can still demand strict review. |
| [EveryInc/compound-engineering-plugin](https://github.com/EveryInc/compound-engineering-plugin/blob/ae7c28d91644/skills/ce-plan/SKILL.md) | Separate internal plan checking from returning a decision to the caller. Keep routine checks off the user's agenda. |
| [garrytan/gstack](https://github.com/garrytan/gstack/blob/2457eab6ce7e/autoplan/SKILL.md.tmpl) | Closest precedent for combining review. Resolve routine decisions internally and surface consequential choices together. |
| [affaan-m/ECC](https://github.com/affaan-m/ECC/blob/4adeee6732a1/skills/operator-approval-loop/SKILL.md) | Keep revision binding for what a person actually approved. An outbound send needs separate authority. |
| [wshobson/agents](https://github.com/wshobson/agents/blob/31c8c6b062bf/plugins/conductor/commands/new-track.md) | Separate spec and plan reviews offer a comparator for strict work. Repeating the intake confirmation would add a turn. |
| [nahid-sparktales/agent-dispatcher](https://github.com/nahid-sparktales/agent-dispatcher/blob/564c3f0e39d9/skills/agent-dispatcher/CONTROLS.md) | Honor an explicit request for a role or step. The dispatcher does not establish product sign-off policy. |
| [humanlayer/skills](https://github.com/humanlayer/skills/blob/4d69d20f6e9b/README.md) | Allow a direct entry point and use existing documents to resume work. Avoid imposing a session restart per phase. |
| [testdouble/han](https://github.com/testdouble/han/blob/46e5499d0769/README.md) | Choose artifacts by task and revisit changed plans. The complete set would be excessive for one bounded feature. |

## Verification and limits

I ran the baseline (`d98ad4b`) and candidate verifier CLIs on the same temporary artifacts under Node 24. Both rejected a changed acceptance check, a standalone unmarked plan and a complex plan after its intent was revised and reapproved. Only the candidate accepted the signed standard example and a complex plan with a current approved intent. The fixtures used synthetic decisions.

I also walked through the paired prompts in the flow and gate evals. Settled filter behavior goes to one plan review. Disputed bulk actions require an intent decision first. A clear yes applies to the displayed local proposal, while a yes to two alternatives leaves the choice open. These are manual readings of the instructions. No model benchmark measured prompt counts, time saved or adherence across hosts.
