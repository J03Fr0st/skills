# Testing agent documents

The verification branch of [`writing-for-agents`](../SKILL.md). Match the effort
to the stakes, then state what you actually did.

The principle underneath all of it: **if you never watched an agent fail without
the document, you do not know whether it teaches the right thing.** A document
written against an imagined failure fixes an imagined problem, and its real cost
is that it looks finished.

## The proportionate gate

Classify the document, then verify at the matching tier. The tier is a floor, not
a ceiling.

| The document | Tier | What it takes |
| --- | --- | --- |
| Reference for one person, low stakes, easy to change | **Read-through** | Read it as the agent would. Confirm every branch has a path. |
| Shapes the form of output an agent already produces | **Micro-test** | Wording test against a no-guidance control, 5+ reps |
| Enforces a rule an agent will be tempted to skip | **Baseline** | Documented baseline failure before it ships, then verify compliance |
| Published for others, or expensive to get wrong | **Baseline plus evals** | Baseline, plus a repeatable eval set with a paired control |

Superpowers holds a stricter line, requiring a documented baseline failure for
every skill and every edit. That rigor is right when a document is load-bearing
for other people. Applied to a three-line reference fix, it costs more than the
mistake would, and in practice it gets skipped entirely, which is worse than a
smaller gate that is honoured. Pick the tier deliberately and say which one you
used.

What does not scale down: **never present an untested document as proven.** "I
read it through and the branches look right" is a fine thing to report. "This
works" is not, unless you watched it work.

## Classify the failure first

The tier follows from what kind of document this is, and so does the form of the
guidance. The four types need different tests.

- **Discipline** documents enforce a rule under pressure, where the agent knows
  better and does it anyway. Test with pressure scenarios. Success is compliance
  at maximum pressure.
- **Technique** documents teach a method. Test by application to a new scenario,
  plus variations and missing-information probes. Success is correct application.
- **Pattern** documents teach a mental model. Test recognition ("does this
  apply here?"), application, and counter-examples. Success is knowing when not
  to apply it.
- **Reference** documents hold facts. Test retrieval and use. Success is finding
  the right entry and applying it correctly. Gap-test the common cases.

The failure classification also picks the guidance form. See "Match the form to
the failure" in `SKILL.md`, and note that the wrong form measurably backfires
rather than merely underperforming.

## Micro-testing wording

Full scenario runs are the final gate but they are slow per iteration. Verify the
wording first.

- **Prose read-back first (cheapest filter):** before paying for behavioral
  evals, give fresh agents across models the edited text plus a realistic prompt
  *without stating your intent*, and ask what they would do and why. This
  cheaply catches soft targets read as hard caps, offers read as mandates, or
  wording read as license for unrequested edits. Read-back never replaces or
  counts as a behavioral eval; report caught misreadings separately.
- **Static acceptance examples:** for skills with sharp edge-case contracts, a
  small `references/acceptance-examples.md` (input notes + expected output for
  negative, silence/ambiguous, and positive guard cases) lets reviewers audit
  contract boundaries without model calls.

1. **One fresh-context sample per call.** The system prompt is the realistic
   context the guidance will live in, meaning the whole document, not the
   guidance in isolation. The user message is a task that tempts the failure.
2. **Always run a no-guidance control.** If the control does not exhibit the
   failure, there is nothing to fix. Stop and delete the guidance rather than
   authoring against a problem that does not occur.
3. **Five or more reps per variant.** Single samples lie.
4. **Read every flagged match by hand.** Score programmatically if you like, but
   template echoes and quoted counter-examples masquerade as hits, and automated
   counts overstate both failure and success.
5. **Treat variance as a metric.** When guidance lands, reps converge on the same
   shape. Five different interpretations across five reps means the wording is
   not binding, and the fix is a tighter form rather than more words.

Micro-tests verify wording. They do not replace pressure scenarios for discipline
documents.

## Baseline runs

For discipline documents, run the scenario **without** the document first and
record what happens:

- What did the agent choose?
- What rationalizations did it produce, verbatim? These are the raw material for
  the rationalization table, and paraphrasing them loses the words that will
  actually appear next time.
- Which pressures triggered the violation?

Combine pressures rather than testing them singly. Time pressure, sunk cost,
authority, and exhaustion each get negotiated away on their own; together they
find the real loopholes. Three or more combined is a reasonable bar for a
discipline document.

Then run the same scenarios **with** the document and check for compliance. When
the agent finds a new rationalization, add an explicit counter and re-run. Repeat
until the loopholes close.

## Closing loopholes

Discipline documents need to resist negotiation, so state the rule and forbid the
specific workarounds.

```markdown
Wrote the code before the test? Delete it. Start over.

No exceptions:
- Do not keep it as reference
- Do not adapt it while writing the tests
- Do not look at it
- Delete means delete
```

Two structural moves do most of the work.

**Name the spirit-versus-letter argument early.** A line such as "violating the
letter of the rules is violating the spirit of the rules" cuts off an entire
class of rationalization in one sentence.

**Build the rationalization table from real baseline output.** Every excuse the
agent actually produced gets a row and a reply.

| Excuse | Reality |
| --- | --- |
| "Too simple to test" | Simple code breaks. The test takes 30 seconds. |
| "I will test after" | Tests that pass immediately prove nothing. |
| "It is about spirit, not ritual" | The letter is the spirit. |

Pair it with a red-flags list so the agent can self-check mid-rationalization,
and end the list with what to do: "all of these mean stop and start over."

This toolkit is for discipline failures only. Applied to a wrong-shaped-output
problem, prohibitions backfire.

## Eval sets

When a document is published or expensive to get wrong, make the check
repeatable. Save the prompts in `evals/evals.json`.

```json
{
  "skill_name": "<skill-directory-name>",
  "evals": [
    {
      "id": 1,
      "prompt": "What a real user would actually type",
      "expected_output": "Description of the expected result",
      "files": [],
      "expectations": ["Objectively checkable statement about the output"]
    }
  ]
}
```

Write prompts a real user would plausibly send, not prompts engineered to
succeed. Two or three realistic ones beat ten synthetic ones.

Run each prompt as a paired batch — at least 3 reps per arm (matching `skill-evolve`), once with the document and once with the control.
For a new document the control is no document at all. For an edit, the control is
the previous version, so snapshot it before editing. When testing catalog trigger routing (especially among sibling skills), add an optional `"trigger": { "positive": [...], "negative": [...] }` block alongside `"evals"` naming the expected sibling owner on negative queries.

Expectations must be objectively verifiable and worded so the result reads
clearly later. Check them with a script wherever a script can decide, since
scripts are faster, repeatable, and do not drift the way eyeballing does. Match
the field names your harness expects; this library uses `expectations`. When a
blind model judge compares paired outputs instead of a script, judge each pair
in both orders (A/B and B/A) and report position flips, scrub skill/arm names
and self-identifying output markers before judging, and include a known-bad
control pair and an identical pair to verify the judge can discriminate without
inventing a winner.

Some documents should not carry expectations at all. Writing style, design
quality, and voice need human judgement, and forcing checkable statements onto
them produces a green dashboard that measures nothing. Evaluate those
qualitatively and say that is what you did.

Watch for two patterns when reading results. An expectation that passes with and
without the document is not discriminating, so it is telling you nothing about
the document. An eval whose result swings between runs is flaky, and its signal
is noise until you stabilise it.

### Hardening behavioral and ablation evals

When an eval decides whether to ship, prune, or retire a skill, add these controls:

- **Preregister & pilot cheap first:** freeze variants, tasks, grading checks,
  exclusion rules, and the promote/prune threshold before scoring. Run a cheap
  Stage-0 smoke first (checking that the baseline is below ceiling, e.g. `<75%`,
  and the skill actually activates unforced) before paying for full reps.
- **Avoid upstream-artifact leaks ("Leak F") and missing caller context:** when
  a failure occurs on an artifact the agent itself writes (such as a review
  finding and fix), run that upstream step rather than supplying a pre-written
  artifact — agents judge supplied artifacts far more conservatively than their
  own. When evaluating a subagent or persona standalone, pass every resolved
  path and scope value its caller normally injects.
- **Negative controls & ablation:** include a negative-control task when an edit
  could over-trigger or bloat unrelated work; run leave-one-out or minimal-subset
  ablation on multi-part edits so dead clauses do not ride along. Before removing
  a guard or rule, include the exact failure mode it was written to prevent (and
  grep for out-of-band test/parser string dependencies); on regression, re-add
  only the minimal form rather than restoring verbose prose.
- **Audit transcripts, contamination, verbosity, and reward hacking:** inspect
  raw transcripts to confirm the treatment actually opened the variant (`opened`
  vs `passive-only`) and the control never read sibling variants, git history,
  or other runs. Report **intention-to-treat (ITT)** totals over all assigned
  runs before any per-protocol slice. Check whether pairwise winners are simply
  longer (`>=1.25x` verbosity bias), and vary a held-fixed task or grader input
  to rule out reward hacking.
- **Isolate deterministic graders & pin provenance:** copy hidden tests in only
  after the agent exits; treat the agent's repo as hostile (sanitized `.git`
  stripping hooks, `fsmonitor`, and config); disable web tools on offline
  fixtures; enforce per-run and total spend caps; record both the requested
  alias and the exact served `model_id`; and use exact Clopper-Pearson binomial
  confidence intervals on small pass counts.

- **Contain the runs and neutralize local config:** a temporary git directory is
  not a sandbox. Run agents that can execute commands in a container without real
  credentials. Load only the variant under test, not the operator's own settings,
  skills, or MCP servers. Redirecting the harness's home or config directory can
  also log it out, so read one raw output before grading a batch.
- **Separate infrastructure errors from model failures:** record a timeout,
  authentication error, or rate limit as `infra_error`, report its count, and
  rerun it. Never score it as a failed or passed case.
- **Compare arms only within one batch:** interleave them, since models and
  service load drift between days. Rerun a winner whose lead is near the noise or
  that was picked as the best of several candidates; selection inflates its score.
  Prompt caching can make the arm that runs second look cheaper.
- **Keep fixtures plausible:** an "eval" or "test-case" in a path, project name,
  or prompt tells the agent it is being graded.
- **Read judge agreement correctly:** several runs of one judge agreeing shows
  repeatability, not correctness. Only labelled controls show correctness.

## Excuses for skipping

| Excuse | Reality |
| --- | --- |
| "It is obviously clear" | Clear to the author is not clear to a fresh agent. |
| "It is just a reference" | References have gaps and dead branches. Test retrieval. |
| "I will test if problems emerge" | The problem is agents silently not using it. |
| "Academic review is enough" | Reading is not using. Test application. |
| "I am confident it is good" | Confidence is what the baseline run is for. |

The honest version of every one of these is available and costs nothing: pick the
tier that fits, do it, and report which tier you used.
